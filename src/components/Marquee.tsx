export default function Marquee() {
  const items = [
    'Chatbot Challenge', 'BGMI Tournament', 'AI Trivia Quiz', 'FreeFire Showdown',
    'AI/ML Model Designing', 'Ludo Legends', 'Reverse Engineering in AI', 'Food Without Fire'
  ];

  return (
    <div className="bg-amber py-5 overflow-hidden relative border-y border-text-dark flex">
      <div className="flex animate-marquee w-max">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-10 pr-10">
            {items.map((item, j) => (
              <div key={j} className="font-serif text-2xl italic text-text-dark whitespace-nowrap flex items-center gap-10">
                {item}
                <span className="not-italic text-base text-cream">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
