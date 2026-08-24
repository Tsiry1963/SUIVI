import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  CircleDot, 
  Award, 
  FileCheck, 
  TrendingUp, 
  HelpCircle,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Target
} from 'lucide-react';
import { Project } from '../types';
import { ProgressSummary, calculateProjectProgress } from '../services/calculations';

interface DashboardStatsProps {
  summary: ProgressSummary;
  projects: Project[];
  onSelectProject: (projectId: string) => void;
  onNavigateToTab: (tab: 'projets' | 'ephemeride' | 'analyse_graphique') => void;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  summary,
  projects,
  onSelectProject,
  onNavigateToTab
}) => {
  return (
    <div className="space-y-6">
      {/* 1. Official Header Banner & Mathematical Formula Box */}
      <div className="bg-gradient-to-br from-[#0F2C59] via-[#1E3E62] to-[#0B192C] text-white rounded-2xl p-5 sm:p-6 shadow-md border border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-bold border border-amber-400/30">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>LYCÉE LA CLAIREFONTAINE — SUIVI OFFICIEL 2026-2027</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Synthèse Générale & Taux de Progression Réel
            </h2>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              Calculé rigoureusement selon la formule officielle : <span className="font-bold text-amber-300">Nombre d'activités réalisées ÷ Nombre d'activités totales</span>.
              Chaque projet intègre ses objectifs généraux et SMART, ses KPI cibles et ses sources de vérification.
            </p>
          </div>

          {/* Formula Callout Pill */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/20 flex flex-col items-center justify-center shrink-0 min-w-[280px]">
            <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider mb-1 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-1 text-amber-400" />
              Taux de Progression Global
            </div>
            <div className="flex items-baseline space-x-2 my-1">
              <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                {summary.globalProgressRate}%
              </span>
              <span className="text-xs text-slate-300 font-medium">
                ({summary.realizedActivities} / {summary.totalActivities} act.)
              </span>
            </div>
            {/* Progression bar */}
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden mt-2">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 transition-all duration-500 rounded-full"
                style={{ width: `${summary.globalProgressRate}%` }}
              />
            </div>
            <div className="text-[10px] text-slate-300 mt-2 text-center font-medium">
              {summary.inProgressActivities} activité(s) en cours ({summary.adjustedProgressRate}% pondéré)
            </div>
          </div>
        </div>
      </div>

      {/* 2. Four Key Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Projects Total */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs hover:border-[#0F2C59]/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Projets Vie Scolaire</span>
            <span className="w-8 h-8 rounded-lg bg-[#0F2C59]/10 text-[#0F2C59] flex items-center justify-center">
              <Target className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-2xl font-black text-[#0F2C59]">{summary.totalProjects}</span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              ≥ 3 requis (Conforme)
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Tous niveaux (Collège, Lycée, 6ème, CM2)
          </p>
        </div>

        {/* Card 2: Activities Breakdown */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs hover:border-emerald-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Activités Réalisées</span>
            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-2xl font-black text-emerald-600">{summary.realizedActivities}</span>
            <span className="text-xs text-slate-500 font-medium">sur {summary.totalActivities} au total</span>
          </div>
          <div className="mt-1 flex items-center space-x-3 text-[11px] text-slate-500">
            <span className="text-blue-700 font-bold">{summary.inProgressActivities} en cours</span>
            <span>•</span>
            <span className="text-slate-400">{summary.notStartedActivities} à venir</span>
          </div>
        </div>

        {/* Card 3: Sources de vérification */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Sources de Vérification</span>
            <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <FileCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-2xl font-black text-[#0F2C59]">{summary.verificationRate}%</span>
            <span className="text-xs text-slate-500 font-medium">
              ({summary.availableVerificationSources}/{summary.totalVerificationSources} validées)
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            PV, cahiers, enquêtes & registres
          </p>
        </div>

        {/* Card 4: Indicateurs SMART / KPI */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs hover:border-violet-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Indicateurs de Performance</span>
            <span className="w-8 h-8 rounded-lg bg-amber-100/70 text-amber-800 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-2xl font-black text-[#0F2C59]">{summary.totalKPIs}</span>
            <span className="text-xs text-slate-500 font-medium">KPIs mesurés</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {summary.achievedKPIs} cible(s) d'étape déjà atteinte(s)
          </p>
        </div>
      </div>

      {/* 3. Projects Table Quick Progress View */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/50">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Progression Détaillée des Projets Vie Scolaire
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Classement par taux d'avancement selon le nombre d'activités terminées
            </p>
          </div>
          <button
            onClick={() => onNavigateToTab('projets')}
            className="inline-flex items-center text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
          >
            Consulter la grille complète avec activités
            <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>

        <div className="divide-y divide-slate-100 overflow-x-auto">
          {projects.map((proj) => {
            const stats = calculateProjectProgress(proj);
            return (
              <div 
                key={proj.id}
                className="p-4 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                {/* Left: Project title & details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                    <button
                      onClick={() => onSelectProject(proj.id)}
                      className="text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors text-left truncate cursor-pointer"
                    >
                      {proj.intitule}
                    </button>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700">
                      {proj.niveaux.join(', ')}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-50 text-indigo-700">
                      {proj.parcours}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500 flex items-center space-x-4 flex-wrap">
                    <span><strong>Pilote :</strong> {proj.pilote}</span>
                    <span>•</span>
                    <span><strong>Calendrier :</strong> {proj.calendrier}</span>
                    <span>•</span>
                    <span><strong>KPI :</strong> {proj.indicateurs.length} indicateur(s)</span>
                  </div>
                </div>

                {/* Right: Progress bar & rate */}
                <div className="w-full md:w-64 shrink-0 flex items-center space-x-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-600 font-medium">
                        {stats.realized}/{stats.total} activités
                      </span>
                      <span className="font-bold text-slate-900">
                        {stats.rate}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          stats.rate === 100
                            ? 'bg-emerald-500'
                            : stats.rate > 0
                            ? 'bg-indigo-600'
                            : 'bg-slate-300'
                        }`}
                        style={{ width: `${stats.rate}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectProject(proj.id)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                    title="Voir et gérer les activités"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Quick Links Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-start space-x-3.5">
          <TrendingUp className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-amber-900">
              Analyses Graphiques & Répartition
            </h4>
            <p className="text-xs text-amber-800">
              Visualisez la répartition des activités par statut, l'avancement par parcours éducatif et la comparaison détaillée des indicateurs.
            </p>
            <button
              onClick={() => onNavigateToTab('analyse_graphique')}
              className="inline-flex items-center text-xs font-bold text-amber-900 hover:underline pt-1 cursor-pointer"
            >
              Consulter les graphiques d'analyse →
            </button>
          </div>
        </div>

        <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 flex items-start space-x-3.5">
          <Clock className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-indigo-900">
              Éphéméride & Points d'étape 2026-2027
            </h4>
            <p className="text-xs text-indigo-800">
              Jalons officiels : Accueil 6ème (11/09/26), Élections (05-16/10/26), Formation délégués (nov 26), Liaison CM2 (24/03/27), Bilan Toussaint / Mi-année.
            </p>
            <button
              onClick={() => onNavigateToTab('ephemeride')}
              className="inline-flex items-center text-xs font-bold text-indigo-900 hover:underline pt-1 cursor-pointer"
            >
              Voir le calendrier chronologique complet →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
