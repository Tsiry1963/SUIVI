import React from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  CalendarClock, 
  CheckSquare, 
  BarChart3 
} from 'lucide-react';

interface NavigationTabsProps {
  activeTab: 'dashboard' | 'projets' | 'ephemeride' | 'analyse_graphique';
  onSelectTab: (tab: 'dashboard' | 'projets' | 'ephemeride' | 'analyse_graphique') => void;
  projectsCount: number;
  activitiesCount: number;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({
  activeTab,
  onSelectTab,
  projectsCount,
  activitiesCount
}) => {
  const tabs = [
    {
      id: 'dashboard' as const,
      label: 'Tableau de bord',
      description: 'Progression & Synthèse globale',
      icon: LayoutDashboard,
    },
    {
      id: 'projets' as const,
      label: 'Grille des Projets',
      badge: `${projectsCount}`,
      description: 'Activités, KPI & Sources',
      icon: Layers,
    },
    {
      id: 'ephemeride' as const,
      label: 'Éphéméride & Points d\'étape',
      badge: '2026-2027',
      description: 'Jalons & Calendrier scolaire',
      icon: CalendarClock,
    },
    {
      id: 'analyse_graphique' as const,
      label: 'Analyses & Graphiques',
      description: 'Répartition & Indicateurs',
      icon: BarChart3,
    },
  ];

  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 sm:space-x-2 md:space-x-3 overflow-x-auto py-2 scrollbar-none" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`group flex items-center py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0F2C59] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2C59] hover:bg-[#0F2C59]/5'
                }`}
              >
                <Icon className={`w-4 h-4 mr-2 transition-colors ${isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-[#0F2C59]'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-amber-400 text-slate-950 font-black'
                        : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
