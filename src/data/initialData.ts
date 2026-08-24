import { Project, PointEtape, QuestionCadrage } from '../types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-akanga',
    discipline: 'VIE SCOLAIRE',
    intitule: 'AKANGA — Calligraphie et maîtrise du geste graphique',
    niveaux: ['Collège'],
    parcours: 'Méthodologie & Réussite',
    objectifsGeneraux: [
      'Développer une écriture lisible, fluide et soignée.',
      'Améliorer la vitesse d\'exécution sans dégrader la qualité.'
    ],
    objectifsSpecifiques: [
      'Diagnostiquer 100% des élèves ayant des difficultés graphiques majeures entre la S1 et la S4.',
      'Mettre en place 22 semaines d\'ateliers de remédiation calligraphique (S5 à S26).',
      'Atteindre une amélioration mesurable de la vitesse d\'écriture et de la lisibilité sur 80% des élèves suivis lors du test final.'
    ],
    calendrier: 'Semaines 1-4 : sensibilisation et détection | Semaines 5-26 : Mise en œuvre',
    periodeLabel: 'Annuel (S1-S26)',
    pilote: 'M. Maël',
    equipeImpliquee: ['Personnel de la Vie Scolaire', 'M. Maël', 'Professeurs de Français'],
    moyensMateriels: [
      'Une salle équipée : ordinateur et vidéoprojecteur, tables et chaises adaptées',
      'Un cahier d\'écriture individuel pour chaque élève suivi',
      'Fiches de travail et modèles de calligraphie'
    ],
    moyensHumains: [
      'Personnel de la vie scolaire',
      'M. Maël (Pilote intervenant)',
      'Équipe pédagogique de lettres'
    ],
    activites: [
      {
        id: 'akanga-act-1',
        titre: 'Campagne de détection et repérage des élèves en difficulté graphique (S1-S4)',
        description: 'Analyse des premiers écrits et recueil des signalements des professeurs de lettres.',
        status: 'realisee',
        responsable: 'M. Maël & Vie Scolaire',
        echeance: 'Semaine 4 (Fin Septembre 2026)',
        periode: 'P1',
        sousActivites: [
          { id: 'akanga-sub-1-1', titre: 'Recueil des premières copies auprès des enseignants de français', status: 'realisee', echeance: 'Semaine 2', responsable: 'M. Maël' },
          { id: 'akanga-sub-1-2', titre: 'Passation du test graphique standardisé (vitesse et lisibilité)', status: 'realisee', echeance: 'Semaine 3', responsable: 'Vie Scolaire' },
          { id: 'akanga-sub-1-3', titre: 'Consolidation de la liste des 15 élèves retenus pour l\'atelier', status: 'realisee', echeance: 'Semaine 4', responsable: 'M. Maël' }
        ]
      },
      {
        id: 'akanga-act-2',
        titre: 'Constitution des groupes de remédiation et distribution des cahiers d\'écriture',
        description: 'Organisation des créneaux hebdomadaires et attribution du matériel.',
        status: 'en_cours',
        responsable: 'Vie Scolaire',
        echeance: 'Semaine 5 (Début Octobre 2026)',
        periode: 'P1',
        sousActivites: [
          { id: 'akanga-sub-2-1', titre: 'Achat et conditionnement des cahiers d\'écriture lignés spéciaux', status: 'realisee', echeance: 'Semaine 4', responsable: 'Intendance' },
          { id: 'akanga-sub-2-2', titre: 'Information écrite transmise aux familles des élèves concernés', status: 'realisee', echeance: 'Semaine 5', responsable: 'Vie Scolaire' },
          { id: 'akanga-sub-2-3', titre: 'Validation des créneaux dans les emplois du temps (mardi/jeudi 12h30)', status: 'en_cours', echeance: 'Semaine 5', responsable: 'M. Maël' }
        ]
      },
      {
        id: 'akanga-act-3',
        titre: 'Mise en œuvre des séances hebdomadaires de calligraphie (S5 à S26)',
        description: 'Exercices de posture, tenue du stylo, fluidité et vitesse de tracé.',
        status: 'non_demarree',
        responsable: 'M. Maël',
        echeance: 'Semaine 26 (Avril 2027)',
        periode: 'P2-P4',
        sousActivites: [
          { id: 'akanga-sub-3-1', titre: 'Cycle 1 : Posture et décontraction du poignet / tenue de l\'outil', status: 'non_demarree', echeance: 'Semaine 10', responsable: 'M. Maël' },
          { id: 'akanga-sub-3-2', titre: 'Cycle 2 : Régularité des hauteurs et liaisons des lettres cursives', status: 'non_demarree', echeance: 'Semaine 18', responsable: 'M. Maël' },
          { id: 'akanga-sub-3-3', titre: 'Cycle 3 : Entraînement à la cadence chronométrée', status: 'non_demarree', echeance: 'Semaine 26', responsable: 'M. Maël' }
        ]
      },
      {
        id: 'akanga-act-4',
        titre: 'Contrôle intermédiaire de qualité sur copies et cahiers de cours',
        description: 'Audit sur table des cahiers d\'élèves avec les professeurs principaux.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire & Professeurs',
        echeance: 'Fin Période 2 (Décembre 2026)',
        periode: 'P2',
        sousActivites: [
          { id: 'akanga-sub-4-1', titre: 'Relevé d\'échantillons de devoirs surveillés pour comparaison', status: 'non_demarree', echeance: 'Semaine 14', responsable: 'Vie Scolaire' },
          { id: 'akanga-sub-4-2', titre: 'Point de concertation avec les professeurs de lettres', status: 'non_demarree', echeance: 'Semaine 15', responsable: 'M. Maël' }
        ]
      },
      {
        id: 'akanga-act-5',
        titre: 'Test de réécriture chronométré de fin d\'apprentissage et bilan d\'impact',
        description: 'Évaluation finale de vitesse et lisibilité en conditions d\'examen blanc.',
        status: 'non_demarree',
        responsable: 'M. Maël',
        echeance: 'Semaine 26 (Avril 2027)',
        periode: 'P4',
        sousActivites: [
          { id: 'akanga-sub-5-1', titre: 'Passation de l\'épreuve comparative finale', status: 'non_demarree', echeance: 'Semaine 25', responsable: 'M. Maël' },
          { id: 'akanga-sub-5-2', titre: 'Rédaction du rapport de progression individuel pour le livret scolaire', status: 'non_demarree', echeance: 'Semaine 26', responsable: 'Vie Scolaire' }
        ]
      }
    ],
    indicateurs: [
      {
        id: 'akanga-kpi-1',
        intitule: 'Amélioration visible au niveau de la calligraphie des élèves concernés',
        cible: '≥ 80% d\'élèves en progression notable',
        valeurActuelle: '45% (Phase détection validée)',
        modaliteEvaluation: 'Test de réécriture en fin d’apprentissage & Contrôle de qualité de feuille de copies et cahiers'
      },
      {
        id: 'akanga-kpi-2',
        intitule: 'Adaptation au rythme et aisance dans la maîtrise du timing (exercices/examens)',
        cible: '100% des élèves capables de terminer leurs devoirs dans le temps imparti',
        valeurActuelle: 'En cours d\'observation',
        modaliteEvaluation: 'Retours des professeurs lors des conseils de classe'
      }
    ],
    sourcesVerification: [
      {
        id: 'akanga-src-1',
        intitule: 'Cahiers d\'écriture d\'entraînement individuels',
        type: 'cahier',
        disponible: true,
        responsable: 'M. Maël'
      },
      {
        id: 'akanga-src-2',
        intitule: 'Grille d\'évaluation comparative avant/après et copies d\'examen',
        type: 'document',
        disponible: false,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'akanga-src-3',
        intitule: 'Comptes-rendus des bilans d\'étape par trimestre',
        type: 'document',
        disponible: false,
        responsable: 'Vie Scolaire'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-madio',
    discipline: 'VIE SCOLAIRE',
    intitule: 'MADIO — Respect du cadre de vie, propreté et valorisation des espaces',
    niveaux: ['Collège'],
    parcours: 'Climat & Cadre de Vie',
    objectifsGeneraux: [
      'Développer le sens des responsabilités et du respect du cadre de vie.',
      'Renforcer la solidarité et l\'engagement collectif.',
      'Promouvoir un environnement propre.',
      'Inciter et valoriser la créativité.'
    ],
    objectifsSpecifiques: [
      'Sensibiliser 100% des classes de collège dès la Période 1 sur le respect des salles et des casiers.',
      'Zéro trace ou griffure sur les tables et chaises constatée lors des audits hebdomadaires.',
      'Réaliser au moins 3 concours ou productions artistiques / affichages par trimestre pour valoriser le cadre de vie.'
    ],
    calendrier: 'Période 1 : Sensibilisation | Périodes 2-5 : Mise en œuvre continue',
    periodeLabel: 'Annuel (P1 à P5)',
    pilote: 'Équipe Vie Scolaire & Professeurs Principaux',
    equipeImpliquee: ['Tous les élèves', 'Agents d\'entretien / Femmes de ménage', 'Professeurs principaux', 'Personnel de la vie scolaire'],
    moyensMateriels: [
      'Supports d\'impression et de photocopie (chartes, affiches, grilles de suivi)',
      'Matériel de nettoyage doux et de valorisation des espaces',
      'Affichage mural et panneaux de valorisation'
    ],
    moyensHumains: [
      'Tous les élèves du collège',
      'Les femmes de ménage et agents techniques',
      'Les professeurs principaux',
      'Le personnel de la vie scolaire'
    ],
    activites: [
      {
        id: 'madio-act-1',
        titre: 'Campagne de sensibilisation et affichage de la charte de propreté des salles (P1)',
        description: 'Sensibilisation en Heure de Vie de Classe et diffusion de la charte.',
        status: 'realisee',
        responsable: 'Vie Scolaire & Professeurs Principaux',
        echeance: 'Fin Période 1',
        periode: 'P1',
        sousActivites: [
          { id: 'madio-sub-1-1', titre: 'Rédaction collective de la charte de respect des espaces', status: 'realisee', echeance: 'Semaine 2', responsable: 'CVC / Vie Scolaire' },
          { id: 'madio-sub-1-2', titre: 'Impression et plastification des chartes murales', status: 'realisee', echeance: 'Semaine 3', responsable: 'Vie Scolaire' },
          { id: 'madio-sub-1-3', titre: 'Signature de la charte par les délégués dans chaque classe', status: 'realisee', echeance: 'Semaine 4', responsable: 'Professeurs Principaux' }
        ]
      },
      {
        id: 'madio-act-2',
        titre: 'Mise en place de la grille d\'audit hebdomadaire des salles et casiers',
        description: 'Contrôle de l\'état des tables, chaises, casiers et murs intérieurs/extérieurs.',
        status: 'en_cours',
        responsable: 'Personnel d\'entretien & Vie Scolaire',
        echeance: 'Hebdomadaire (P1-P5)',
        periode: 'P1-P5',
        sousActivites: [
          { id: 'madio-sub-2-1', titre: 'Élaboration de la grille d\'audit standardisée (critères tables, sol, casiers)', status: 'realisee', echeance: 'Semaine 3', responsable: 'Vie Scolaire' },
          { id: 'madio-sub-2-2', titre: 'Passage hebdomadaire du binôme agent d\'entretien / surveillant', status: 'en_cours', echeance: 'Chaque vendredi', responsable: 'Agents' },
          { id: 'madio-sub-2-3', titre: 'Publication du tableau d\'honneur mensuel de la propreté', status: 'non_demarree', echeance: 'Fin de mois', responsable: 'Vie Scolaire' }
        ]
      },
      {
        id: 'madio-act-3',
        titre: 'Organisation du concours trimestriel de la salle la plus propre et créative',
        description: 'Valorisation des initiatives éco-responsables et décoratives des classes.',
        status: 'non_demarree',
        responsable: 'CVC & Vie Scolaire',
        echeance: 'Fin T1 / Fin T2 / Fin T3',
        periode: 'P2-P5',
        sousActivites: [
          { id: 'madio-sub-3-1', titre: 'Vote du jury CVC et délibération trimestrielle', status: 'non_demarree', echeance: 'Semaine 12', responsable: 'CVC' },
          { id: 'madio-sub-3-2', titre: 'Remise du trophée MADIO et récompense de classe', status: 'non_demarree', echeance: 'Fin T1', responsable: 'Direction & Vie Scolaire' }
        ]
      },
      {
        id: 'madio-act-4',
        titre: 'Atelier de remise en état citoyenne et créative des mobiliers dégradés',
        description: 'Mobilisation des éco-délégués et élèves volontaires.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire & Agents',
        echeance: 'Mi-année (Février 2027)',
        periode: 'P3',
        sousActivites: [
          { id: 'madio-sub-4-1', titre: 'Inventaire des tables nécessitant un ponçage ou gommage', status: 'non_demarree', echeance: 'Janvier 2027', responsable: 'Agents' },
          { id: 'madio-sub-4-2', titre: 'Session atelier participatif du mercredi après-midi', status: 'non_demarree', echeance: 'Février 2027', responsable: 'Vie Scolaire' }
        ]
      }
    ],
    indicateurs: [
      {
        id: 'madio-kpi-1',
        intitule: 'Propreté des salles, rangement des tables/chaises, casiers propres et vides',
        cible: '100% de conformité aux audits réguliers',
        valeurActuelle: 'Audit P1 en cours',
        modaliteEvaluation: 'Grilles de contrôle hebdomadaires et état des lieux trimestriel'
      },
      {
        id: 'madio-kpi-2',
        intitule: 'Nombre et qualité des productions et affichages réalisés par trimestre',
        cible: '≥ 3 productions créatives majeures par trimestre',
        valeurActuelle: '1 production en P1',
        modaliteEvaluation: 'Bilan quantitatif et qualitatif des productions'
      }
    ],
    sourcesVerification: [
      {
        id: 'madio-src-1',
        intitule: 'Grilles d\'audit et relevés de propreté des salles de classe',
        type: 'document',
        disponible: true,
        responsable: 'Vie Scolaire & Agents'
      },
      {
        id: 'madio-src-2',
        intitule: 'Photos comparatives des espaces (avant/après)',
        type: 'photo',
        disponible: false,
        responsable: 'CVC / Vie Scolaire'
      },
      {
        id: 'madio-src-3',
        intitule: 'Palmarès et affiches du concours trimestriel',
        type: 'document',
        disponible: false,
        responsable: 'Vie Scolaire'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-no-stress',
    discipline: 'VIE SCOLAIRE',
    intitule: 'NO STRESS — Bien-être, gestion du stress et climat scolaire positif',
    niveaux: ['Collège', 'Lycée'],
    parcours: 'Parcours Santé',
    objectifsGeneraux: [
      'Favoriser et adopter une attitude positive pour gérer et/ou éviter le stress.',
      'Promouvoir le bien-être physique et mental des élèves et du personnel.'
    ],
    objectifsSpecifiques: [
      'Organiser 3 sessions de sensibilisation ciblées en HVC (S2, S4, S6).',
      'Assurer un rythme régulier de 3 séances de relaxation/activités bien-être par semaine entre les semaines 8 et 28.',
      'Améliorer de 25% le score de sérénité et de climat scolaire dans l\'enquête annuelle de satisfaction.'
    ],
    calendrier: 'Semaines 2, 4, 6 : Sensibilisation et organisation (HVC) | Semaines 8-28 : Mise en œuvre (3 séances/sem)',
    periodeLabel: 'S2 à S28',
    pilote: 'Infirmière scolaire & Équipe Vie Scolaire',
    equipeImpliquee: ['Élèves Collège & Lycée', 'Délégués', 'CVC', 'CVL', 'Infirmière scolaire', 'Personnel de la vie scolaire'],
    moyensMateriels: [
      'Impression (guides de respiration, fiches conseils)',
      'Baffle Bluetooth / matériel audio de relaxation',
      'Salle polyvalente, espaces verts et piscine'
    ],
    moyensHumains: [
      'Élèves Collège et Lycée',
      'Délégués des classes, CVC et CVL',
      'Infirmière de l\'établissement',
      'Personnel de la vie scolaire'
    ],
    activites: [
      {
        id: 'nostress-act-1',
        titre: 'Ateliers de sensibilisation en Heure de Vie de Classe (S2, S4, S6)',
        description: 'Identification des sources de stress et transmission d\'outils d\'auto-régulation.',
        status: 'realisee',
        responsable: 'Infirmière & Professeurs Principaux',
        echeance: 'Semaine 6',
        periode: 'P1'
      },
      {
        id: 'nostress-act-2',
        titre: 'Mise en place du planning des séances hebdomadaires (3 séances/semaine)',
        description: 'Réservation salle polyvalente / piscine et calage des créneaux méridiens.',
        status: 'en_cours',
        responsable: 'Vie Scolaire',
        echeance: 'Semaine 8',
        periode: 'P1-P2'
      },
      {
        id: 'nostress-act-3',
        titre: 'Déploiement effectif des 3 séances hebdomadaires de bien-être (S8 à S28)',
        description: 'Séances de sophrologie, étirements, natation détente et écoute active.',
        status: 'non_demarree',
        responsable: 'Infirmière & Animateurs Vie Scolaire',
        echeance: 'Semaine 28',
        periode: 'P2-P4'
      },
      {
        id: 'nostress-act-4',
        titre: 'Passation de l\'enquête de satisfaction sur le climat scolaire et gestion du stress',
        description: 'Questionnaire numérique anonyme élèves et personnel.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire & Infirmière',
        echeance: 'Semaine 28 (Fin Avril 2027)',
        periode: 'P4'
      }
    ],
    indicateurs: [
      {
        id: 'nostress-kpi-1',
        intitule: 'Nombre de séances réalisées par semaine',
        cible: '3 séances / semaine sur 20 semaines (soit 60 séances au total)',
        valeurActuelle: 'Planning en cours de lancement',
        modaliteEvaluation: 'Feuilles d\'émargement et registre de présence aux ateliers'
      },
      {
        id: 'nostress-kpi-2',
        intitule: 'Participation active et qualité du climat scolaire perçu',
        cible: '≥ 150 participants réguliers et score de satisfaction > 85%',
        valeurActuelle: 'En attente enquête S28',
        modaliteEvaluation: 'Enquête de satisfaction annuelle'
      }
    ],
    sourcesVerification: [
      {
        id: 'nostress-src-1',
        intitule: 'Cahiers d\'émargement et fiches de présence aux séances',
        type: 'document',
        disponible: true,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'nostress-src-2',
        intitule: 'Résultats consolidés de l\'enquête de satisfaction climat scolaire',
        type: 'enquete',
        disponible: false,
        responsable: 'Infirmière'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-ados-resp',
    discipline: 'VIE SCOLAIRE',
    intitule: 'ADOS RESPONSABLES — Parcours Avenir, orientation et ambition',
    niveaux: ['Collège', 'Lycée'],
    parcours: 'Parcours Avenir',
    objectifsGeneraux: [
      'Accompagner l’élève dans son parcours avenir.',
      'Sensibiliser et rendre l’élève acteur de son orientation.',
      'Stimuler ses ambitions.',
      'Aider l’élève à réaliser une orientation cohérente.'
    ],
    objectifsSpecifiques: [
      'Contacter au moins 20 anciens élèves lors de la Période 1 pour recueil de témoignages.',
      'Collecter et monter une banque de 15 capsules vidéo inspirantes en Période 2.',
      'Diffuser et débattre en classe en Périodes 3-4 pour 100% des élèves de 3ème et 2nde.',
      'Atteindre 95% de choix de spécialités et de filières validés et cohérents au conseil de classe T3.'
    ],
    calendrier: 'Période 1 : Contact anciens élèves | Période 2 : Collecte vidéos | Périodes 3-4 : Projection en classe',
    periodeLabel: 'P1 à P4',
    pilote: 'PRIO & Équipe Vie Scolaire',
    equipeImpliquee: ['Personnel de la vie scolaire', 'Anciens élèves (Alumni)', 'Professeurs principaux', 'Délégués des classes', 'PRIO (Psychologue de l\'Éducation Nationale / Orientation)'],
    moyensMateriels: [
      'Salles équipées (ordinateur, vidéoprojecteur, baffle, connexion Internet)',
      'Supports d\'impression (fiches bilan d\'orientation, guides filières)',
      'Plateforme de stockage vidéo sécurisée'
    ],
    moyensHumains: [
      'Personnel de la vie scolaire',
      'Anciens élèves ambassadeurs',
      'Professeurs principaux',
      'Délégués de classe',
      'PRIO'
    ],
    activites: [
      {
        id: 'ados-act-1',
        titre: 'Prise de contact avec les anciens élèves et cadrage du projet (P1)',
        description: 'Envoi des courriers d\'invitation, grille d\'interview et explications.',
        status: 'realisee',
        responsable: 'PRIO & Vie Scolaire',
        echeance: 'Fin Octobre 2026',
        periode: 'P1'
      },
      {
        id: 'ados-act-2',
        titre: 'Collecte, tri et montage des capsules vidéo de témoignages (P2)',
        description: 'Vérification de la qualité des vidéos et classement par filières/domaines.',
        status: 'en_cours',
        responsable: 'Vie Scolaire & Délégués',
        echeance: 'Décembre 2026',
        periode: 'P2'
      },
      {
        id: 'ados-act-3',
        titre: 'Projections et débats animés en classe (3ème et 2nde) (P3-P4)',
        description: 'Sessions d\'échanges avec les élèves autour des choix de spécialités et parcours.',
        status: 'non_demarree',
        responsable: 'Professeurs Principaux & PRIO',
        echeance: 'Mars 2027',
        periode: 'P3-P4'
      },
      {
        id: 'ados-act-4',
        titre: 'Suivi individualisé et bilan des vœux au Conseil de classe T3',
        description: 'Analyse de la cohérence des choix de spécialités post-seconde et post-troisième.',
        status: 'non_demarree',
        responsable: 'Professeurs Principaux & Direction',
        echeance: 'Juin 2027',
        periode: 'P5'
      }
    ],
    indicateurs: [
      {
        id: 'ados-kpi-1',
        intitule: 'Participation active des élèves et des anciens élèves (nombre de vidéos & participants)',
        cible: '≥ 20 vidéos collectées et 100% de classes touchées',
        valeurActuelle: '12 anciens élèves contactés',
        modaliteEvaluation: 'Comptabilisation des capsules et présences'
      },
      {
        id: 'ados-kpi-2',
        intitule: 'Choix de spécialités et orientation cohérente validée au conseil de classe T3',
        cible: '≥ 95% de vœux d\'orientation validés positivement',
        valeurActuelle: 'En cours',
        modaliteEvaluation: 'Procès-verbaux des conseils de classe du 3ème trimestre'
      }
    ],
    sourcesVerification: [
      {
        id: 'ados-src-1',
        intitule: 'Banque numérique de vidéos de témoignages des anciens élèves',
        type: 'document',
        disponible: true,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'ados-src-2',
        intitule: 'Fiches de vœux d\'orientation et avis des conseils de classe T3',
        type: 'pv',
        disponible: false,
        responsable: 'PRIO / Direction'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-accueil-6eme',
    discipline: 'VIE SCOLAIRE',
    intitule: 'Journée d’accueil et d’intégration 6ème',
    niveaux: ['6ème'],
    parcours: 'Climat & Cadre de Vie',
    objectifsGeneraux: [
      'Faciliter la transition entre l’école primaire et le collège.',
      'Familiariser les nouveaux élèves avec leur environnement, en se rapprochant au plus près de leurs besoins au quotidien.',
      'Renforcer leur confiance en soi, encourager l’esprit d’équipe et créer des moments de rires et de détente.',
      'Permettre une cohésion de la classe dès les premiers jours.'
    ],
    objectifsSpecifiques: [
      'Accueillir 100% des élèves de 6ème le vendredi 11 septembre 2026.',
      'Organiser un rallye découverte du collège et 6 ateliers ludiques et sportifs de cohésion.',
      'Obtenir un taux de satisfaction et de sentiment de sécurité supérieur à 90% sur l\'enquête post-journée.'
    ],
    calendrier: 'Vendredi 11 septembre 2026',
    periodeLabel: '11 Septembre 2026',
    pilote: 'CPE & Équipe Vie Scolaire',
    equipeImpliquee: [
      'Tout le personnel de l\'établissement',
      'Infirmière scolaire',
      'Documentaliste (CDI)',
      'Direction',
      'Enseignants',
      'Femmes de ménage et agents techniques',
      'Personnel de la vie scolaire'
    ],
    moyensMateriels: [
      'Salles de classes, cour et installations sportives',
      'Imprimante et photocopieuse (livrets d\'accueil, questionnaires de rallye)',
      'Matériel sportif et didactique'
    ],
    moyensHumains: [
      'Tout le personnel de l\'établissement',
      'Équipe vie scolaire au complet',
      'Professeurs principaux de 6ème'
    ],
    activites: [
      {
        id: 'acc6-act-1',
        titre: 'Préparation des livrets d\'accueil et kits découverte du collège',
        description: 'Impression des fiches repères et préparation des badges élèves.',
        status: 'realisee',
        responsable: 'Vie Scolaire',
        echeance: '08 septembre 2026',
        periode: 'P1'
      },
      {
        id: 'acc6-act-2',
        titre: 'Déroulement de la journée d\'intégration (11 sept 2026) : rallye et ateliers',
        description: 'Ateliers sportifs, découverte du CDI, visite guidée de la vie scolaire et jeux de cohésion.',
        status: 'realisee',
        responsable: 'Toute l\'équipe',
        echeance: '11 septembre 2026',
        periode: 'P1'
      },
      {
        id: 'acc6-act-3',
        titre: 'Passation et dépouillement de l\'enquête de satisfaction d\'accueil',
        description: 'Recueil des ressentis des élèves et des familles.',
        status: 'realisee',
        responsable: 'Vie Scolaire',
        echeance: '18 septembre 2026',
        periode: 'P1'
      },
      {
        id: 'acc6-act-4',
        titre: 'Bilan en équipe pédagogique et repérage des élèves ayant besoin d\'un suivi spécifique',
        description: 'Ajustements pour l\'accompagnement personnalisé.',
        status: 'realisee',
        responsable: 'CPE & Professeurs Principaux',
        echeance: 'Fin Septembre 2026',
        periode: 'P1'
      }
    ],
    indicateurs: [
      {
        id: 'acc6-kpi-1',
        intitule: 'Taux de participation et d\'implication des élèves de 6ème',
        cible: '100% de présence des élèves inscrits',
        valeurActuelle: '100% réalisé (Toutes classes de 6ème)',
        atteint: true,
        modaliteEvaluation: 'Feuilles d\'émargement de rentrée'
      },
      {
        id: 'acc6-kpi-2',
        intitule: 'Sentiment de confiance, de sécurité et cohésion de classe',
        cible: '≥ 90% d\'avis très favorables',
        valeurActuelle: '94% de satisfaction mesurée',
        atteint: true,
        modaliteEvaluation: 'Enquête de satisfaction post-intégration'
      }
    ],
    sourcesVerification: [
      {
        id: 'acc6-src-1',
        intitule: 'Questionnaires de satisfaction dépouillés',
        type: 'enquete',
        disponible: true,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'acc6-src-2',
        intitule: 'Feuilles d\'émargement et livret du rallye 6ème',
        type: 'document',
        disponible: true,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'acc6-src-3',
        intitule: 'Compte-rendu du bilan d\'intégration présenté en conseil pédagogique',
        type: 'pv',
        disponible: true,
        responsable: 'Direction / CPE'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-liaison-cm2-6eme',
    discipline: 'VIE SCOLAIRE',
    intitule: 'Journée de familiarisation CM2-6ème (Liaison École-Collège)',
    niveaux: ['6ème', 'CM2'],
    parcours: 'Méthodologie & Réussite',
    objectifsGeneraux: [
      'Favoriser un climat de confiance et de bienveillance pour le passage en 6ème.',
      'Permettre aux élèves de CM2 de se projeter plus sereinement dans leur future scolarité.',
      'Valoriser les enseignements du collège à travers des ateliers pratiques et des jeux ludiques.',
      'Favoriser l’interaction interpersonnelle et créer une continuité école-collège.'
    ],
    objectifsSpecifiques: [
      'Accueillir les classes de CM2 du secteur le mercredi 24 mars 2027.',
      'Faire animer 8 ateliers pratiques interdisciplinaires par les collégiens et enseignants.',
      'Atteindre 95% de satisfaction auprès des écoliers, professeurs des écoles et encadrants.'
    ],
    calendrier: 'Mercredi 24 mars 2027',
    periodeLabel: '24 Mars 2027',
    pilote: 'Commission Liaison École-Collège & Vie Scolaire',
    equipeImpliquee: [
      'Tout le personnel de l\'établissement',
      'Enseignants du collège et professeurs des écoles (CM2)',
      'Infirmière scolaire',
      'Documentaliste',
      'Direction',
      'Personnel de la vie scolaire',
      'Femmes de ménage'
    ],
    moyensMateriels: [
      'Salles de classes et laboratoires de sciences',
      'Matériel sportif et didactique',
      'Supports d\'accueil et énigmes de découverte'
    ],
    moyensHumains: [
      'Tout le personnel de l\'établissement',
      'Équipes pédagogiques CM2 et 6ème',
      'Élèves tuteurs de 6ème'
    ],
    activites: [
      {
        id: 'cm2-act-1',
        titre: 'Réunions préparatoires de coordination avec les directeurs d\'écoles et professeurs de CM2',
        description: 'Définition du programme des ateliers et des créneaux de visite.',
        status: 'non_demarree',
        responsable: 'Direction & CPE',
        echeance: 'Janvier 2027',
        periode: 'P3'
      },
      {
        id: 'cm2-act-2',
        titre: 'Conception des 8 ateliers pratiques ludiques (Sciences, EPS, Langues, CDI, Vie Scolaire)',
        description: 'Préparation des supports et formation des élèves de 6ème tuteurs.',
        status: 'non_demarree',
        responsable: 'Enseignants & Vie Scolaire',
        echeance: 'Début Mars 2027',
        periode: 'P4'
      },
      {
        id: 'cm2-act-3',
        titre: 'Accueil et animation de la journée de familiarisation (24 mars 2027)',
        description: 'Rotation sur les ateliers, déjeuner partagé et remise du passeport collégien.',
        status: 'non_demarree',
        responsable: 'Toute l\'équipe',
        echeance: '24 mars 2027',
        periode: 'P4'
      },
      {
        id: 'cm2-act-4',
        titre: 'Passation des questionnaires de satisfaction et bilan de continuité pédagogique',
        description: 'Analyse des retours CM2, enseignants et parents.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire',
        echeance: 'Avril 2027',
        periode: 'P4'
      }
    ],
    indicateurs: [
      {
        id: 'cm2-kpi-1',
        intitule: 'Taux de participation des élèves de CM2 et nombre d\'ateliers réalisés',
        cible: '≥ 95% des élèves de CM2 du secteur et 8 ateliers réalisés conformément',
        valeurActuelle: 'Programmé pour Mars 2027',
        modaliteEvaluation: 'Observation de la participation et des interactions durant les ateliers'
      },
      {
        id: 'cm2-kpi-2',
        intitule: 'Taux de satisfaction des élèves et des équipes éducatives',
        cible: '≥ 90% d\'avis positifs sur la transition',
        valeurActuelle: 'En attente',
        modaliteEvaluation: 'Questionnaire de satisfaction avec bilan (CM2, enseignants, encadrants)'
      }
    ],
    sourcesVerification: [
      {
        id: 'cm2-src-1',
        intitule: 'Grille d\'observation et feuille de route des ateliers CM2',
        type: 'document',
        disponible: false,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'cm2-src-2',
        intitule: 'Questionnaires de satisfaction consolidés (CM2 / Professeurs des écoles)',
        type: 'enquete',
        disponible: false,
        responsable: 'Commission Liaison École-Collège'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-aide-devoirs',
    discipline: 'VIE SCOLAIRE',
    intitule: 'Aide aux devoirs & Devoirs Faits — Organisation et autonomie',
    niveaux: ['Collège'],
    parcours: 'Méthodologie & Réussite',
    objectifsGeneraux: [
      'Améliorer l’organisation personnelle et lutter contre le décrochage scolaire.',
      'Accompagner les élèves dans leur travail personnel.',
      'Renforcer les méthodes de travail et l\'autonomie.',
      'Favoriser l’égalité des chances et améliorer l’autonomie des élèves.'
    ],
    objectifsSpecifiques: [
      'Offrir 4 créneaux hebdomadaires d\'aide aux devoirs encadrée tout au long des Périodes 1 à 5.',
      'Réduire de 50% les devoirs non faits signalés sur le logiciel de vie scolaire.',
      'Augmenter l\'autonomie d\'apprentissage de 80% des élèves inscrits au dispositif.'
    ],
    calendrier: 'Périodes 1 à 5 (Suivi continu annuel)',
    periodeLabel: 'P1 à P5 (Annuel)',
    pilote: 'Coordinateur Devoirs Faits & Vie Scolaire',
    equipeImpliquee: ['Personnel de la vie scolaire', 'Professeurs disponibles (un par pôle disciplinaire : Sciences, Lettres, Langues)'],
    moyensMateriels: [
      'Salles de classe équipées (tables, chaises, ordinateurs pour consultation manuels numériques)',
      'Manuels scolaires de référence et fiches méthodologiques'
    ],
    moyensHumains: [
      'Personnel de la vie scolaire (Surveillants et assistants d\'éducation)',
      'Professeurs volontaires référents par pôle'
    ],
    activites: [
      {
        id: 'aide-act-1',
        titre: 'Identification des besoins et inscription des élèves ciblés (P1)',
        description: 'Recueil des fiches de liaison auprès des professeurs principaux.',
        status: 'realisee',
        responsable: 'Vie Scolaire & Professeurs',
        echeance: 'Mi-Septembre 2026',
        periode: 'P1'
      },
      {
        id: 'aide-act-2',
        titre: 'Mise en place de l\'emploi du temps des séances et binômage assistants/professeurs',
        description: 'Organisation de 4 créneaux hebdomadaires par niveau.',
        status: 'en_cours',
        responsable: 'Coordinateur & Vie Scolaire',
        echeance: 'Fin Septembre 2026',
        periode: 'P1'
      },
      {
        id: 'aide-act-3',
        titre: 'Animation continue des séances d\'aide aux devoirs (P1 à P5)',
        description: 'Accompagnement méthodologique, vérification de l\'agenda, entraide entre pairs.',
        status: 'non_demarree',
        responsable: 'Équipe d\'encadrement',
        echeance: 'Juin 2027',
        periode: 'P1-P5'
      },
      {
        id: 'aide-act-4',
        titre: 'Audit trimestriel du nombre de devoirs non faits et réajustement des listes',
        description: 'Extraction des statistiques et échanges en commission éducative.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire & Professeurs',
        echeance: 'Fin de chaque trimestre (T1, T2, T3)',
        periode: 'P2, P3, P5'
      }
    ],
    indicateurs: [
      {
        id: 'aide-kpi-1',
        intitule: 'Taux de participation et d’assiduité des élèves aux séances',
        cible: '≥ 85% d\'assiduité régulière des inscrits',
        valeurActuelle: 'Inscriptions P1 en cours',
        modaliteEvaluation: 'Relevé d\'appel et d\'émargement quotidien de l\'aide aux devoirs'
      },
      {
        id: 'aide-kpi-2',
        intitule: 'Diminution du nombre de devoirs non faits et progression de l\'autonomie',
        cible: 'Baisse de ≥ 50% des incidents "devoir non fait"',
        valeurActuelle: 'Mesure de base en cours',
        modaliteEvaluation: 'Statistiques vie scolaire et bilans trimestriels'
      }
    ],
    sourcesVerification: [
      {
        id: 'aide-src-1',
        intitule: 'Registres d\'assiduité et feuilles d\'appel journalières',
        type: 'document',
        disponible: true,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'aide-src-2',
        intitule: 'Rapports statistiques trimestriels des devoirs non faits',
        type: 'document',
        disponible: false,
        responsable: 'Vie Scolaire'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-ebep',
    discipline: 'VIE SCOLAIRE',
    intitule: 'Prise en charge des EBEP (Élèves à Besoins Éducatifs Particuliers)',
    niveaux: ['Collège', 'Lycée'],
    parcours: 'Inclusion Scolaire',
    objectifsGeneraux: [
      'Garantir une intégration effective et un soutien adapté pour la réussite scolaire.',
      'Impliquer les parents dans le processus éducatif.'
    ],
    objectifsSpecifiques: [
      'Mettre en œuvre 100% des aménagements prescrits (PAP, PPS, PPRE, aménagements d\'examens) dès le 1er trimestre.',
      'Tenir au minimum 3 réunions de suivi individualisé par élève avec l\'équipe éducative et la famille.',
      'Zéro décrochage ou rupture de scolarité parmi les élèves EBEP accompagnés.'
    ],
    calendrier: 'Périodes 1 à 5 (Suivi continu annuel)',
    periodeLabel: 'P1 à P5 (Annuel)',
    pilote: 'Référent Inclusion / CPE',
    equipeImpliquee: ['Tous les professeurs', 'Personnel de la vie scolaire', 'Direction de l\'établissement', 'Parents d\'élèves', 'Professionnels de santé (Infirmière, AESH)'],
    moyensMateriels: [
      'Imprimante et photocopieuse (dossiers confidentiels, fiches de suivi PAP/PPS)',
      'Salles de classe équipées (matériel ergonomique, logiciels d\'accessibilité)'
    ],
    moyensHumains: [
      'Tous les professeurs',
      'Personnel de la vie scolaire',
      'Direction',
      'Parents d\'élèves',
      'AESH et infirmière'
    ],
    activites: [
      {
        id: 'ebep-act-1',
        titre: 'Recensement et actualisation des dossiers individualisés (PAP, PPS, PPRE, PAI) (P1)',
        description: 'Transmission des fiches synthétiques d\'aménagements à l\'ensemble des équipes.',
        status: 'realisee',
        responsable: 'CPE & Infirmière',
        echeance: 'Fin Septembre 2026',
        periode: 'P1'
      },
      {
        id: 'ebep-act-2',
        titre: 'Organisation des réunions de concertation avec les familles et équipes éducatives',
        description: 'Point d\'étape individuel sur les adaptations pédagogiques.',
        status: 'en_cours',
        responsable: 'Direction & CPE',
        echeance: 'Octobre - Novembre 2026',
        periode: 'P1-P2'
      },
      {
        id: 'ebep-act-3',
        titre: 'Suivi trimestriel des résultats scolaires et du bien-être des EBEP',
        description: 'Analyse comparative avant/après accompagnement lors des bilans de vie scolaire.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire & Professeurs',
        echeance: 'Trimestriel (T1, T2, T3)',
        periode: 'P2-P5'
      },
      {
        id: 'ebep-act-4',
        titre: 'Instruction des dossiers d\'aménagements d\'épreuves d\'examen (DNB, Baccalauréat)',
        description: 'Dépôt des demandes et organisation des tiers-temps / secrétaires de lecteur.',
        status: 'non_demarree',
        responsable: 'Secrétariat & Vie Scolaire',
        echeance: 'Décembre 2026',
        periode: 'P2'
      }
    ],
    indicateurs: [
      {
        id: 'ebep-kpi-1',
        intitule: 'Mise en place effective des aménagements (PAP, PPS, adaptations) et suivi des dossiers',
        cible: '100% des dossiers EBEP instruits et mis en application',
        valeurActuelle: 'Dossiers P1 identifiés à 100%',
        atteint: true,
        modaliteEvaluation: 'Réunions de suivi et comptes-rendus des équipes éducatives'
      },
      {
        id: 'ebep-kpi-2',
        intitule: 'Taux de participation des parents aux réunions de suivi & Absence de décrochage',
        cible: '≥ 95% de présence des familles et 0 rupture de scolarité',
        valeurActuelle: 'En cours',
        modaliteEvaluation: 'Bilans trimestriels de la Vie scolaire et équipes pédagogiques'
      }
    ],
    sourcesVerification: [
      {
        id: 'ebep-src-1',
        intitule: 'Dossiers individualisés sécurisés (PAP, PPS, PPRE, notifications MDPH)',
        type: 'document',
        disponible: true,
        responsable: 'Direction / CPE'
      },
      {
        id: 'ebep-src-2',
        intitule: 'Comptes-rendus des équipes éducatives et fiches d\'entretiens réguliers',
        type: 'pv',
        disponible: true,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'ebep-src-3',
        intitule: 'Tableau de suivi des résultats et de l\'assiduité des EBEP',
        type: 'document',
        disponible: false,
        responsable: 'Vie Scolaire'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-elections-democratie',
    discipline: 'VIE SCOLAIRE',
    intitule: 'Semaine de la démocratie scolaire : Élections Délégués, Éco-délégués, CVC et CVL',
    niveaux: ['Collège', 'Lycée'],
    parcours: 'Parcours Citoyen',
    objectifsGeneraux: [
      'Promouvoir l’engagement citoyen des élèves.',
      'Favoriser le développement des compétences civiques et assurer l’inclusivité.',
      'Impliquer activement les élèves dans la vie de la classe et de l’établissement.'
    ],
    objectifsSpecifiques: [
      'Organiser les élections des délégués de classe du 5 au 10 octobre 2026 dans 100% des divisions.',
      'Organiser les élections CVC, CVL et Éco-délégués du 13 au 16 octobre 2026.',
      'Atteindre un taux de participation des élèves supérieur à 95% avec au moins 2 binômes candidats par classe.'
    ],
    calendrier: '5 au 10 octobre 2026 (Délégués) | 13 au 16 octobre 2026 (CVC, CVL, Éco-délégués)',
    periodeLabel: '05 au 16 Octobre 2026',
    pilote: 'CPE & Professeurs Principaux',
    equipeImpliquee: ['Personnel de la vie scolaire', 'Professeurs principaux', 'Direction', 'Élèves Collège & Lycée'],
    moyensMateriels: [
      'Salles de classe aménagées en bureaux de vote',
      'Urnes transparentes et isoloirs',
      'Imprimante et photocopieuse (bulletins de vote, professions de foi, procès-verbaux)'
    ],
    moyensHumains: [
      'Personnel de la vie scolaire',
      'Professeurs principaux',
      'Élèves assesseurs et scrutateurs'
    ],
    activites: [
      {
        id: 'elec-act-1',
        titre: 'Appel à candidatures et affichage des professions de foi',
        description: 'Sensibilisation au rôle de représentant et dépôt officiel des candidatures.',
        status: 'realisee',
        responsable: 'Vie Scolaire & Professeurs Principaux',
        echeance: '02 octobre 2026',
        periode: 'P1'
      },
      {
        id: 'elec-act-2',
        titre: 'Scrutin des délégués de classe (5 au 10 octobre 2026)',
        description: 'Vote à bulletin secret avec passage par l\'isoloir et émargement.',
        status: 'en_cours',
        responsable: 'Professeurs Principaux & Délégués',
        echeance: '10 octobre 2026',
        periode: 'P1'
      },
      {
        id: 'elec-act-3',
        titre: 'Scrutin pour les instances CVC, CVL et Éco-délégués (13 au 16 octobre 2026)',
        description: 'Tenue du bureau de vote centralisé au foyer / vie scolaire.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire',
        echeance: '16 octobre 2026',
        periode: 'P1'
      },
      {
        id: 'elec-act-4',
        titre: 'Proclamation des résultats, saisie des PV d\'élection et installation des instances',
        description: 'Publication des trombinoscopes et transmission au rectorat.',
        status: 'non_demarree',
        responsable: 'Direction & CPE',
        echeance: '19 octobre 2026',
        periode: 'P1'
      }
    ],
    indicateurs: [
      {
        id: 'elec-kpi-1',
        intitule: 'Nombre de candidatures déposées par classe et pour les instances',
        cible: '≥ 2 candidatures par division et scrutin complet',
        valeurActuelle: 'Candidatures enregistrées',
        modaliteEvaluation: 'Registres de candidatures'
      },
      {
        id: 'elec-kpi-2',
        intitule: 'Taux de participation globale aux élections',
        cible: '≥ 95% de votants',
        valeurActuelle: 'En cours de dépouillement',
        modaliteEvaluation: 'Procès-verbaux d\'élections et listes d\'émargement'
      }
    ],
    sourcesVerification: [
      {
        id: 'elec-src-1',
        intitule: 'Procès-verbaux d\'élections signés de toutes les classes',
        type: 'pv',
        disponible: true,
        responsable: 'Professeurs Principaux'
      },
      {
        id: 'elec-src-2',
        intitule: 'Listes d\'émargement certifiées et bulletins de vote sous scellés',
        type: 'pv',
        disponible: true,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'elec-src-3',
        intitule: 'Bilan qualitatif de l\'organisation et de la participation',
        type: 'document',
        disponible: false,
        responsable: 'CPE'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  },
  {
    id: 'proj-formation-delegues',
    discipline: 'VIE SCOLAIRE',
    intitule: 'Formation des délégués de classe, CVC et CVL',
    niveaux: ['Collège', 'Lycée'],
    parcours: 'Parcours Citoyen',
    objectifsGeneraux: [
      'Connaître les droits, devoirs et missions des délégués.',
      'Accompagner les délégués dans l’acquisition des compétences liées à leur fonction.',
      'Renforcer une communication respectueuse et constructive avec les élèves et les adultes.'
    ],
    objectifsSpecifiques: [
      'Former 100% des délégués titulaires et suppléants élus les mercredis 5, 12 et 18 novembre 2026.',
      'Valider la maîtrise du rôle en conseil de classe via des simulations et mises en situation concrètes.',
      'Obtenir au moins 85% de réussite au quiz final de validation des connaissances civiques et institutionnelles.'
    ],
    calendrier: 'Mercredi 5, 12 et 18 novembre 2026',
    periodeLabel: '05, 12 et 18 Novembre 2026',
    pilote: 'Équipe Vie Scolaire & Professeurs Principaux',
    equipeImpliquee: ['Personnel de la vie scolaire', 'Professeurs principaux', 'Direction', 'Délégués élus'],
    moyensMateriels: [
      'Salle polyvalente équipée (vidéoprojecteur, tables en îlots)',
      'Imprimante et photocopieuse (Livret du délégué, fiches de préparation de conseil de classe, quiz)',
      'Supports multimédias'
    ],
    moyensHumains: [
      'Personnel de la vie scolaire (CPE et assistants d\'éducation formateurs)',
      'Professeurs principaux animateurs d\'ateliers'
    ],
    activites: [
      {
        id: 'form-act-1',
        titre: 'Module 1 (05 nov 2026) : Rôles, droits, devoirs et instances de l\'établissement',
        description: 'Présentation des instances, posture du représentant et règles de confidentialité.',
        status: 'non_demarree',
        responsable: 'CPE',
        echeance: '05 novembre 2026',
        periode: 'P2'
      },
      {
        id: 'form-act-2',
        titre: 'Module 2 (12 nov 2026) : Communication, écoute active et gestion des conflits',
        description: 'Jeux de rôle pour savoir recueillir l\'avis des camarades sans jugement.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire & Professeurs',
        echeance: '12 novembre 2026',
        periode: 'P2'
      },
      {
        id: 'form-act-3',
        titre: 'Module 3 (18 nov 2026) : Préparation et simulation du Conseil de classe',
        description: 'Rédaction du compte-rendu avant/pendant/après la séance et passation du Quiz.',
        status: 'non_demarree',
        responsable: 'Vie Scolaire & Direction',
        echeance: '18 novembre 2026',
        periode: 'P2'
      },
      {
        id: 'form-act-4',
        titre: 'Évaluation des prestations lors des premiers conseils de classe du T1',
        description: 'Bilan de la prise de parole et qualité de la restitution aux camarades.',
        status: 'non_demarree',
        responsable: 'Professeurs Principaux & CPE',
        echeance: 'Décembre 2026',
        periode: 'P2'
      }
    ],
    indicateurs: [
      {
        id: 'form-kpi-1',
        intitule: 'Taux de participation à la formation des délégués',
        cible: '≥ 95% de présence des élus',
        valeurActuelle: 'Prévu pour Novembre 2026',
        modaliteEvaluation: 'Feuilles d\'émargement des 3 journées de formation'
      },
      {
        id: 'form-kpi-2',
        intitule: 'Acquisition des rôles et missions (Quiz de fin de formation)',
        cible: '≥ 85% de réussite au quiz de validation',
        valeurActuelle: 'En attente',
        modaliteEvaluation: 'Quiz de fin de formation et qualité des simulations'
      },
      {
        id: 'form-kpi-3',
        intitule: 'Conseil de classe : qualité de la prise de parole et du compte-rendu',
        cible: '100% des conseils de classe avec intervention structurée',
        valeurActuelle: 'En attente T1',
        modaliteEvaluation: 'Évaluation par les présidents de conseil de classe'
      }
    ],
    sourcesVerification: [
      {
        id: 'form-src-1',
        intitule: 'Feuilles de présence émargées des 3 sessions de formation',
        type: 'document',
        disponible: false,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'form-src-2',
        intitule: 'Résultats corrigés et statistiques du quiz de fin de formation',
        type: 'document',
        disponible: false,
        responsable: 'Vie Scolaire'
      },
      {
        id: 'form-src-3',
        intitule: 'Exemplaires des comptes-rendus de conseil de classe rédigés par les délégués',
        type: 'pv',
        disponible: false,
        responsable: 'Délégués & Professeurs Principaux'
      }
    ],
    dateCreation: '2026-07-06',
    dateDerniereMaj: '2026-07-06'
  }
];

export const INITIAL_POINTS_ETAPE: PointEtape[] = [
  {
    id: 'pe-rentree',
    titre: 'Validation Initiale du Dossier de Rentrée 2026-2027',
    datePrevue: '2026-07-06',
    periode: 'Rentrée',
    description: 'JOUR 1 : Déclinaison des priorités identifiées en projets concrets par discipline et validation du dossier.',
    statut: 'valide',
    actionsAssociees: ['Cadrage des 10 projets', 'Attribution des moyens', 'Vérification de la conformité SMART'],
    bilanSynthese: 'Dossier de rentrée validé en commission le 06 juillet 2026 avec 10 projets prioritaires pour la Vie Scolaire.'
  },
  {
    id: 'pe-toussaint',
    titre: 'Point d\'étape Toussaint (Fin Trimestre 1 - Phase 1)',
    datePrevue: '2026-10-23',
    periode: 'Toussaint',
    description: 'Bilan de la journée d\'intégration 6ème, des élections de délégués, lancement d\'AKANGA et amorce d\'ADOS RESPONSABLES.',
    statut: 'en_cours',
    actionsAssociees: ['Analyse de l\'intégration 6ème', 'Validation des PV d\'élection', 'Recensement 100% des EBEP'],
    bilanSynthese: 'Accueil 6ème réussi (94% de satisfaction). Élections programmées début octobre.'
  },
  {
    id: 'pe-mi-annee',
    titre: 'Point d\'étape Mi-Année (Janvier / Février 2027)',
    datePrevue: '2027-02-05',
    periode: 'Mi-année',
    description: 'Bilan intermédiaire : formation des délégués, état des lieux MADIO et NO STRESS, orientation post-seconde.',
    statut: 'a_venir',
    actionsAssociees: ['Contrôle d\'état des lieux des salles MADIO', 'Suivi des 3 séances/semaine NO STRESS', 'Projections vidéos ADOS RESPONSABLES']
  },
  {
    id: 'pe-fin-annee',
    titre: 'Point d\'étape Fin d\'Année & Bilan Global 2026-2027',
    datePrevue: '2027-06-25',
    periode: 'Fin d\'année',
    description: 'Clôture de l\'ensemble des projets, analyse des KPI finaux, compilation des sources de vérification et rapport annuel.',
    statut: 'a_venir',
    actionsAssociees: ['Audit des résultats d\'examens EBEP', 'Test final calligraphie AKANGA', 'Bilan d\'orientation 3ème/2nde']
  }
];

export const INITIAL_QUESTIONS_CADRAGE: QuestionCadrage[] = [
  {
    id: 'qc-1',
    question: 'Chaque discipline propose-t-elle au minimum 3 projets pour l’année ?',
    explication: 'La discipline Vie Scolaire propose ici 10 projets structurés (largement supérieur au seuil minimal de 3).',
    reponseValidee: true,
    arbitrage: 'Conformité totale : 10 projets détaillés et budgétés.',
    responsableValidation: 'Commission Vie Scolaire'
  },
  {
    id: 'qc-2',
    question: 'Les projets sont-ils cohérents avec l’éphéméride, les indicateurs, l’analyse des résultats et le Plan Avenir ?',
    explication: 'Les projets sont articulés avec les temps forts de l\'année scolaire (Intégration, Élections, Conseils de classe, Liaison CM2).',
    reponseValidee: true,
    arbitrage: 'Parfaite concordance avec le calendrier officiel 2026-2027.',
    responsableValidation: 'CPE & Direction'
  },
  {
    id: 'qc-3',
    question: 'Les projets sont-ils équilibrés entre les niveaux ou concentrés sur certaines classes ?',
    explication: 'Équilibre assuré : actions dédiées 6ème (accueil), liaison CM2-6ème, Collège complet (AKANGA, MADIO, Aide aux devoirs), et Collège/Lycée (NO STRESS, ADOS, Démocratie, EBEP).',
    reponseValidee: true,
    arbitrage: 'Couverture équitable de la 6ème à la Terminale.',
    responsableValidation: 'Équipe pédagogique'
  },
  {
    id: 'qc-4',
    question: 'Les objectifs sont-ils formulés de manière SMART : précis, mesurables, réalistes et évaluables ?',
    explication: 'Chaque projet comporte des objectifs chiffrés, datés, assortis de KPI et de modalités d\'évaluation.',
    reponseValidee: true,
    arbitrage: 'Formulation SMART rigoureuse sur l\'ensemble des 10 fiches.',
    responsableValidation: 'Coordinateur de projets'
  },
  {
    id: 'qc-5',
    question: 'Comment évalue-t-on l’impact réel de chaque projet, et non seulement sa réalisation ?',
    explication: 'Grâce aux sources de vérification qualitatives : questionnaires de satisfaction, tests comparatifs avant/après, taux de décrochage évité.',
    reponseValidee: true,
    arbitrage: 'Indicateurs d\'impact distingués des indicateurs de simple exécution.',
    responsableValidation: 'Pôle Évaluation'
  },
  {
    id: 'qc-6',
    question: 'Quels projets peuvent être mutualisés entre plusieurs disciplines pour gagner en cohérence et alléger la charge ?',
    explication: 'AKANGA est mutualisé avec les Lettres ; ADOS RESPONSABLES avec les professeurs principaux et le PRIO ; MADIO avec les agents et les SVT/Arts.',
    reponseValidee: true,
    arbitrage: 'Mutualisation effective sur 5 projets clés.',
    responsableValidation: 'Conseil Pédagogique'
  },
  {
    id: 'qc-7',
    question: 'Quels projets relèvent des parcours : Avenir, Santé, PEAC, Citoyen, EMI ?',
    explication: 'Tous les projets sont reliés aux parcours éducatifs officiels (Citoyen, Santé, Avenir, Climat, Inclusion).',
    reponseValidee: true,
    arbitrage: 'Matrice de correspondance aux parcours validée.',
    responsableValidation: 'Direction des études'
  },
  {
    id: 'qc-8',
    question: 'Quels moyens sont nécessaires : temps, matériel, budget, partenaires, sorties, communication ?',
    explication: 'Chaque fiche recense explicitement les ressources matérielles (salles, vidéoprojecteurs, cahiers, urnes) et humaines.',
    reponseValidee: true,
    arbitrage: 'Ressources allouées et approuvées en conseil d\'administration.',
    responsableValidation: 'Gestionnaire & Direction'
  },
  {
    id: 'qc-9',
    question: 'Qui est le pilote de chaque projet et quels sont les membres de l’équipe impliqués ?',
    explication: 'Nomination claire des pilotes (M. Maël, Infirmière, CPE, PRIO) et co-responsables.',
    reponseValidee: true,
    arbitrage: 'Organigramme de pilotage arrêté.',
    responsableValidation: 'CPE Référent'
  },
  {
    id: 'qc-10',
    question: 'À quels moments les points d’étape seront-ils organisés : Toussaint, mi-année, fin d’année ?',
    explication: 'Calendrier des 4 points d\'étape formalisé (Rentrée 06/07, Toussaint 23/10, Mi-année 05/02, Fin d\'année 25/06).',
    reponseValidee: true,
    arbitrage: 'Dates arrêtées et intégrées à l\'éphéméride.',
    responsableValidation: 'Direction'
  }
];
