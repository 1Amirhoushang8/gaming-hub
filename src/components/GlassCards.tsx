import React from "react";

export default function GlassCards() {
  const cards = [
    {
      title: "gold pass",
      desc: "Gold Pass unlocks premium rewards, early access to new events, and exclusive in-game items. Perfect for players who want more shine, more power, and more glory.",
      btn: "Learn More",
    },
    {
      title: "diammond pass",
      desc: "Diamond Pass gives you elite status — access to rare cosmetics, bonus XP boosts, and priority matchmaking. Designed for gamers who lead, not follow.Diamond Pass gives you elite status — access to rare cosmetics, bonus XP boosts, and priority matchmaking. Designed for gamers who lead, not follow.",
      btn: "Learn More",
    },
    {
      title: "obsidian pass",
      desc: "Obsidian Pass is the ultimate badge of mastery. Gain unlimited event access, legendary skins, and exclusive developer-only perks. Only the strongest reach Obsidian.",
      btn: "Learn More",
    },
  ];

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-[#0a0f1f] via-[#0b1a2f] to-[#081018] flex items-center justify-center p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {cards.map((card, index) => (
          <div
            key={index}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 text-center shadow-lg 
             transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:bg-white/20 
             flex flex-col"
          >
            <h1 className="text-2xl font-bold text-white mb-3">{card.title}</h1>
            <p className="text-gray-200 mb-6">{card.desc}</p>
            <button className="mt-auto px-6 py-2 bg-white/20 text-white font-semibold rounded-xl border border-white/30 
           hover:bg-white/40 transition duration-300 cursor-pointer">
              {card.btn}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
