// src/lib/AI.ts

// Tipe data untuk pesan
export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// Mengambil env variables
const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const MODEL = import.meta.env.VITE_OPENROUTER_AI_MODEL || 'openai/gpt-3.5-turbo'; // Fallback jika env kosong

export const sendMessageToAI = async (messages: Message[]): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key OpenRouter tidak ditemukan di .env.local");
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        // OpenRouter menyarankan header ini untuk ranking
        "HTTP-Referer": window.location.origin, 
        "X-Title": "My React AI Chatbot",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: messages,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Gagal menghubungi AI");
    }

    const data = await response.json();
    
    // Mengembalikan isi pesan dari AI
    return data.choices[0]?.message?.content || "";
    
  } catch (error) {
    console.error("Error calling OpenRouter:", error);
    throw error;
  }
};