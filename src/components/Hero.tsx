import { useState, useEffect } from 'react';
import ScrollRevealWrapper from './ScrollRevealWrapper';

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-04-11T09:00:00').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="hero">
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-text-light)_1px,transparent_1px)] [background-size:40px_40px] opacity-10 z-0" />
      
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full blur-[80px] opacity-40 animate-float -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-amber" />
        <div className="absolute rounded-full blur-[80px] opacity-40 animate-float -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] bg-cyan [animation-delay:-5s]" />
        <div className="absolute rounded-full blur-[80px] opacity-20 animate-float top-[30%] left-[40%] w-[40vw] h-[40vw] bg-coral [animation-delay:-10s]" />
      </div>

      <ScrollRevealWrapper className="relative z-10 text-center max-w-4xl px-5">
        <span className="font-mono text-base uppercase tracking-[0.2em] text-orange mb-5 block">AITS Rajampet Presents</span>
        <h1 className="text-[clamp(3.5rem,8vw,7rem)] tracking-tight mb-8 text-text-dark">
          PravahaAi Fest <i className="text-orange font-normal italic">2026</i>
        </h1>
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-10 mb-8 font-mono text-sm text-text-light">
          <div className="flex items-center justify-center gap-2"><span>🗓️</span> April 11 & 12, 2026</div>
          <div className="flex items-center justify-center gap-2"><span>📍</span> AITS Campus, Rajampet</div>
        </div>

        <div className="flex justify-center items-center gap-3 sm:gap-6 mb-12">
          <div className="flex flex-col items-center min-w-[60px] sm:min-w-[80px]">
            <span className="font-mono text-3xl sm:text-5xl text-orange font-bold">{String(timeLeft.days).padStart(2, '0')}</span>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-text-light mt-2">Days</span>
          </div>
          <span className="font-mono text-2xl sm:text-4xl text-text-light/30 pb-5">:</span>
          <div className="flex flex-col items-center min-w-[60px] sm:min-w-[80px]">
            <span className="font-mono text-3xl sm:text-5xl text-orange font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-text-light mt-2">Hours</span>
          </div>
          <span className="font-mono text-2xl sm:text-4xl text-text-light/30 pb-5">:</span>
          <div className="flex flex-col items-center min-w-[60px] sm:min-w-[80px]">
            <span className="font-mono text-3xl sm:text-5xl text-orange font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-text-light mt-2">Mins</span>
          </div>
          <span className="font-mono text-2xl sm:text-4xl text-text-light/30 pb-5">:</span>
          <div className="flex flex-col items-center min-w-[60px] sm:min-w-[80px]">
            <span className="font-mono text-3xl sm:text-5xl text-orange font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-text-light mt-2">Secs</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-5">
          <a href="#register" className="inline-flex items-center justify-center px-7 py-3 rounded-full font-sans font-semibold text-sm uppercase tracking-wider bg-gradient-to-br from-amber to-orange text-white shadow-[0_10px_20px_rgba(232,98,10,0.2)] hover:-translate-y-0.5 hover:shadow-[0_15px_25px_rgba(232,98,10,0.3)] transition-all hover-target">
            Get Your Pass
          </a>
          <a href="#events" className="inline-flex items-center justify-center px-7 py-3 rounded-full font-sans font-semibold text-sm uppercase tracking-wider bg-transparent border border-text-dark text-text-dark hover:bg-text-dark hover:text-cream transition-all hover-target">
            Explore Events
          </a>
        </div>
      </ScrollRevealWrapper>
    </header>
  );
}
