import React, { useState } from 'react';
import { 
  CalendarClock, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  ArrowRight, 
  FileText, 
  Plus, 
  CheckSquare, 
  AlertTriangle,
  Pin
} from 'lucide-react';
import { PointEtape, Project } from '../types';

interface TimelineViewProps {
  pointsEtape: PointEtape[];
  projects: Project[];
  onUpdatePointEtape: (updated: PointEtape) => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  pointsEtape,
  projects,
  onUpdatePointEtape,
}) => {
  const [selectedEtape, setSelectedEtape] = useState<string>(pointsEtape[0]?.id || 'pe-rentree');
  const [noteEdit, setNoteEdit] = useState<string>('');

  // Key Milestones from projects
  const timelineMilestones = [
    {
      date: 'Lundi 06 juillet 2026',
      title: 'JOUR 1 — Cadrage & Validation du Dossier de Rentrée',
      projet: 'Synthèse Générale',
      type: 'Cadrage Institutionnel',
      status: 'valide',
      details: 'Validation des 10 projets disciplinaires Vie Scolaire, allocation des moyens et fixation des indicateurs SMART.'
    },
    {
      date: 'Vendredi 11 septembre 2026',
      title: 'Journée d’accueil et d’intégration 6ème',
      projet: 'Accueil 6ème',
      type: 'Action Terrain',
      status: 'valide',
      details: 'Rallye découverte, ateliers de cohésion, questionnaires de satisfaction post-accueil.'
    },
    {
      date: '05 au 10 octobre 2026',
      title: 'Semaine de la Démocratie : Élections des Délégués de classe',
      projet: 'Élections Scolaires',
      type: 'Scrutin Citoyen',
      status: 'en_cours',
      details: 'Vote à bulletin secret dans 100% des divisions Collège et Lycée, rédaction des PV.'
    },
    {
      date: '13 au 16 octobre 2026',
      title: 'Élections CVC, CVL et Éco-délégués',
      projet: 'Démocratie Scolaire',
      type: 'Scrutin Instances',
      status: 'a_venir',
      details: 'Installation des instances participatives de l\'établissement.'
    },
    {
      date: '23 octobre 2026',
      title: 'Point d\'étape Toussaint (Fin Trimestre 1 - Phase 1)',
      projet: 'Gouvernance',
      type: 'Point d\'Étape',
      status: 'en_cours',
      details: 'Bilan de la rentrée 6ème, audit des dossiers EBEP (PAP/PPS), lancement effectif d\'AKANGA et contact anciens élèves ADOS.'
    },
    {
      date: '05, 12 et 18 novembre 2026',
      title: 'Formation des Délégués de classe (3 Sessions)',
      projet: 'Formation Délégués',
      type: 'Formation',
      status: 'a_venir',
      details: 'Modules : Droits & Devoirs, Communication & Conflits, Simulation du Conseil de classe + Quiz de validation.'
    },
    {
      date: 'Décembre 2026',
      title: 'Premiers Conseils de classe T1 & Collecte Vidéos ADOS',
      projet: 'Évaluation & Parcours Avenir',
      type: 'Bilan Trimestriel',
      status: 'a_venir',
      details: 'Évaluation des interventions des délégués, compilation des capsules vidéo d\'orientation.'
    },
    {
      date: '05 février 2027',
      title: 'Point d\'étape Mi-Année (Janvier / Février 2027)',
      projet: 'Gouvernance',
      type: 'Point d\'Étape',
      status: 'a_venir',
      details: 'Bilan intermédiaire : régularité NO STRESS (3 séances/sem), audit propreté MADIO, ajustement de l\'aide aux devoirs.'
    },
    {
      date: 'Mercredi 24 mars 2027',
      title: 'Journée de familiarisation CM2-6ème (Liaison École-Collège)',
      projet: 'Liaison CM2-6ème',
      type: 'Action Terrain',
      status: 'a_venir',
      details: 'Accueil des écoliers du secteur, 8 ateliers pratiques animés par collégiens et enseignants, questionnaire de satisfaction.'
    },
    {
      date: 'Avril 2027',
      title: 'Test final calligraphie AKANGA & Enquête Climat Scolaire NO STRESS',
      projet: 'Évaluation d\'impact',
      type: 'Mesure KPI',
      status: 'a_venir',
      details: 'Évaluation de la vitesse d\'écriture en conditions d\'examen et mesure du bien-être général.'
    },
    {
      date: '25 juin 2027',
      title: 'Point d\'étape Fin d\'Année & Rapport Annuel Global',
      projet: 'Gouvernance',
      type: 'Point d\'Étape',
      status: 'a_venir',
      details: 'Consolidation finale des taux de progression, bilan des vœux d\'orientation T3, validation des sources de vérification.'
    }
  ];

  const handleUpdateStatus = (etape: PointEtape, newStatut: 'a_venir' | 'en_cours' | 'valide') => {
    onUpdatePointEtape({
      ...etape,
      statut: newStatut,
    });
  };

  const handleSaveBilan = (etape: PointEtape) => {
    onUpdatePointEtape({
      ...etape,
      bilanSynthese: noteEdit,
    });
    alert('Bilan enregistré avec succès !');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900 flex items-center">
              <CalendarClock className="w-5 h-5 mr-2 text-indigo-600" />
              Éphéméride & Calendrier des Points d'Étape 2026-2027
            </h2>
            <p className="text-xs text-slate-500 max-w-2xl">
              Chronologie officielle des temps forts, jalons de rentrée, scrutins démocratiques, ateliers pédagogiques et commissions d'arbitrage.
            </p>
          </div>
        </div>
      </div>

      {/* Grid: 4 Official Review Points (Points d'Étape) */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
          Les 4 Points d'Étape Officiels de Concertation
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {pointsEtape.map((pe) => (
            <div
              key={pe.id}
              onClick={() => {
                setSelectedEtape(pe.id);
                setNoteEdit(pe.bilanSynthese || '');
              }}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                selectedEtape === pe.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  selectedEtape === pe.id
                    ? 'bg-white/20 text-amber-300'
                    : 'bg-indigo-50 text-indigo-700'
                }`}>
                  {pe.periode}
                </span>
                <span className={`text-[11px] font-semibold ${
                  pe.statut === 'valide'
                    ? 'text-emerald-400'
                    : pe.statut === 'en_cours'
                    ? 'text-amber-400'
                    : 'text-slate-400'
                }`}>
                  {pe.statut === 'valide' ? '✓ Validé' : pe.statut === 'en_cours' ? 'En cours' : 'À venir'}
                </span>
              </div>
              <h4 className="font-bold text-xs sm:text-sm leading-snug line-clamp-2">
                {pe.titre}
              </h4>
              <p className={`text-xs mt-1 font-medium ${selectedEtape === pe.id ? 'text-slate-300' : 'text-slate-500'}`}>
                📅 {pe.datePrevue}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Point d'Étape Detail Box */}
      {selectedEtape && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          {(() => {
            const current = pointsEtape.find((p) => p.id === selectedEtape) || pointsEtape[0];
            return (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-indigo-600 tracking-wider">
                      Point d'étape : {current.periode}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5">
                      {current.titre}
                    </h3>
                    <p className="text-xs text-slate-500">Date prévisionnelle : {current.datePrevue}</p>
                  </div>

                  {/* Status Toggle */}
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-500 font-medium">Statut :</span>
                    <select
                      value={current.statut}
                      onChange={(e) => handleUpdateStatus(current, e.target.value as any)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 cursor-pointer"
                    >
                      <option value="a_venir">À venir</option>
                      <option value="en_cours">En cours</option>
                      <option value="valide">Validé</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-slate-700">Actions & Cadrages Associés</h4>
                    <ul className="space-y-1 text-xs text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200">
                      {current.actionsAssociees.map((act, i) => (
                        <li key={i} className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-slate-700">Bilan & Synthèse d'Étape</h4>
                    <textarea
                      rows={3}
                      value={noteEdit || current.bilanSynthese || ''}
                      onChange={(e) => setNoteEdit(e.target.value)}
                      placeholder="Saisissez les conclusions et décisions de la commission pour ce point d'étape..."
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-hidden"
                    />
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleSaveBilan(current)}
                        className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 cursor-pointer"
                      >
                        Enregistrer le bilan
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Chronological Timeline Milestone Cards */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
          <Clock className="w-4 h-4 mr-1.5 text-slate-500" />
          Chronologie Complète de l'Année Scolaire 2026-2027
        </h3>

        <div className="relative pl-6 border-l-2 border-slate-200 space-y-6">
          {timelineMilestones.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Dot */}
              <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 bg-white transition-colors ${
                item.status === 'valide'
                  ? 'border-emerald-500 bg-emerald-500'
                  : item.status === 'en_cours'
                  ? 'border-amber-500 bg-amber-500'
                  : 'border-slate-300'
              }`} />

              <div className="bg-slate-50/70 hover:bg-slate-100/70 p-3.5 rounded-xl border border-slate-200 transition-all space-y-1">
                <div className="flex items-center justify-between text-xs flex-wrap gap-1">
                  <span className="font-bold text-slate-900">{item.date}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">
                      {item.type}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-medium">
                      {item.projet}
                    </span>
                  </div>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600">
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
