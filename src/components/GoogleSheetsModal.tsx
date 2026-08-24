import React, { useState } from 'react';
import { 
  X, 
  FileSpreadsheet, 
  Download, 
  CheckCircle2, 
  ExternalLink, 
  KeyRound, 
  Loader2, 
  AlertCircle,
  Share2,
  Table
} from 'lucide-react';
import { Project, PointEtape, QuestionCadrage } from '../types';
import { GoogleSheetsService, SheetsExportResult } from '../services/googleSheets';

interface GoogleSheetsModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  pointsEtape: PointEtape[];
  questionsCadrage: QuestionCadrage[];
  isSheetsConnected: boolean;
  onSheetsConnected: (status: boolean) => void;
}

export const GoogleSheetsModal: React.FC<GoogleSheetsModalProps> = ({
  isOpen,
  onClose,
  projects,
  pointsEtape,
  questionsCadrage,
  isSheetsConnected,
  onSheetsConnected,
}) => {
  const [loading, setLoading] = useState(false);
  const [exportResult, setExportResult] = useState<SheetsExportResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [manualToken, setManualToken] = useState<string>('');

  if (!isOpen) return null;

  const handleCreateAndExport = async () => {
    setLoading(true);
    setErrorMessage(null);

    try {
      if (manualToken.trim()) {
        GoogleSheetsService.setAccessToken(manualToken.trim());
      }

      const result = await GoogleSheetsService.exportToGoogleSheets(
        projects,
        pointsEtape,
        questionsCadrage,
        `Suivi Vie Scolaire 2026-2027 — Rentrée 06 juillet 2026`
      );

      setExportResult(result);
      onSheetsConnected(true);
    } catch (err: any) {
      console.error('Erreur export Sheets:', err);
      setErrorMessage(err.message || 'Erreur lors de la synchronisation Google Sheets.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCSV = () => {
    GoogleSheetsService.exportToCSV(projects);
  };

  const handleDownloadJSON = () => {
    GoogleSheetsService.exportToJSON({
      projects,
      pointsEtape,
      questionsCadrage,
      exportDate: new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-emerald-50/50">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Synchronisation & Export Google Sheets
              </h3>
              <p className="text-xs text-slate-500">
                Export structuré multi-onglets conforme au dossier de rentrée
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

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-5 text-xs sm:text-sm">
          {/* Export Structure Info */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center">
              <Table className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
              Contenu du classeur généré (5 Onglets)
            </h4>
            <ul className="space-y-1 text-xs text-slate-600 pl-4 list-disc">
              <li><strong>SYNTHESE_GENERALE :</strong> Taux global, formules de calcul, indicateurs de pilotage.</li>
              <li><strong>GRILLE_PROJETS :</strong> Les 10 projets (AKANGA, MADIO, NO STRESS, ADOS, 6ème, etc.).</li>
              <li><strong>ACTIVITES_ET_TAUX :</strong> Découpage des activités, échéances, responsables et statuts.</li>
              <li><strong>INDICATEURS_ET_SOURCES :</strong> Indicateurs KPI chiffrés et preuves de vérification.</li>
              <li><strong>EPHEMERIDE_ET_POINTS_ETAPE :</strong> Dates clés, jalons 2026-2027 et arbitrages.</li>
            </ul>
          </div>

          {/* Success State */}
          {exportResult && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
              <div className="flex items-center space-x-2 text-emerald-800 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Feuille Google Sheets créée et synchronisée avec succès !</span>
              </div>
              <p className="text-xs text-emerald-700">
                Le classeur « <strong>{exportResult.title}</strong> » est prêt à être consulté et partagé avec votre équipe pédagogique.
              </p>
              <a
                href={exportResult.spreadsheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 transition-colors shadow-xs"
              >
                Ouvrir dans Google Sheets
                <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </div>
          )}

          {/* Error message */}
          {errorMessage && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-2.5 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">Échec de la synchronisation directe :</p>
                <p>{errorMessage}</p>
                <p className="text-slate-500 pt-1">
                  💡 <em>Vous pouvez toujours utiliser l'export CSV ci-dessous ou insérer un jeton OAuth valide.</em>
                </p>
              </div>
            </div>
          )}

          {/* Export Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleCreateAndExport}
              disabled={loading}
              className="w-full inline-flex items-center justify-center py-2.5 px-4 bg-emerald-600 text-white font-bold rounded-xl text-xs sm:text-sm hover:bg-emerald-700 transition-colors shadow-xs disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Création et écriture dans Google Sheets...
                </>
              ) : (
                <>
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  {exportResult ? 'Mettre à jour Google Sheets' : 'Créer et Exporter vers Google Sheets'}
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={handleDownloadCSV}
                className="inline-flex items-center justify-center py-2 px-3 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                Télécharger en CSV
              </button>

              <button
                onClick={handleDownloadJSON}
                className="inline-flex items-center justify-center py-2 px-3 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                Sauvegarde JSON
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
