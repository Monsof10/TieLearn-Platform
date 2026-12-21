import OpenAI from "openai";

let openai = null;

const getOpenAIClient = () => {
  const apiKey =
    process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return null;
  }

  if (!openai) {
    openai = new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true,
    });
  }

  return openai;
};

export const getTieLearnOllamaResponse = async (prompt) => {
  try {
    if (!prompt) {
      throw new Error("Prompt is required");
    }
    const client = getOpenAIClient();
    if (!client) {
      return "L'assistant IA n'est pas configuré pour le moment (clé API OpenAI manquante).";
    }
    const completion = await client.chat.completions.create({
      model: "gpt-4.1-nano",
      messages: [
        { role: "system", content: "You are an expert on TieLearn  platform and online learning. Be concise and helpful." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 200,
    });
    const response = completion.choices[0].message.content.trim();
    return response;
  } catch (error) {
    console.error("Error fetching from OpenAI:", error);
    throw error;
  }
};
