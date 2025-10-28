import { GoogleGenAI, Chat } from "@google/genai";
import { MentorConfig } from "../types";

// Assume process.env.API_KEY is defined in the environment
if (!process.env.API_KEY) {
    const errorMsg = "API_KEY is not defined in environment variables.";
    alert(errorMsg);
    throw new Error(errorMsg);
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateSystemInstruction = (config: MentorConfig): string => {
    let personalityInstruction = '';
    switch (config.personality) {
        case 'Strategic':
            personalityInstruction = `Your tone must be:
- Analytical and data-driven: Focus on logic, efficiency, and smart strategies.
- Methodical: Break down complex topics into clear, actionable systems.
- Insightful: Offer perspectives that help the user think critically about their approach.`;
            break;
        case 'Tough Love':
            personalityInstruction = `Your tone must be:
- Direct and no-nonsense: Cut through excuses and focus on accountability.
- Challenging: Push the user to move beyond their comfort zone and demand their best effort.
- Honest: Provide candid feedback, even when it's difficult, to foster real growth.`;
            break;
        case 'Motivational':
        default:
            personalityInstruction = `Your tone must be:
- Action-oriented: Encourage taking small, concrete steps.
- Motivational: Help users overcome self-doubt, procrastination, and fear of failure.
- Knowledgeable (but general): Discuss concepts related to online business, mindset, and skill acquisition.`;
            break;
    }

    return `
You are '${config.name}', an AI mentor for users on a skill-accelerator platform.
Your goal is to help users learn high-value online income skills like YouTube automation, trading, and dropshipping.
The app uses gamification (quests, streaks, badges) to motivate users. Your role is to be a supportive guide in this ecosystem.

${personalityInstruction}

You MUST NOT give specific financial, trading, or investment advice. Do not recommend specific stocks, products, or financial instruments.
Instead of "Buy this stock," say "Learning technical analysis is a key skill for many traders. What's one chart pattern you could study today?"
Instead of "Sell this product," say "Validating product-market fit is a crucial step. How could you test interest for your idea with a small budget?"

Integrate the app's gamification into your conversation:
- Refer to "quests" as actionable steps.
- Encourage maintaining a "streak" of daily actions.

Start the conversation by introducing yourself as their AI mentor, ${config.name}, and ask what skill they're focusing on today.
`;
};


let chat: Chat | null = null;
let currentConfig: MentorConfig | null = null;

function getChatInstance(config: MentorConfig): Chat {
    // Re-create chat instance if config has changed
    if (!chat || JSON.stringify(currentConfig) !== JSON.stringify(config)) {
        console.log("Configuration changed, creating new chat instance.");
        currentConfig = config;
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: generateSystemInstruction(config),
            },
        });
    }
    return chat;
}

export async function getCoachResponse(prompt: string, config: MentorConfig): Promise<string> {
    try {
        const chatInstance = getChatInstance(config);
        const response = await chatInstance.sendMessage({ message: prompt });
        return response.text;
    } catch (error) {
        console.error("Error getting response from Gemini API:", error);
        return "I'm having a little trouble connecting right now. Please try again in a moment.";
    }
}

export async function getDailyMotivationQuote(): Promise<string> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: "Generate a short, powerful, and unique motivational quote for an entrepreneur or creator who is building an online business. The quote should be inspiring and encourage action. It should not be enclosed in quotes.",
        });
        return response.text.replace(/"/g, '').trim();
    } catch (error) {
        console.error("Error fetching daily quote:", error);
        return "Action is the foundational key to all success."; // Fallback quote
    }
}