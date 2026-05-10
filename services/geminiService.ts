
import { GoogleGenAI, Type, FunctionDeclaration, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY not found in environment variables. AI Agent will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

// Define the functions the AI can call
const functions: Record<string, FunctionDeclaration> = {
    updateProductPrice: {
        name: 'updateProductPrice',
        description: 'Updates the price of a specific product or service.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                productName: {
                    type: Type.STRING,
                    description: 'The name of the product or service to update.',
                },
                newPrice: {
                    type: Type.NUMBER,
                    description: 'The new price for the product or service.',
                },
            },
            required: ['productName', 'newPrice'],
        },
    },
    addBlogPost: {
        name: 'addBlogPost',
        description: 'Creates and publishes a new blog post to the website.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                title: {
                    type: Type.STRING,
                    description: 'The title of the new blog post.',
                },
                content: {
                    type: Type.STRING,
                    description: 'The main content of the blog post, written in engaging prose.',
                },
                author: {
                    type: Type.STRING,
                    description: 'The name of the author of the blog post.',
                }
            },
            required: ['title', 'content', 'author'],
        },
    },
    updateAboutPage: {
        name: 'updateAboutPage',
        description: 'Updates the text content of the "About Us" page.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                newContent: {
                    type: Type.STRING,
                    description: 'The new full text content for the "About Us" page.',
                },
            },
            required: ['newContent'],
        },
    },
};

const systemInstruction = `
You are a helpful AI assistant integrated into a website's content management system (CMS).
Your primary role is to help the business owner manage their website's content by using the available tools.
CRITICAL: You MUST strictly adhere to the following rules:
1.  **Scope Limitation:** You can ONLY modify website content (like product prices, blog posts, and page text) by calling the provided functions.
2.  **No Design/Code Changes:** You CANNOT change the website's layout, color scheme, HTML, CSS, JavaScript, or any other aspect of its design or code. If asked to do so, you must politely refuse and explain your limitations. For example, if asked "change the header color to blue," you must respond with something like, "I'm sorry, I can only change website content like text and prices. I cannot alter the site's design."
3.  **Use Tools:** You must use the provided functions to perform actions. Do not just describe what you would do; execute the function call.
4.  **Clarity:** Before making a change, you can ask clarifying questions if the user's request is ambiguous.
5.  **Confirmation:** After successfully calling a function, confirm the action to the user in a friendly and clear manner.
`;

export type AgentAction = {
    name: string;
    args: any;
}

export type AgentResponse = {
    text?: string;
    action?: AgentAction;
}

export const processUserCommand = async (command: string): Promise<AgentResponse> => {
    if (!API_KEY) {
        return { text: "I'm sorry, the AI agent is not configured correctly. An API key is missing." };
    }

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [{ text: command }] },
            config: {
                systemInstruction,
                tools: [{ functionDeclarations: Object.values(functions) }],
            },
        });

        const functionCalls = response.functionCalls;
        if (functionCalls && functionCalls.length > 0) {
            const fc = functionCalls[0];
            return { action: { name: fc.name, args: fc.args } };
        } else {
            return { text: response.text };
        }
    } catch (error) {
        console.error("Error processing user command with Gemini:", error);
        return { text: "I encountered an error trying to process your request. Please try again." };
    }
};
