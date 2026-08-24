import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  LayoutGrid, 
  Table as TableIcon, 
  Plus, 
  SlidersHorizontal,
  X,
  Sparkles
} from 'lucide-react';
import { Project, FilterState } from '../types';
import { ProjectCard } from './ProjectCard';
import { ProjectMatrixTable } from './ProjectMatrixTable';

interface ProjectListProps {
  projects: Project[];
  onUpdateProject: (updatedProject: Project) => void;
  onDeleteProject: (projectId: string) => void;
  onEditProject: (project: Project) => void;
  onOpenNewProjectModal: () => void;
  selectedProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  onUpdateProject,
  onDeleteProject,
  onEditProject,
  onOpenNewProjectModal,
  selectedProjectId,
  onSelectProject,
}) => {
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedNiveau: 'all',
    selectedParcours: 'all',
    selectedPeriode: 'all',
    selectedStatus: 'all',
    selectedPilote: 'all',
  });

  // Extract unique filter options
  const uniqueNiveaux = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.niveaux.forEach((n) => set.add(n)));
    return Array.from(set);
  }, [projects]);

  const uniqueParcours = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => set.add(p.parcours));
    return Array.from(set);
  }, [projects]);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      // Search
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = p.intitule.toLowerCase().includes(q);
        const matchesPilote = p.pilote.toLowerCase().includes(q);
        const matchesDiscipline = p.discipline.toLowerCase().includes(q);
        const matchesObjectives = p.objectifsGeneraux.some((obj) => obj.toLowerCase().includes(q)) ||
                                  p.objectifsSpecifiques.some((obj) => obj.toLowerCase().includes(q));
        const matchesActivities = p.activites.some((a) => a.titre.toLowerCase().includes(q));
        if (!matchesTitle && !matchesPilote && !matchesDiscipline && !matchesObjectives && !matchesActivities) {
          return false;
        }
      }

      // Niveau
      if (filters.selectedNiveau !== 'all' && !p.niveaux.includes(filters.selectedNiveau)) {
        return false;
      }

      // Parcours
      if (filters.selectedParcours !== 'all' && p.parcours !== filters.selectedParcours) {
        return false;
      }

      return true;
    });
  }, [projects, filters]);

  const resetFilters = () => {
    setFilters({
      searchQuery: '',
      selectedNiveau: 'all',
      selectedParcours: 'all',
      selectedPeriode: 'all',
      selectedStatus: 'all',
      selectedPilote: 'all',
    });
  };

  const hasActiveFilters = 
    filters.searchQuery !== '' || 
    filters.selectedNiveau !== 'all' || 
    filters.selectedParcours !== 'all';

  return (
    <div className="space-y-6">
      {/* 1. Filter Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher un projet, un objectif, une activité ou un pilote..."
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all"
            />
            {filters.searchQuery && (
              <button
                onClick={() => setFilters({ ...filters, searchQuery: '' })}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* View Switcher & Add Button */}
          <div className="flex items-center space-x-2 shrink-0">
            <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                onClick={() => setViewMode('cards')}
                className={`p-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'cards' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Vue Cartes Détaillées"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'table' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Vue Matrice Tableau"
              >
                <TableIcon className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={onOpenNewProjectModal}
              className="inline-flex items-center px-3 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-2xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Nouveau Projet
            </button>
          </div>
        </div>

        {/* Dropdown Filters */}
        <div className="flex items-center flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-500 font-medium flex items-center mr-1">
            <Filter className="w-3.5 h-3.5 mr-1" />
            Filtres :
          </span>

          {/* Filter by Niveau */}
          <select
            value={filters.selectedNiveau}
            onChange={(e) => setFilters({ ...filters, selectedNiveau: e.target.value })}
            className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-slate-300 cursor-pointer"
          >
            <option value="all">Tous les Niveaux ({projects.length})</option>
            {uniqueNiveaux.map((niv) => (
              <option key={niv} value={niv}>
                {niv}
              </option>
            ))}
          </select>

          {/* Filter by Parcours */}
          <select
            value={filters.selectedParcours}
            onChange={(e) => setFilters({ ...filters, selectedParcours: e.target.value })}
            className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-slate-300 cursor-pointer"
          >
            <option value="all">Tous les Parcours Éducatifs</option>
            {uniqueParcours.map((parc) => (
              <option key={parc} value={parc}>
                {parc}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-rose-600 hover:text-rose-800 ml-auto transition-colors cursor-pointer"
            >
              Effacer les filtres ({filteredProjects.length}/{projects.length})
            </button>
          )}
        </div>
      </div>

      {/* 2. Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span className="font-semibold text-slate-700">
          Affichage de {filteredProjects.length} projet(s) sur {projects.length}
        </span>
        <span>
          Discipline : <strong>VIE SCOLAIRE</strong> (Rentrée 2026-2027)
        </span>
      </div>

      {/* 3. Render Projects (Cards vs Table) */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-3">
          <p className="text-slate-500 text-sm">
            Aucun projet ne correspond à vos critères de recherche.
          </p>
          <button
            onClick={resetFilters}
            className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-200 cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : viewMode === 'table' ? (
        <ProjectMatrixTable
          projects={filteredProjects}
          onSelectProject={(id) => onSelectProject(id)}
          onEditProject={onEditProject}
        />
      ) : (
        <div className="space-y-4">
          {filteredProjects.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              onUpdateProject={onUpdateProject}
              onDeleteProject={onDeleteProject}
              onEditProject={onEditProject}
            />
          ))}
        </div>
      )}
    </div>
  );
};
