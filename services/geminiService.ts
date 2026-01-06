
import { GoogleGenAI, Type } from "@google/genai";

interface PlayerStats {
  ppg?: number;
  rpg?: number;
  apg?: number;
  [key: string]: unknown;
}

interface LandingContent {
  headline: string;
  subheadline: string;
}

// Validación de API key
const getApiKey = (): string | null => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey || typeof apiKey !== 'string' || apiKey.trim() === '') {
    console.warn('NEB GeminiService: API key no configurada');
    return null;
  }
  return apiKey;
};

// Inicialización condicional del cliente AI
let ai: GoogleGenAI | null = null;

const getAIClient = (): GoogleGenAI | null => {
  if (ai) return ai;
  
  const apiKey = getApiKey();
  if (!apiKey) return null;
  
  try {
    ai = new GoogleGenAI({ apiKey });
    return ai;
  } catch (error) {
    console.error('NEB GeminiService: Error inicializando cliente AI:', error);
    return null;
  }
};

export const getAIFeedback = async (stats: PlayerStats): Promise<string> => {
  const client = getAIClient();
  if (!client) {
    return "¡Sigue esforzándote! La práctica hace al maestro.";
  }

  try {
    // Validar y sanitizar stats
    const safeStats = {
      ppg: typeof stats.ppg === 'number' ? stats.ppg : undefined,
      rpg: typeof stats.rpg === 'number' ? stats.rpg : undefined,
      apg: typeof stats.apg === 'number' ? stats.apg : undefined,
    };

    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Proporciona un consejo motivacional y técnico corto (en español) para un jugador de baloncesto con las siguientes estadísticas: ${JSON.stringify(safeStats)}. Sé un entrenador experto.`,
    });
    
    if (!response.text || typeof response.text !== 'string') {
      throw new Error('Respuesta inválida del servicio AI');
    }
    
    return response.text;
  } catch (error) {
    console.error("NEB GeminiService Error:", error);
    return "¡Sigue esforzándote! La práctica hace al maestro.";
  }
};

export const generateLandingContent = async (theme: string): Promise<LandingContent> => {
  const client = getAIClient();
  if (!client) {
    return {
      headline: "Formando Campeones Dentro y Fuera de la Cancha",
      subheadline: "La academia de baloncesto líder en formación integral."
    };
  }

  try {
    // Sanitizar theme
    const safeTheme = typeof theme === 'string' ? theme.slice(0, 200) : 'baloncesto';
    
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Genera una frase heroica y una descripción para una academia de baloncesto con temática: ${safeTheme}. Devuelve JSON con campos "headline" y "subheadline".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            subheadline: { type: Type.STRING },
          },
          required: ["headline", "subheadline"]
        }
      }
    });
    
    const parsed = JSON.parse(response.text);
    
    // Validar respuesta
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof parsed.headline === 'string' &&
      typeof parsed.subheadline === 'string'
    ) {
      return {
        headline: parsed.headline.slice(0, 200),
        subheadline: parsed.subheadline.slice(0, 500)
      };
    }
    
    throw new Error('Formato de respuesta inválido');
  } catch (error) {
    console.error('NEB GeminiService Error:', error);
    return {
      headline: "Formando Campeones Dentro y Fuera de la Cancha",
      subheadline: "La academia de baloncesto líder en formación integral."
    };
  }
};
