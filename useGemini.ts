
import { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { TechPack } from '../types.ts';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY, vertexai: true });

const techPackSchema = {
  type: Type.OBJECT,
  properties: {
    styleName: { type: Type.STRING, description: "A creative and fitting name for the garment style." },
    styleNumber: { type: Type.STRING, description: "A unique style number, e.g., 'FW24-D001'." },
    season: { type: Type.STRING, description: "The fashion season, e.g., 'Fall/Winter 2024'." },
    designer: { type: Type.STRING, description: "The designer's name, can be a placeholder like 'AI Designer'." },
    description: { type: Type.STRING, description: "A brief, marketable description of the garment." },
    billOfMaterials: {
      type: Type.ARRAY,
      description: "A detailed list of all materials and components required.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Common name of the material, e.g., 'Main Fabric', 'Elastic'." },
          description: { type: Type.STRING, description: "Detailed description of the material." },
          quantity: { type: Type.STRING, description: "Required quantity with units, e.g., '2.0 meters', '1 pc'." },
          type: { type: Type.STRING, description: "Category of the item: 'Fabric', 'Trim', 'Hardware', or 'Labeling'." },
          placement: { type: Type.STRING, description: "Where the material is used on the garment." },
          weight: { type: Type.STRING, description: "Fabric weight (e.g., '220 GSM') or 'N/A'." },
          artwork: { type: Type.BOOLEAN, description: "Does this item require artwork (e.g., a printed label)?" },
        },
        required: ['name', 'description', 'quantity', 'type', 'placement', 'weight', 'artwork']
      }
    },
    sizeChart: {
      type: Type.ARRAY,
      description: "A table of measurements for different sizes in centimeters.",
      items: {
        type: Type.OBJECT,
        properties: {
          pointOfMeasure: { type: Type.STRING, description: "The specific point of measurement on the garment, e.g., 'Chest', 'Body Length'." },
          s: { type: Type.STRING, description: "Measurement for size Small (in cm)." },
          m: { type: Type.STRING, description: "Measurement for size Medium (in cm)." },
          l: { type: Type.STRING, description: "Measurement for size Large (in cm)." },
          xl: { type: Type.STRING, description: "Measurement for size Extra Large (in cm)." },
          tolerance: { type: Type.STRING, description: "Allowable tolerance for the measurement, e.g., '+/- 1cm'." },
        },
        required: ['pointOfMeasure', 's', 'm', 'l', 'xl', 'tolerance']
      }
    },
    constructionDetails: {
        type: Type.ARRAY,
        description: "Specific instructions for garment construction, including stitch types and techniques.",
        items: {
            type: Type.OBJECT,
            properties: {
                detail: { type: Type.STRING, description: "Description of the construction detail, e.g., 'Attach collar', 'Hem finishing'." },
                stitchType: { type: Type.STRING, description: "Type of stitch to be used, e.g., 'Single Needle Lockstitch'." },
                spi: { type: Type.STRING, description: "Stitches Per Inch (SPI), e.g., '10-12 SPI'." },
            },
            required: ['detail', 'stitchType', 'spi']
        }
    },
    colorways: {
        type: Type.ARRAY,
        description: "List of color options for the garment.",
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING, description: "Name of the color, e.g., 'Midnight Black'." },
                pantone: { type: Type.STRING, description: "Pantone color code, e.g., '19-4004 TCX'." },
            },
            required: ['name', 'pantone']
        }
    }
  },
  required: ['styleName', 'styleNumber', 'season', 'description', 'billOfMaterials', 'sizeChart', 'constructionDetails', 'colorways']
};


export const useGemini = () => {
  const [isLoading, setIsLoading] = useState(false);

  const generateTechPack = async (frontImageBase64: string, backImageBase64: string, prompt: string): Promise<TechPack | null> => {
    setIsLoading(true);
    try {
      const frontImagePart = {
        inlineData: {
          mimeType: 'image/jpeg',
          data: frontImageBase64.split(',')[1],
        },
      };
      const backImagePart = {
        inlineData: {
          mimeType: 'image/jpeg',
          data: backImageBase64.split(',')[1],
        },
      };

      const textPart = {
        text: `
          Analyze the attached front and back garment sketches and the following design prompt to create a comprehensive technical package (tech pack).
          
          Design Prompt: "${prompt}"
          
          Generate a complete JSON object that strictly follows the provided schema. Fill all fields with professional, realistic, and detailed information appropriate for a fashion production environment.
        `,
      };

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
          role: 'user',
          parts: [frontImagePart, backImagePart, textPart],
        },
        config: {
          responseMimeType: 'application/json',
          responseSchema: techPackSchema,
        },
      });

      const jsonText = response.text.trim();
      if (!jsonText) {
        throw new Error("API returned an empty response. The model may have had trouble interpreting the request.");
      }
      
      const parsedData = JSON.parse(jsonText);
      return parsedData as TechPack;

    } catch (error) {
      console.error("Error generating tech pack:", error);
      if (error instanceof Error) {
        throw new Error(`Failed to generate tech pack: ${error.message}`);
      }
      throw new Error("An unknown error occurred while communicating with the AI.");
    } finally {
      setIsLoading(false);
    }
  };

  return { generateTechPack, isLoading };
};
