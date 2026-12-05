import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '50mb' }));

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw Object.assign(
      new Error(
        'GEMINI_API_KEY is not configured. Please attach a billing-enabled API key in Settings > Secrets.'
      ),
      { status: 500 }
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatApiError(err: unknown): { status: number; message: string } {
  const errorObj = err as { status?: number; code?: number; message?: string };
  const rawMessage = errorObj?.message || 'An unexpected error occurred with the Atelier service.';
  const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;

  if (
    status === 403 ||
    /PERMISSION_DENIED|API_KEY_INVALID/i.test(rawMessage)
  ) {
    return {
      status: 403,
      message:
        'Access denied by the Gemini API. Please check or select a valid API key in the Settings > Secrets panel.',
    };
  }
  if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(rawMessage)) {
    return {
      status: 429,
      message:
        'API quota reached or paid tier required for this model. Select a billing-enabled API key in Settings > Secrets.',
    };
  }
  return { status: status >= 400 && status < 600 ? status : 500, message: rawMessage };
}

// 1. Bespoke Couture Consultation — gemini-4-carbon with ThinkingLevel.HIGH (no maxOutputTokens)
app.post('/api/atelier/consult', async (req, res) => {
  try {
    const { query, occasion, climate, pieceContext } = req.body as {
      query?: string;
      occasion?: string;
      climate?: string;
      pieceContext?: string;
    };

    if (!query || typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Please provide your bespoke tailoring or wardrobe inquiry.' });
    }

    const ai = createGeminiClient();

    const contextLines = [
      occasion ? `Occasion / Setting: ${occasion}` : null,
      climate ? `Climate / Travel Profile: ${climate}` : null,
      pieceContext ? `Reference Archive Piece: ${pieceContext}` : null,
      `Client Brief: ${query.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-4-carbon',
      contents: contextLines,
      config: {
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.HIGH,
        },
        systemInstruction:
          'You are the Head Bespoke Director of Dasaram, a private ultra-luxury black-tie and architectural tailoring house with salons in Milan, Kyoto, and New York. ' +
          'Deliver deeply considered, authoritative private-client couture architecture. Structure your response cleanly into concise titled sections: ' +
          '1. Silhouette & Architectural Strategy, 2. Textile & Weight Specification (reference real mill craft such as Biella double-faced cashmere, Kyoto mulberry silk faille, barathea wool, horn and brushed champagne brass hardware), ' +
          '3. Layering & Movement Calibration, and 4. Salon Fitting & Care Protocol. ' +
          'Write in quiet, disciplined, understated prose — never salesy, no exclamation marks, no emojis, no markdown code blocks. Keep the total response around 350 to 500 words.',
      },
    });

    const analysis = response.text?.trim();
    if (!analysis) {
      return res.status(502).json({ error: 'The Atelier Director returned an empty brief. Please retry.' });
    }

    return res.json({
      analysis,
      model: 'gemini-4-carbon',
      thinkingLevel: 'HIGH',
    });
  } catch (err) {
    const formatted = formatApiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// 2. High-Quality Lookbook Image Generation — gemini-3-pro-image-preview with 1K / 2K / 4K
app.post('/api/atelier/image', async (req, res) => {
  try {
    const { prompt, imageSize = '1K', aspectRatio = '3:4' } = req.body as {
      prompt?: string;
      imageSize?: '1K' | '2K' | '4K';
      aspectRatio?: '1:1' | '3:4' | '4:3' | '16:9' | '9:16';
    };

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'Please describe the editorial lookbook plate to commission.' });
    }

    const allowedSizes = new Set(['1K', '2K', '4K']);
    const safeSize = allowedSizes.has(imageSize) ? imageSize : '1K';

    const allowedRatios = new Set(['1:1', '3:4', '4:3', '16:9', '9:16']);
    const safeRatio = allowedRatios.has(aspectRatio) ? aspectRatio : '3:4';

    const ai = createGeminiClient();

    const editorialPrompt =
      `Ultra-luxury haute couture fashion editorial photography for the private black-label house Dasaram. ` +
      `Subject: ${prompt.trim()}. ` +
      `Visual direction: obsidian near-black architectural gallery backdrop (#0a0a0a), dramatic chiaroscuro sculptural rim lighting in warm champagne gold, ` +
      `crisp textile texture (double-faced matte wool, heavy raw silk, brushed brass hardware), museum-grade medium-format film grain, quiet restraint, zero text or watermarks.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: editorialPrompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: safeRatio,
          imageSize: safeSize,
        },
      },
    });

    let imageUrl: string | null = null;
    let caption = '';

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data && !imageUrl) {
        const mime = part.inlineData.mimeType ?? 'image/png';
        imageUrl = `data:${mime};base64,${part.inlineData.data}`;
      } else if (part.text) {
        caption += part.text;
      }
    }

    if (!imageUrl) {
      return res.status(502).json({
        error: 'No image plate was returned by the model. Please adjust your direction and try again.',
      });
    }

    return res.json({
      imageUrl,
      caption: caption.trim(),
      imageSize: safeSize,
      aspectRatio: safeRatio,
      model: 'gemini-3-pro-image-preview',
    });
  } catch (err) {
    const formatted = formatApiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// 3. Runway & Private Salon Music Generation — lyria-3-clip-preview (30s) or lyria-3-pro-preview (full)
app.post('/api/atelier/music', async (req, res) => {
  try {
    const { prompt, mode = 'clip' } = req.body as {
      prompt?: string;
      mode?: 'clip' | 'pro';
    };

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'Please provide a sonic direction for the runway score.' });
    }

    const model = mode === 'pro' ? 'lyria-3-pro-preview' : 'lyria-3-clip-preview';
    const durationHint =
      mode === 'pro'
        ? 'Compose a full-length luxury haute-couture runway score'
        : 'Compose a 30-second private luxury fashion salon ambient clip';

    const ai = createGeminiClient();

    const responseStream = await ai.models.generateContentStream({
      model,
      contents: `${durationHint} for the nocturnal minimalist house Dasaram. Musical direction: ${prompt.trim()}. Pure instrumental sophistication, spacious acoustics, deep sub-bass warmth, restrained percussion, architectural stillness.`,
    });

    const audioChunks: Buffer[] = [];
    let notes = '';
    let mimeType = 'audio/mpeg';

    for await (const chunk of responseStream) {
      const parts = chunk.candidates?.[0]?.content?.parts;
      if (!parts) continue;
      for (const part of parts) {
        if (part.inlineData?.data) {
          if (audioChunks.length === 0 && part.inlineData.mimeType) {
            mimeType = part.inlineData.mimeType;
          }
          audioChunks.push(Buffer.from(part.inlineData.data, 'base64'));
        }
        if (part.text) {
          notes += part.text;
        }
      }
    }

    if (audioChunks.length === 0) {
      return res.status(502).json({
        error: 'No audio stream was generated. Please refine your musical direction and try again.',
      });
    }

    const audioBase64 = Buffer.concat(audioChunks).toString('base64');
    const audioDataUrl = `data:${mimeType};base64,${audioBase64}`;

    return res.json({
      audioDataUrl,
      notes: notes.trim(),
      model,
    });
  } catch (err) {
    const formatted = formatApiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// 4. Multi-Outfit Visual Analysis, Ranking, Naming & INR Pricing
app.post('/api/atelier/analyze-outfits', async (req, res) => {
  try {
    const { images } = req.body as {
      images?: Array<{ id: string; mimeType: string; data: string }>;
    };

    if (!Array.isArray(images) || images.length === 0) {
      return res.status(400).json({ error: 'Please upload at least one outfit photo to analyze.' });
    }

    const ai = createGeminiClient();

    // Process in chunks of up to 8 images per Gemini request to keep payloads fast & accurate
    const chunkSize = 8;
    const allAnalyzed: Array<{
      id: string;
      name: string;
      category: 'Outerwear' | 'Tailoring' | 'Evening' | 'Objects';
      priceInr: number;
      tagline: string;
      fabricNote: string;
      silhouetteNotes: string;
      attractivenessScore: number;
    }> = [];

    for (let start = 0; start < images.length; start += chunkSize) {
      const batch = images.slice(start, start + chunkSize);

      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
        {
          text:
            `You are a senior luxury fashion analyst and e-commerce product curator for Dasaram. ` +
            `Analyze the ${batch.length} outfit images below in order (index 0 to ${batch.length - 1}). ` +
            `For EVERY single image, base your analysis strictly on what is actually visible in that photo: ` +
            `1) Create a concise, attractive, professional luxury Product Name matching the visible design, color, cut, and style. ` +
            `2) Assign an attractivenessScore from 1 to 100 based on visual design, drape, craftsmanship, and overall luxury appeal so outfits can be accurately ranked from best to least attractive (differentiate scores clearly). ` +
            `3) Set a realistic, differentiated priceInr (integer in Indian Rupees, e.g., between 4500 and 68000 depending on visible garment complexity, tailoring, fabric richness, and formality — never give identical prices to every item). ` +
            `4) Assign category as one of: "Outerwear", "Tailoring", "Evening", or "Objects". ` +
            `5) Provide a short 1-line editorial tagline, a realistic visible fabricNote, and concise silhouetteNotes. ` +
            `If an image is unclear or not an outfit, state that honestly in silhouetteNotes and score it lower.`,
        },
      ];

      batch.forEach((img, idx) => {
        parts.push({ text: `Image index ${idx} (id: ${img.id}):` });
        parts.push({
          inlineData: {
            mimeType: img.mimeType || 'image/jpeg',
            data: img.data,
          },
        });
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                index: { type: Type.INTEGER },
                name: { type: Type.STRING },
                category: { type: Type.STRING },
                priceInr: { type: Type.INTEGER },
                tagline: { type: Type.STRING },
                fabricNote: { type: Type.STRING },
                silhouetteNotes: { type: Type.STRING },
                attractivenessScore: { type: Type.NUMBER },
              },
              required: [
                'index',
                'name',
                'category',
                'priceInr',
                'tagline',
                'fabricNote',
                'silhouetteNotes',
                'attractivenessScore',
              ],
            },
          },
        },
      });

      const rawJson = (response.text ?? '[]')
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/, '');
      let parsed: Array<{
        index: number;
        name: string;
        category: string;
        priceInr: number;
        tagline: string;
        fabricNote: string;
        silhouetteNotes: string;
        attractivenessScore: number;
      }> = [];
      try {
        const candidate = JSON.parse(rawJson);
        if (Array.isArray(candidate)) {
          parsed = candidate;
        }
      } catch {
        parsed = [];
      }

      const validCategories = new Set(['Outerwear', 'Tailoring', 'Evening', 'Objects']);

      for (let idx = 0; idx < batch.length; idx++) {
        const match = parsed.find((item) => item.index === idx) ?? parsed[idx];
        const img = batch[idx];
        const safeCat =
          match && validCategories.has(match.category)
            ? (match.category as 'Outerwear' | 'Tailoring' | 'Evening' | 'Objects')
            : 'Evening';

        allAnalyzed.push({
          id: img.id,
          name: match?.name?.trim() || `Archive Piece ${start + idx + 1}`,
          category: safeCat,
          priceInr:
            match && Number.isFinite(match.priceInr) && match.priceInr > 0
              ? Math.round(match.priceInr)
              : 14500 + idx * 1250,
          tagline:
            match?.tagline?.trim() || 'Curated architectural silhouette from the private archive.',
          fabricNote: match?.fabricNote?.trim() || 'Private-label tailored textile',
          silhouetteNotes:
            match?.silhouetteNotes?.trim() ||
            'Original uploaded archive piece curated for the Dasaram collection.',
          attractivenessScore:
            match && Number.isFinite(match.attractivenessScore)
              ? match.attractivenessScore
              : 75 - idx,
        });
      }
    }

    // Sort globally from Best (#1) to Least Attractive
    allAnalyzed.sort((a, b) => b.attractivenessScore - a.attractivenessScore);

    return res.json({ items: allAnalyzed });
  } catch (err) {
    const formatted = formatApiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dasaram server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Dasaram server:', err);
  process.exit(1);
});
