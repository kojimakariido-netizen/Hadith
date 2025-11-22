import { GoogleGenAI, Type } from "@google/genai";
import { ExplainedHadith, SanadResult } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export interface HadithDetails {
    status: string;
    full_text: string;
    context: string;
    sources: string;
    narrator: string;
}

export interface TopicHadith {
  arabic_text: string;
  kurdish_translation: string;
  ruling: string;
}

export const translateKurdishToArabic = async (kurdishText: string): Promise<string> => {
  try {
    const prompt = `Translate the following Kurdish (Sorani) text to Arabic. If the input text is already in Arabic, return it as is without any changes or additional text. Just return the pure Arabic text.
Kurdish text: "${kurdishText}"`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error translating text with Gemini:", error);
    return "هەڵەیەک ڕوویدا لە وەرگێڕاندا. تکایە دووبارە هەوڵبدەرەوە.";
  }
};

export const translateArabic = async (
    arabicText: string, 
    targetLang: 'Kurdish (Sorani)' | 'English',
    context: 'general' | 'hadith_text' | 'hadith_context' = 'general'
): Promise<string> => {
    if (!arabicText || typeof arabicText !== 'string' || !arabicText.trim()) {
        if (context === 'hadith_context') {
            if (targetLang === 'Kurdish (Sorani)') return "هۆکارێکی دیاریکراو بۆ ئەم فەرموودەیە نەزانراوە یان باس نەکراوە.";
            if (targetLang === 'English') return "The specific reason for this hadith is not known or has not been mentioned.";
        }
        return "";
    }
    if (arabicText.trim().toLowerCase() === "غير معروف") {
        if (targetLang === 'Kurdish (Sorani)') return "نەزانراوە";
        if (targetLang === 'English') return "Unknown";
        return "Unknown";
    }

    let promptIntro = '';
    switch(context) {
        case 'hadith_text':
            promptIntro = `Translate the following full Hadith text from Arabic to eloquent, clear, and accurate ${targetLang}.`;
            break;
        case 'hadith_context':
            promptIntro = `Translate the following Arabic text, which describes the context of a Hadith, to standard ${targetLang}. If the input means "not known" or similar, translate it accordingly.`;
            break;
        case 'general':
        default:
            promptIntro = `Translate the following Arabic text to ${targetLang}.`;
            break;
    }

    try {
        const prompt = `${promptIntro} Provide only the translation, without any introductory phrases or explanations.\nArabic text: "${arabicText}"`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text.trim();
    } catch (error) {
        console.error(`Error translating Arabic to ${targetLang}:`, error);
        if (targetLang === 'Kurdish (Sorani)') return "هەڵەیەک لە وەرگێڕان ڕوویدا.";
        if (targetLang === 'English') return "An error occurred during translation.";
        return "Translation error.";
    }
};

export const getHadithDetails = async (arabicText: string): Promise<HadithDetails> => {
    try {
        const prompt = `Please provide a detailed analysis of the following Hadith text, sourcing information primarily from dorar.net. Return the information as a JSON object with the specified schema.
Hadith Text: "${arabicText}"

Based on your knowledge and search, provide the following details:
1.  'status': The authenticity grading (e.g., صحيح, حسن, ضعيف, موضوع). If the hadith is not found or not a known hadith, state that clearly using the phrase "لم يتم العثور عليه".
2.  'full_text': The full Arabic text of the hadith, preferably as found on dorar.net.
3.  'context': The context or reason for the hadith (سبب الورود) in Arabic, if known. If not known, state "غير معروف".
4.  'sources': The detailed takhrij (تخريج الحديث), mentioning the books, chapters, and hadith numbers where it is recorded.
5.  'narrator': The name of the final narrator (the Sahabi) in the chain of narration.

If the provided text is not a known Hadith, please set status to "لم يتم العثور عليه" and leave the other fields empty.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        status: { type: Type.STRING, description: "The authenticity grading of the hadith." },
                        full_text: { type: Type.STRING, description: "The full Arabic text of the hadith from dorar.net." },
                        context: { type: Type.STRING, description: "The context or reason for the hadith in Arabic." },
                        sources: { type: Type.STRING, description: "The detailed takhrij of the hadith." },
                        narrator: { type: Type.STRING, description: "The name of the final narrator (Sahabi)." },
                    },
                    required: ["status", "full_text", "context", "sources", "narrator"]
                }
            }
        });

        const jsonString = response.text.trim();
        const details: HadithDetails = JSON.parse(jsonString);
        return details;

    } catch (error) {
        console.error("Error getting Hadith details with Gemini:", error);
        throw new Error("هەڵەیەک ڕوویدا لە وەرگرتنی زانیاری وردی حەدیسەکە.");
    }
};

export const searchHadithTopicsStream = async (query: string) => {
    try {
        const prompt = `You are a highly knowledgeable and trustworthy Islamic scholar specializing in Fiqh and Hadith sciences. A user is asking a question in Kurdish. Your task is to provide a very detailed, comprehensive, professional, and well-structured answer in Kurdish, drawing from the Quran, authentic Hadith, and the views of reputable scholars from various schools of thought (madhhabs) if applicable, to give a complete picture.

User's question: "${query}"

Please adhere strictly to the following formatting and content guidelines:
1.  **Depth and Detail:** Provide an in-depth and thorough answer. Do not give short or superficial responses. Include introductions, detailed steps/explanations, multiple pieces of evidence for each point, and a concluding summary. Mention different scholarly opinions where they exist to provide a comprehensive view.
2.  **Structure for Parsing:** Your entire response MUST be structured for easy parsing by code.
    *   Start with a main title for the whole answer using a single \`##\`. Example: \`## وەڵامێکی ورد دەربارەی پرسیارەکەت\`.
    *   Divide the answer into logical sections. **Each section MUST begin with a numbered list item** (e.g., \`1. پێشەکی و گرنگی بابەتەکە\`, \`2. بەڵگەکان لە قورئانی پیرۆزدا\`, \`3. بەڵگەکان لە سوننەتی پێغەمبەردا (ﷺ)\`). This numbered line is the title of a collapsible section.
    *   All text following a numbered line belongs to that section until the next numbered line appears.
3.  **Citing Evidence:**
    *   Every claim must be supported by strong evidence.
    *   When citing a Hadith, you MUST enclose the **full, original Arabic text in backticks (\`)\`.** This is critical.
    *   Immediately after the Arabic text in backticks, provide its Kurdish translation, its source (e.g., "رواه البخاري ومسلم"), and its authenticity ruling (e.g., "صحيح").
4.  **Clean Formatting (Crucial):**
    *   Use double asterisks (**) to bold important Kurdish keywords or phrases for emphasis. Example: \`ئەمە **زۆر گرنگە**\`.
    *   **ABSOLUTELY DO NOT USE** any other Markdown characters. Do not use single asterisks (\`*\`), hyphens (\`-\`) for lists, or single hash marks (\`#\`) for headings other than the main title. The structure is defined ONLY by the main \`##\` and the numbered sections.
5.  **Language:** The entire response must be in eloquent and clear Kurdish (Sorani).`;

        const response = await ai.models.generateContentStream({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response;

    } catch (error) {
        console.error("Error searching Hadith topics with Gemini:", error);
        throw new Error("هەڵەیەک ڕوویدا لە کاتی گەڕان. تکایە دووبارە هەوڵبدەرەوە.");
    }
};

export const findHadithsByTopic = async (topic: string): Promise<TopicHadith[]> => {
    try {
        const prompt = `You are a specialized Hadith research assistant. The user wants to find authentic Hadiths on a specific topic.
User Topic: "${topic}"

Your task is to:
1.  Search for authentic (Sahih or Hasan) Hadiths related to this topic.
2.  Return a list of the most relevant Hadiths.
3.  For each Hadith, provide:
    a. The full original Arabic text.
    b. An accurate and clear Kurdish (Sorani) translation.
    c. The authenticity ruling ('صحيح' or 'حسن').
4.  Return the final result as a JSON array. Do not return anything else.`;
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            arabic_text: {
                                type: Type.STRING,
                                description: "The full, original Arabic text of the Hadith."
                            },
                            kurdish_translation: {
                                type: Type.STRING,
                                description: "A clear and accurate Kurdish (Sorani) translation of the Hadith."
                            },
                            ruling: {
                                type: Type.STRING,
                                description: "The authenticity ruling, either 'صحيح' or 'حسن'."
                            }
                        },
                        required: ["arabic_text", "kurdish_translation", "ruling"]
                    }
                }
            }
        });

        const jsonString = response.text.trim();
        const hadiths: TopicHadith[] = JSON.parse(jsonString);
        return hadiths;

    } catch (error) {
        console.error("Error finding Hadiths by topic with Gemini:", error);
        throw new Error("هەڵەیەک ڕوویدا لە کاتی dۆزینەوەی فەرموودەکان.");
    }
};

export const explainAyahWithHadith = async (ayah: string): Promise<ExplainedHadith[]> => {
    try {
        const prompt = `A user has provided a Quranic Ayah and wants it explained using authentic Hadiths.
Ayah: "${ayah}"

Your task is:
1. Find authentic (Sahih or Hasan) Hadiths that directly explain, specify, or provide context for this Ayah.
2. For each Hadith found, provide the following:
   - The full original Arabic text.
   - A clear Kurdish (Sorani) translation.
   - The authenticity ruling ('صحيح' or 'حسن').
   - A concise explanation in Kurdish of how this Hadith relates to the Ayah.
3. Return the result as a JSON array. If no relevant Hadiths are found, return an empty array.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            hadith_arabic: { type: Type.STRING },
                            hadith_kurdish: { type: Type.STRING },
                            ruling: { type: Type.STRING },
                            explanation: { type: Type.STRING },
                        },
                        required: ["hadith_arabic", "hadith_kurdish", "ruling", "explanation"],
                    }
                }
            }
        });
        const jsonString = response.text.trim();
        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Error explaining Ayah with Hadith:", error);
        throw new Error("هەڵەیەک ڕوویدا لە ڕوونکردنەوەی ئایەتەکە.");
    }
};

export const getNarratorBiography = async (narratorName: string, language: string): Promise<string> => {
    try {
        const prompt = `Provide a detailed yet concise biography of the Hadith scholar: ${narratorName}.
Focus on these key areas:
- Full Name and Lineage
- Birth and Death (Dates and Places)
- Key Teachers and Students
- Major Contributions to Hadith Science (especially their famous books)
- Praise from other scholars (Thana' al-Ulama)
- A brief summary of their character and status.
Present the information in clear, well-structured ${language}. Use Markdown for formatting: use \`###\` for subheadings and \`**\` for bolding. DO NOT use any other markdown like '*' or '#'.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error getting narrator biography:", error);
        throw new Error("هەڵەیەک ڕوویدا لە وەرگرتنی ژیاننامەکە.");
    }
};

export const getHadithSanad = async (hadithText: string): Promise<SanadResult> => {
    try {
        const prompt = `For the following Hadith text, find its most common and authentic chain of narration (Sanad).
Hadith Text: "${hadithText}"

Return the result as a JSON object containing:
1. 'sanad': An array of objects. Each object must have two keys: 'arabic' (the narrator's name in full Arabic) and 'kurdish' (an accurate Kurdish translation or transliteration of the name). The array must start from the final narrator (the Sahabi) down to the collector of the Hadith (e.g., Imam al-Bukhari).
2. 'matn': The full Arabic text of the Hadith itself.

If the Hadith is not found or has no established Sanad, return an empty 'sanad' array and a 'matn' field stating it was not found.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        sanad: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    arabic: { type: Type.STRING },
                                    kurdish: { type: Type.STRING }
                                },
                                required: ["arabic", "kurdish"]
                            }
                        },
                        matn: { type: Type.STRING }
                    },
                    required: ["sanad", "matn"]
                }
            }
        });
        const jsonString = response.text.trim();
        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Error getting Hadith sanad:", error);
        throw new Error("هەڵەیەک ڕوویدا لە دۆزینەوەی سەنەدەکە.");
    }
};