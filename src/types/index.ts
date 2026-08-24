export type ActivityStatus = 'non_demarree' | 'en_cours' | 'realisee' | 'bloquee';

export interface SubActivity {
  id: string;
  titre: string;
  status: ActivityStatus;
  responsable?: string;
  echeance?: string;
  remarque?: string;
  dateRealisation?: string;
}

export interface Activity {
  id: string;
  titre: string;
  description?: string;
  status: ActivityStatus;
  responsable?: string;
  echeance?: string;
  periode?: string;
  poids?: number; // Poids pour le calcul pondéré si nécessaire (défaut 1)
  dateRealisation?: string;
  remarque?: string;
  sousActivites?: SubActivity[];
}

export interface KPIIndicator {
  id: string;
  intitule: string;
  cible: string;
  valeurActuelle?: string;
  unite?: string;
  atteint?: boolean;
  modaliteEvaluation: string;
}

export interface VerificationSource {
  id: string;
  intitule: string;
  type: 'document' | 'enquete' | 'pv' | 'photo' | 'cahier' | 'autre';
  disponible: boolean;
  dateVerification?: string;
  responsable?: string;
  lienOuReference?: string;
}

export type EducationalParcours = 
  | 'Parcours Citoyen'
  | 'Parcours Santé'
  | 'Parcours Avenir'
  | 'PEAC'
  | 'Climat & Cadre de Vie'
  | 'Inclusion Scolaire'
  | 'Méthodologie & Réussite';

export interface Project {
  id: string;
  discipline: string; // 'VIE SCOLAIRE'
  intitule: string;
  niveaux: string[]; // ['Collège'], ['Lycée'], ['6ème'], ['CM2', '6ème']
  parcours: EducationalParcours;
  objectifsGeneraux: string[];
  objectifsSpecifiques: string[]; // SMART
  calendrier: string;
  periodeLabel: string;
  pilote: string;
  equipeImpliquee: string[];
  moyensMateriels: string[];
  moyensHumains: string[];
  activites: Activity[];
  indicateurs: KPIIndicator[];
  sourcesVerification: VerificationSource[];
  tauxProgressionPersonnalise?: number; // Si recalculé ou forcé
  remarquesArbitrage?: string;
  statutGlobal?: 'en_cours' | 'termine' | 'en_retard' | 'a_venir';
  dateCreation: string;
  dateDerniereMaj: string;
}

export interface PointEtape {
  id: string;
  titre: string;
  datePrevue: string;
  periode: 'Rentrée' | 'Toussaint' | 'Mi-année' | 'Fin d\'année' | 'Ponctuel';
  description: string;
  statut: 'a_venir' | 'en_cours' | 'valide';
  actionsAssociees: string[];
  bilanSynthese?: string;
}

export interface QuestionCadrage {
  id: string;
  question: string;
  explication: string;
  reponseValidee: boolean;
  arbitrage: string;
  responsableValidation: string;
}

export interface FilterState {
  searchQuery: string;
  selectedNiveau: string;
  selectedParcours: string;
  selectedPeriode: string;
  selectedStatus: string;
  selectedPilote: string;
}

export interface AppState {
  projets: Project[];
  pointsEtape: PointEtape[];
  questionsCadrage: QuestionCadrage[];
  selectedProjectId: string | null;
  activeTab: 'dashboard' | 'projets' | 'ephemeride' | 'analyse_graphique';
  isGoogleSheetsConnected: boolean;
  sheetsSpreadsheetId?: string;
  sheetsSpreadsheetUrl?: string;
  isOffline: boolean;
}
