import { Project, PointEtape, QuestionCadrage } from '../types';
import { calculateGlobalSummary, calculateProjectProgress } from './calculations';

declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: { access_token?: string; error?: string }) => void;
          }) => { requestAccessToken: () => void };
        };
      };
    };
  }
}

export interface SheetsExportResult {
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
}

export class GoogleSheetsService {
  private static accessToken: string | null = null;
  private static clientId: string = '528064124107-pldveqgclvj1qg7skd7f95i9eb9f8895.apps.googleusercontent.com';

  public static setAccessToken(token: string) {
    this.accessToken = token;
  }

  public static getAccessToken(): string | null {
    return this.accessToken;
  }

  public static isConnected(): boolean {
    return !!this.accessToken;
  }

  public static async requestAuth(): Promise<string> {
    return new Promise((resolve, reject) => {
      // Check if GSI is loaded
      if (typeof window !== 'undefined' && window.google?.accounts?.oauth2) {
        try {
          const client = window.google.accounts.oauth2.initTokenClient({
            client_id: this.clientId,
            scope: 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file',
            callback: (res) => {
              if (res.access_token) {
                this.accessToken = res.access_token;
                resolve(res.access_token);
              } else {
                reject(new Error(res.error || 'Authentification Google annulée'));
              }
            },
          });
          client.requestAccessToken();
        } catch (e) {
          reject(e);
        }
      } else {
        // Fallback: provide prompt for user token if script not loaded yet
        const manualToken = prompt('Veuillez coller votre jeton d\'accès Google OAuth (ou connectez-vous via le bouton)');
        if (manualToken) {
          this.accessToken = manualToken.trim();
          resolve(this.accessToken);
        } else {
          reject(new Error('Google Identity Services non initialisé dans ce contexte de prévisualisation.'));
        }
      }
    });
  }

  public static async exportToGoogleSheets(
    projects: Project[],
    pointsEtape: PointEtape[],
    questionsCadrage: QuestionCadrage[],
    title = `Suivi Vie Scolaire 2026-2027 (${new Date().toLocaleDateString('fr-FR')})`
  ): Promise<SheetsExportResult> {
    if (!this.accessToken) {
      await this.requestAuth();
    }

    if (!this.accessToken) {
      throw new Error('Jeton d\'accès non disponible');
    }

    const summary = calculateGlobalSummary(projects);

    // 1. Create new Spreadsheet
    const createResponse = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        properties: {
          title: title,
        },
        sheets: [
          { properties: { title: 'SYNTHESE_GENERALE' } },
          { properties: { title: 'GRILLE_PROJETS' } },
          { properties: { title: 'ACTIVITES_ET_TAUX' } },
          { properties: { title: 'INDICATEURS_ET_SOURCES' } },
          { properties: { title: 'EPHEMERIDE_ET_POINTS_ETAPE' } },
        ],
      }),
    });

    if (!createResponse.ok) {
      const err = await createResponse.json().catch(() => ({}));
      throw new Error(`Erreur lors de la création de la feuille Google Sheets : ${err.error?.message || createResponse.statusText}`);
    }

    const createdData = await createResponse.json();
    const spreadsheetId = createdData.spreadsheetId;
    const spreadsheetUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;

    // 2. Prepare Data for Each Sheet
    // Sheet 1: SYNTHESE_GENERALE
    const syntheseRows = [
      ['DOSSIER DE RENTRÉE 2026-2027 — VIE SCOLAIRE', '', '', '', ''],
      ['Date de validation', 'Lundi 06 juillet 2026', '', 'Généré le', new Date().toLocaleString('fr-FR')],
      ['Objectif Général', 'Décliner les priorités identifiées en projets concrets par discipline, puis valider l\'ensemble du dossier de rentrée.', '', '', ''],
      ['', '', '', '', ''],
      ['INDICATEURS GLOBAUX DU SUIVI', '', '', '', ''],
      ['Taux de progression global (Activités Réalisées / Totales)', `${summary.globalProgressRate} %`, '', 'Projets Totaux', summary.totalProjects],
      ['Total Activités Définies', summary.totalActivities, '', 'Activités Réalisées', summary.realizedActivities],
      ['Activités En Cours', summary.inProgressActivities, '', 'Activités Non Démarrées', summary.notStartedActivities],
      ['Taux de complétude des sources de vérification', `${summary.verificationRate} %`, '', 'Sources vérifiées', `${summary.availableVerificationSources} / ${summary.totalVerificationSources}`],
      ['', '', '', '', ''],
      ['RÉCAPITULATIF PAR PROJET', 'NIVEAU(X)', 'PARCOURS', 'ACTIVITÉS (RÉALISÉES / TOTAL)', 'TAUX PROGRESSION'],
      ...projects.map(p => {
        const stats = calculateProjectProgress(p);
        return [
          p.intitule,
          p.niveaux.join(', '),
          p.parcours,
          `${stats.realized} / ${stats.total}`,
          `${stats.rate} %`
        ];
      })
    ];

    // Sheet 2: GRILLE_PROJETS
    const grilleRows = [
      ['DISCIPLINE', 'INTITULÉ DU PROJET', 'NIVEAU(X)', 'OBJECTIFS GÉNÉRAUX', 'OBJECTIFS SMART', 'CALENDRIER', 'PILOTE', 'MOYENS MATÉRIELS', 'MOYENS HUMAINS'],
      ...projects.map(p => [
        p.discipline,
        p.intitule,
        p.niveaux.join(', '),
        p.objectifsGeneraux.join('\n• '),
        p.objectifsSpecifiques.join('\n• '),
        p.calendrier,
        p.pilote,
        p.moyensMateriels.join('\n• '),
        p.moyensHumains.join('\n• ')
      ])
    ];

    // Sheet 3: ACTIVITES_ET_TAUX
    const activitesRows = [
      ['PROJET', 'NIVEAU', 'INTITULÉ ACTIVITÉ', 'STATUT', 'ÉCHÉANCE', 'PÉRIODE', 'RESPONSABLE', 'DESCRIPTION'],
      ...projects.flatMap(p => 
        p.activites.map(a => [
          p.intitule,
          p.niveaux.join(', '),
          a.titre,
          a.status === 'realisee' ? 'RÉALISÉE' : a.status === 'en_cours' ? 'EN COURS' : a.status === 'bloquee' ? 'BLOQUÉE' : 'NON DÉMARRÉE',
          a.echeance || '-',
          a.periode || '-',
          a.responsable || p.pilote,
          a.description || '-'
        ])
      )
    ];

    // Sheet 4: INDICATEURS_ET_SOURCES
    const kpiRows = [
      ['PROJET', 'TYPE', 'INTITULÉ DE L\'ÉLÉMENT', 'CIBLE / MODALITÉ', 'VALEUR ACTUELLE / DISPONIBILITÉ', 'RESPONSABLE / STATUT'],
      ...projects.flatMap(p => [
        ...p.indicateurs.map(k => [
          p.intitule,
          'INDICATEUR KPI',
          k.intitule,
          `Cible : ${k.cible} | Modalité : ${k.modaliteEvaluation}`,
          k.valeurActuelle || 'En cours',
          k.atteint ? 'ATTEINT' : 'EN COURS'
        ]),
        ...p.sourcesVerification.map(s => [
          p.intitule,
          'SOURCE VÉRIFICATION',
          s.intitule,
          `Type : ${s.type}`,
          s.disponible ? 'DISPONIBLE / VALIDÉ' : 'EN ATTENTE',
          s.responsable || p.pilote
        ])
      ])
    ];

    // Sheet 5: EPHEMERIDE_ET_POINTS_ETAPE
    const ephemerideRows = [
      ['DATE PRÉVUE', 'PÉRIODE', 'INTITULÉ DU POINT D\'ÉTAPE / JALON', 'STATUT', 'ACTIONS ASSOCIÉES', 'BILAN & SYNTHÈSE'],
      ...pointsEtape.map(pe => [
        pe.datePrevue,
        pe.periode,
        pe.titre,
        pe.statut === 'valide' ? 'VALIDÉ' : pe.statut === 'en_cours' ? 'EN COURS' : 'À VENIR',
        pe.actionsAssociees.join('\n• '),
        pe.bilanSynthese || pe.description
      ])
    ];

    // 3. Batch Update Values
    const updateResponse = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchUpdate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        valueInputOption: 'USER_ENTERED',
        data: [
          { range: 'SYNTHESE_GENERALE!A1', values: syntheseRows },
          { range: 'GRILLE_PROJETS!A1', values: grilleRows },
          { range: 'ACTIVITES_ET_TAUX!A1', values: activitesRows },
          { range: 'INDICATEURS_ET_SOURCES!A1', values: kpiRows },
          { range: 'EPHEMERIDE_ET_POINTS_ETAPE!A1', values: ephemerideRows },
        ],
      }),
    });

    if (!updateResponse.ok) {
      console.warn('Avertissement lors de la mise à jour des valeurs Sheets', await updateResponse.text());
    }

    return {
      spreadsheetId,
      spreadsheetUrl,
      title,
    };
  }

  public static exportToCSV(projects: Project[]): void {
    const rows = [
      ['Discipline', 'Projet', 'Niveaux', 'Parcours', 'Activite', 'Statut', 'Echeance', 'Responsable', 'Taux Progression Projet (%)'],
      ...projects.flatMap(p => {
        const stats = calculateProjectProgress(p);
        return p.activites.map(a => [
          `"${p.discipline}"`,
          `"${p.intitule.replace(/"/g, '""')}"`,
          `"${p.niveaux.join(', ')}"`,
          `"${p.parcours}"`,
          `"${a.titre.replace(/"/g, '""')}"`,
          `"${a.status}"`,
          `"${a.echeance || ''}"`,
          `"${a.responsable || ''}"`,
          `"${stats.rate}"`
        ]);
      })
    ];

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + rows.map(e => e.join(';')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `suivi_projets_vie_scolaire_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  public static exportToJSON(state: any): void {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `sauvegarde_vie_scolaire_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }
}
