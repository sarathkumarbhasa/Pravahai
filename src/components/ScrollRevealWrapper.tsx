import React, { useEffect, useRef, useState, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  children: ReactNode;
  className?: string;
  delay?: 1 | 2 | 3 | 4;
  key?: React.Key;
}

export default function ScrollRevealWrapper({ children, className, delay }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const delayClass = delay === 1 ? 'delay-100' : delay === 2 ? 'delay-200' : delay === 3 ? 'delay-300' : delay === 4 ? 'delay-400' : '';

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-800 cubic-bezier(0.16, 1, 0.3, 1)',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        delayClass,
        className
      )}
    >
      {children}
    </div>
  );
}
