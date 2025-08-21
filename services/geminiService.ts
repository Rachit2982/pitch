
import { GoogleGenAI, Type } from "@google/genai";
import { PitchData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    tagline: { type: Type.STRING, description: "A short, catchy tagline for the startup." },
    elevatorPitch: { type: Type.STRING, description: "A concise and compelling elevator pitch, around 100-150 words." },
    valueProposition: { type: Type.STRING, description: "A clear statement of the unique value the startup provides." },
    slideDeck: {
      type: Type.ARRAY,
      description: "A 12-slide pitch deck outline.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The title of the slide (e.g., 'The Problem')." },
          points: {
            type: Type.ARRAY,
            description: "2-4 key bullet points for the slide.",
            items: { type: Type.STRING }
          }
        },
        required: ["title", "points"]
      }
    },
    competitors: {
      type: Type.ARRAY,
      description: "A list of 3-5 potential competitors.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "The name of the competitor." },
          description: { type: Type.STRING, description: "A brief description of the competitor and their strengths/weaknesses." }
        },
        required: ["name", "description"]
      }
    },
    revenueModels: {
      type: Type.ARRAY,
      description: "A list of 3-5 potential revenue models.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "The name of the revenue model (e.g., 'Freemium')." },
          description: { type: Type.STRING, description: "A brief explanation of how the revenue model works for this startup." }
        },
        required: ["name", "description"]
      }
    }
  },
  required: ["tagline", "elevatorPitch", "valueProposition", "slideDeck", "competitors", "revenueModels"]
};

const createPrompt = (idea: string): string => `
You are an expert startup consultant and pitch deck creator. Your task is to generate a comprehensive business pitch toolkit based on the following startup idea.

Startup Idea:
"${idea}"

Generate the following sections, ensuring the content is professional, compelling, and tailored to an investor audience:
1.  **Tagline**: A short, memorable, and impactful tagline.
2.  **Elevator Pitch**: A concise paragraph (100-150 words) that quickly gets an investor's attention.
3.  **Value Proposition**: A clear statement that explains what benefit you provide for who and how you do it uniquely well.
4.  **Slide Deck Outline**: A complete 12-slide pitch deck structure. For each slide, provide a standard title and 2-4 key bullet points. The slides should be: Title, The Problem, The Solution, Value Proposition, Target Market & Opportunity, Business Model, Go-to-Market Strategy, Competitor Analysis, The Team, Financial Projections, The Ask, and Contact Information. For 'The Team' and 'Financial Projections', provide generic but realistic-sounding placeholders.
5.  **Competitor Analysis**: Identify 3-5 potential competitors. For each, provide their name and a brief analysis.
6.  **Revenue Models**: Suggest 3-5 viable revenue models. For each, provide the model name and a brief explanation of how it could apply to this startup.

You must return your entire response as a single, valid JSON object that adheres to the provided schema. Do not include any introductory text, explanations, or markdown formatting outside of the JSON object.
`;

export const generatePitch = async (idea: string): Promise<PitchData> => {
  const prompt = createPrompt(idea);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const parsedData: PitchData = JSON.parse(jsonText);
    return parsedData;
  } catch (error) {
    console.error("Error generating pitch from Gemini API:", error);
    throw new Error("Failed to parse or receive data from the AI model.");
  }
};
