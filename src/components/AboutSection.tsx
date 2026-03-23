import ScrollRevealWrapper from './ScrollRevealWrapper';

export default function AboutSection() {
  return (
    <section className="py-[100px] px-5 relative" id="about">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-20 items-center">
        <ScrollRevealWrapper className="relative w-full aspect-square max-w-[500px] mx-auto flex items-center justify-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-dashed border-amber rounded-full animate-spin-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-cyan rounded-full animate-spin-reverse-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 border-2 border-dotted border-coral rounded-full animate-spin-medium" />
          <div className="absolute font-serif text-3xl italic text-orange text-center bg-cream-dark/80 backdrop-blur-md p-5 rounded-full z-10 shadow-sm">
            The Flow of<br />Intelligence
          </div>
        </ScrollRevealWrapper>
        
        <div className="flex flex-col">
          <ScrollRevealWrapper delay={1}>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] mb-8">Where Data Meets Destiny.</h2>
          </ScrollRevealWrapper>
          <ScrollRevealWrapper delay={2}>
            <p className="text-lg text-text-light mb-10">
              Welcome to PravahaAi 2025, the Annual Technical Symposium hosted by the AIML Department at Annamacharya Institute of Technology & Sciences. "PravahaAi" signifies flow—the continuous, unstoppable current of innovation.
            </p>
          </ScrollRevealWrapper>
          <ScrollRevealWrapper delay={3}>
            <p className="text-lg text-text-light mb-10">
              Join us for two days of intense technical challenges, strategic gaming tournaments, and creative showcases. Whether you're training models or battling in squads, find your flow here.
            </p>
          </ScrollRevealWrapper>
          
          <div className="grid grid-cols-3 gap-5 border-t border-border pt-10">
            <ScrollRevealWrapper delay={2}>
              <span className="font-mono text-4xl text-orange block mb-1">02</span>
              <span className="text-xs uppercase tracking-widest text-text-light">Days</span>
            </ScrollRevealWrapper>
            <ScrollRevealWrapper delay={3}>
              <span className="font-mono text-4xl text-orange block mb-1">08</span>
              <span className="text-xs uppercase tracking-widest text-text-light">Events</span>
            </ScrollRevealWrapper>
            <ScrollRevealWrapper delay={4}>
              <span className="font-mono text-4xl text-orange block mb-1">100+</span>
              <span className="text-xs uppercase tracking-widest text-text-light">Participants</span>
            </ScrollRevealWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
