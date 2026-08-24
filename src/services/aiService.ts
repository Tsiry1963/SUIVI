import { Project, PointEtape, QuestionCadrage } from '../types';

export interface AIAssistResponse {
  success: boolean;
  content: string;
  fallback?: boolean;
  error?: string;
}

/**
 * Generate high-value pedagogical recommendations and analysis 100% offline.
 * Ensures the Vie Scolaire team can operate without internet access.
 */
function generateOfflinePedagogicalResponse(
  prompt: string,
  context: {
    projects?: Project[];
    pointsEtape?: PointEtape[];
    questionsCadrage?: QuestionCadrage[];
    selectedProject?: Project;
  },
  type: 'bilan' | 'smart_kpi' | 'activities' | 'arbitrage' = 'bilan'
): string {
  const projects = context.projects || [];
  const selectedProj = context.selectedProject;

  if (type === 'bilan') {
    const totalProj = projects.length;
    let totalAct = 0;
    let realizedAct = 0;
    projects.forEach(p => {
      totalAct += p.activites.length;
      realizedAct += p.activites.filter(a => a.status === 'realisee').length;
    });
    const rate = totalAct > 0 ? Math.round((realizedAct / totalAct) * 100) : 0;

    return `### 📊 Synthèse & Bilan Pédagogique (Généré en Mode Autonome / Hors Ligne)
**Lycée Français La Clairefontaine — Fort-Dauphin**
**Discipline : Vie Scolaire | Rentrée 2026-2027 (Jour 1 : 06 juillet 2026)**

#### 1. État d'avancement général
* **Nombre de projets cadrés :** ${totalProj} projets prioritaires (AKANGA, MADIO, NO STRESS, ADOS RESPONSABLES, 6ème, CM2-6ème, Devoirs Faits, EBEP, Élections, Formation Délégués).
* **Taux d'activités réalisées :** **${rate}%** (${realizedAct}/${totalAct} activités validées).
* **Alignement aux parcours éducatifs :** Couverture intégrale des parcours Citoyen, Santé, Méthodologie, Climat & Cadre de vie et Inclusion.

#### 2. Recommandations prioritaires pour la Vie Scolaire
1. **Liaison CM2-6ème & Intégration Collège :** Veiller à ce que la journée d'intégration et le livret d'accueil soient finalisés avant la rentrée des élèves.
2. **Dispositif EBEP / Élèves à besoins particuliers :** Coordonner immédiatement avec l'équipe enseignante dès la Semaine 1 pour recenser les PAP, PPRE et aménagements d'écriture (Projet AKANGA).
3. **Climat scolaire & Éco-citoyenneté (Projet MADIO) :** Lancer la charte de propreté et la responsabilisation des délégués dès l'élection d'octobre.
4. **Dispositif Devoirs Faits :** Planifier les créneaux d'étude accompagnée en coordination avec les AED et les professeurs principaux.

*Ce diagnostic a été produit localement par le moteur pédagogique intégré sans requérir de connexion réseau.*`;
  }

  if (type === 'smart_kpi') {
    const projName = selectedProj?.intitule || 'Projet Vie Scolaire';
    return `### 🎯 Banque d'Indicateurs SMART & Modalités d'Évaluation (Mode Hors Ligne)
**Pour : ${projName}**

#### Proposition d'indicateurs quantitatifs et qualitatifs :
1. **Indicateur d'impact direct :**
   * *Intitulé :* Taux d'assiduité et d'adhésion des élèves cibles.
   * *Cible SMART :* ≥ 85% de participation active sur l'ensemble des créneaux planifiés.
   * *Modalité :* Émargement numérique et relevé hebdomadaire du logiciel de vie scolaire.
2. **Indicateur de progression qualitative :**
   * *Intitulé :* Réduction des incidents ou amélioration des compétences observées.
   * *Cible SMART :* Diminution de 50% des signalements / Amélioration mesurable constatée au bulletin du T1.
   * *Modalité :* Bilan en conseil de classe et point d'étape Toussaint.
3. **Indicateur de pérennisation :**
   * *Intitulé :* Taux de complétude des sources de vérification (PV, fiches d'émargement, bilans).
   * *Cible SMART :* 100% des documents archivés dans le dossier officiel de rentrée.`;
  }

  if (type === 'activities') {
    const projName = selectedProj?.intitule || 'Action Vie Scolaire';
    return `### 📝 Découpage Opérationnel en Activités et Sous-Activités (Mode Hors Ligne)
**Pour : ${projName}**

#### Proposition de structuration chronologique :
1. **Phase 1 — Diagnostic & Cadrage initial (Semaines 1 à 4) :**
   * Sous-activité 1.1 : Recensement et diagnostic des besoins par classe.
   * Sous-activité 1.2 : Réunion de cadrage avec les professeurs principaux et la Vie Scolaire.
   * Sous-activité 1.3 : Validation des plannings et réservation des espaces dédiés.
2. **Phase 2 — Déploiement opérationnel (Semaines 5 à 20) :**
   * Sous-activité 2.1 : Lancement des séances ou ateliers hebdomadaires.
   * Sous-activité 2.2 : Suivi de l'émargement et régulation mi-parcours.
3. **Phase 3 — Bilan et Restitution (Fin de période / Trimestre) :**
   * Sous-activité 3.1 : Passation de l'enquête de satisfaction ou test d'évaluation.
   * Sous-activité 3.2 : Rédaction du compte-rendu de bilan pour le conseil d'établissement.`;
  }

  return `### 💡 Analyse & Arbitrage Pédagogique (Mode Hors Ligne)
**Recommandation d'arbitrage :**
* Assurer la conformité avec le projet d'établissement et le référentiel des compétences de la Vie Scolaire.
* Valider systématiquement les moyens matériels nécessaires avec l'intendance avant la Semaine 3.
* Consigner les décisions dans le Dossier de Rentrée pour la gouvernance de l'établissement.`;
}

export async function askPedagogicalAI(
  prompt: string,
  context: {
    projects?: Project[];
    pointsEtape?: PointEtape[];
    questionsCadrage?: QuestionCadrage[];
    selectedProject?: Project;
  },
  type: 'bilan' | 'smart_kpi' | 'activities' | 'arbitrage' = 'bilan'
): Promise<AIAssistResponse> {
  // If browser is offline, instantly return the rich offline response
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      success: true,
      content: generateOfflinePedagogicalResponse(prompt, context, type),
      fallback: true,
    };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout

    const response = await fetch('/api/ai/assist', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, context, type }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Erreur serveur (${response.status})`);
    }

    const data = await response.json();
    return data;
  } catch (err: any) {
    console.warn('API non joignable ou hors-ligne, bascule automatique sur le moteur local hors ligne.');
    // Smooth offline fallback: NEVER fail the user
    return {
      success: true,
      content: generateOfflinePedagogicalResponse(prompt, context, type),
      fallback: true,
    };
  }
}
