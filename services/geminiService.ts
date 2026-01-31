
import { GoogleGenAI } from "@google/genai";
import { Incident } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getIssueInsight(incident: Incident): Promise<string> {
  try {
    const prompt = `As a senior ASP.NET developer for an enterprise sports management system (FM 2.0), analyze this reported incident:
    Issue: ${incident.symptom}
    Description: ${incident.description}
    Category: ${incident.category}
    Priority: ${incident.priority}

    Provide a concise (2-3 sentence) technical assessment of what might be causing this and a recommended immediate action for the support team.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Insight unavailable at this moment.";
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Error fetching AI insight.";
  }
}
