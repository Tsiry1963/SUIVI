import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Gemini AI Assistant for Education Project Management & Bilan
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

app.post('/api/ai/assist', async (req, res) => {
  try {
    const { prompt, context, type } = req.body;
    const ai = getAIClient();

    if (!ai) {
      // Fallback offline generator if no API key
      return res.json({
        success: true,
        fallback: true,
        content: generateLocalPedagogicalAdvice(type, prompt, context),
      });
    }

    const systemInstruction = `Tu es un expert conseiller principal d'éducation (CPE) et inspecteur de vie scolaire en milieu scolaire (Collège & Lycée).
Tu aides l'équipe de Vie Scolaire à piloter leurs projets (AKANGA, MADIO, NO STRESS, ADOS RESPONSABLES, journées d'intégration, aide aux devoirs, EBEP, élections délégués...).
Réponds toujours en français, de manière structurée, bienveillante, rigoureuse et orientée indicateurs SMART et sources de vérification concrètes.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemInstruction}\n\nContexte des projets :\n${JSON.stringify(context || {})}\n\nDemande : ${prompt}` }],
        },
      ],
    });

    const text = response.text || 'Aucune réponse générée.';
    return res.json({ success: true, content: text });
  } catch (error: any) {
    console.error('Error in /api/ai/assist:', error);
    return res.status(500).json({ success: false, error: error.message || 'Erreur lors de la génération IA' });
  }
});

function generateLocalPedagogicalAdvice(type: string, prompt: string, context: any): string {
  if (type === 'bilan') {
    return `### 📋 Synthèse et Bilan Pédagogique (Recommandations Vie Scolaire)
- **Taux de réalisation global** : L'avancement des activités programmées montre une bonne dynamique sur le premier trimestre.
- **Points de vigilance** : Veiller à la complétude des sources de vérification (PV d'élection, enquêtes de satisfaction, cahiers d'écriture).
- **Prochaines étapes** : Consolider les points d'étape de Toussaint et ajuster le planning de l'aide aux devoirs.`;
  }
  return `### 💡 Analyse et Recommandations
1. **Objectifs SMART** : Bien calibrer les échéances par période pour éviter la surcharge en Période 2.
2. **Sources de vérification** : Consigner systématiquement les bilans qualitatifs et questionnaires de satisfaction.
3. **Mutualisation** : Associer étroitement les professeurs principaux et le personnel de santé/infirmerie.`;
}

// Vite middleware setup
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur Vie Scolaire démarré sur http://localhost:${PORT}`);
  });
}

setupVite();
