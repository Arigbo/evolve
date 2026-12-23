// Proxies the course assistant to Gemini so the API key stays on the server.
// Needs GEMINI_API_KEY; GEMINI_MODEL is optional.
const LIMITS = { messages: 20, chars: 2000 };
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 10;
const hits = new Map();

// Per-instance only: enough to stop casual abuse, not a distributed limiter.
function limited(ip) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const isMessage = (m) =>
  (m?.sender === "user" || m?.sender === "ai") &&
  typeof m.text === "string" &&
  m.text.length > 0;

export async function POST(request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  const body = await request.json().catch(() => null);
  const messages = body?.messages;
  if (!Array.isArray(messages) || !messages.length || !messages.every(isMessage))
    return Response.json({ error: "bad_request" }, { status: 400 });

  const recent = messages.slice(-LIMITS.messages);
  while (recent[0]?.sender === "ai") recent.shift();
  if (recent.at(-1)?.sender !== "user")
    return Response.json({ error: "bad_request" }, { status: 400 });

  const lesson = typeof body.lesson === "string" ? body.lesson.slice(0, 200) : "";
  const system =
    "You are a helpful and friendly course assistant for Evolve, a tech training school. " +
    "Keep your answers concise and accurate. Reply in plain text without markdown. " +
    "Use Google Search to find current information." +
    (lesson ? ` The student is reading the lesson "${lesson}".` : "");

  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: recent.map((m) => ({
            role: m.sender === "user" ? "user" : "model",
            parts: [{ text: m.text.slice(0, LIMITS.chars) }],
          })),
          tools: [{ google_search: {} }],
          systemInstruction: { parts: [{ text: system }] },
        }),
        signal: AbortSignal.timeout(30_000),
      }
    );
    if (!res.ok) throw new Error(`Gemini responded ${res.status}`);
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("");
    if (!text) throw new Error("Gemini returned no text");
    return Response.json({ text });
  } catch (error) {
    console.error("Course assistant failed:", error.message);
    return Response.json({ error: "upstream" }, { status: 502 });
  }
}
