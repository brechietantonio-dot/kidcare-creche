
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateActivityPlan = async (ageGroup: string, theme: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Crie um plano de atividade pedagógica para crianças de ${ageGroup} com o tema "${theme}". Retorne o resultado em JSON com: título, objetivo, materiais e passoAPasso.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          titulo: { type: Type.STRING },
          objetivo: { type: Type.STRING },
          materiais: { type: Type.ARRAY, items: { type: Type.STRING } },
          passoAPasso: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["titulo", "objetivo", "materiais", "passoAPasso"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const summarizeChildDailyLog = async (childName: string, logs: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Resuma o dia da criança ${childName} de forma acolhedora para os pais. Logs do dia: ${logs}`,
  });
  return response.text;
};
