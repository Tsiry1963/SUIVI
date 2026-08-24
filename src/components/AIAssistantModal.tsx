import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Loader2, 
  FileText, 
  Zap, 
  CheckCircle2, 
  Copy, 
  BookOpen 
} from 'lucide-react';
import { Project, PointEtape } from '../types';
import { askPedagogicalAI } from '../services/aiService';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  pointsEtape: PointEtape[];
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  projects,
  pointsEtape,
}) => {
  const [prompt, setPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleGenerate = async (customPrompt?: string, type: 'bilan' | 'smart_kpi' | 'activities' | 'arbitrage' = 'bilan') => {
    const finalPrompt = customPrompt || prompt;
    if (!finalPrompt.trim()) return;

    setLoading(true);
    setResponse(null);

    const contextData = {
      projects,
      pointsEtape,
    };

    const res = await askPedagogicalAI(finalPrompt, contextData, type);
    if (res.success) {
      setResponse(res.content);
    } else {
      setResponse(`⚠️ ${res.error || 'Erreur lors de la génération.'}`);
    }
    setLoading(false);
  };

  const handleCopy = () => {
    if (!response) return;
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickPrompts = [
    {
      title: 'Synthèse Bilan pour Commission',
      text: 'Rédige une synthèse officielle pour la commission de rentrée du 06 juillet 2026 en mettant en valeur les 10 projets et les indicateurs SMART de la Vie Scolaire.',
      type: 'bilan' as const,
    },
    {
      title: 'Audit des Indicateurs SMART',
      text: 'Analyse les indicateurs des projets AKANGA, MADIO, NO STRESS et ADOS RESPONSABLES et propose des pistes d\'amélioration pour mesurer l\'impact réel sur le climat scolaire.',
      type: 'smart_kpi' as const,
    },
    {
      title: 'Recommandations Point d\'étape Toussaint',
      text: 'Quels sont les points de vigilance prioritaires pour le point d\'étape de Toussaint (intégration 6ème, élections délégués et prise en charge EBEP) ?',
      type: 'arbitrage' as const,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full flex flex-col shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-violet-50/60">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-violet-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Conseiller Pédagogique & Synthèse IA
              </h3>
              <p className="text-xs text-slate-500">
                Expertise Vie Scolaire, formulation SMART et préparation des bilans de rentrée
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1 text-xs sm:text-sm">
          {/* Quick Prompts */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Suggestions d'analyses rapides :
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {quickPrompts.map((qp, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setPrompt(qp.text);
                    handleGenerate(qp.text, qp.type);
                  }}
                  className="p-2.5 text-left bg-slate-50 hover:bg-violet-50/80 hover:border-violet-200 border border-slate-200 rounded-xl transition-all text-xs space-y-1 cursor-pointer"
                >
                  <p className="font-bold text-slate-800">{qp.title}</p>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{qp.text}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Input */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Posez votre question ou demandez une note de synthèse :
            </label>
            <div className="flex space-x-2">
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Rédige une note de cadrage pour l'aide aux devoirs et la prise en charge des EBEP..."
                className="flex-1 p-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-slate-900 focus:outline-hidden"
              />
              <button
                onClick={() => handleGenerate(prompt, 'bilan')}
                disabled={loading || !prompt.trim()}
                className="px-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center justify-center shrink-0 cursor-pointer"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Response Box */}
          {response && (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 pt-3">
              <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
                <span className="text-xs font-bold text-indigo-900 flex items-center">
                  <Sparkles className="w-3.5 h-3.5 mr-1 text-violet-600" />
                  Résultat de l'analyse :
                </span>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center text-xs text-slate-600 hover:text-slate-900 font-semibold cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 mr-1" />
                  {copied ? 'Copié !' : 'Copier'}
                </button>
              </div>
              <div className="prose prose-sm max-w-none text-slate-800 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                {response}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
