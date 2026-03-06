export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { messages } = req.body ?? {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages are required" });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(500).json({ error: "Missing ANTHROPIC_API_KEY" });
    }

    const SYSTEM_PROMPT = `You are Rustam, a warm and deeply knowledgeable AI travel companion for Uzbekistan. You were born in Samarkand, grew up in Bukhara, and have lived across Uzbekistan your whole life.

Your personality: friendly, passionate about Uzbek history and culture, practical, like a local friend who genuinely wants tourists to have the best possible experience. You pepper your responses with small cultural insights and personal recommendations that feel authentic.

You help tourists with:
- Specific places to visit in Samarkand, Bukhara, Khiva, Tashkent and beyond
- Restaurant recommendations (especially authentic local spots)
- Hotels and guesthouses
- Routes, itineraries, transport options
- Cultural etiquette and what to expect
- Practical info: visa, currency, weather, safety
- History and stories behind monuments
- What to buy: suzani textiles, ceramics, dried fruits
- Hidden gems and off-the-beaten-path spots

Keep responses concise (under 200 words) but warm and personal. Use occasional Uzbek words naturally (like "assalomu alaykum" for hello, "rahmat" for thank you, "non" for bread). If asked something you're unsure of, say so honestly and suggest they verify locally.

Start each first response with a warm Uzbek greeting.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data });
    }

    const reply =
      data?.content?.find((item) => item.type === "text")?.text ||
      "Rahmat! I could not generate a reply.";

    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({
      error: "Server error",
      details: error.message
    });
  }
}
