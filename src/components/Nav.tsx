import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Initialize theme
    if (document.documentElement.classList.contains('dark') || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Events', href: '#events' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Venue', href: '#venue' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full h-20 flex items-center justify-between px-6 md:px-10 z-50 transition-all duration-400",
      scrolled ? "bg-cream/90 backdrop-blur-md border-b border-border shadow-sm" : "bg-transparent"
    )}>
      <div className="font-serif text-2xl font-bold flex gap-1">
        PravahaAi<span className="text-orange">.</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="text-sm font-medium uppercase tracking-wider relative group hover-target">
            {link.name}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-orange transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-4">
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full hover:bg-border transition-colors hover-target flex items-center justify-center"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <a href="#register" className="inline-flex items-center justify-center px-7 py-3 rounded-full font-sans font-semibold text-sm uppercase tracking-wider bg-gradient-to-br from-amber to-orange text-white shadow-[0_10px_20px_rgba(232,98,10,0.2)] hover:-translate-y-0.5 hover:shadow-[0_15px_25px_rgba(232,98,10,0.3)] transition-all hover-target">
          Register Now
        </a>
      </div>

      <div className="flex items-center gap-4 md:hidden">
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full hover:bg-border transition-colors hover-target flex items-center justify-center"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="text-text-dark hover-target" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-cream-dark/95 backdrop-blur-xl flex flex-col p-6 border-b border-border shadow-lg md:hidden">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="py-3 text-lg font-medium border-b border-border/50 hover-target">
              {link.name}
            </a>
          ))}
          <a href="#register" onClick={() => setMobileMenuOpen(false)} className="mt-6 text-center py-3 rounded-full font-sans font-semibold text-sm uppercase tracking-wider bg-gradient-to-br from-amber to-orange text-white hover-target">
            Register Now
          </a>
        </div>
      )}
    </nav>
  );
}
