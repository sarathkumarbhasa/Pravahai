import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const handleLoad = () => {
      setFading(true);
      setTimeout(() => {
        setLoading(false);
      }, 500); // Wait for fade out animation
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      // Fallback in case load event takes too long
      const timeout = setTimeout(handleLoad, 3000);
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(timeout);
      };
    }
  }, []);

  if (!loading) return null;

  return (
    <div className={cn(
      "fixed inset-0 z-[100] flex items-center justify-center bg-cream transition-opacity duration-500",
      fading ? "opacity-0 pointer-events-none" : "opacity-100"
    )}>
      <div className="relative w-24 h-24 flex items-center justify-center">
        <div className="absolute inset-0 border-4 border-dashed border-amber rounded-full animate-spin-slow" />
        <div className="absolute inset-2 border-4 border-cyan rounded-full animate-spin-reverse-slow" />
        <div className="absolute inset-4 border-4 border-dotted border-coral rounded-full animate-spin-medium" />
        <div className="font-serif text-2xl font-bold text-orange animate-pulse">P<span className="text-text-dark">.</span></div>
      </div>
    </div>
  );
}
