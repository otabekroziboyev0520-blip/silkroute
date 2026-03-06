import React, { useState, useRef, useEffect } from "react";

const cities = [
  {
    id: "samarkand",
    name: "Samarkand",
    tagline: "Where the Earth and Sky Meet in Blue",
    desc: "The crown jewel of the Silk Road, Samarkand dazzles with turquoise domes, golden mosaics, and 2,500 years of layered history. Every stone here was once touched by Tamerlane.",
    img: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80",
    color: "#1A6B8A",
    accent: "#5BB8D4",
    days: "2–3 days",
    best: "Apr–Jun, Sep–Oct"
  },
  {
    id: "bukhara",
    name: "Bukhara",
    tagline: "The City That Time Forgot",
    desc: "Unlike any other ancient city — Bukhara is still lived in. Merchants, students, and mystics walk the same alleyways they did a thousand years ago. No ropes, no barriers.",
    img: "https://images.unsplash.com/photo-1682687981922-7b55dbb30892?w=800&q=80",
    color: "#8B4513",
    accent: "#D4956A",
    days: "2–3 days",
    best: "Mar–May, Sep–Nov"
  },
  {
    id: "khiva",
    name: "Khiva",
    tagline: "A Fortress Frozen in the 18th Century",
    desc: "Khiva's Ichan Kala is the world's most perfectly preserved medieval Islamic city. Walk through the outer gates and you step 300 years back — into a living museum with no crowds.",
    img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
    color: "#6B4226",
    accent: "#C9956A",
    days: "1–2 days",
    best: "Apr–Jun, Sep–Oct"
  },
  {
    id: "tashkent",
    name: "Tashkent",
    tagline: "The Modern Heart of Central Asia",
    desc: "A city of contrasts — Soviet grandeur, glittering new towers, ancient bazaars, and Central Asia's best food scene all collide in Uzbekistan's buzzing capital.",
    img: "https://images.unsplash.com/photo-1607619662634-3ac55ec0e216?w=800&q=80",
    color: "#2D5A27",
    accent: "#6BBF6A",
    days: "1–2 days",
    best: "Year-round"
  }
];

const places = [
  {
    name: "Registan Square",
    city: "Samarkand",
    type: "Monument",
    icon: "🏛️",
    desc: "Three madrasas forming the most magnificent ensemble in all of Central Asia. Visit at sunset — the tiles turn to fire.",
    tip: "Book a 'Night Show' ticket for stunning light projections on the domes.",
    img: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600&q=80"
  },
  {
    name: "Shah-i-Zinda",
    city: "Samarkand",
    type: "Mausoleum",
    icon: "☪️",
    desc: "A sacred necropolis of turquoise-tiled tombs climbing a hillside. The most spiritually charged place in Uzbekistan.",
    tip: "Visit early morning when light hits the tilework at a low angle. Dress modestly.",
    img: "https://images.unsplash.com/photo-1578845810490-85bfcdc12067?w=600&q=80"
  },
  {
    name: "Kalon Minaret",
    city: "Bukhara",
    type: "Monument",
    icon: "🕌",
    desc: "So magnificent that Genghis Khan ordered it spared when he razed the entire city. Standing since 1127.",
    tip: "Climb to the top for panoramic views of Bukhara's old town. Go at golden hour.",
    img: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=600&q=80"
  },
  {
    name: "Ark Fortress",
    city: "Bukhara",
    type: "Fortress",
    icon: "🏰",
    desc: "The ancient royal citadel that housed Bukhara's emirs for over a millennium. Now a museum of power, beauty, and cruelty.",
    tip: "Hire a local guide here — the history is so layered you'll miss 90% without one.",
    img: "https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=600&q=80"
  },
  {
    name: "Ichan Kala",
    city: "Khiva",
    type: "Old City",
    icon: "🌆",
    desc: "A UNESCO-listed walled inner city entirely frozen in time. The turquoise Islam Khodja minaret defines the skyline.",
    tip: "Stay inside the walls at a traditional guesthouse. Walking the empty alleys at midnight is unforgettable.",
    img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80"
  },
  {
    name: "Chorsu Bazaar",
    city: "Tashkent",
    type: "Bazaar",
    icon: "🛒",
    desc: "The oldest and largest bazaar in Central Asia, under a magnificent blue dome. Spices, dried fruits, meats, textiles — the full sensory overload.",
    tip: "Go Tuesday or Saturday for the biggest crowds. Try the non bread fresh from the tandoor.",
    img: "https://images.unsplash.com/photo-1607619662634-3ac55ec0e216?w=600&q=80"
  }
];

const restaurants = [
  {
    name: "Plov Centre",
    city: "Tashkent",
    cuisine: "Uzbek",
    price: "$",
    desc: "The legendary open-air kitchen that serves Tashkent-style oshi plov only until it runs out — usually by noon. Lines form at 8am. Worth every minute.",
    must: "Oshi plov with quail egg",
    icon: "🍚"
  },
  {
    name: "Nargiz Restaurant",
    city: "Samarkand",
    cuisine: "Uzbek",
    price: "$$",
    desc: "A courtyard restaurant inside a restored 19th-century house. The lamb shashlik here is the best in Samarkand. Live dutar music on weekends.",
    must: "Lamb shashlik + samsa",
    icon: "🍢"
  },
  {
    name: "Minzifa",
    city: "Bukhara",
    cuisine: "Uzbek-Fusion",
    price: "$$",
    desc: "Perched on a rooftop overlooking the Kalon Minaret. The setting alone is worth it, but the food — a creative take on Uzbek classics — is exceptional.",
    must: "Rooftop plov + apricot kompot",
    icon: "🌙"
  },
  {
    name: "Terrassa Samarkand",
    city: "Samarkand",
    cuisine: "Mixed",
    price: "$$",
    desc: "Open rooftop with views of the Registan. Perfect for a sunset dinner after a day of sightseeing. Great cocktail menu for Central Asia.",
    must: "Grilled quail + sunset view",
    icon: "🌅"
  },
  {
    name: "Lyabi-Hauz Teahouse",
    city: "Bukhara",
    cuisine: "Uzbek",
    price: "$",
    desc: "Sitting beside the ancient reflecting pool, under mulberry trees, eating sumalak with green tea. This is the purest Bukhara experience possible.",
    must: "Green tea + sumalak dessert",
    icon: "🫖"
  },
  {
    name: "Caravan Restaurant",
    city: "Khiva",
    cuisine: "Uzbek",
    price: "$",
    desc: "Inside the old city walls, this family-run spot serves the best lagman (hand-pulled noodles) in the Khorezm region. Eaten in a shaded courtyard.",
    must: "Khorezm-style lagman",
    icon: "🍜"
  }
];

const hotels = [
  {
    name: "Hyatt Regency Tashkent",
    city: "Tashkent",
    stars: 5,
    price: "$$$",
    desc: "Tashkent's finest international hotel. A sleek base for exploring the capital with rooftop pool and excellent spa.",
    vibe: "Luxury base camp",
    icon: "✨"
  },
  {
    name: "Marokand Hotel",
    city: "Samarkand",
    stars: 4,
    price: "$$",
    desc: "Walking distance from the Registan. Traditional courtyard architecture with modern rooms. Breakfast with a view of the domes.",
    vibe: "Heritage + comfort",
    icon: "🏛️"
  },
  {
    name: "Komil Bukhara Boutique",
    city: "Bukhara",
    stars: 4,
    price: "$$",
    desc: "A restored 19th-century merchant's house turned boutique hotel inside the old city. Courtyard garden, carved ceilings, quiet luxury.",
    vibe: "Authentic atmosphere",
    icon: "🌺"
  },
  {
    name: "Orient Star Khiva",
    city: "Khiva",
    stars: 4,
    price: "$$",
    desc: "The only hotel actually inside Ichan Kala's ancient walls. Fall asleep to silence, wake up to minarets. Unbeatable location.",
    vibe: "Once-in-a-lifetime stay",
    icon: "🌙"
  },
  {
    name: "Malika Prime",
    city: "Samarkand",
    stars: 3,
    price: "$",
    desc: "Clean, friendly, and perfectly located near Ulugh Beg Observatory. Great value. Rooftop terrace with city views.",
    vibe: "Budget smart choice",
    icon: "💫"
  },
  {
    name: "Sitorai Mohi Hosa",
    city: "Bukhara",
    stars: 3,
    price: "$",
    desc: "A guesthouse named after the Emir's summer palace nearby. Handmade suzani textiles everywhere, generous breakfasts, family-run warmth.",
    vibe: "Cozy & local",
    icon: "🧵"
  }
];

const itineraries = [
  {
    title: "The Essential 7 Days",
    subtitle: "Tashkent → Samarkand → Bukhara",
    color: "#C9A84C",
    days: [
      { day: 1, city: "Tashkent", title: "Arrival & First Impressions", activities: ["Land at Tashkent International Airport", "Check in & freshen up", "Explore Chorsu Bazaar for spices & bread", "Dinner at Plov Centre"] },
      { day: 2, city: "Tashkent", title: "The Soviet & Ancient Mix", activities: ["Hazrat Imam Complex (Islamic Center)", "Independence Square & Amir Timur Square", "State Museum of History of Uzbekistan", "Take the evening Afrosiyob train to Samarkand"] },
      { day: 3, city: "Samarkand", title: "The Blue Domes", activities: ["Morning: Registan Square (arrive before 9am)", "Bibi-Khanym Mosque", "Siab Bazaar for lunch", "Afternoon: Gur-e-Amir Mausoleum"] },
      { day: 4, city: "Samarkand", title: "Sacred Hilltops & Science", activities: ["Shah-i-Zinda necropolis at sunrise", "Ulugh Beg Observatory", "Afrosiyab Museum", "Evening Registan light show"] },
      { day: 5, city: "Bukhara", title: "Into the Ancient City", activities: ["Morning train to Bukhara", "Kalon Minaret & Mosque", "Ark Fortress", "Lyabi-Hauz pool & teahouse sunset"] },
      { day: 6, city: "Bukhara", title: "Markets & Mysticism", activities: ["Poi Kalon ensemble", "Trading domes (taki) & bazaars", "Chor Minor Mosque", "Rooftop dinner at Minzifa with Kalon views"] },
      { day: 7, city: "Tashkent", title: "Final Day & Departure", activities: ["Morning train back to Tashkent", "Last minute souvenir shopping: suzani textiles", "Departure from Tashkent airport"] }
    ]
  },
  {
    title: "The Grand 10 Days",
    subtitle: "Add Khiva for the Complete Silk Road",
    color: "#1A6B8A",
    days: [
      { day: 1, city: "Tashkent", title: "Arrival", activities: ["Arrive Tashkent, settle in", "Chorsu Bazaar evening walk"] },
      { day: 2, city: "Tashkent", title: "Capital Day", activities: ["History Museum", "Hazrat Imam Complex", "Train to Samarkand evening"] },
      { day: 3, city: "Samarkand", title: "Registan Day", activities: ["Registan Square", "Gur-e-Amir", "Siab Bazaar"] },
      { day: 4, city: "Samarkand", title: "Sacred Sites", activities: ["Shah-i-Zinda", "Ulugh Beg Observatory", "Night light show"] },
      { day: 5, city: "Bukhara", title: "Ancient Bukhara", activities: ["Train to Bukhara", "Ark Fortress", "Lyabi-Hauz"] },
      { day: 6, city: "Bukhara", title: "Deep Bukhara", activities: ["Chor Minor", "Trading domes", "Minzifa rooftop"] },
      { day: 7, city: "Khiva", title: "Journey to Khiva", activities: ["Fly or drive to Khiva (4hrs)", "Enter Ichan Kala walls", "Islam Khodja Minaret climb"] },
      { day: 8, city: "Khiva", title: "Frozen in Time", activities: ["Kalta Minor Minaret", "Juma Mosque", "Caravan Restaurant lagman"] },
      { day: 9, city: "Tashkent", title: "Return to Capital", activities: ["Fly back to Tashkent", "Last bazaar run", "Farewell dinner"] },
      { day: 10, city: "Tashkent", title: "Departure", activities: ["Airport & home"] }
    ]
  }
];

const practicals = [
  { icon: "✈️", title: "Getting Here", items: ["Direct flights from Istanbul, Dubai, Moscow, Frankfurt, Beijing", "Tashkent International is the main hub", "Budget: Flydubai, Air Arabia from many cities", "Avg flight from Europe: 5–7 hours"] },
  { icon: "🪪", title: "Visa & Entry", items: ["Visa-free for 90+ countries (check your passport)", "E-visa available online: $20 — arrives in 3 days", "Registration: hotels auto-register you (keep receipts)", "Passport valid 6+ months required"] },
  { icon: "💱", title: "Money & Budget", items: ["Currency: Uzbek Som (UZS). $1 ≈ 12,700 UZS", "ATMs widely available in cities. Bring some USD/EUR cash", "Budget traveler: $30–50/day", "Mid-range: $60–100/day", "Street food meals: $1–3. Restaurant: $5–15"] },
  { icon: "🌤️", title: "Best Time to Visit", items: ["Spring (Apr–Jun): Perfect. Flowers bloom, mild temps", "Autumn (Sep–Oct): Golden light, harvest season. Best photos", "Summer (Jul–Aug): Very hot (40°C+). Not recommended", "Winter (Dec–Feb): Cold but uncrowded. Clear skies"] },
  { icon: "🚆", title: "Getting Around", items: ["Afrosiyob bullet train: Tashkent↔Samarkand in 2hrs ($12)", "Sharq express: Samarkand↔Bukhara in 2hrs ($8)", "Marshrutka (minibus): cheap, local, adventurous", "Taxis: Use Yandex Go app for fair prices", "Khiva: requires a flight or 4hr drive from Bukhara"] },
  { icon: "🎒", title: "What to Pack", items: ["Modest clothing for mosques (cover shoulders & knees)", "Comfortable walking shoes — old cities are cobblestone", "Sunscreen & hat (sun is intense)", "Small bills in USD for bazaar bargaining", "Power adapter: Type C/F sockets"] }
];

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Assalomu alaykum! 👋 I'm Rustam, your personal Uzbekistan guide. Ask me anything — the best plov in Tashkent, how to get from Bukhara to Khiva, what to wear at a mosque, hidden spots tourists miss... I'm here the whole journey. Where are you headed? 🌙"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: "user", content: text };
    const outgoingMessages = [...messages, userMsg];

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: outgoingMessages
        })
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "Rahmat! Something went wrong. Try again."
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Kechirasiz (sorry)! Something went wrong. Please try again."
        }
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: 90,
            right: 24,
            zIndex: 1000,
            width: 360,
            height: 500,
            background: "#0E0B06",
            border: "1px solid #C9A84C33",
            borderRadius: 16,
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px #C9A84C22",
            overflow: "hidden",
            animation: "chatIn 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards"
          }}
        >
          <div
            style={{
              padding: "16px 20px",
              background: "linear-gradient(135deg, #1A1208, #0E0B06)",
              borderBottom: "1px solid #C9A84C22",
              display: "flex",
              alignItems: "center",
              gap: 12
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #C9A84C, #8B6914)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                flexShrink: 0,
                boxShadow: "0 0 20px #C9A84C44"
              }}
            >
              🧭
            </div>
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, color: "#EDE4D0", letterSpacing: "0.05em" }}>
                Rustam
              </div>
              <div style={{ fontSize: 11, color: "#C9A84C", display: "flex", alignItems: "center", gap: 5 }}>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#4CAF50",
                    display: "inline-block",
                    boxShadow: "0 0 6px #4CAF50"
                  }}
                />
                Your Uzbekistan Guide
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{
                marginLeft: "auto",
                background: "none",
                border: "none",
                color: "#5A4E3A",
                fontSize: 20,
                cursor: "pointer",
                lineHeight: 1
              }}
            >
              ×
            </button>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: 12
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                  gap: 8,
                  alignItems: "flex-end"
                }}
              >
                {m.role === "assistant" && (
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg,#C9A84C,#8B6914)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 14,
                      flexShrink: 0
                    }}
                  >
                    🧭
                  </div>
                )}
                <div
                  style={{
                    maxWidth: "80%",
                    padding: "10px 14px",
                    background:
                      m.role === "user"
                        ? "linear-gradient(135deg,#C9A84C,#A07A2A)"
                        : "#1A1610",
                    borderRadius:
                      m.role === "user"
                        ? "16px 16px 4px 16px"
                        : "16px 16px 16px 4px",
                    border: m.role === "assistant" ? "1px solid #2A2418" : "none",
                    fontSize: 13,
                    color: m.role === "user" ? "#0E0B06" : "#BFB49A",
                    lineHeight: 1.6,
                    fontFamily: "'Crimson Pro', serif",
                    whiteSpace: "pre-wrap"
                  }}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#C9A84C,#8B6914)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14
                  }}
                >
                  🧭
                </div>
                <div
                  style={{
                    padding: "12px 16px",
                    background: "#1A1610",
                    borderRadius: "16px 16px 16px 4px",
                    border: "1px solid #2A2418",
                    display: "flex",
                    gap: 4
                  }}
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#C9A84C",
                        display: "inline-block",
                        animation: `dot 1.2s ${i * 0.2}s infinite ease-in-out`
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div
            style={{
              padding: "12px 16px",
              borderTop: "1px solid #1A1610",
              background: "#0A0805",
              display: "flex",
              gap: 8
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask Rustam anything..."
              style={{
                flex: 1,
                padding: "10px 14px",
                background: "#1A1610",
                border: "1px solid #2A2418",
                borderRadius: 24,
                color: "#EDE4D0",
                fontSize: 13,
                outline: "none",
                fontFamily: "'Crimson Pro', serif"
              }}
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              style={{
                width: 40,
                height: 40,
                background: input.trim()
                  ? "linear-gradient(135deg,#C9A84C,#8B6914)"
                  : "#1A1610",
                border: "none",
                borderRadius: "50%",
                color: input.trim() ? "#0E0B06" : "#3A3020",
                fontSize: 16,
                cursor: input.trim() ? "pointer" : "default",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
                flexShrink: 0
              }}
            >
              →
            </button>
          </div>
        </div>
      )}

      <button
        data-chat
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 1000,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #C9A84C, #8B6914)",
          border: "none",
          boxShadow:
            "0 8px 32px rgba(201,168,76,0.5), 0 0 0 3px rgba(201,168,76,0.15)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 26,
          animation: "pulse 3s infinite ease-in-out",
          transition: "transform 0.2s"
        }}
      >
        {open ? "✕" : "🧭"}
      </button>
    </>
  );
}

export default function App() {
  const [activeCity, setActiveCity] = useState("samarkand");
  const [activeItinerary, setActiveItinerary] = useState(0);
  const [activeSection, setActiveSection] = useState("places");
  const [expandedDay, setExpandedDay] = useState(null);
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const city = cities.find((c) => c.id === activeCity);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      style={{
        fontFamily: "'Georgia', serif",
        color: "#EDE4D0",
        minHeight: "100vh",
        background: "#0A0805"
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0A0805; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #0A0805; }
        ::-webkit-scrollbar-thumb { background: #C9A84C44; }
        @keyframes heroIn { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{box-shadow:0 8px 32px rgba(201,168,76,0.4),0 0 0 3px rgba(201,168,76,0.1)} 50%{box-shadow:0 8px 48px rgba(201,168,76,0.7),0 0 0 6px rgba(201,168,76,0.2)} }
        @keyframes chatIn { from{opacity:0;transform:scale(0.9) translateY(20px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes dot { 0%,80%,100%{transform:scale(0.6);opacity:0.4} 40%{transform:scale(1);opacity:1} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .nav-link { transition:color 0.2s; cursor:pointer; }
        .nav-link:hover { color: #C9A84C !important; }
        .card-hover { transition: transform 0.3s, box-shadow 0.3s; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(0,0,0,0.5) !important; }
        .btn-gold { transition: all 0.2s; cursor: pointer; }
        .btn-gold:hover { background: linear-gradient(135deg,#E5C06A,#A07A2A) !important; transform: translateY(-1px); }
        .day-row { transition: background 0.2s; cursor: pointer; }
        .day-row:hover { background: rgba(201,168,76,0.06) !important; }
        img { object-fit: cover; }
      `}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          padding: "0 40px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: navScrolled ? "rgba(10,8,5,0.96)" : "transparent",
          backdropFilter: navScrolled ? "blur(20px)" : "none",
          borderBottom: navScrolled ? "1px solid #1A1610" : "1px solid transparent",
          transition: "all 0.4s"
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
          onClick={() => scrollTo("hero")}
        >
          <span style={{ fontSize: 22 }}>🌙</span>
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 16,
              fontWeight: 700,
              color: "#C9A84C",
              letterSpacing: "0.08em"
            }}
          >
            SILKROUTE
          </span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {[
            ["Discover", "cities"],
            ["Places", "places"],
            ["Eat & Stay", "places"],
            ["Routes", "routes"],
            ["Plan", "practical"]
          ].map(([label, id]) => (
            <span
              key={`${label}-${id}`}
              className="nav-link"
              onClick={() => scrollTo(id)}
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 11,
                letterSpacing: "0.15em",
                color: "#8A7A60"
              }}
            >
              {label.toUpperCase()}
            </span>
          ))}
        </div>
        <button
          className="btn-gold"
          onClick={() => document.querySelector("[data-chat]")?.click()}
          style={{
            padding: "8px 20px",
            background: "linear-gradient(135deg,#C9A84C,#8B6914)",
            border: "none",
            borderRadius: 20,
            fontFamily: "'Cinzel', serif",
            fontSize: 10,
            letterSpacing: "0.15em",
            color: "#0A0805",
            cursor: "pointer"
          }}
        >
          ASK RUSTAM
        </button>
      </nav>

      <section
        id="hero"
        style={{
          height: "100vh",
          minHeight: 600,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, #0A0805 0%, #1A1208 30%, #0A0805 100%)"
          }}
        />
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}>
          <defs>
            <pattern id="hero-tile" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <polygon points="30,2 58,16 58,44 30,58 2,44 2,16" fill="none" stroke="#C9A84C" strokeWidth="0.8" />
              <polygon points="30,12 48,22 48,38 30,48 12,38 12,22" fill="none" stroke="#C9A84C" strokeWidth="0.4" />
              <circle cx="30" cy="30" r="4" fill="none" stroke="#C9A84C" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-tile)" />
        </svg>
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "15%",
            width: 300,
            height: 300,
            background: "radial-gradient(circle, #C9A84C08, transparent)",
            borderRadius: "50%",
            animation: "float 6s ease-in-out infinite"
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            right: "10%",
            width: 400,
            height: 400,
            background: "radial-gradient(circle, #1A6B8A08, transparent)",
            borderRadius: "50%",
            animation: "float 8s 2s ease-in-out infinite"
          }}
        />

        <div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "0 20px",
            animation: "heroIn 1.2s ease forwards"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid #C9A84C33",
              padding: "6px 20px",
              borderRadius: 20,
              marginBottom: 32,
              background: "rgba(201,168,76,0.06)"
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#C9A84C",
                boxShadow: "0 0 8px #C9A84C"
              }}
            />
            <span
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 10,
                color: "#C9A84C",
                letterSpacing: "0.3em"
              }}
            >
              THE ANCIENT SILK ROAD AWAITS
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(36px, 8vw, 96px)",
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "0.03em",
              marginBottom: 8,
              color: "#EDE4D0"
            }}
          >
            UZBEKISTAN
          </h1>
          <h2
            style={{
              fontFamily: "'Crimson Pro', serif",
              fontSize: "clamp(18px, 3vw, 32px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "#C9A84C",
              marginBottom: 28,
              letterSpacing: "0.08em"
            }}
          >
            Where Every Stone Tells a Thousand Years
          </h2>

          <p
            style={{
              fontFamily: "'Crimson Pro', serif",
              fontSize: "clamp(14px, 1.8vw, 18px)",
              color: "#8A7A60",
              maxWidth: 520,
              margin: "0 auto 44px",
              lineHeight: 1.7
            }}
          >
            Turquoise domes. Ancient bazaars. Legendary plov. Your personal guide to one of the world's most underrated destinations.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              className="btn-gold"
              onClick={() => scrollTo("cities")}
              style={{
                padding: "14px 32px",
                background: "linear-gradient(135deg,#C9A84C,#8B6914)",
                border: "none",
                borderRadius: 30,
                fontFamily: "'Cinzel', serif",
                fontSize: 12,
                letterSpacing: "0.2em",
                color: "#0A0805",
                cursor: "pointer",
                boxShadow: "0 8px 32px rgba(201,168,76,0.3)"
              }}
            >
              START EXPLORING
            </button>
            <button
              className="btn-gold"
              onClick={() => scrollTo("routes")}
              style={{
                padding: "14px 32px",
                background: "transparent",
                border: "1px solid #C9A84C44",
                borderRadius: 30,
                fontFamily: "'Cinzel', serif",
                fontSize: 12,
                letterSpacing: "0.2em",
                color: "#C9A84C",
                cursor: "pointer"
              }}
            >
              VIEW ROUTES
            </button>
          </div>

          <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 56, flexWrap: "wrap" }}>
            {[
              ["7M+", "Tourists in 2024"],
              ["4", "UNESCO Sites"],
              ["2,500", "Years of History"],
              ["35M", "Warm People"]
            ].map(([num, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "clamp(20px,3vw,28px)",
                    fontWeight: 700,
                    color: "#C9A84C"
                  }}
                >
                  {num}
                </div>
                <div
                  style={{
                    fontFamily: "'Crimson Pro', serif",
                    fontSize: 11,
                    color: "#5A4E3A",
                    letterSpacing: "0.1em"
                  }}
                >
                  {label.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            animation: "float 2s ease-in-out infinite"
          }}
        >
          <div
            style={{
              width: 1,
              height: 40,
              background: "linear-gradient(180deg,#C9A84C,transparent)",
              margin: "0 auto 8px"
            }}
          />
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 9,
              color: "#3A3020",
              letterSpacing: "0.2em"
            }}
          >
            SCROLL
          </span>
        </div>
      </section>

      <section id="cities" style={{ padding: "100px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, color: "#C9A84C", letterSpacing: "0.3em", marginBottom: 12 }}>
            THE FOUR GREAT CITIES
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(24px,4vw,44px)", fontWeight: 600, color: "#EDE4D0", marginBottom: 16 }}>
            Choose Your Destination
          </h2>
          <p style={{ fontFamily: "'Crimson Pro', serif", color: "#5A4E3A", fontSize: 16, fontStyle: "italic" }}>
            Each city is a world unto itself. Together, they form the complete Silk Road experience.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
          {cities.map((c) => (
            <div
              key={c.id}
              className="card-hover"
              onClick={() => {
                setActiveCity(c.id);
                scrollTo("places");
              }}
              style={{
                borderRadius: 12,
                overflow: "hidden",
                border: `1px solid ${activeCity === c.id ? `${c.color}66` : "#1A1610"}`,
                cursor: "pointer",
                boxShadow: activeCity === c.id ? `0 20px 60px ${c.color}22` : "none"
              }}
            >
              <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
                <img src={c.img} alt={c.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 40%, ${c.color}BB 100%)` }} />
                <div style={{ position: "absolute", bottom: 16, left: 16, right: 16 }}>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: 20, fontWeight: 700, color: "#fff" }}>{c.name}</div>
                  <div style={{ fontFamily: "'Crimson Pro', serif", fontSize: 12, color: "rgba(255,255,255,0.8)", fontStyle: "italic" }}>
                    {c.tagline}
                  </div>
                </div>
                {activeCity === c.id && (
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      background: "#C9A84C",
                      borderRadius: 20,
                      padding: "3px 10px",
                      fontSize: 9,
                      fontFamily: "'Cinzel', serif",
                      color: "#0A0805",
                      letterSpacing: "0.1em"
                    }}
                  >
                    SELECTED
                  </div>
                )}
              </div>
              <div style={{ padding: "16px 20px", background: "#0F0E0A" }}>
                <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "#8A7A60", lineHeight: 1.6, marginBottom: 14 }}>{c.desc}</p>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, color: "#5A4E3A", fontFamily: "'Cinzel', serif" }}>⏱ {c.days}</span>
                  <span style={{ fontSize: 11, color: "#5A4E3A", fontFamily: "'Cinzel', serif" }}>🌤 {c.best}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="places" style={{ padding: "80px 40px", background: "#0D0B08" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, color: "#C9A84C", letterSpacing: "0.3em", marginBottom: 10 }}>
                MUST-SEE MONUMENTS & SITES
              </div>
              <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 600, color: "#EDE4D0" }}>
                {city?.name}'s Greatest Places
              </h2>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {["places", "restaurants", "hotels"].map((s) => (
                <button
                  key={s}
                  onClick={() => setActiveSection(s)}
                  style={{
                    padding: "8px 18px",
                    background: activeSection === s ? "rgba(201,168,76,0.15)" : "transparent",
                    border: `1px solid ${activeSection === s ? "#C9A84C" : "#2A2418"}`,
                    borderRadius: 20,
                    color: activeSection === s ? "#C9A84C" : "#5A4E3A",
                    fontFamily: "'Cinzel', serif",
                    fontSize: 10,
                    letterSpacing: "0.1em",
                    cursor: "pointer",
                    transition: "all 0.2s"
                  }}
                >
                  {s === "places" ? "🏛️ PLACES" : s === "restaurants" ? "🍽️ EAT" : "🏨 STAY"}
                </button>
              ))}
            </div>
          </div>

          {activeSection === "places" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
              {places.filter((p) => p.city === city?.name).map((place, i) => (
                <div key={i} className="card-hover" style={{ background: "#111009", border: "1px solid #1A1610", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
                  <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
                    <img src={place.img} alt={place.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", top: 12, left: 12 }}>
                      <span style={{ background: "rgba(10,8,5,0.8)", backdropFilter: "blur(8px)", padding: "4px 12px", borderRadius: 20, fontSize: 10, color: "#C9A84C", fontFamily: "'Cinzel', serif", letterSpacing: "0.1em" }}>
                        {place.icon} {place.type.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: "20px" }}>
                    <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 16, fontWeight: 600, color: "#EDE4D0", marginBottom: 8 }}>{place.name}</h3>
                    <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "#8A7A60", lineHeight: 1.6, marginBottom: 14 }}>{place.desc}</p>
                    <div style={{ padding: "10px 14px", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 8 }}>
                      <span style={{ fontSize: 10, color: "#C9A84C", fontFamily: "'Cinzel', serif", letterSpacing: "0.1em" }}>💡 LOCAL TIP: </span>
                      <span style={{ fontSize: 12, color: "#6B5E45", fontFamily: "'Crimson Pro', serif" }}>{place.tip}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "restaurants" && (
            <div id="eat" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {restaurants.filter((r) => r.city === city?.name).map((r, i) => (
                <div key={i} className="card-hover" style={{ background: "#111009", border: "1px solid #1A1610", borderRadius: 12, padding: "22px", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div style={{ fontSize: 32 }}>{r.icon}</div>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <span style={{ padding: "3px 10px", background: "#1A1610", border: "1px solid #2A2418", borderRadius: 20, fontSize: 10, color: "#5A4E3A", fontFamily: "'Cinzel', serif" }}>{r.cuisine}</span>
                      <span style={{ padding: "3px 10px", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 20, fontSize: 11, color: "#C9A84C", fontFamily: "'Cinzel', serif" }}>{r.price}</span>
                    </div>
                  </div>
                  <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 15, fontWeight: 600, color: "#EDE4D0", marginBottom: 8 }}>{r.name}</h3>
                  <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "#8A7A60", lineHeight: 1.6, marginBottom: 14 }}>{r.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 11, color: "#C9A84C" }}>⭐ Must Order:</span>
                    <span style={{ fontFamily: "'Crimson Pro', serif", fontSize: 12, color: "#6B5E45", fontStyle: "italic" }}>{r.must}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "hotels" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {hotels.filter((h) => h.city === city?.name).map((h, i) => (
                <div key={i} className="card-hover" style={{ background: "#111009", border: "1px solid #1A1610", borderRadius: 12, padding: "22px", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <span style={{ fontSize: 28 }}>{h.icon}</span>
                    <div style={{ display: "flex", gap: 6, flexDirection: "column", alignItems: "flex-end" }}>
                      <span style={{ fontSize: 13, color: "#C9A84C" }}>{"⭐".repeat(h.stars)}</span>
                      <span style={{ padding: "3px 10px", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 20, fontSize: 11, color: "#C9A84C", fontFamily: "'Cinzel', serif" }}>{h.price}</span>
                    </div>
                  </div>
                  <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 14, fontWeight: 600, color: "#EDE4D0", marginBottom: 6 }}>{h.name}</h3>
                  <div style={{ marginBottom: 10 }}>
                    <span style={{ fontSize: 10, background: "#1A1610", border: "1px solid #2A2418", padding: "2px 10px", borderRadius: 20, color: "#5A4E3A", fontFamily: "'Cinzel', serif" }}>{h.vibe}</span>
                  </div>
                  <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "#8A7A60", lineHeight: 1.6 }}>{h.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="routes" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, color: "#C9A84C", letterSpacing: "0.3em", marginBottom: 12 }}>
            CURATED ITINERARIES
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(22px,3vw,40px)", fontWeight: 600, color: "#EDE4D0", marginBottom: 12 }}>
            Your Silk Road Journey
          </h2>
          <p style={{ fontFamily: "'Crimson Pro', serif", color: "#5A4E3A", fontSize: 15, fontStyle: "italic" }}>
            Two expertly planned routes — pick one, or mix and match.
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 32, justifyContent: "center" }}>
          {itineraries.map((it, i) => (
            <button
              key={it.title}
              onClick={() => setActiveItinerary(i)}
              style={{
                padding: "12px 28px",
                background: activeItinerary === i ? `${it.color}18` : "transparent",
                border: `1px solid ${activeItinerary === i ? it.color : "#2A2418"}`,
                borderRadius: 30,
                color: activeItinerary === i ? it.color : "#5A4E3A",
                fontFamily: "'Cinzel', serif",
                fontSize: 11,
                letterSpacing: "0.1em",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              {it.title}
            </button>
          ))}
        </div>

        {(() => {
          const it = itineraries[activeItinerary];
          return (
            <div style={{ background: "#0D0B08", border: "1px solid #1A1610", borderRadius: 16, overflow: "hidden" }}>
              <div style={{ padding: "24px 32px", borderBottom: "1px solid #1A1610", background: `${it.color}08` }}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, color: it.color, letterSpacing: "0.2em", marginBottom: 6 }}>
                  THE ROUTE
                </div>
                <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 20, color: "#EDE4D0", marginBottom: 4 }}>{it.title}</h3>
                <p style={{ fontFamily: "'Crimson Pro', serif", color: "#5A4E3A", fontStyle: "italic" }}>{it.subtitle}</p>
              </div>
              <div>
                {it.days.map((day, i) => {
                  const rowKey = `${activeItinerary}-${i}`;
                  const isExpanded = expandedDay === rowKey;
                  return (
                    <div key={rowKey}>
                      <div
                        className="day-row"
                        onClick={() => setExpandedDay(isExpanded ? null : rowKey)}
                        style={{
                          padding: "18px 32px",
                          borderBottom: "1px solid #1A1610",
                          display: "flex",
                          alignItems: "center",
                          gap: 20,
                          background: isExpanded ? `${it.color}08` : "transparent"
                        }}
                      >
                        <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${it.color}22`, border: `1px solid ${it.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cinzel', serif", fontSize: 12, color: it.color, flexShrink: 0 }}>
                          {day.day}
                        </div>
                        <div style={{ flex: 1 }}>
                          <span style={{ fontFamily: "'Cinzel', serif", fontSize: 10, color: "#5A4E3A", letterSpacing: "0.15em" }}>{day.city.toUpperCase()} · </span>
                          <span style={{ fontFamily: "'Crimson Pro', serif", fontSize: 15, color: "#EDE4D0" }}>{day.title}</span>
                        </div>
                        <span style={{ color: "#5A4E3A", fontSize: 12 }}>{isExpanded ? "▲" : "▼"}</span>
                      </div>
                      {isExpanded && (
                        <div style={{ padding: "16px 32px 20px 88px", borderBottom: "1px solid #1A1610", background: `${it.color}05` }}>
                          {day.activities.map((a, j) => (
                            <div key={`${rowKey}-${j}`} style={{ display: "flex", gap: 12, marginBottom: 8, alignItems: "flex-start" }}>
                              <span style={{ color: it.color, fontSize: 12, marginTop: 2, flexShrink: 0 }}>◆</span>
                              <span style={{ fontFamily: "'Crimson Pro', serif", fontSize: 14, color: "#8A7A60", lineHeight: 1.5 }}>{a}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </section>

      <section id="practical" style={{ padding: "100px 40px", background: "#0D0B08" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, color: "#C9A84C", letterSpacing: "0.3em", marginBottom: 12 }}>
              BEFORE YOU GO
            </div>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(22px,3vw,40px)", fontWeight: 600, color: "#EDE4D0", marginBottom: 12 }}>
              The Essential Travel Guide
            </h2>
            <p style={{ fontFamily: "'Crimson Pro', serif", color: "#5A4E3A", fontSize: 15, fontStyle: "italic" }}>
              Everything you need to know before your first step in Uzbekistan.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {practicals.map((p) => (
              <div key={p.title} className="card-hover" style={{ background: "#111009", border: "1px solid #1A1610", borderRadius: 12, padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{p.icon}</div>
                <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 14, fontWeight: 600, color: "#C9A84C", letterSpacing: "0.05em", marginBottom: 16 }}>
                  {p.title.toUpperCase()}
                </h3>
                {p.items.map((item, j) => (
                  <div key={`${p.title}-${j}`} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                    <span style={{ color: "#C9A84C44", flexShrink: 0, marginTop: 2 }}>—</span>
                    <span style={{ fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "#8A7A60", lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "100px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, #C9A84C08, transparent 70%)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 48, marginBottom: 20, animation: "float 3s ease-in-out infinite" }}>🌙</div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(22px,4vw,48px)", fontWeight: 600, color: "#EDE4D0", marginBottom: 16 }}>
            Still have questions?
          </h2>
          <p style={{ fontFamily: "'Crimson Pro', serif", color: "#5A4E3A", fontSize: 17, fontStyle: "italic", maxWidth: 480, margin: "0 auto 36px" }}>
            Rustam is your 24/7 Uzbekistan companion. Ask him anything — from the best plov in Tashkent to what to wear at a mosque.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[
              "Best time to visit Samarkand?",
              "Is Uzbekistan safe?",
              "What to eat first?",
              "How to get from Tashkent to Bukhara?"
            ].map((q) => (
              <button
                key={q}
                className="btn-gold"
                onClick={() => document.querySelector("[data-chat]")?.click()}
                style={{
                  padding: "10px 20px",
                  background: "#111009",
                  border: "1px solid #2A2418",
                  borderRadius: 20,
                  fontFamily: "'Crimson Pro', serif",
                  fontSize: 13,
                  fontStyle: "italic",
                  color: "#8A7A60",
                  cursor: "pointer"
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ padding: "40px", borderTop: "1px solid #1A1610", background: "#0A0805" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🌙</span>
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: 14, color: "#C9A84C", letterSpacing: "0.1em" }}>SILKROUTE</span>
          </div>
          <p style={{ fontFamily: "'Crimson Pro', serif", color: "#3A3020", fontSize: 13, fontStyle: "italic" }}>
            Your companion along the ancient Silk Road · Uzbekistan
          </p>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, color: "#3A3020", letterSpacing: "0.1em" }}>
            POWERED BY AI · MADE WITH ❤️
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
}
