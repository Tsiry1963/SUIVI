import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Save, Layers } from 'lucide-react';
import { Project, EducationalParcours } from '../types';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Project) => void;
  initialProject: Project | null;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialProject,
}) => {
  const [formData, setFormData] = useState<Partial<Project>>({
    discipline: 'VIE SCOLAIRE',
    intitule: '',
    niveaux: ['Collège'],
    parcours: 'Climat & Cadre de Vie',
    objectifsGeneraux: [''],
    objectifsSpecifiques: [''],
    calendrier: '',
    periodeLabel: 'Période 1-5',
    pilote: 'Équipe Vie Scolaire',
    equipeImpliquee: ['Personnel de la vie scolaire', 'Professeurs'],
    moyensMateriels: ['Salles de classe', 'Supports d\'impression'],
    moyensHumains: ['Personnel de la vie scolaire'],
    activites: [],
    indicateurs: [],
    sourcesVerification: [],
  });

  useEffect(() => {
    if (initialProject) {
      setFormData(initialProject);
    } else {
      setFormData({
        discipline: 'VIE SCOLAIRE',
        intitule: '',
        niveaux: ['Collège'],
        parcours: 'Climat & Cadre de Vie',
        objectifsGeneraux: ['Développer les compétences civiques et l\'autonomie des élèves.'],
        objectifsSpecifiques: ['Définir un objectif SMART mesurable et daté.'],
        calendrier: 'Annuel (P1-P5)',
        periodeLabel: 'P1-P5',
        pilote: 'CPE / Vie Scolaire',
        equipeImpliquee: ['Personnel de la vie scolaire', 'Professeurs'],
        moyensMateriels: ['Salles équipées', 'Impressions'],
        moyensHumains: ['Vie scolaire', 'Professeurs principaux'],
        activites: [
          {
            id: `act-${Date.now()}-1`,
            titre: 'Phase 1 : Cadrage et sensibilisation des élèves',
            status: 'non_demarree',
            echeance: 'P1',
            periode: 'P1',
          },
          {
            id: `act-${Date.now()}-2`,
            titre: 'Phase 2 : Déploiement et animation des ateliers',
            status: 'non_demarree',
            echeance: 'P2-P4',
            periode: 'P2-P4',
          },
          {
            id: `act-${Date.now()}-3`,
            titre: 'Phase 3 : Évaluation finale et bilan d\'impact',
            status: 'non_demarree',
            echeance: 'P5',
            periode: 'P5',
          },
        ],
        indicateurs: [
          {
            id: `kpi-${Date.now()}`,
            intitule: 'Taux de participation des élèves aux actions',
            cible: '≥ 90% d\'assiduité',
            valeurActuelle: 'En cours',
            modaliteEvaluation: 'Feuilles d\'émargement et bilans trimestriels',
          },
        ],
        sourcesVerification: [
          {
            id: `src-${Date.now()}`,
            intitule: 'Registres de présence et fiches de bilan',
            type: 'document',
            disponible: false,
          },
        ],
      });
    }
  }, [initialProject, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.intitule?.trim()) {
      alert('Veuillez saisir un intitulé pour le projet.');
      return;
    }

    const savedProject: Project = {
      id: initialProject ? initialProject.id : `proj-${Date.now()}`,
      discipline: formData.discipline || 'VIE SCOLAIRE',
      intitule: formData.intitule.trim(),
      niveaux: formData.niveaux && formData.niveaux.length > 0 ? formData.niveaux : ['Collège'],
      parcours: (formData.parcours as EducationalParcours) || 'Climat & Cadre de Vie',
      objectifsGeneraux: formData.objectifsGeneraux?.filter((o) => o.trim()) || [],
      objectifsSpecifiques: formData.objectifsSpecifiques?.filter((o) => o.trim()) || [],
      calendrier: formData.calendrier?.trim() || 'Périodes 1-5',
      periodeLabel: formData.periodeLabel?.trim() || 'Annuel',
      pilote: formData.pilote?.trim() || 'Vie Scolaire',
      equipeImpliquee: formData.equipeImpliquee || ['Vie Scolaire'],
      moyensMateriels: formData.moyensMateriels || ['Matériel standard'],
      moyensHumains: formData.moyensHumains || ['Équipe vie scolaire'],
      activites: formData.activites || [],
      indicateurs: formData.indicateurs || [],
      sourcesVerification: formData.sourcesVerification || [],
      dateCreation: initialProject ? initialProject.dateCreation : new Date().toISOString().slice(0, 10),
      dateDerniereMaj: new Date().toISOString().slice(0, 10),
    };

    onSave(savedProject);
    onClose();
  };

  const handleArrayChange = (field: 'objectifsGeneraux' | 'objectifsSpecifiques' | 'moyensMateriels' | 'moyensHumains', index: number, value: string) => {
    const arr = [...(formData[field] || [])];
    arr[index] = value;
    setFormData({ ...formData, [field]: arr });
  };

  const handleAddArrayItem = (field: 'objectifsGeneraux' | 'objectifsSpecifiques' | 'moyensMateriels' | 'moyensHumains') => {
    setFormData({ ...formData, [field]: [...(formData[field] || []), ''] });
  };

  const handleRemoveArrayItem = (field: 'objectifsGeneraux' | 'objectifsSpecifiques' | 'moyensMateriels' | 'moyensHumains', index: number) => {
    const arr = [...(formData[field] || [])].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: arr });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              {initialProject ? 'Modifier la Fiche Projet' : 'Nouveau Projet — Vie Scolaire'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 text-xs sm:text-sm">
          {/* Intitulé & Discipline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1">
              <label className="block font-bold text-slate-700">Intitulé du Projet *</label>
              <input
                type="text"
                required
                value={formData.intitule || ''}
                onChange={(e) => setFormData({ ...formData, intitule: e.target.value })}
                placeholder="Ex: PROJET CITOYENNETÉ — Titre explicite"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900"
              />
            </div>
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Discipline</label>
              <input
                type="text"
                disabled
                value="VIE SCOLAIRE"
                className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg font-semibold text-slate-600"
              />
            </div>
          </div>

          {/* Niveaux & Parcours */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Niveaux concernés (séparés par virgule)</label>
              <input
                type="text"
                value={formData.niveaux?.join(', ') || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    niveaux: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
                placeholder="Collège, Lycée, 6ème..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900"
              />
            </div>
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Parcours Éducatif</label>
              <select
                value={formData.parcours}
                onChange={(e) => setFormData({ ...formData, parcours: e.target.value as EducationalParcours })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-slate-900 cursor-pointer"
              >
                <option value="Parcours Citoyen">Parcours Citoyen</option>
                <option value="Parcours Santé">Parcours Santé</option>
                <option value="Parcours Avenir">Parcours Avenir</option>
                <option value="PEAC">PEAC (Éducation Artistique et Culturelle)</option>
                <option value="Climat & Cadre de Vie">Climat & Cadre de Vie</option>
                <option value="Inclusion Scolaire">Inclusion Scolaire (EBEP)</option>
                <option value="Méthodologie & Réussite">Méthodologie & Réussite (Aide devoirs/AKANGA)</option>
              </select>
            </div>
          </div>

          {/* Pilote & Calendrier */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Pilote(s) / Référent</label>
              <input
                type="text"
                value={formData.pilote || ''}
                onChange={(e) => setFormData({ ...formData, pilote: e.target.value })}
                placeholder="Ex: CPE, M. Maël, Infirmière..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900"
              />
            </div>
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Calendrier / Échéances</label>
              <input
                type="text"
                value={formData.calendrier || ''}
                onChange={(e) => setFormData({ ...formData, calendrier: e.target.value })}
                placeholder="Ex: Semaines 1-4 : sensibilisation | S5-26 : mise en œuvre"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          {/* Objectifs Généraux */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block font-bold text-slate-700">Objectifs Généraux</label>
              <button
                type="button"
                onClick={() => handleAddArrayItem('objectifsGeneraux')}
                className="text-xs text-indigo-600 font-semibold hover:underline"
              >
                + Ajouter un objectif général
              </button>
            </div>
            {formData.objectifsGeneraux?.map((obj, i) => (
              <div key={i} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={obj}
                  onChange={(e) => handleArrayChange('objectifsGeneraux', i, e.target.value)}
                  placeholder="Objectif général..."
                  className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                />
                {formData.objectifsGeneraux && formData.objectifsGeneraux.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveArrayItem('objectifsGeneraux', i)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Objectifs SMART */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block font-bold text-indigo-900">Objectifs Pédagogiques SMART</label>
              <button
                type="button"
                onClick={() => handleAddArrayItem('objectifsSpecifiques')}
                className="text-xs text-indigo-600 font-semibold hover:underline"
              >
                + Ajouter un objectif SMART
              </button>
            </div>
            {formData.objectifsSpecifiques?.map((smart, i) => (
              <div key={i} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={smart}
                  onChange={(e) => handleArrayChange('objectifsSpecifiques', i, e.target.value)}
                  placeholder="Objectif Spécifique, Mesurable, Atteignable, Réaliste, Temporel..."
                  className="flex-1 px-3 py-1.5 border border-indigo-200 bg-indigo-50/30 rounded-lg text-xs"
                />
                {formData.objectifsSpecifiques && formData.objectifsSpecifiques.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveArrayItem('objectifsSpecifiques', i)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Ressources Matérielles et Humaines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Moyens Matériels (séparés par virgule)</label>
              <textarea
                rows={2}
                value={formData.moyensMateriels?.join(', ') || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    moyensMateriels: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Moyens Humains (séparés par virgule)</label>
              <textarea
                rows={2}
                value={formData.moyensHumains?.join(', ') || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    moyensHumains: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-2xs cursor-pointer"
            >
              <Save className="w-4 h-4 mr-1.5" />
              Enregistrer le projet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
