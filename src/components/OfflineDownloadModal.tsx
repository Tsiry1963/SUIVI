import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Smartphone, 
  Monitor, 
  Tablet, 
  HardDrive, 
  FileSpreadsheet, 
  FileJson, 
  CheckCircle2, 
  HelpCircle, 
  WifiOff, 
  FileCode2,
  Copy,
  ExternalLink,
  Laptop
} from 'lucide-react';
import { Project, PointEtape, QuestionCadrage } from '../types';
import { OfflineStorageService } from '../services/offlineStorage';
import { SchoolLogo } from './SchoolLogo';

interface OfflineDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  pointsEtape: PointEtape[];
  questionsCadrage: QuestionCadrage[];
  onExportCSV: () => void;
  onExportJSON: () => void;
  onOpenPrint: () => void;
}

export const OfflineDownloadModal: React.FC<OfflineDownloadModalProps> = ({
  isOpen,
  onClose,
  projects,
  pointsEtape,
  questionsCadrage,
  onExportCSV,
  onExportJSON,
  onOpenPrint,
}) => {
  const [activeTab, setActiveTab] = useState<'download' | 'pwa' | 'zip'>('download');
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownloadStandaloneHTML = () => {
    OfflineStorageService.exportStandaloneHTML(projects, pointsEtape);
    setDownloadSuccess('Application autonome HTML téléchargée ! Vous pouvez double-cliquer dessus pour l\'ouvrir hors ligne.');
    setTimeout(() => setDownloadSuccess(null), 6000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with Lycée Clairefontaine Branding */}
        <div className="bg-gradient-to-r from-[#0F2C59] via-[#1E3E62] to-[#0B192C] text-white p-4 sm:p-6 relative">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <SchoolLogo size="md" />
              <div>
                <div className="flex items-center space-x-2 flex-wrap">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                    Mode 100% Autonome
                  </span>
                  <span className="text-[11px] text-slate-300 font-medium">
                    Android • PC • Tablette
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black tracking-tight mt-1 text-white">
                  Téléchargement & Utilisation Hors Ligne
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Lycée Français La Clairefontaine — Travaillez sans interruption même sans connexion internet.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Sub-tabs */}
          <div className="flex items-center space-x-2 mt-5 border-b border-white/15 overflow-x-auto pb-0.5">
            <button
              onClick={() => setActiveTab('download')}
              className={`pb-2 px-3 text-xs font-bold transition-colors border-b-2 flex items-center space-x-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'download'
                  ? 'border-amber-400 text-amber-300'
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>1. Télécharger l'Outil (Prêt à l'emploi)</span>
            </button>

            <button
              onClick={() => setActiveTab('pwa')}
              className={`pb-2 px-3 text-xs font-bold transition-colors border-b-2 flex items-center space-x-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'pwa'
                  ? 'border-amber-400 text-amber-300'
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>2. Installer sur Mobile / Tablette / PC</span>
            </button>

            <button
              onClick={() => setActiveTab('zip')}
              className={`pb-2 px-3 text-xs font-bold transition-colors border-b-2 flex items-center space-x-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'zip'
                  ? 'border-amber-400 text-amber-300'
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              <FileCode2 className="w-4 h-4" />
              <span>3. Code Source ZIP (AI Studio)</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 text-slate-800 text-sm">
          {downloadSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl flex items-center space-x-2 text-xs font-semibold animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{downloadSuccess}</span>
            </div>
          )}

          {/* TAB 1: Download Ready-to-use Standalone App & Backups */}
          {activeTab === 'download' && (
            <div className="space-y-4">
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 flex items-start space-x-3.5">
                <WifiOff className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 space-y-1">
                  <span className="font-bold block">Pourquoi l'outil fonctionne 100% hors ligne ?</span>
                  <p>
                    Toutes vos modifications sont automatiquement sauvegardées dans la mémoire locale de votre navigateur (ordinateur, smartphone ou tablette). Vous n'avez besoin d'aucun serveur distant pour gérer vos projets, vos sous-activités et vos indicateurs.
                  </p>
                </div>
              </div>

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Options de Téléchargement Direct
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* 1. Standalone HTML App */}
                <div className="border-2 border-[#0F2C59]/20 bg-gradient-to-b from-blue-50/40 to-white rounded-xl p-4 hover:border-[#0F2C59] transition-all flex flex-col justify-between space-y-3 shadow-2xs">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#0F2C59] text-white">
                        Recommandé
                      </span>
                      <Laptop className="w-4 h-4 text-[#0F2C59]" />
                    </div>
                    <h4 className="font-bold text-[#0F2C59] text-sm">
                      Fichier HTML Autonome Interactif
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Un seul fichier <code>.html</code> autonome contenant toute l'application et vos projets. Double-cliquez dessus pour l'ouvrir dans n'importe quel navigateur sans internet.
                    </p>
                  </div>

                  <button
                    onClick={handleDownloadStandaloneHTML}
                    className="w-full py-2.5 px-3 bg-[#0F2C59] hover:bg-[#1E3E62] text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-xs cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Télécharger l'App Hors Ligne (.html)</span>
                  </button>
                </div>

                {/* 2. JSON Full Backup */}
                <div className="border border-slate-200 bg-white rounded-xl p-4 hover:border-indigo-400 transition-all flex flex-col justify-between space-y-3 shadow-2xs">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        Sauvegarde intégrale
                      </span>
                      <FileJson className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      Sauvegarde des Données (JSON)
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Exporte l'intégralité de vos projets, sous-tâches, pilotes et indicateurs. Utilisable pour transférer vos données d'un PC vers un téléphone ou une tablette.
                    </p>
                  </div>

                  <button
                    onClick={onExportJSON}
                    className="w-full py-2.5 px-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500" />
                    <span>Exporter la Sauvegarde JSON</span>
                  </button>
                </div>

                {/* 3. CSV Table */}
                <div className="border border-slate-200 bg-white rounded-xl p-4 hover:border-emerald-400 transition-all flex flex-col justify-between space-y-3 shadow-2xs">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Tableur Excel / LibreOffice
                      </span>
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      Grille Complète (CSV)
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Export tabulaire de tous les projets avec hiérarchie des activités, sous-activités, dates d'échéance et statuts pour Excel ou Google Sheets.
                    </p>
                  </div>

                  <button
                    onClick={onExportCSV}
                    className="w-full py-2.5 px-3 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Télécharger la Grille CSV</span>
                  </button>
                </div>

                {/* 4. PDF / Print Document */}
                <div className="border border-slate-200 bg-white rounded-xl p-4 hover:border-amber-400 transition-all flex flex-col justify-between space-y-3 shadow-2xs">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900">
                        Document A4 Officiel
                      </span>
                      <HardDrive className="w-4 h-4 text-amber-700" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      Dossier Imprimable / PDF
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Générez une fiche officielle mise en page avec logo officiel, tableau d'avancement et espaces pour signatures administratives.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      onOpenPrint();
                    }}
                    className="w-full py-2.5 px-3 bg-white hover:bg-amber-50 text-amber-900 border border-amber-300 rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>Ouvrir la Fiche PDF / Impression</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PWA Installation for Mobile, Tablet, PC */}
          {activeTab === 'pwa' && (
            <div className="space-y-4">
              <div className="text-xs text-slate-600">
                Vous pouvez installer cet outil comme une véritable <strong>Application Native</strong> sur votre écran d'accueil sans passer par un magasin d'applications :
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {/* Android Phone */}
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                    Sur Smartphone Android
                  </h4>
                  <ol className="list-decimal list-inside text-xs text-slate-600 space-y-1.5">
                    <li>Ouvrez le lien dans <strong>Google Chrome</strong></li>
                    <li>Touchez les <strong>3 points verticaux</strong> en haut à droite</li>
                    <li>Sélectionnez <strong>« Ajouter à l'écran d'accueil »</strong> ou <strong>« Installer l'application »</strong></li>
                    <li>L'icône du Lycée La Clairefontaine apparaîtra sur votre téléphone</li>
                  </ol>
                </div>

                {/* Tablet (iPad & Android) */}
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                    <Tablet className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                    Sur Tablette (iPad / Android)
                  </h4>
                  <ol className="list-decimal list-inside text-xs text-slate-600 space-y-1.5">
                    <li><strong>Sur iPad (Safari) :</strong> Touchez l'icône de partage <span className="font-bold">⎋</span> puis <strong>« Sur l'écran d'accueil »</strong></li>
                    <li><strong>Sur Android Tablet :</strong> Menu Chrome → <strong>« Installer »</strong></li>
                    <li>Profitez d'un affichage tactile optimisé en plein écran</li>
                  </ol>
                </div>

                {/* PC / Mac Computer */}
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center font-bold">
                    <Monitor className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                    Sur Ordinateur (PC / Mac)
                  </h4>
                  <ol className="list-decimal list-inside text-xs text-slate-600 space-y-1.5">
                    <li>Ouvrez dans <strong>Chrome</strong> ou <strong>Microsoft Edge</strong></li>
                    <li>Dans la barre d'adresse, cliquez sur l'icône d'ordinateur <strong>« Installer »</strong></li>
                    <li>L'outil s'ouvrira dans sa propre fenêtre indépendante sans onglets de navigation</li>
                  </ol>
                </div>
              </div>

              {/* Share/Copy link button */}
              <div className="p-3 bg-slate-100 rounded-xl flex items-center justify-between gap-2">
                <span className="text-xs text-slate-600 truncate">
                  Lien direct de l'application : <strong className="text-slate-900">{window.location.href}</strong>
                </span>
                <button
                  onClick={handleCopyLink}
                  className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold shrink-0 flex items-center space-x-1 cursor-pointer"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copié !' : 'Copier le lien'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Export Source ZIP from Google AI Studio */}
          {activeTab === 'zip' && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-950 space-y-2">
                <span className="font-bold flex items-center">
                  <HelpCircle className="w-4 h-4 mr-1.5 text-blue-700" />
                  Télécharger le code source complet (Archive ZIP)
                </span>
                <p>
                  Dans l'environnement <strong>Google AI Studio Build</strong>, vous pouvez exporter l'intégralité du projet en archive ZIP pour l'exécuter localement sur votre ordinateur avec Node.js ou pour l'héberger sur un serveur de votre établissement :
                </p>
                <ol className="list-decimal list-inside space-y-1 pt-1 font-medium">
                  <li>Regardez en haut à droite de l'écran Google AI Studio.</li>
                  <li>Cliquez sur le menu <strong>Paramètres (Settings)</strong> ou l'icône <strong>Export / Téléchargement</strong>.</li>
                  <li>Sélectionnez <strong>« Export to ZIP »</strong> ou <strong>« Export to GitHub »</strong>.</li>
                  <li>Décompressez l'archive sur votre ordinateur et lancez <code>npm install && npm run dev</code>.</li>
                </ol>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 text-xs space-y-2">
                <h4 className="font-bold text-slate-900">
                  Compatibilité & Déploiement :
                </h4>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li><strong>Navigateurs supportés :</strong> Chrome, Edge, Safari, Firefox, Opera, Samsung Internet.</li>
                  <li><strong>Systèmes d'exploitation :</strong> Windows 10/11, macOS, Linux, Android 8+, iOS/iPadOS 14+.</li>
                  <li><strong>Persistance :</strong> Sauvegarde locale automatique (Web Storage) sans expiration.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3.5 sm:p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 text-xs">
          <span className="text-slate-500 hidden sm:inline">
            Lycée Français La Clairefontaine — Fort-Dauphin (Vie Scolaire 2026-2027)
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold transition-colors cursor-pointer ml-auto"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
