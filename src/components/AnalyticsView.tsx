import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { Project } from '../types';
import { ProgressSummary, calculateProjectProgress } from '../services/calculations';
import { BarChart3, PieChart as PieIcon, CheckCircle2, TrendingUp } from 'lucide-react';

interface AnalyticsViewProps {
  projects: Project[];
  summary: ProgressSummary;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ projects, summary }) => {
  // Data for Project Progression Bar Chart
  const projectProgressionData = projects.map((p) => {
    const stats = calculateProjectProgress(p);
    return {
      name: p.intitule.split('—')[0].trim().slice(0, 18),
      fullName: p.intitule,
      taux: stats.rate,
      realisees: stats.realized,
      totales: stats.total,
    };
  });

  // Data for Status Pie Chart
  const statusPieData = [
    { name: 'Réalisées', value: summary.realizedActivities, color: '#10b981' },
    { name: 'En cours', value: summary.inProgressActivities, color: '#3b82f6' },
    { name: 'Non démarrées', value: summary.notStartedActivities, color: '#94a3b8' },
    { name: 'Bloquées / Retard', value: summary.blockedActivities, color: '#f43f5e' },
  ].filter((item) => item.value > 0);

  // Data for Parcours Distribution
  const parcoursMap = new Map<string, { total: number; realized: number }>();
  projects.forEach((p) => {
    const stats = calculateProjectProgress(p);
    const existing = parcoursMap.get(p.parcours) || { total: 0, realized: 0 };
    parcoursMap.set(p.parcours, {
      total: existing.total + stats.total,
      realized: existing.realized + stats.realized,
    });
  });

  const parcoursData = Array.from(parcoursMap.entries()).map(([name, data]) => ({
    name: name.replace('Parcours ', ''),
    fullName: name,
    total: data.total,
    realisees: data.realized,
    taux: data.total > 0 ? Math.round((data.realized / data.total) * 100) : 0,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <h2 className="text-lg font-bold text-slate-900 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-indigo-600" />
          Tableaux d'Analyse Graphique & Indicateurs de Performance
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Visualisation synthétique des taux de réalisation par projet, par statut d'activité et par parcours éducatif.
        </p>
      </div>

      {/* Grid: 2 Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Progression by Project */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Taux de Progression par Projet (%)
            </h3>
            <span className="text-xs text-slate-500 font-medium">{projects.length} projet(s)</span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectProgressionData} margin={{ top: 10, right: 10, left: -20, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  angle={-35} 
                  textAnchor="end" 
                  tick={{ fontSize: 10, fill: '#64748b' }} 
                  interval={0}
                />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} unit="%" />
                <Tooltip
                  formatter={(value: any, name: any, item: any) => [
                    `${value}% (${item.payload.realisees}/${item.payload.totales} act.)`,
                    'Progression'
                  ]}
                  labelFormatter={(label, items) => items[0]?.payload.fullName || label}
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="taux" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Activity Status Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Répartition des {summary.totalActivities} Activités par Statut
            </h3>
            <span className="text-xs text-emerald-600 font-bold">
              {summary.globalProgressRate}% Réalisées
            </span>
          </div>

          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {statusPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any, name: any) => [`${val} activité(s)`, name]}
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Chart 3: Parcours Breakdown */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
          Progression par Parcours Éducatif & Domaines
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {parcoursData.map((parc) => (
            <div key={parc.name} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900 truncate" title={parc.fullName}>
                  {parc.fullName}
                </span>
                <span className="font-black text-indigo-600">{parc.taux}%</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 rounded-full" 
                  style={{ width: `${parc.taux}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500">
                {parc.realisees} terminée(s) sur {parc.total} activités
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
