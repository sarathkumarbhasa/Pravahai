import { useState } from 'react';
import ScrollRevealWrapper from './ScrollRevealWrapper';
import { TECH_EVENTS, NON_TECH_EVENTS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function EventsSection() {
  const [activeTab, setActiveTab] = useState<'tech' | 'non-tech'>('tech');

  const events = activeTab === 'tech' ? TECH_EVENTS : NON_TECH_EVENTS;

  return (
    <section className="py-[100px] px-5" id="events">
      <div className="max-w-[1200px] mx-auto">
        <ScrollRevealWrapper className="text-center mb-16">
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] mb-5">Symposium Events</h2>
          <div className="flex justify-center gap-3 mb-12">
            <button 
              onClick={() => setActiveTab('tech')}
              className={cn("px-8 py-3 rounded-full font-sans font-medium text-base transition-all border hover-target", activeTab === 'tech' ? "bg-text-dark text-cream border-text-dark" : "bg-transparent border-border text-text-light")}
            >
              Technical
            </button>
            <button 
              onClick={() => setActiveTab('non-tech')}
              className={cn("px-8 py-3 rounded-full font-sans font-medium text-base transition-all border hover-target", activeTab === 'non-tech' ? "bg-text-dark text-cream border-text-dark" : "bg-transparent border-border text-text-light")}
            >
              Non-Technical
            </button>
          </div>
        </ScrollRevealWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {events.map((event, idx) => (
            <ScrollRevealWrapper key={event.id} delay={(idx % 4 + 1) as 1|2|3|4} className="bg-cream-dark/60 backdrop-blur-md border border-border rounded-2xl transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,240,255,0.15)] hover:border-orange/40 relative overflow-hidden group hover-target flex flex-col shadow-sm">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber to-orange origin-left scale-x-0 transition-transform duration-400 group-hover:scale-x-100 z-10" />
              
              <div className="w-full h-48 relative overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  referrerPolicy="no-referrer" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute top-4 right-4 bg-cream-dark/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center text-2xl shadow-sm">
                  {event.icon}
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl mb-4">{event.title}</h3>
                <p className="text-text-light text-base mb-6 flex-1">{event.desc}</p>
                <div className="flex justify-between items-center font-mono text-sm text-text-dark pt-5 border-t border-border mt-auto">
                  <span className="bg-cream-dark/80 px-3 py-1 rounded shadow-sm">{event.team}</span>
                  <span className="bg-cream-dark/80 px-3 py-1 rounded shadow-sm">{event.day}</span>
                </div>
              </div>
            </ScrollRevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
