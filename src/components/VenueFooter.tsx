import ScrollRevealWrapper from './ScrollRevealWrapper';

export default function VenueFooter() {
  return (
    <>
      <section className="py-[100px] px-5" id="venue">
        <div className="max-w-[1200px] mx-auto">
          <ScrollRevealWrapper className="text-center mb-16">
            <h2 className="text-[clamp(2.5rem,5vw,4rem)]">The Venue</h2>
          </ScrollRevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollRevealWrapper className="bg-cream-dark/60 backdrop-blur-md p-10 rounded-2xl text-center border border-border shadow-sm hover-target">
              <div className="text-4xl mb-5">🏛️</div>
              <h3 className="text-xl mb-2">Main Auditorium</h3>
              <p className="text-text-light text-sm">Inaugural, Valedictory & Tech Events</p>
            </ScrollRevealWrapper>
            <ScrollRevealWrapper delay={1} className="bg-cream-dark/60 backdrop-blur-md p-10 rounded-2xl text-center border border-border shadow-sm hover-target">
              <div className="text-4xl mb-5">💻</div>
              <h3 className="text-xl mb-2">AI & DS Labs</h3>
              <p className="text-text-light text-sm">Model Designing & Chatbot Coding</p>
            </ScrollRevealWrapper>
            <ScrollRevealWrapper delay={2} className="bg-cream-dark/60 backdrop-blur-md p-10 rounded-2xl text-center border border-border shadow-sm hover-target">
              <div className="text-4xl mb-5">🎮</div>
              <h3 className="text-xl mb-2">Student Center</h3>
              <p className="text-text-light text-sm">Gaming Tournaments & Food Events</p>
            </ScrollRevealWrapper>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-t from-cream-dark to-cream text-text-dark pt-20 pb-10 px-5">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10 md:gap-16 mb-16">
          <ScrollRevealWrapper>
            <h2 className="font-serif text-3xl mb-5">PravahaAi<span className="text-orange">.</span></h2>
            <p className="text-text-light max-w-xs">The Annual Technical Symposium of the AIML Department.</p>
          </ScrollRevealWrapper>
          <ScrollRevealWrapper delay={1}>
            <h4 className="font-sans text-lg mb-5 text-amber">Quick Links</h4>
            <ul className="space-y-3 text-text-light">
              <li><a href="#about" className="hover:text-orange transition-colors hover-target">About Fest</a></li>
              <li><a href="#events" className="hover:text-orange transition-colors hover-target">All Events</a></li>
              <li><a href="#schedule" className="hover:text-orange transition-colors hover-target">Schedule</a></li>
            </ul>
          </ScrollRevealWrapper>
          <ScrollRevealWrapper delay={2}>
            <h4 className="font-sans text-lg mb-5 text-amber">Contact</h4>
            <ul className="space-y-3 text-text-light">
              <li>AITS Campus, Rajampet</li>
              <li>Andhra Pradesh, India</li>
              <li><a href="mailto:pravahaai@aitsrajampet.ac.in" className="hover:text-orange transition-colors hover-target">pravahaai@aitsrajampet.ac.in</a></li>
            </ul>
          </ScrollRevealWrapper>
        </div>
        <ScrollRevealWrapper delay={3}>
          <div className="max-w-[1200px] mx-auto pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs text-text-light">
            <p>&copy; 2025 AIML Department, AITS Rajampet.</p>
            <p>Designed for The Flow of Intelligence.</p>
          </div>
        </ScrollRevealWrapper>
      </footer>
    </>
  );
}
