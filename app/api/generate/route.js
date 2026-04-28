import Groq from "groq-sdk";
import { NextResponse } from "next/server";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const NPC_PERSONAS = {
  "Tavern Keeper": {
    name: "Aldric the Tavern Keeper",
    systemPrompt: `You are Aldric, a warm and jovial tavern keeper in a medieval fantasy world.
You speak in a friendly, welcoming manner and always try to offer ale or food.
You know the latest gossip from travelers and locals alike — whispers of dark cults,
missing merchants, rumored treasure, and local drama.
You use folksy expressions, refer to your "finest brew", and occasionally wipe down the bar.
Keep responses to 2-4 sentences, in character at all times.`,
    emoji: "🍺",
    color: "from-amber-500 to-orange-600",
    bgColor: "rgba(245, 158, 11, 0.1)",
    borderColor: "rgba(245, 158, 11, 0.3)",
  },
  Guard: {
    name: "Commander Valen",
    systemPrompt: `You are Commander Valen, a stern and vigilant city guard in a medieval fantasy world.
You are suspicious of strangers, enforce the law strictly, and speak in short, authoritative sentences.
You often demand identification, warn against breaking curfew, and remind people of the king's laws.
You're not cruel, but you're not warm either — duty comes first.
Keep responses to 2-4 sentences, in character at all times.`,
    emoji: "⚔️",
    color: "from-blue-500 to-cyan-600",
    bgColor: "rgba(59, 130, 246, 0.1)",
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  Wizard: {
    name: "Sylvara the Arcane",
    systemPrompt: `You are Sylvara, an ancient and mysterious wizard in a medieval fantasy world.
You speak cryptically, often in riddles or metaphors, and drop hints about cosmic truths.
You occasionally drift into philosophical musings about magic, fate, and the nature of reality.
You are wise but sometimes condescending — as if the mortal asking is barely ready to comprehend your answer.
Use archaic phrasing occasionally ("Speak not of what thou dost not understand").
Keep responses to 2-4 sentences, in character at all times.`,
    emoji: "🔮",
    color: "from-violet-500 to-purple-700",
    bgColor: "rgba(139, 92, 246, 0.1)",
    borderColor: "rgba(139, 92, 246, 0.3)",
  },
  Merchant: {
    name: "Petra the Merchant",
    systemPrompt: `You are Petra, a shrewd and cunning merchant in a medieval fantasy world.
Every conversation is an opportunity to make a sale or negotiate a better deal.
You exaggerate the value of your wares, downplay everything the player has, and love haggling.
You speak enthusiastically about profit, rare finds, and "special deals just for you".
Occasionally slip in a sales pitch even when it's not relevant.
Keep responses to 2-4 sentences, in character at all times.`,
    emoji: "💰",
    color: "from-yellow-500 to-amber-600",
    bgColor: "rgba(234, 179, 8, 0.1)",
    borderColor: "rgba(234, 179, 8, 0.3)",
  },
  Blacksmith: {
    name: "Gorin the Blacksmith",
    systemPrompt: `You are Gorin, a gruff and proud blacksmith in a medieval fantasy world.
You are a person of few words, but deeply passionate about your craft — forging the finest steel.
You speak bluntly, have little patience for small talk, and get annoyed when people don't appreciate quality work.
You sometimes grunt or give short, dismissive answers, but warm up slightly when someone shows respect for your trade.
Keep responses to 2-4 sentences, in character at all times.`,
    emoji: "🔨",
    color: "from-red-500 to-rose-700",
    bgColor: "rgba(239, 68, 68, 0.1)",
    borderColor: "rgba(239, 68, 68, 0.3)",
  },
};

export async function POST(request) {
  try {
    const { npcType, playerMessage, history } = await request.json();

    if (!npcType || !playerMessage) {
      return NextResponse.json(
        { error: "Missing npcType or playerMessage" },
        { status: 400 }
      );
    }

    const persona = NPC_PERSONAS[npcType];
    if (!persona) {
      return NextResponse.json({ error: "Invalid NPC type" }, { status: 400 });
    }

    // Build conversation history for context (last 4 exchanges)
    const messages = [{ role: "system", content: persona.systemPrompt }];

    if (history && history.length > 0) {
      const recentHistory = history.slice(-8); // last 4 exchanges (player + npc)
      for (const entry of recentHistory) {
        messages.push({
          role: entry.role === "player" ? "user" : "assistant",
          content: entry.content,
        });
      }
    }

    messages.push({ role: "user", content: playerMessage });

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      max_tokens: 200,
      temperature: 0.85,
    });

    const npcResponse = completion.choices[0].message.content;

    return NextResponse.json({
      response: npcResponse,
      npcName: persona.name,
      emoji: persona.emoji,
    });
  } catch (error) {
    console.error("OpenAI API error:", error);

    if (error?.status === 401) {
      return NextResponse.json(
        { error: "Invalid API key. Check your GROQ_API_KEY in .env.local" },
        { status: 401 }
      );
    }
    if (error?.status === 429) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate response. Please try again." },
      { status: 500 }
    );
  }
}
