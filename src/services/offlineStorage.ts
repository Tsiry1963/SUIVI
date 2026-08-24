import { Project, PointEtape, QuestionCadrage } from '../types';

export interface ExportBackupData {
  version: string;
  exportDate: string;
  school: string;
  discipline: string;
  projects?: Project[];
  projets?: Project[];
  pointsEtape: PointEtape[];
  questionsCadrage: QuestionCadrage[];
}

/**
 * Exports complete application state as a downloadable JSON file for 100% offline data backup.
 */
export function exportStateToJSON(
  projets: Project[],
  pointsEtape: PointEtape[],
  questionsCadrage: QuestionCadrage[]
) {
  const data: ExportBackupData = {
    version: '1.0.0',
    exportDate: new Date().toISOString(),
    school: 'Lycée Français La Clairefontaine — Fort-Dauphin',
    discipline: 'VIE SCOLAIRE',
    projects: projets,
    projets,
    pointsEtape,
    questionsCadrage,
  };

  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
  const downloadAnchor = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute('download', `Suivi_VieScolaire_Sauvegarde_${dateStr}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

/**
 * Imports a JSON backup file and parses the data
 */
export function importBackupJSON(file: File): Promise<{
  projects: Project[];
  pointsEtape: PointEtape[];
  questionsCadrage: QuestionCadrage[];
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const parsed = JSON.parse(text);
        const projects = parsed.projects || parsed.projets || [];
        const pointsEtape = parsed.pointsEtape || [];
        const questionsCadrage = parsed.questionsCadrage || [];
        resolve({
          projects,
          pointsEtape,
          questionsCadrage,
        });
      } catch (err) {
        reject(new Error('Format de fichier JSON invalide ou corrompu.'));
      }
    };
    reader.onerror = () => reject(new Error('Impossible de lire le fichier de sauvegarde.'));
    reader.readAsText(file);
  });
}

/**
 * Exports project list and activities in CSV format (UTF-8 with BOM for Excel compatibility)
 */
export function exportProjectsToCSV(projets: Project[]) {
  const headers = [
    'Discipline',
    'Intitulé Projet',
    'Niveaux',
    'Parcours',
    'Pilote',
    'Calendrier',
    'Activité Intitulé',
    'Sous-Activité Intitulé',
    'Statut',
    'Responsable',
    'Échéance',
    'Indicateurs KPI',
    'Sources Vérification',
  ];

  const rows: string[][] = [];

  projets.forEach((p) => {
    p.activites.forEach((act) => {
      if (act.sousActivites && act.sousActivites.length > 0) {
        act.sousActivites.forEach((sub) => {
          rows.push([
            `"${p.discipline}"`,
            `"${p.intitule.replace(/"/g, '""')}"`,
            `"${p.niveaux.join(', ')}"`,
            `"${p.parcours}"`,
            `"${p.pilote}"`,
            `"${p.calendrier}"`,
            `"${act.titre.replace(/"/g, '""')}"`,
            `"${sub.titre.replace(/"/g, '""')}"`,
            `"${sub.status}"`,
            `"${sub.responsable || act.responsable || ''}"`,
            `"${sub.echeance || act.echeance || ''}"`,
            `"${p.indicateurs.map((k) => k.intitule).join(' | ').replace(/"/g, '""')}"`,
            `"${p.sourcesVerification.map((s) => s.intitule).join(' | ').replace(/"/g, '""')}"`,
          ]);
        });
      } else {
        rows.push([
          `"${p.discipline}"`,
          `"${p.intitule.replace(/"/g, '""')}"`,
          `"${p.niveaux.join(', ')}"`,
          `"${p.parcours}"`,
          `"${p.pilote}"`,
          `"${p.calendrier}"`,
          `"${act.titre.replace(/"/g, '""')}"`,
          `"-"`,
          `"${act.status}"`,
          `"${act.responsable || ''}"`,
          `"${act.echeance || ''}"`,
          `"${p.indicateurs.map((k) => k.intitule).join(' | ').replace(/"/g, '""')}"`,
          `"${p.sourcesVerification.map((s) => s.intitule).join(' | ').replace(/"/g, '""')}"`,
        ]);
      }
    });
  });

  const csvContent = '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  link.setAttribute('href', url);
  link.setAttribute('download', `Grille_Projets_VieScolaire_${dateStr}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/**
 * Generates and downloads a self-contained offline HTML file that works without internet.
 */
export function exportStandaloneHTML(projets: Project[], pointsEtape: PointEtape[]) {
  const serializedProjects = JSON.stringify(projets);
  const serializedPoints = JSON.stringify(pointsEtape);
  const dateStr = new Date().toLocaleDateString('fr-FR');

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lycée La Clairefontaine — Suivi Vie Scolaire (Hors Ligne)</title>
  <style>
    :root {
      --primary: #0F2C59;
      --primary-light: #1E3E62;
      --amber: #D97706;
      --amber-light: #FEF3C7;
      --emerald: #059669;
      --emerald-light: #D1FAE5;
      --slate-50: #F8FAFC;
      --slate-100: #F1F5F9;
      --slate-200: #E2E8F0;
      --slate-700: #334155;
      --slate-900: #0F172A;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { background: var(--slate-100); color: var(--slate-900); padding-bottom: 40px; line-height: 1.5; }
    header { background: linear-gradient(135deg, #0F2C59, #1E3E62); color: white; padding: 18px 24px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .header-inner { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .badge { background: #D97706; color: white; padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; text-transform: uppercase; }
    .container { max-width: 1200px; margin: 24px auto; padding: 0 16px; }
    .summary-card { background: white; border-radius: 12px; padding: 18px; border: 1px solid var(--slate-200); margin-bottom: 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
    .stat-box { border-left: 3px solid var(--primary); padding-left: 12px; }
    .stat-label { font-size: 11px; color: var(--slate-700); text-transform: uppercase; font-weight: 600; }
    .stat-value { font-size: 22px; font-weight: 800; color: var(--primary); }
    .project-card { background: white; border-radius: 12px; border: 1px solid var(--slate-200); margin-bottom: 16px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .project-header { background: #FAFBFD; padding: 14px 18px; border-bottom: 1px solid var(--slate-200); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }
    .project-body { padding: 16px 18px; }
    .progress-bar { width: 100%; height: 8px; background: var(--slate-200); border-radius: 99px; overflow: hidden; margin: 8px 0; }
    .progress-fill { height: 100%; background: var(--emerald); transition: width 0.3s ease; }
    .activity-item { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border-radius: 8px; margin-bottom: 6px; background: var(--slate-50); border: 1px solid var(--slate-200); }
    .subactivity-item { margin-left: 20px; padding: 6px 10px; font-size: 12px; display: flex; align-items: center; justify-content: space-between; background: white; border-left: 2px solid #D97706; margin-bottom: 4px; border-radius: 4px; }
    .status-badge { padding: 2px 8px; border-radius: 99px; font-size: 10px; font-weight: 700; cursor: pointer; user-select: none; }
    .status-realisee { background: var(--emerald-light); color: var(--emerald); }
    .status-en_cours { background: var(--amber-light); color: var(--amber); }
    .status-non_commencee { background: #F1F5F9; color: #64748B; }
    .btn { background: var(--primary); color: white; border: none; padding: 8px 14px; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 12px; }
    .btn:hover { background: var(--primary-light); }
  </style>
</head>
<body>
  <header>
    <div class="header-inner">
      <div class="brand">
        <div>
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
            <span class="badge">Version Hors Ligne Autonome</span>
            <span style="font-size:12px; opacity:0.9;">Lycée Français La Clairefontaine — Fort-Dauphin</span>
          </div>
          <h1 style="font-size:18px; font-weight:800;">Suivi de Progression — Vie Scolaire (2026-2027)</h1>
        </div>
      </div>
      <div>
        <button class="btn" onclick="window.print()">Imprimer la Fiche</button>
      </div>
    </div>
  </header>

  <div class="container">
    <div class="summary-card">
      <div class="stat-box">
        <div class="stat-label">Projets Actifs</div>
        <div class="stat-value" id="totalProjets">0</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Taux Global d'Avancement</div>
        <div class="stat-value" id="tauxGlobal" style="color:var(--emerald);">0%</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Activités Réalisées</div>
        <div class="stat-value" id="activitesRealisees">0 / 0</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Dernière Sauvegarde</div>
        <div class="stat-value" style="font-size:14px; padding-top:4px;">${dateStr}</div>
      </div>
    </div>

    <div id="projectsList"></div>
  </div>

  <script>
    let projects = ${serializedProjects};
    
    // Load local overrides if modified offline
    try {
      const local = localStorage.getItem('vs_standalone_projects');
      if (local) projects = JSON.parse(local);
    } catch(e){}

    function saveState() {
      try { localStorage.setItem('vs_standalone_projects', JSON.stringify(projects)); } catch(e){}
      render();
    }

    function toggleStatus(projIndex, actIndex, subIndex = null) {
      const order = ['non_commencee', 'en_cours', 'realisee'];
      if (subIndex !== null) {
        const sub = projects[projIndex].activites[actIndex].sousActivites[subIndex];
        const next = order[(order.indexOf(sub.status) + 1) % order.length];
        sub.status = next;
      } else {
        const act = projects[projIndex].activites[actIndex];
        const next = order[(order.indexOf(act.status) + 1) % order.length];
        act.status = next;
      }
      saveState();
    }

    function render() {
      let totalActs = 0, realizedActs = 0;
      const list = document.getElementById('projectsList');
      list.innerHTML = '';

      document.getElementById('totalProjets').textContent = projects.length;

      projects.forEach((proj, pIdx) => {
        let pTotal = proj.activites.length;
        let pDone = 0;

        proj.activites.forEach(a => {
          totalActs++;
          if (a.sousActivites && a.sousActivites.length > 0) {
            const subDone = a.sousActivites.filter(s => s.status === 'realisee').length;
            if (subDone === a.sousActivites.length) { pDone++; realizedActs++; }
            else if (a.status === 'realisee') { pDone++; realizedActs++; }
          } else if (a.status === 'realisee') {
            pDone++; realizedActs++;
          }
        });

        const rate = pTotal > 0 ? Math.round((pDone / pTotal) * 100) : 0;

        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = \`
          <div class="project-header">
            <div>
              <span style="font-size:10px; font-weight:bold; color:#64748B; text-transform:uppercase;">\${proj.discipline} • \${proj.parcours}</span>
              <h3 style="font-size:15px; font-weight:800; color:#0F2C59;">\${proj.intitule}</h3>
              <span style="font-size:11px; color:#475569;">Pilote: <strong>\${proj.pilote}</strong> | \${proj.calendrier}</span>
            </div>
            <div style="text-align:right;">
              <span style="font-weight:800; font-size:16px; color:\${rate === 100 ? '#059669' : '#0F2C59'};">\${rate}%</span>
              <div style="font-size:10px; color:#64748B;">\${pDone}/\${pTotal} activités</div>
            </div>
          </div>
          <div class="project-body">
            <div class="progress-bar"><div class="progress-fill" style="width:\${rate}%;"></div></div>
            <div style="margin-top:12px;">
              \${proj.activites.map((act, aIdx) => \`
                <div class="activity-item">
                  <span style="font-size:12px; font-weight:600;">\${act.titre}</span>
                  <span class="status-badge status-\${act.status}" onclick="toggleStatus(\${pIdx}, \${aIdx})">
                    \${act.status === 'realisee' ? '✓ Réalisée' : act.status === 'en_cours' ? 'En cours' : 'Non commencée'}
                  </span>
                </div>
                \${(act.sousActivites || []).map((sub, sIdx) => \`
                  <div class="subactivity-item">
                    <span>↳ \${sub.titre} <small style="color:#64748B;">(\${sub.responsable || 'Pilote'})</small></span>
                    <span class="status-badge status-\${sub.status}" onclick="toggleStatus(\${pIdx}, \${aIdx}, \${sIdx})">
                      \${sub.status === 'realisee' ? '✓ Terminée' : sub.status === 'en_cours' ? 'En cours' : 'À faire'}
                    </span>
                  </div>
                \`).join('')}
              \`).join('')}
            </div>
          </div>
        \`;
        list.appendChild(card);
      });

      const globalRate = totalActs > 0 ? Math.round((realizedActs / totalActs) * 100) : 0;
      document.getElementById('tauxGlobal').textContent = globalRate + '%';
      document.getElementById('activitesRealisees').textContent = realizedActs + ' / ' + totalActs;
    }

    render();
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const d = new Date().toISOString().slice(0, 10);
  link.setAttribute('href', url);
  link.setAttribute('download', `Suivi_VieScolaire_LaClairefontaine_HorsLigne_${d}.html`);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export const OfflineStorageService = {
  exportFullBackupJSON: exportStateToJSON,
  importBackupJSON: importBackupJSON,
  exportToCSV: exportProjectsToCSV,
  exportStandaloneHTML: exportStandaloneHTML,
};
