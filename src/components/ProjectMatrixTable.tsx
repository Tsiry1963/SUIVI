import React from 'react';
import { Project } from '../types';
import { calculateProjectProgress } from '../services/calculations';
import { Edit3, ListTree } from 'lucide-react';

interface ProjectMatrixTableProps {
  projects: Project[];
  onSelectProject: (projectId: string) => void;
  onEditProject: (project: Project) => void;
}

export const ProjectMatrixTable: React.FC<ProjectMatrixTableProps> = ({
  projects,
  onSelectProject,
  onEditProject,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white font-semibold uppercase text-[11px] tracking-wider border-b border-slate-700">
              <th className="py-3 px-3.5">Discipline / Intitulé</th>
              <th className="py-3 px-3">Niveau(x)</th>
              <th className="py-3 px-3 min-w-[220px]">Objectifs Pédagogiques (SMART)</th>
              <th className="py-3 px-3 min-w-[140px]">Calendrier</th>
              <th className="py-3 px-3 min-w-[130px]">Progression (Activités & Sous-tâches)</th>
              <th className="py-3 px-3 min-w-[200px]">Indicateurs KPI & Évaluation</th>
              <th className="py-3 px-3 min-w-[180px]">Ressources & Moyens</th>
              <th className="py-3 px-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {projects.map((proj, idx) => {
              const stats = calculateProjectProgress(proj);
              return (
                <tr 
                  key={proj.id}
                  className={`hover:bg-slate-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}`}
                >
                  {/* Discipline / Title */}
                  <td className="py-3.5 px-3.5 align-top">
                    <span className="text-[10px] font-bold uppercase text-slate-500 block mb-0.5">
                      {proj.discipline}
                    </span>
                    <button
                      onClick={() => onSelectProject(proj.id)}
                      className="font-bold text-slate-900 hover:text-indigo-600 text-left block leading-snug cursor-pointer"
                    >
                      {proj.intitule}
                    </button>
                    <span className="inline-block mt-1 text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-medium">
                      {proj.parcours}
                    </span>
                  </td>

                  {/* Niveaux */}
                  <td className="py-3.5 px-3 align-top font-medium text-slate-700">
                    {proj.niveaux.map((niv) => (
                      <span key={niv} className="inline-block bg-slate-100 px-1.5 py-0.5 rounded text-[10px] mr-1 mb-1 font-semibold text-slate-800">
                        {niv}
                      </span>
                    ))}
                  </td>

                  {/* Objectifs SMART */}
                  <td className="py-3.5 px-3 align-top text-slate-600 space-y-1">
                    <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                      {proj.objectifsSpecifiques.map((smart, i) => (
                        <li key={i} className="line-clamp-2">{smart}</li>
                      ))}
                    </ul>
                  </td>

                  {/* Calendrier */}
                  <td className="py-3.5 px-3 align-top font-medium text-slate-800 text-[11px]">
                    <span className="bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200/60 block mb-1">
                      {proj.calendrier}
                    </span>
                    <span className="text-slate-500 text-[10px]">
                      Pilote : {proj.pilote}
                    </span>
                  </td>

                  {/* Taux de progression & Activités & Sous-activités */}
                  <td className="py-3.5 px-3 align-top">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900">{stats.rate}%</span>
                      <span className="text-[10px] text-slate-500">
                        {stats.realized}/{stats.total} act.
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          stats.rate === 100 ? 'bg-emerald-500' : stats.rate > 0 ? 'bg-indigo-600' : 'bg-slate-300'
                        }`}
                        style={{ width: `${stats.rate}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                      <span>{stats.inProgress} en cours</span>
                      {stats.totalSubActivities > 0 && (
                        <span className="text-indigo-600 font-medium flex items-center">
                          <ListTree className="w-2.5 h-2.5 mr-0.5" />
                          {stats.realizedSubActivities}/{stats.totalSubActivities}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Indicateurs KPI & Modalités */}
                  <td className="py-3.5 px-3 align-top space-y-1 text-[11px] text-slate-600">
                    {proj.indicateurs.map((kpi) => (
                      <div key={kpi.id} className="border-b border-slate-100 pb-1 last:border-0">
                        <span className="font-semibold text-slate-800">• {kpi.intitule}</span>
                        <span className="text-[10px] text-slate-500 block">Cible : {kpi.cible}</span>
                      </div>
                    ))}
                  </td>

                  {/* Ressources & Moyens */}
                  <td className="py-3.5 px-3 align-top text-[11px] text-slate-600 space-y-1">
                    <p><strong>Matériel :</strong> {proj.moyensMateriels.join(', ')}</p>
                    <p><strong>Humain :</strong> {proj.moyensHumains.join(', ')}</p>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-2 align-top text-center">
                    <button
                      onClick={() => onEditProject(proj)}
                      className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                      title="Modifier la fiche projet"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
