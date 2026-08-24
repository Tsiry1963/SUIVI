import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Circle, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  Trash2, 
  Edit3, 
  FileText, 
  Users, 
  Box, 
  Zap, 
  CheckSquare, 
  Calendar,
  RotateCcw,
  CornerDownRight,
  Save,
  X,
  ListTree,
  Sliders
} from 'lucide-react';
import { Project, Activity, ActivityStatus, SubActivity, KPIIndicator, VerificationSource } from '../types';
import { calculateProjectProgress, calculateActivityProgress, getStatusLabel } from '../services/calculations';

interface ProjectCardProps {
  project: Project;
  onUpdateProject: (updatedProject: Project) => void;
  onDeleteProject: (projectId: string) => void;
  onEditProject: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onUpdateProject,
  onDeleteProject,
  onEditProject,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [newActivityTitle, setNewActivityTitle] = useState<string>('');
  const [isAddingActivity, setIsAddingActivity] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'activites' | 'objectifs' | 'indicateurs' | 'moyens'>('activites');

  // Sub-activity add/edit states
  const [addingSubActivityForId, setAddingSubActivityForId] = useState<string | null>(null);
  const [newSubActivityTitle, setNewSubActivityTitle] = useState<string>('');
  const [editingActivityId, setEditingActivityId] = useState<string | null>(null);
  const [editActivityForm, setEditActivityForm] = useState<{
    titre: string;
    description: string;
    responsable: string;
    echeance: string;
    periode: string;
    status: ActivityStatus;
  }>({
    titre: '',
    description: '',
    responsable: '',
    echeance: '',
    periode: '',
    status: 'non_demarree',
  });

  // Editing sub-activity inline
  const [editingSubActivityId, setEditingSubActivityId] = useState<string | null>(null);
  const [editSubActivityTitle, setEditSubActivityTitle] = useState<string>('');

  const stats = calculateProjectProgress(project);

  // Toggle activity status
  const handleToggleActivityStatus = (activityId: string, newStatus: ActivityStatus) => {
    const updatedActivities = project.activites.map((act) => {
      if (act.id === activityId) {
        // If marking activity as realized, optionally mark all sub-activities as realized
        const updatedSubs = act.sousActivites?.map((sub) => ({
          ...sub,
          status: newStatus === 'realisee' ? ('realisee' as ActivityStatus) : sub.status,
          dateRealisation: newStatus === 'realisee' ? new Date().toISOString().slice(0, 10) : undefined,
        }));

        return {
          ...act,
          status: newStatus,
          dateRealisation: newStatus === 'realisee' ? new Date().toISOString().slice(0, 10) : undefined,
          sousActivites: updatedSubs,
        };
      }
      return act;
    });

    onUpdateProject({
      ...project,
      activites: updatedActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });
  };

  // Reset an activity and all its sub-activities to "non_demarree"
  const handleResetActivity = (activityId: string) => {
    const updatedActivities = project.activites.map((act) => {
      if (act.id === activityId) {
        const resetSubs = act.sousActivites?.map((sub) => ({
          ...sub,
          status: 'non_demarree' as ActivityStatus,
          dateRealisation: undefined,
        }));

        return {
          ...act,
          status: 'non_demarree' as ActivityStatus,
          dateRealisation: undefined,
          sousActivites: resetSubs,
        };
      }
      return act;
    });

    onUpdateProject({
      ...project,
      activites: updatedActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });
  };

  // Reset entire project activities to "non_demarree"
  const handleResetProjectActivities = () => {
    if (!window.confirm(`Réinitialiser toutes les activités et sous-activités du projet "${project.intitule}" au statut "Non démarrée" ?`)) {
      return;
    }

    const resetActivities: Activity[] = project.activites.map((act) => ({
      ...act,
      status: 'non_demarree' as ActivityStatus,
      dateRealisation: undefined,
      sousActivites: act.sousActivites?.map((sub) => ({
        ...sub,
        status: 'non_demarree' as ActivityStatus,
        dateRealisation: undefined,
      })),
    }));

    onUpdateProject({
      ...project,
      activites: resetActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });
  };

  // Start editing an activity
  const handleStartEditActivity = (act: Activity) => {
    setEditingActivityId(act.id);
    setEditActivityForm({
      titre: act.titre,
      description: act.description || '',
      responsable: act.responsable || project.pilote,
      echeance: act.echeance || '',
      periode: act.periode || project.periodeLabel,
      status: act.status,
    });
  };

  // Save edited activity
  const handleSaveEditActivity = (activityId: string) => {
    if (!editActivityForm.titre.trim()) return;

    const updatedActivities = project.activites.map((act) => {
      if (act.id === activityId) {
        return {
          ...act,
          titre: editActivityForm.titre.trim(),
          description: editActivityForm.description.trim() || undefined,
          responsable: editActivityForm.responsable.trim() || undefined,
          echeance: editActivityForm.echeance.trim() || undefined,
          periode: editActivityForm.periode.trim() || undefined,
          status: editActivityForm.status,
        };
      }
      return act;
    });

    onUpdateProject({
      ...project,
      activites: updatedActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });

    setEditingActivityId(null);
  };

  // Add a new activity to the project
  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivityTitle.trim()) return;

    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      titre: newActivityTitle.trim(),
      status: 'non_demarree',
      responsable: project.pilote,
      periode: project.periodeLabel,
      echeance: 'À définir',
      sousActivites: [],
    };

    onUpdateProject({
      ...project,
      activites: [...project.activites, newActivity],
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });

    setNewActivityTitle('');
    setIsAddingActivity(false);
  };

  // Delete activity
  const handleDeleteActivity = (activityId: string) => {
    if (!window.confirm('Supprimer cette activité ?')) return;
    const updatedActivities = project.activites.filter((a) => a.id !== activityId);
    onUpdateProject({
      ...project,
      activites: updatedActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });
  };

  // --- Sub-activities (Sous-activités) management ---

  // Add a sub-activity to an activity
  const handleAddSubActivity = (activityId: string) => {
    if (!newSubActivityTitle.trim()) return;

    const newSub: SubActivity = {
      id: `sub-${Date.now()}`,
      titre: newSubActivityTitle.trim(),
      status: 'non_demarree',
      responsable: project.pilote,
    };

    const updatedActivities = project.activites.map((act) => {
      if (act.id === activityId) {
        const subs = act.sousActivites || [];
        return {
          ...act,
          sousActivites: [...subs, newSub],
        };
      }
      return act;
    });

    onUpdateProject({
      ...project,
      activites: updatedActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });

    setNewSubActivityTitle('');
    setAddingSubActivityForId(null);
  };

  // Toggle sub-activity status
  const handleToggleSubActivityStatus = (
    activityId: string,
    subActivityId: string,
    newStatus: ActivityStatus
  ) => {
    const updatedActivities = project.activites.map((act) => {
      if (act.id === activityId) {
        const subs = (act.sousActivites || []).map((sub) => {
          if (sub.id === subActivityId) {
            return {
              ...sub,
              status: newStatus,
              dateRealisation: newStatus === 'realisee' ? new Date().toISOString().slice(0, 10) : undefined,
            };
          }
          return sub;
        });

        // Automatically assess parent activity status if all sub-activities completed
        const allSubsRealized = subs.length > 0 && subs.every((s) => s.status === 'realisee');
        const anySubInProgress = subs.some((s) => s.status === 'en_cours' || s.status === 'realisee');

        let actStatus = act.status;
        if (allSubsRealized) {
          actStatus = 'realisee';
        } else if (act.status === 'realisee' && !allSubsRealized) {
          actStatus = 'en_cours';
        } else if (anySubInProgress && act.status === 'non_demarree') {
          actStatus = 'en_cours';
        }

        return {
          ...act,
          status: actStatus,
          sousActivites: subs,
        };
      }
      return act;
    });

    onUpdateProject({
      ...project,
      activites: updatedActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });
  };

  // Delete sub-activity
  const handleDeleteSubActivity = (activityId: string, subActivityId: string) => {
    const updatedActivities = project.activites.map((act) => {
      if (act.id === activityId) {
        return {
          ...act,
          sousActivites: (act.sousActivites || []).filter((s) => s.id !== subActivityId),
        };
      }
      return act;
    });

    onUpdateProject({
      ...project,
      activites: updatedActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });
  };

  // Save edited sub-activity
  const handleSaveEditSubActivity = (activityId: string, subActivityId: string) => {
    if (!editSubActivityTitle.trim()) return;

    const updatedActivities = project.activites.map((act) => {
      if (act.id === activityId) {
        return {
          ...act,
          sousActivites: (act.sousActivites || []).map((s) => {
            if (s.id === subActivityId) {
              return {
                ...s,
                titre: editSubActivityTitle.trim(),
              };
            }
            return s;
          }),
        };
      }
      return act;
    });

    onUpdateProject({
      ...project,
      activites: updatedActivities,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });

    setEditingSubActivityId(null);
    setEditSubActivityTitle('');
  };

  // Toggle Verification Source availability
  const handleToggleSourceAvailability = (sourceId: string) => {
    const updatedSources = project.sourcesVerification.map((src) => {
      if (src.id === sourceId) {
        return {
          ...src,
          disponible: !src.disponible,
          dateVerification: !src.disponible ? new Date().toISOString().slice(0, 10) : undefined,
        };
      }
      return src;
    });

    onUpdateProject({
      ...project,
      sourcesVerification: updatedSources,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });
  };

  // Toggle KPI Achieved
  const handleToggleKPIAchieved = (kpiId: string) => {
    const updatedKPIs = project.indicateurs.map((kpi) => {
      if (kpi.id === kpiId) {
        return {
          ...kpi,
          atteint: !kpi.atteint,
        };
      }
      return kpi;
    });

    onUpdateProject({
      ...project,
      indicateurs: updatedKPIs,
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs transition-all overflow-hidden">
      {/* 1. Card Header */}
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/40">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded">
                {project.discipline}
              </span>
              {project.niveaux.map((niv) => (
                <span key={niv} className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {niv}
                </span>
              ))}
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                {project.parcours}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              {project.intitule}
            </h3>

            <div className="flex items-center space-x-4 text-xs text-slate-500 flex-wrap gap-y-1 pt-0.5">
              <span className="flex items-center">
                <Users className="w-3.5 h-3.5 mr-1 text-slate-400" />
                <strong>Pilote :</strong>&nbsp;{project.pilote}
              </span>
              <span>•</span>
              <span className="flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                {project.calendrier}
              </span>
              {stats.totalSubActivities > 0 && (
                <>
                  <span>•</span>
                  <span className="flex items-center text-indigo-600 font-medium">
                    <ListTree className="w-3.5 h-3.5 mr-1" />
                    {stats.realizedSubActivities}/{stats.totalSubActivities} sous-activités
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right: Progress Rate Box */}
          <div className="flex items-center space-x-3 shrink-0">
            <div className="bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs text-right min-w-[135px]">
              <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                Taux de progression
              </div>
              <div className="flex items-baseline justify-end space-x-1.5">
                <span className={`text-xl font-black ${
                  stats.rate === 100 ? 'text-emerald-600' : stats.rate > 0 ? 'text-indigo-600' : 'text-slate-700'
                }`}>
                  {stats.rate}%
                </span>
                <span className="text-[11px] text-slate-500 font-medium">
                  ({stats.realized}/{stats.total} act.)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    stats.rate === 100 ? 'bg-emerald-500' : 'bg-indigo-600'
                  }`}
                  style={{ width: `${stats.rate}%` }}
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-1">
              <button
                onClick={handleResetProjectActivities}
                className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                title="Réinitialiser toutes les activités de ce projet à Non démarrée"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => onEditProject(project)}
                className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                title="Modifier la fiche projet complète"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                title={isExpanded ? 'Réduire' : 'Déplier'}
              >
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Card Content (when expanded) */}
      {isExpanded && (
        <div className="p-4 sm:p-5 space-y-5">
          {/* Sub Navigation Bar */}
          <div className="flex space-x-2 border-b border-slate-100 pb-2 overflow-x-auto">
            <button
              onClick={() => setActiveSubTab('activites')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeSubTab === 'activites'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Activités & Sous-tâches ({project.activites.length})</span>
            </button>
            <button
              onClick={() => setActiveSubTab('objectifs')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeSubTab === 'objectifs'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Objectifs & SMART</span>
            </button>
            <button
              onClick={() => setActiveSubTab('indicateurs')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeSubTab === 'indicateurs'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>KPI & Sources ({project.sourcesVerification.length})</span>
            </button>
            <button
              onClick={() => setActiveSubTab('moyens')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeSubTab === 'moyens'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>Moyens & Équipe</span>
            </button>
          </div>

          {/* Sub Tab 1: Activités (Tracking Engine with Editing & Sub-activities) */}
          {activeSubTab === 'activites' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">
                  Activités planifiées ({stats.realized} terminées sur {stats.total})
                </span>
                <div className="flex items-center space-x-2">
                  <span className="italic text-[11px]">
                    Actions : Éditer, Réinitialiser, ou Ajouter des sous-activités
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {project.activites.map((act) => {
                  const statusInfo = getStatusLabel(act.status);
                  const subStats = calculateActivityProgress(act);
                  const isEditingThis = editingActivityId === act.id;

                  return (
                    <div
                      key={act.id}
                      className={`p-3.5 rounded-xl border transition-all ${
                        act.status === 'realisee'
                          ? 'bg-emerald-50/30 border-emerald-200'
                          : act.status === 'en_cours'
                          ? 'bg-blue-50/30 border-blue-200'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* If in edit mode */}
                      {isEditingThis ? (
                        <div className="space-y-3 bg-white p-3 rounded-lg border border-indigo-200 shadow-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-indigo-900 flex items-center">
                              <Edit3 className="w-3.5 h-3.5 mr-1" /> Modifier l'activité
                            </span>
                            <button
                              onClick={() => setEditingActivityId(null)}
                              className="text-slate-400 hover:text-slate-600 cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Intitulé de l'activité *
                            </label>
                            <input
                              type="text"
                              value={editActivityForm.titre}
                              onChange={(e) => setEditActivityForm({ ...editActivityForm, titre: e.target.value })}
                              className="w-full text-xs px-2.5 py-1.5 border border-slate-300 rounded focus:ring-1 focus:ring-slate-900 focus:outline-hidden"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Description détaillée
                            </label>
                            <textarea
                              rows={2}
                              value={editActivityForm.description}
                              onChange={(e) => setEditActivityForm({ ...editActivityForm, description: e.target.value })}
                              className="w-full text-xs px-2.5 py-1.5 border border-slate-300 rounded focus:ring-1 focus:ring-slate-900 focus:outline-hidden"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Responsable
                              </label>
                              <input
                                type="text"
                                value={editActivityForm.responsable}
                                onChange={(e) => setEditActivityForm({ ...editActivityForm, responsable: e.target.value })}
                                className="w-full text-xs px-2 py-1 border border-slate-300 rounded"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Échéance
                              </label>
                              <input
                                type="text"
                                value={editActivityForm.echeance}
                                onChange={(e) => setEditActivityForm({ ...editActivityForm, echeance: e.target.value })}
                                className="w-full text-xs px-2 py-1 border border-slate-300 rounded"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Statut
                              </label>
                              <select
                                value={editActivityForm.status}
                                onChange={(e) => setEditActivityForm({ ...editActivityForm, status: e.target.value as ActivityStatus })}
                                className="w-full text-xs px-2 py-1 border border-slate-300 rounded"
                              >
                                <option value="non_demarree">Non démarrée</option>
                                <option value="en_cours">En cours</option>
                                <option value="realisee">Réalisée</option>
                                <option value="bloquee">Bloquée / En retard</option>
                              </select>
                            </div>
                          </div>

                          <div className="flex justify-end space-x-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setEditingActivityId(null)}
                              className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-800 cursor-pointer"
                            >
                              Annuler
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveEditActivity(act.id)}
                              className="inline-flex items-center px-3 py-1 text-xs font-semibold bg-indigo-600 text-white rounded hover:bg-indigo-700 cursor-pointer"
                            >
                              <Save className="w-3.5 h-3.5 mr-1" />
                              Enregistrer
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Normal Activity Row */
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          {/* Left: Checkbox + Title + Description */}
                          <div className="flex items-start space-x-3 flex-1 min-w-0">
                            <button
                              onClick={() =>
                                handleToggleActivityStatus(
                                  act.id,
                                  act.status === 'realisee' ? 'non_demarree' : 'realisee'
                                )
                              }
                              className="mt-0.5 text-slate-400 hover:text-emerald-600 transition-colors shrink-0 cursor-pointer"
                              title={act.status === 'realisee' ? 'Marquer comme non réalisée' : 'Marquer comme réalisée'}
                            >
                              {act.status === 'realisee' ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                              ) : act.status === 'en_cours' ? (
                                <Clock className="w-5 h-5 text-blue-600" />
                              ) : act.status === 'bloquee' ? (
                                <AlertCircle className="w-5 h-5 text-rose-500" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-300" />
                              )}
                            </button>

                            <div className="space-y-1 flex-1 min-w-0">
                              <div className="flex items-center space-x-2 flex-wrap">
                                <p className={`text-xs sm:text-sm font-semibold leading-snug ${
                                  act.status === 'realisee' ? 'text-slate-800 line-through opacity-85' : 'text-slate-900'
                                }`}>
                                  {act.titre}
                                </p>
                                {subStats.totalSub > 0 && (
                                  <span className="text-[10px] px-1.5 py-0.2 rounded font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                                    {subStats.realizedSub}/{subStats.totalSub} sous-tâches
                                  </span>
                                )}
                              </div>

                              {act.description && (
                                <p className="text-xs text-slate-500 line-clamp-2">
                                  {act.description}
                                </p>
                              )}

                              <div className="flex items-center space-x-3 text-[11px] text-slate-400 pt-0.5 flex-wrap">
                                {act.echeance && <span>📅 Échéance : {act.echeance}</span>}
                                {act.periode && <span>• Période : {act.periode}</span>}
                                {act.responsable && <span>• Resp : {act.responsable}</span>}
                              </div>
                            </div>
                          </div>

                          {/* Right: Actions (Status selector, Edit, Reset, Add Sub, Delete) */}
                          <div className="flex items-center space-x-1.5 shrink-0 self-end sm:self-start">
                            <select
                              value={act.status}
                              onChange={(e) => handleToggleActivityStatus(act.id, e.target.value as ActivityStatus)}
                              className={`text-xs font-semibold rounded-lg px-2.5 py-1 border transition-colors cursor-pointer ${statusInfo.bg}`}
                            >
                              <option value="non_demarree">Non démarrée</option>
                              <option value="en_cours">En cours</option>
                              <option value="realisee">Réalisée</option>
                              <option value="bloquee">Bloquée / Retard</option>
                            </select>

                            {/* Reset Button */}
                            <button
                              onClick={() => handleResetActivity(act.id)}
                              className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded transition-colors cursor-pointer"
                              title="Réinitialiser cette activité et ses sous-tâches"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>

                            {/* Edit Button */}
                            <button
                              onClick={() => handleStartEditActivity(act)}
                              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors cursor-pointer"
                              title="Éditer l'activité"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>

                            {/* Add Sub-activity Button */}
                            <button
                              onClick={() => {
                                setAddingSubActivityForId(act.id);
                                setNewSubActivityTitle('');
                              }}
                              className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors cursor-pointer"
                              title="Ajouter une sous-activité"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete Button */}
                            <button
                              onClick={() => handleDeleteActivity(act.id)}
                              className="p-1.5 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                              title="Supprimer cette activité"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* --- Sub-activities (Sous-activités) List --- */}
                      {act.sousActivites && act.sousActivites.length > 0 && (
                        <div className="mt-3 pl-4 sm:pl-7 border-l-2 border-indigo-100 space-y-1.5">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center">
                            <CornerDownRight className="w-3 h-3 mr-1 text-indigo-400" />
                            Sous-activités ({act.sousActivites.filter((s) => s.status === 'realisee').length}/{act.sousActivites.length})
                          </div>

                          {act.sousActivites.map((sub) => {
                            const isEditingThisSub = editingSubActivityId === sub.id;

                            return (
                              <div
                                key={sub.id}
                                className={`p-2 rounded-lg text-xs flex items-center justify-between gap-2 border transition-all ${
                                  sub.status === 'realisee'
                                    ? 'bg-emerald-50/50 border-emerald-100 text-slate-700'
                                    : sub.status === 'en_cours'
                                    ? 'bg-blue-50/50 border-blue-100 text-slate-900'
                                    : 'bg-slate-50 border-slate-200 text-slate-700'
                                }`}
                              >
                                {isEditingThisSub ? (
                                  <div className="flex items-center space-x-2 flex-1">
                                    <input
                                      type="text"
                                      value={editSubActivityTitle}
                                      onChange={(e) => setEditSubActivityTitle(e.target.value)}
                                      className="flex-1 text-xs px-2 py-1 bg-white border border-slate-300 rounded"
                                      autoFocus
                                    />
                                    <button
                                      onClick={() => handleSaveEditSubActivity(act.id, sub.id)}
                                      className="px-2 py-1 bg-indigo-600 text-white rounded text-[11px] font-semibold cursor-pointer"
                                    >
                                      OK
                                    </button>
                                    <button
                                      onClick={() => setEditingSubActivityId(null)}
                                      className="px-2 py-1 text-slate-500 text-[11px] cursor-pointer"
                                    >
                                      Annuler
                                    </button>
                                  </div>
                                ) : (
                                  <>
                                    <div className="flex items-center space-x-2 flex-1 min-w-0">
                                      <button
                                        onClick={() =>
                                          handleToggleSubActivityStatus(
                                            act.id,
                                            sub.id,
                                            sub.status === 'realisee' ? 'non_demarree' : 'realisee'
                                          )
                                        }
                                        className="text-slate-400 hover:text-emerald-600 transition-colors shrink-0 cursor-pointer"
                                        title={sub.status === 'realisee' ? 'Marquer non fait' : 'Marquer comme fait'}
                                      >
                                        {sub.status === 'realisee' ? (
                                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                        ) : sub.status === 'en_cours' ? (
                                          <Clock className="w-4 h-4 text-blue-500" />
                                        ) : (
                                          <Circle className="w-4 h-4 text-slate-300" />
                                        )}
                                      </button>

                                      <span className={`text-xs ${sub.status === 'realisee' ? 'line-through opacity-75' : 'font-medium'}`}>
                                        {sub.titre}
                                      </span>

                                      {sub.echeance && (
                                        <span className="text-[10px] text-slate-400">({sub.echeance})</span>
                                      )}
                                    </div>

                                    <div className="flex items-center space-x-1 shrink-0">
                                      <select
                                        value={sub.status}
                                        onChange={(e) =>
                                          handleToggleSubActivityStatus(
                                            act.id,
                                            sub.id,
                                            e.target.value as ActivityStatus
                                          )
                                        }
                                        className="text-[10px] font-medium bg-white rounded px-1.5 py-0.5 border border-slate-200 cursor-pointer"
                                      >
                                        <option value="non_demarree">Non démarrée</option>
                                        <option value="en_cours">En cours</option>
                                        <option value="realisee">Réalisée</option>
                                        <option value="bloquee">Bloquée</option>
                                      </select>

                                      <button
                                        onClick={() => {
                                          setEditingSubActivityId(sub.id);
                                          setEditSubActivityTitle(sub.titre);
                                        }}
                                        className="p-1 text-slate-300 hover:text-indigo-600 rounded transition-colors cursor-pointer"
                                        title="Modifier cette sous-activité"
                                      >
                                        <Edit3 className="w-3 h-3" />
                                      </button>

                                      <button
                                        onClick={() => handleDeleteSubActivity(act.id, sub.id)}
                                        className="p-1 text-slate-300 hover:text-rose-600 rounded transition-colors cursor-pointer"
                                        title="Supprimer cette sous-activité"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                      </button>
                                    </div>
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Add sub-activity inline input form */}
                      {addingSubActivityForId === act.id && (
                        <div className="mt-2.5 pl-4 sm:pl-7 flex items-center space-x-2">
                          <input
                            type="text"
                            placeholder="Intitulé de la sous-activité..."
                            value={newSubActivityTitle}
                            onChange={(e) => setNewSubActivityTitle(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddSubActivity(act.id);
                              }
                            }}
                            className="flex-1 text-xs px-2.5 py-1 bg-white border border-indigo-200 rounded focus:ring-1 focus:ring-slate-900 focus:outline-hidden"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={() => handleAddSubActivity(act.id)}
                            className="px-2.5 py-1 text-xs font-semibold bg-slate-900 text-white rounded hover:bg-slate-800 cursor-pointer"
                          >
                            Ajouter
                          </button>
                          <button
                            type="button"
                            onClick={() => setAddingSubActivityForId(null)}
                            className="px-2 py-1 text-xs text-slate-500 hover:text-slate-700 cursor-pointer"
                          >
                            Annuler
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add Main Activity Button / Form */}
              {isAddingActivity ? (
                <form onSubmit={handleAddActivity} className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                  <input
                    type="text"
                    placeholder="Intitulé de la nouvelle activité principale..."
                    value={newActivityTitle}
                    onChange={(e) => setNewActivityTitle(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3 py-1.5 bg-white border border-slate-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-slate-900"
                    autoFocus
                  />
                  <div className="flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingActivity(false)}
                      className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-800 cursor-pointer"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1 text-xs font-semibold bg-slate-900 text-white rounded-md hover:bg-slate-800 cursor-pointer"
                    >
                      Ajouter l'activité
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex items-center space-x-3 pt-1">
                  <button
                    onClick={() => setIsAddingActivity(true)}
                    className="inline-flex items-center text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    Ajouter une activité au projet
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Sub Tab 2: Objectifs (Généraux & SMART) */}
          {activeSubTab === 'objectifs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Objectifs Généraux */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                  <FileText className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                  Objectifs Généraux
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {project.objectifsGeneraux.map((obj, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Objectifs Pédagogiques SMART */}
              <div className="bg-indigo-50/40 p-4 rounded-xl border border-indigo-100 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center">
                  <Zap className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
                  Objectifs Pédagogiques SMART
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {project.objectifsSpecifiques.map((smart, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-indigo-600 font-bold">✓</span>
                      <span className="font-medium text-slate-900">{smart}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Sub Tab 3: KPI & Sources de vérification */}
          {activeSubTab === 'indicateurs' && (
            <div className="space-y-4">
              {/* KPIs */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Indicateurs de Performance (KPI) & Modalités d'Évaluation
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.indicateurs.map((kpi) => (
                    <div key={kpi.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-bold text-slate-900">{kpi.intitule}</p>
                        <button
                          onClick={() => handleToggleKPIAchieved(kpi.id)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer ${
                            kpi.atteint
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {kpi.atteint ? '✓ Cible Atteinte' : 'En cours'}
                        </button>
                      </div>
                      <p className="text-xs text-slate-600">
                        <strong>Cible :</strong> {kpi.cible}
                      </p>
                      {kpi.valeurActuelle && (
                        <p className="text-xs text-indigo-700">
                          <strong>Constat actuel :</strong> {kpi.valeurActuelle}
                        </p>
                      )}
                      <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
                        <em>Évaluation :</em> {kpi.modaliteEvaluation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sources de vérification */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Sources et Preuves de Vérification
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {project.sourcesVerification.map((src) => (
                    <div
                      key={src.id}
                      onClick={() => handleToggleSourceAvailability(src.id)}
                      className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-all ${
                        src.disponible
                          ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {src.type}
                        </span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          src.disponible ? 'bg-emerald-200 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {src.disponible ? 'Validé / Dispo' : 'À collecter'}
                        </span>
                      </div>
                      <p className="font-semibold text-slate-800 leading-snug">{src.intitule}</p>
                      {src.responsable && (
                        <p className="text-[10px] text-slate-500 mt-1">Resp: {src.responsable}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Sub Tab 4: Moyens & Équipe */}
          {activeSubTab === 'moyens' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Moyens Matériels */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                  <Box className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                  Ressources & Moyens Matériels
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {project.moyensMateriels.map((mat, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-slate-400">•</span>
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Moyens Humains & Équipe */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                  <Users className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                  Ressources & Équipe Humaine
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {project.moyensHumains.map((hum, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-indigo-600">✓</span>
                      <span>{hum}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
