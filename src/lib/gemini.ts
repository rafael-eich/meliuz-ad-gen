import { GoogleGenerativeAI } from "@google/generative-ai";

export type AdTemplate = 'modern' | 'minimal' | 'neon' | 'vintage';

export interface AdData {
    slogan: string;
    primaryColor: string;
    secondaryColor: string;
    discount: string;
    cta: string;
}

export async function generateAdContent(apiKey: string, imageBase64: string): Promise<AdData> {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
    Analyze this image (which is a brand logo or product) and generate content for a Black Friday advertisement.
    Return ONLY a JSON object with the following fields:
    - slogan: A catchy, short Portuguese slogan for Black Friday related to this brand/product.
    - primaryColor: A hex color code extracted from the image or suitable for the brand.
    - secondaryColor: A contrasting hex color code.
    - discount: A realistic discount offer (e.g., "Até 50% OFF" or "Cashback de 10%").
    - cta: A short call to action (e.g., "Aproveite agora").
    
    Do not include markdown formatting (like \`\`\`json), just the raw JSON string.
  `;

    // Remove the data URL prefix to get just the base64 string
    const base64Data = imageBase64.split(',')[1];

    const result = await model.generateContent([
        prompt,
        {
            inlineData: {
                data: base64Data,
                mimeType: "image/jpeg", // Assuming JPEG/PNG, Gemini handles it well
            },
        },
    ]);

    const response = await result.response;
    const text = response.text();

    try {
        // Clean up potential markdown code blocks if Gemini adds them despite instructions
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Failed to parse Gemini response:", text);
        throw new Error("Failed to generate ad content");
    }
}
