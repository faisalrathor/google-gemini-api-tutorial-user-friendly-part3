
import { GoogleGenAI, Type } from "@google/genai";
//import { YOUR_API_KEY } from "./config.js";

const ai = new GoogleGenAI({ apiKey: "YOUR_API_KEY" });

const prompt = `
Give me 3 random different AI models.
`;

const schema = {
    responseMimeType: "application/json",
    responseSchema: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                AIModel: {
                    type: Type.STRING,
                },
            },
            propertyOrdering: ["AIModel"],
        },
    },
};


async function main() {

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: schema
        }).then((response) => {
            document.querySelector('main h1').innerText = response.text
        });

    } catch (error) {
        console.log(error);
    }
    document.querySelector('body').classList.remove('loading');
}

main();