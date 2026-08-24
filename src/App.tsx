/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Project, 
  PointEtape, 
  QuestionCadrage 
} from './types';
import { 
  INITIAL_PROJECTS, 
  INITIAL_POINTS_ETAPE, 
  INITIAL_QUESTIONS_CADRAGE 
} from './data/initialData';
import { 
  calculateGlobalSummary, 
  calculateProjectProgress 
} from './services/calculations';
import { GoogleSheetsService } from './services/googleSheets';
import { OfflineStorageService } from './services/offlineStorage';

import { Header } from './components/Header';
import { NavigationTabs } from './components/NavigationTabs';
import { DashboardStats } from './components/DashboardStats';
import { ProjectList } from './components/ProjectList';
import { TimelineView } from './components/TimelineView';
import { AnalyticsView } from './components/AnalyticsView';

import { ProjectModal } from './components/ProjectModal';
import { GoogleSheetsModal } from './components/GoogleSheetsModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { PrintableView } from './components/PrintableView';

export default function App() {
  // 1. App State & Local Storage Persistence
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem('vs_projects_2026_v2');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Erreur chargement localStorage:', e);
    }
    return INITIAL_PROJECTS;
  });

  const [pointsEtape, setPointsEtape] = useState<PointEtape[]>(() => {
    try {
      const saved = localStorage.getItem('vs_points_etape_2026');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Erreur chargement points etape:', e);
    }
    return INITIAL_POINTS_ETAPE;
  });

  const [questionsCadrage, setQuestionsCadrage] = useState<QuestionCadrage[]>(() => {
    try {
      const saved = localStorage.getItem('vs_questions_cadrage_2026');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Erreur chargement questions cadrage:', e);
    }
    return INITIAL_QUESTIONS_CADRAGE;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'projets' | 'ephemeride' | 'analyse_graphique'>('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Network / Offline status
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Modals state
  const [isProjectModalOpen, setIsProjectModalOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isSheetsModalOpen, setIsSheetsModalOpen] = useState<boolean>(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState<boolean>(false);
  const [isPrintViewOpen, setIsPrintViewOpen] = useState<boolean>(false);
  const [isSheetsConnected, setIsSheetsConnected] = useState<boolean>(false);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('vs_projects_2026_v2', JSON.stringify(projects));
    } catch (e) {
      console.error('Erreur sauvegarde localStorage', e);
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem('vs_points_etape_2026', JSON.stringify(pointsEtape));
    } catch (e) {
      console.error('Erreur sauvegarde points d\'étape', e);
    }
  }, [pointsEtape]);

  useEffect(() => {
    try {
      localStorage.setItem('vs_questions_cadrage_2026', JSON.stringify(questionsCadrage));
    } catch (e) {
      console.error('Erreur sauvegarde questions', e);
    }
  }, [questionsCadrage]);

  // Compute live global metrics
  const summary = calculateGlobalSummary(projects);

  // Project update handler
  const handleUpdateProject = (updatedProject: Project) => {
    const oldProject = projects.find((p) => p.id === updatedProject.id);
    const oldStats = oldProject ? calculateProjectProgress(oldProject) : { rate: 0 };
    const newStats = calculateProjectProgress(updatedProject);

    // Celebrate when a project reaches 100%
    if (newStats.rate === 100 && oldStats.rate < 100) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    setProjects((prev) => prev.map((p) => (p.id === updatedProject.id ? updatedProject : p)));
  };

  const handleSaveProject = (projectToSave: Project) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === projectToSave.id);
      if (exists) {
        return prev.map((p) => (p.id === projectToSave.id ? projectToSave : p));
      }
      return [projectToSave, ...prev];
    });
  };

  const handleDeleteProject = (projectId: string) => {
    if (window.confirm('Êtes-vous certain de vouloir supprimer ce projet ?')) {
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
      if (selectedProjectId === projectId) {
        setSelectedProjectId(null);
      }
    }
  };

  const handleOpenEditProject = (project: Project) => {
    setEditingProject(project);
    setIsProjectModalOpen(true);
  };

  const handleOpenNewProject = () => {
    setEditingProject(null);
    setIsProjectModalOpen(true);
  };

  const handleResetData = () => {
    if (window.confirm('Voulez-vous réinitialiser tous les projets aux données officielles du 06 juillet 2026 (avec sous-activités) ?')) {
      setProjects(INITIAL_PROJECTS);
      setPointsEtape(INITIAL_POINTS_ETAPE);
      setQuestionsCadrage(INITIAL_QUESTIONS_CADRAGE);
      localStorage.removeItem('vs_projects_2026_v2');
      localStorage.removeItem('vs_points_etape_2026');
      localStorage.removeItem('vs_questions_cadrage_2026');
    }
  };

  const handleUpdatePointEtape = (updated: PointEtape) => {
    setPointsEtape((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleUpdateQuestion = (updated: QuestionCadrage) => {
    setQuestionsCadrage((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
  };

  const handleExportCSV = () => {
    GoogleSheetsService.exportToCSV(projects);
  };

  const handleExportJSON = () => {
    OfflineStorageService.exportFullBackupJSON(projects, pointsEtape, questionsCadrage);
  };

  const handleImportJSON = async (file: File) => {
    try {
      const data = await OfflineStorageService.importBackupJSON(file);
      if (data.projects && Array.isArray(data.projects)) {
        setProjects(data.projects);
      }
      if (data.pointsEtape && Array.isArray(data.pointsEtape)) {
        setPointsEtape(data.pointsEtape);
      }
      if (data.questionsCadrage && Array.isArray(data.questionsCadrage)) {
        setQuestionsCadrage(data.questionsCadrage);
      }
      alert('Sauvegarde locale restaurée avec succès !');
    } catch (err: any) {
      alert(`Erreur lors de l'importation : ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <Header
        summary={summary}
        onOpenSheetsModal={() => setIsSheetsModalOpen(true)}
        onExportCSV={handleExportCSV}
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
        onOpenAIModal={() => setIsAIModalOpen(true)}
        onOpenNewProjectModal={handleOpenNewProject}
        onResetData={handleResetData}
        onPrint={() => setIsPrintViewOpen(true)}
        isSheetsConnected={isSheetsConnected}
      />

      {/* Tabs Navigation */}
      <NavigationTabs
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        projectsCount={projects.length}
        activitiesCount={summary.totalActivities}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'dashboard' && (
          <DashboardStats
            summary={summary}
            projects={projects}
            onSelectProject={(id) => {
              setSelectedProjectId(id);
              setActiveTab('projets');
            }}
            onNavigateToTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'projets' && (
          <ProjectList
            projects={projects}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onEditProject={handleOpenEditProject}
            onOpenNewProjectModal={handleOpenNewProject}
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
          />
        )}

        {activeTab === 'ephemeride' && (
          <TimelineView
            pointsEtape={pointsEtape}
            projects={projects}
            onUpdatePointEtape={handleUpdatePointEtape}
          />
        )}

        {activeTab === 'analyse_graphique' && (
          <AnalyticsView
            projects={projects}
            summary={summary}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>
            <strong>Lycée Français La Clairefontaine — Fort-Dauphin</strong> • Suivi Vie Scolaire 2026-2027 (JOUR 1 — 06 juillet 2026)
          </p>
          <div className="flex items-center space-x-4">
            <span>Taux global : <strong>{summary.globalProgressRate}%</strong></span>
            <span>•</span>
            <span>Activités : <strong>{summary.realizedActivities}/{summary.totalActivities}</strong></span>
            <span>•</span>
            <span>Sous-activités : <strong>{summary.realizedSubActivities}/{summary.totalSubActivities}</strong></span>
            <span>•</span>
            <span className="text-emerald-700 font-semibold">100% Fonctionnel Hors Ligne</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => {
          setIsProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
        initialProject={editingProject}
      />

      <GoogleSheetsModal
        isOpen={isSheetsModalOpen}
        onClose={() => setIsSheetsModalOpen(false)}
        projects={projects}
        pointsEtape={pointsEtape}
        questionsCadrage={questionsCadrage}
        isSheetsConnected={isSheetsConnected}
        onSheetsConnected={setIsSheetsConnected}
      />

      <AIAssistantModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        projects={projects}
        pointsEtape={pointsEtape}
      />

      {isPrintViewOpen && (
        <PrintableView
          projects={projects}
          pointsEtape={pointsEtape}
          questionsCadrage={questionsCadrage}
          onClose={() => setIsPrintViewOpen(false)}
        />
      )}
    </div>
  );
}
