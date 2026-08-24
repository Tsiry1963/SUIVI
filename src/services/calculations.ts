import { Project, Activity, SubActivity, ActivityStatus } from '../types';

export interface ProgressSummary {
  totalProjects: number;
  totalActivities: number;
  realizedActivities: number;
  inProgressActivities: number;
  notStartedActivities: number;
  blockedActivities: number;
  totalSubActivities: number;
  realizedSubActivities: number;
  globalProgressRate: number; // Pure: (realizedActivities / totalActivities) * 100
  adjustedProgressRate: number; // Includes partial in-progress
  totalKPIs: number;
  achievedKPIs: number;
  totalVerificationSources: number;
  availableVerificationSources: number;
  verificationRate: number;
}

/**
 * Calculates progress for an individual activity including its sub-activities if any.
 */
export function calculateActivityProgress(activity: Activity): {
  totalSub: number;
  realizedSub: number;
  inProgressSub: number;
  rate: number;
  effectiveStatus: ActivityStatus;
} {
  const subActivities = activity.sousActivites || [];
  const totalSub = subActivities.length;

  if (totalSub === 0) {
    return {
      totalSub: 0,
      realizedSub: 0,
      inProgressSub: 0,
      rate: activity.status === 'realisee' ? 100 : activity.status === 'en_cours' ? 50 : 0,
      effectiveStatus: activity.status,
    };
  }

  const realizedSub = subActivities.filter(s => s.status === 'realisee').length;
  const inProgressSub = subActivities.filter(s => s.status === 'en_cours').length;
  const blockedSub = subActivities.filter(s => s.status === 'bloquee').length;

  const rate = Math.round((realizedSub / totalSub) * 100);

  let effectiveStatus: ActivityStatus = activity.status;
  if (realizedSub === totalSub && totalSub > 0) {
    effectiveStatus = 'realisee';
  } else if (blockedSub > 0 && activity.status !== 'realisee') {
    effectiveStatus = 'bloquee';
  } else if ((realizedSub > 0 || inProgressSub > 0) && activity.status !== 'realisee') {
    effectiveStatus = 'en_cours';
  }

  return {
    totalSub,
    realizedSub,
    inProgressSub,
    rate,
    effectiveStatus,
  };
}

/**
 * Calculates progress for an entire project.
 * Following user mandate: Taux de progression = (activités réalisées / activités totales) * 100
 */
export function calculateProjectProgress(project: Project, countPartialInProgress = false): {
  total: number;
  realized: number;
  inProgress: number;
  notStarted: number;
  blocked: number;
  totalSubActivities: number;
  realizedSubActivities: number;
  rate: number;
} {
  const total = project.activites.length;
  let totalSubActivities = 0;
  let realizedSubActivities = 0;

  project.activites.forEach(act => {
    if (act.sousActivites && act.sousActivites.length > 0) {
      totalSubActivities += act.sousActivites.length;
      realizedSubActivities += act.sousActivites.filter(s => s.status === 'realisee').length;
    }
  });

  if (total === 0) {
    return {
      total: 0,
      realized: 0,
      inProgress: 0,
      notStarted: 0,
      blocked: 0,
      totalSubActivities: 0,
      realizedSubActivities: 0,
      rate: 0,
    };
  }

  const realized = project.activites.filter(a => a.status === 'realisee').length;
  const inProgress = project.activites.filter(a => a.status === 'en_cours').length;
  const notStarted = project.activites.filter(a => a.status === 'non_demarree').length;
  const blocked = project.activites.filter(a => a.status === 'bloquee').length;

  let rate = 0;
  if (countPartialInProgress) {
    rate = Math.round(((realized + inProgress * 0.5) / total) * 100);
  } else {
    // User formula: nombre d'activités réalisées / nombre d'activités totales
    rate = Math.round((realized / total) * 100);
  }

  return {
    total,
    realized,
    inProgress,
    notStarted,
    blocked,
    totalSubActivities,
    realizedSubActivities,
    rate: Math.min(100, Math.max(0, rate)),
  };
}

/**
 * Calculates global summary for all projects.
 */
export function calculateGlobalSummary(projects: Project[]): ProgressSummary {
  let totalActivities = 0;
  let realizedActivities = 0;
  let inProgressActivities = 0;
  let notStartedActivities = 0;
  let blockedActivities = 0;
  let totalSubActivities = 0;
  let realizedSubActivities = 0;

  let totalKPIs = 0;
  let achievedKPIs = 0;

  let totalVerificationSources = 0;
  let availableVerificationSources = 0;

  projects.forEach(proj => {
    const stats = calculateProjectProgress(proj, false);
    totalActivities += stats.total;
    realizedActivities += stats.realized;
    inProgressActivities += stats.inProgress;
    notStartedActivities += stats.notStarted;
    blockedActivities += stats.blocked;
    totalSubActivities += stats.totalSubActivities;
    realizedSubActivities += stats.realizedSubActivities;

    proj.indicateurs.forEach(kpi => {
      totalKPIs++;
      if (kpi.atteint) achievedKPIs++;
    });

    proj.sourcesVerification.forEach(src => {
      totalVerificationSources++;
      if (src.disponible) availableVerificationSources++;
    });
  });

  const globalProgressRate = totalActivities > 0 ? Math.round((realizedActivities / totalActivities) * 100) : 0;
  const adjustedProgressRate = totalActivities > 0 
    ? Math.round(((realizedActivities + inProgressActivities * 0.5) / totalActivities) * 100) 
    : 0;

  const verificationRate = totalVerificationSources > 0 
    ? Math.round((availableVerificationSources / totalVerificationSources) * 100) 
    : 0;

  return {
    totalProjects: projects.length,
    totalActivities,
    realizedActivities,
    inProgressActivities,
    notStartedActivities,
    blockedActivities,
    totalSubActivities,
    realizedSubActivities,
    globalProgressRate,
    adjustedProgressRate,
    totalKPIs,
    achievedKPIs,
    totalVerificationSources,
    availableVerificationSources,
    verificationRate,
  };
}

export function getStatusLabel(status: ActivityStatus): { label: string; bg: string; text: string; border: string } {
  switch (status) {
    case 'realisee':
      return { 
        label: 'Réalisée', 
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', 
        text: 'text-emerald-700', 
        border: 'border-emerald-500' 
      };
    case 'en_cours':
      return { 
        label: 'En cours', 
        bg: 'bg-blue-50 text-blue-700 border-blue-200', 
        text: 'text-blue-700', 
        border: 'border-blue-500' 
      };
    case 'bloquee':
      return { 
        label: 'Bloquée / En retard', 
        bg: 'bg-rose-50 text-rose-700 border-rose-200', 
        text: 'text-rose-700', 
        border: 'border-rose-500' 
      };
    case 'non_demarree':
    default:
      return { 
        label: 'Non démarrée', 
        bg: 'bg-slate-100 text-slate-600 border-slate-200', 
        text: 'text-slate-600', 
        border: 'border-slate-300' 
      };
  }
}
