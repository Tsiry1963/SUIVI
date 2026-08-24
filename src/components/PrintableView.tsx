import React from 'react';
import { Project, PointEtape, QuestionCadrage } from '../types';
import { calculateGlobalSummary, calculateProjectProgress } from '../services/calculations';
import { X, Printer } from 'lucide-react';
import { SchoolLogo } from './SchoolLogo';

interface PrintableViewProps {
  projects: Project[];
  pointsEtape: PointEtape[];
  questionsCadrage?: QuestionCadrage[];
  onClose: () => void;
}

export const PrintableView: React.FC<PrintableViewProps> = ({
  projects,
  pointsEtape,
  onClose,
}) => {
  const summary = calculateGlobalSummary(projects);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto p-4 sm:p-8">
      {/* Control bar (hidden during print) */}
      <div className="max-w-5xl mx-auto flex items-center justify-between mb-8 pb-4 border-b border-slate-200 print:hidden">
        <div className="flex items-center space-x-3">
          <SchoolLogo size="sm" />
          <div>
            <span className="font-bold text-slate-900 block text-sm">Aperçu du Dossier de Rentrée Imprimable</span>
            <span className="text-[11px] text-slate-500">Lycée Français La Clairefontaine — Fort-Dauphin • Vie Scolaire 2026-2027</span>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4 mr-1.5" />
            Lancer l'impression / Enregistrer en PDF
          </button>
          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-800 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Printable Sheet */}
      <div className="max-w-5xl mx-auto text-slate-900 space-y-6 font-sans">
        {/* Document Header */}
        <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <SchoolLogo size="lg" />
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-slate-500 block">
                Lycée Français La Clairefontaine — Fort-Dauphin
              </span>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 mt-0.5">
                DOSSIER DE RENTRÉE — VIE SCOLAIRE
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                JOUR 1 — Lundi 06 juillet 2026 : Projets disciplinaires, indicateurs SMART et synthèse générale
              </p>
            </div>
          </div>
          <div className="text-right text-xs shrink-0">
            <div className="font-bold text-slate-900">Commission Pédagogique</div>
            <div className="text-slate-500">Validation : 06/07/2026</div>
            <div className="mt-1 font-black text-indigo-700 text-sm">Taux global : {summary.globalProgressRate}%</div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-300 text-xs space-y-2">
          <h2 className="font-bold text-slate-900 uppercase tracking-wide">
            1. Synthèse de Pilotage & Taux de Réalisation
          </h2>
          <div className="grid grid-cols-4 gap-4 pt-1">
            <div>
              <span className="text-slate-500 block">Projets Enregistrés :</span>
              <strong className="text-sm">{summary.totalProjects} projets</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Activités & Sous-tâches :</span>
              <strong className="text-sm">{summary.totalActivities} act. / {summary.totalSubActivities} sous-tâches</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Activités Réalisées :</span>
              <strong className="text-sm text-emerald-700">{summary.realizedActivities} ({summary.globalProgressRate}%)</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Sources Vérifiées :</span>
              <strong className="text-sm">{summary.availableVerificationSources} / {summary.totalVerificationSources} ({summary.verificationRate}%)</strong>
            </div>
          </div>
        </div>

        {/* Projects Matrix */}
        <div className="space-y-3">
          <h2 className="font-bold text-slate-900 uppercase text-xs tracking-wide">
            2. Grille Détaillée des Projets Disciplinaires & Sous-Activités
          </h2>

          <div className="divide-y divide-slate-300 border border-slate-300 rounded-lg overflow-hidden text-xs">
            {projects.map((p, idx) => {
              const stats = calculateProjectProgress(p);
              return (
                <div key={p.id} className="p-3.5 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-slate-500 text-[10px]">#{idx + 1} — {p.discipline}</span>
                      <h3 className="text-sm font-bold text-slate-900">{p.intitule}</h3>
                      <div className="text-[11px] text-slate-600 space-x-2">
                        <span><strong>Niveaux :</strong> {p.niveaux.join(', ')}</span>
                        <span>|</span>
                        <span><strong>Parcours :</strong> {p.parcours}</span>
                        <span>|</span>
                        <span><strong>Pilote :</strong> {p.pilote}</span>
                        <span>|</span>
                        <span><strong>Calendrier :</strong> {p.calendrier}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-bold text-slate-900 bg-slate-100 px-2 py-1 rounded">
                        Taux : {stats.rate}% ({stats.realized}/{stats.total})
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[11px] bg-slate-50/70 p-2 rounded">
                    <div>
                      <strong className="text-slate-800">Objectifs SMART :</strong>
                      <ul className="list-disc list-inside text-slate-600">
                        {p.objectifsSpecifiques.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <strong className="text-slate-800">Indicateurs KPI & Évaluation :</strong>
                      <ul className="list-disc list-inside text-slate-600">
                        {p.indicateurs.map((k, i) => (
                          <li key={i}>{k.intitule} (Cible : {k.cible})</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Activities breakdown in printable view */}
                  <div className="text-[10px] text-slate-600 pt-1">
                    <strong className="text-slate-700">Activités clés : </strong>
                    {p.activites.map((a, aIdx) => (
                      <span key={a.id} className="mr-2">
                        [{a.status === 'realisee' ? '✓' : '○'} {a.titre}]
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Signatures */}
        <div className="pt-8 grid grid-cols-3 gap-8 text-center text-xs">
          <div className="border-t border-slate-400 pt-2">
            <span className="font-bold">Le Conseiller Principal d'Éducation</span>
          </div>
          <div className="border-t border-slate-400 pt-2">
            <span className="font-bold">Le Coordonnateur Pédagogique</span>
          </div>
          <div className="border-t border-slate-400 pt-2">
            <span className="font-bold">Le Chef d'Établissement</span>
          </div>
        </div>
      </div>
    </div>
  );
};
