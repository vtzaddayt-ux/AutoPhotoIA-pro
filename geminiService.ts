import { GoogleGenAI, Modality } from "@google/genai";
import { fileToBase64, getMimeType } from '../utils/imageUtils';

// Fix: Adhere to Gemini API guidelines for API key management.
// The API key must be obtained exclusively from `process.env.API_KEY`
// and is assumed to be pre-configured in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const processImageWithAI = async (
  imageFile: File,
  prompt: string,
): Promise<string> => {
  try {
    const base64Data = await fileToBase64(imageFile);
    const mimeType = getMimeType(imageFile);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        // The API returns a PNG by default when background is removed, which is correct
        return `data:image/png;base64,${base64ImageBytes}`;
      }
    }

    throw new Error("No image data found in AI response.");

  } catch (error) {
    console.error("Error processing image with Gemini API:", error);
    // Simulate an error image or message
    throw new Error("Failed to process image with AI. Please check your API key and try again.");
  }
};