import React, { useRef } from 'react';
import { 
  FileSpreadsheet, 
  Download, 
  Sparkles, 
  Printer, 
  RotateCcw, 
  Plus, 
  Calendar,
  Upload
} from 'lucide-react';
import { ProgressSummary } from '../services/calculations';
import { SchoolLogo } from './SchoolLogo';

interface HeaderProps {
  summary: ProgressSummary;
  onOpenSheetsModal: () => void;
  onExportCSV: () => void;
  onExportJSON: () => void;
  onImportJSON: (file: File) => void;
  onOpenAIModal: () => void;
  onOpenNewProjectModal: () => void;
  onResetData: () => void;
  onPrint: () => void;
  isSheetsConnected: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  summary,
  onOpenSheetsModal,
  onExportCSV,
  onExportJSON,
  onImportJSON,
  onOpenAIModal,
  onOpenNewProjectModal,
  onResetData,
  onPrint,
  isSheetsConnected,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJSON(file);
      e.target.value = '';
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4">
          {/* Left: Official School Logo & Main Title */}
          <div className="flex items-center space-x-3 sm:space-x-3.5">
            <SchoolLogo size="md" />

            <div>
              <div className="flex items-center space-x-1.5 sm:space-x-2 flex-wrap gap-y-1">
                <h1 className="text-sm sm:text-base md:text-lg font-black text-[#0F2C59] tracking-tight">
                  Suivi de Progression — Vie Scolaire
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-[#0F2C59]/10 text-[#0F2C59] border border-[#0F2C59]/20">
                  Lycée Français La Clairefontaine
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium bg-amber-50 text-amber-900 border border-amber-200/80">
                  <Calendar className="w-3 h-3 mr-1 text-amber-700" />
                  Rentrée 2026-2027
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 max-w-2xl line-clamp-1">
                Fort-Dauphin • JOURNAL DU 06 JUILLET 2026 : Priorités d'actions, sous-activités, indicateurs SMART et sources de vérification.
              </p>
            </div>
          </div>

          {/* Right: Action Bar (Responsive Mobile/Tablet/PC) */}
          <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
            {/* Quick Progression Pill */}
            <div className="flex items-center space-x-2 bg-[#0F2C59]/5 border border-[#0F2C59]/15 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg">
              <div className="text-right">
                <div className="text-[9px] sm:text-[10px] uppercase font-bold text-[#0F2C59]/70 tracking-wider">Avancement</div>
                <div className="text-xs sm:text-sm font-black text-[#0F2C59] leading-none">
                  {summary.globalProgressRate}%
                </div>
              </div>
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-emerald-500 flex items-center justify-center text-[10px] sm:text-[11px] font-bold text-emerald-800 bg-emerald-50">
                {summary.realizedActivities}/{summary.totalActivities}
              </div>
            </div>

            {/* AI Assistant */}
            <button
              onClick={onOpenAIModal}
              className="inline-flex items-center px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-50 text-violet-800 border border-violet-200 hover:bg-violet-100 transition-colors shadow-2xs cursor-pointer"
              title="Conseiller pédagogique & Bilan"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1 text-violet-600" />
              <span className="hidden sm:inline">Assistant</span>
            </button>

            {/* Google Sheets Sync */}
            <button
              onClick={onOpenSheetsModal}
              className={`inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors shadow-2xs cursor-pointer ${
                isSheetsConnected 
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100'
              }`}
              title="Synchroniser avec Google Sheets"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 mr-1" />
              <span className="hidden md:inline">{isSheetsConnected ? 'Sheets (Lié)' : 'Sheets'}</span>
            </button>

            {/* Quick CSV Export */}
            <button
              onClick={onExportCSV}
              className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer hidden sm:inline-flex"
              title="Exporter la grille complète au format CSV (Excel)"
            >
              <Download className="w-3.5 h-3.5 mr-1 text-slate-500" />
              CSV
            </button>

            {/* Import Backup JSON */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center px-2 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200 cursor-pointer hidden md:inline-flex"
              title="Restaurer une sauvegarde locale (Fichier JSON)"
            >
              <Upload className="w-3.5 h-3.5 mr-1 text-slate-500" />
              Restaurer
            </button>

            {/* Print / Export PDF */}
            <button
              onClick={onPrint}
              className="inline-flex items-center p-2 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-transparent cursor-pointer"
              title="Imprimer la fiche officielle du dossier de rentrée"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>

            {/* Add Project Button */}
            <button
              onClick={onOpenNewProjectModal}
              className="inline-flex items-center px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0F2C59] text-white hover:bg-[#1E3E62] transition-colors shadow-2xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1 text-amber-400" />
              <span className="hidden sm:inline">Nouveau</span> Projet
            </button>

            {/* Reset Defaults */}
            <button
              onClick={onResetData}
              className="inline-flex items-center p-2 rounded-lg text-xs text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              title="Réinitialiser aux projets officiels du 06 juillet 2026"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
