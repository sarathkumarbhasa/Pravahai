import { useState } from 'react';
import ScrollRevealWrapper from './ScrollRevealWrapper';
import { SCHEDULE_DAY_1, SCHEDULE_DAY_2 } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function ScheduleSection() {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1');
  const schedule = activeDay === 'day1' ? SCHEDULE_DAY_1 : SCHEDULE_DAY_2;

  return (
    <section className="py-[100px] px-5" id="schedule">
      <div className="max-w-[1200px] mx-auto">
        <ScrollRevealWrapper className="text-center mb-16">
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] mb-5">Event Schedule</h2>
          <div className="flex justify-center gap-3 mb-12">
            <button 
              onClick={() => setActiveDay('day1')}
              className={cn("px-8 py-3 rounded-full font-sans font-medium text-base transition-all border hover-target", activeDay === 'day1' ? "bg-text-dark text-cream border-text-dark" : "bg-transparent border-border text-text-light")}
            >
              Day 1 (April 11)
            </button>
            <button 
              onClick={() => setActiveDay('day2')}
              className={cn("px-8 py-3 rounded-full font-sans font-medium text-base transition-all border hover-target", activeDay === 'day2' ? "bg-text-dark text-cream border-text-dark" : "bg-transparent border-border text-text-light")}
            >
              Day 2 (April 12)
            </button>
          </div>
        </ScrollRevealWrapper>

        <div className="max-w-[800px] mx-auto relative">
          <div className="absolute top-0 left-[20px] sm:left-[150px] w-[1px] h-full bg-border" />
          
          {schedule.map((item, idx) => (
            <ScrollRevealWrapper key={idx} delay={(idx % 4 + 1) as 1|2|3|4} className="flex flex-col sm:flex-row mb-10 relative group">
              <div className="w-full sm:w-[150px] text-left sm:text-right pr-0 sm:pr-[30px] pl-[40px] sm:pl-0 mb-2 sm:mb-0 font-mono text-sm text-orange font-bold pt-1">
                {item.time}
              </div>
              <div className="flex-1 pl-[40px] relative">
                <div className="absolute top-[8px] sm:top-[8px] left-[14px] sm:left-[-6px] w-3 h-3 bg-cream-dark border-2 border-orange rounded-full transition-all duration-300 group-hover:bg-orange group-hover:shadow-[0_0_10px_rgba(0,240,255,0.4)]" />
                <h4 className="text-xl mb-1 font-sans font-semibold">{item.title}</h4>
                <p className="text-text-light text-sm">{item.desc}</p>
              </div>
            </ScrollRevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
