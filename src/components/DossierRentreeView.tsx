import React, { useState } from 'react';
import { 
  CheckSquare, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle, 
  Save, 
  Printer, 
  FileSpreadsheet, 
  Award,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { QuestionCadrage, Project } from '../types';

interface DossierRentreeViewProps {
  questionsCadrage: QuestionCadrage[];
  projects: Project[];
  onUpdateQuestion: (updated: QuestionCadrage) => void;
  onPrint: () => void;
}

export const DossierRentreeView: React.FC<DossierRentreeViewProps> = ({
  questionsCadrage,
  projects,
  onUpdateQuestion,
  onPrint,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [arbitrageInput, setArbitrageInput] = useState<string>('');

  const validatedCount = questionsCadrage.filter((q) => q.reponseValidee).length;
  const validationPercent = Math.round((validatedCount / questionsCadrage.length) * 100);

  const handleToggleValidation = (question: QuestionCadrage) => {
    onUpdateQuestion({
      ...question,
      reponseValidee: !question.reponseValidee,
    });
  };

  const handleSaveArbitrage = (question: QuestionCadrage) => {
    onUpdateQuestion({
      ...question,
      arbitrage: arbitrageInput,
    });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" />
              Livrable Officiel : Dossier de Rentrée 2026-2027
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Grille de Cadrage & Points à Discuter en Séance
            </h2>
            <p className="text-xs text-slate-500 max-w-3xl">
              Les 10 questions directrices pour arbitrer la pertinence pédagogique, la faisabilité technique et la cohérence institutionnelle des projets de la Vie Scolaire.
            </p>
          </div>

          {/* Validation Score */}
          <div className="bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 flex items-center space-x-3 shrink-0">
            <div className="text-right">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Points Arbitrés</div>
              <div className="text-lg font-black text-slate-900">
                {validatedCount} / {questionsCadrage.length} validés
              </div>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-emerald-500 flex items-center justify-center font-bold text-xs text-emerald-700 bg-emerald-50">
              {validationPercent}%
            </div>
          </div>
        </div>
      </div>

      {/* 2. Official Deliverable Specs Summary Box */}
      <div className="bg-indigo-950 text-white rounded-xl p-5 border border-indigo-900 shadow-xs space-y-2">
        <div className="flex items-center space-x-2">
          <Award className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Livrable Attendu — Rentrée 2026-2027
          </h3>
        </div>
        <p className="text-xs text-indigo-200 leading-relaxed">
          <strong>Dossier de rentrée 2026-2027 complet et cohérent :</strong> éphéméride institutionnel, tableau de bord des indicateurs de performance, analyse des résultats, articulation avec le Plan Avenir, matrice des 10 projets disciplinaires Vie Scolaire et calendrier formalisé des points d'étape.
        </p>
      </div>

      {/* 3. The 10 Questions List */}
      <div className="space-y-3">
        {questionsCadrage.map((q, idx) => (
          <div
            key={q.id}
            className={`p-4 rounded-xl border transition-all ${
              q.reponseValidee
                ? 'bg-white border-slate-200'
                : 'bg-amber-50/40 border-amber-200'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start space-x-3 flex-1 min-w-0">
                <button
                  onClick={() => handleToggleValidation(q)}
                  className="mt-0.5 text-slate-400 hover:text-emerald-600 transition-colors shrink-0 cursor-pointer"
                  title={q.reponseValidee ? 'Marquer comme en cours' : 'Valider ce point'}
                >
                  {q.reponseValidee ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <HelpCircle className="w-5 h-5 text-amber-500" />
                  )}
                </button>

                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center space-x-2 flex-wrap">
                    <span className="text-[11px] font-bold text-slate-400">
                      Question {idx + 1}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      q.reponseValidee
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {q.reponseValidee ? '✓ Arbitré & Validé' : 'À discuter en séance'}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {q.question}
                  </h4>

                  <p className="text-xs text-slate-600">
                    {q.explication}
                  </p>

                  {/* Arbitrage Box */}
                  <div className="mt-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200/80 text-xs">
                    {editingId === q.id ? (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={arbitrageInput}
                          onChange={(e) => setArbitrageInput(e.target.value)}
                          className="w-full text-xs p-2 bg-white border border-slate-300 rounded focus:ring-2 focus:ring-slate-900"
                        />
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => setEditingId(null)}
                            className="px-2 py-1 text-xs text-slate-600 hover:text-slate-800 cursor-pointer"
                          >
                            Annuler
                          </button>
                          <button
                            onClick={() => handleSaveArbitrage(q)}
                            className="px-3 py-1 text-xs font-semibold bg-slate-900 text-white rounded hover:bg-slate-800 cursor-pointer"
                          >
                            Enregistrer l'arbitrage
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-slate-700">
                          <strong className="text-slate-900">Décision & Arbitrage :</strong>{' '}
                          {q.arbitrage}
                        </p>
                        <button
                          onClick={() => {
                            setEditingId(q.id);
                            setArbitrageInput(q.arbitrage);
                          }}
                          className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 shrink-0 cursor-pointer"
                        >
                          Modifier
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
