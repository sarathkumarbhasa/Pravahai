/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import AboutSection from '@/components/AboutSection';
import EventsSection from '@/components/EventsSection';
import ScheduleSection from '@/components/ScheduleSection';
import RegistrationSection from '@/components/RegistrationSection';
import VenueFooter from '@/components/VenueFooter';
import Preloader from '@/components/Preloader';

export default function App() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <AboutSection />
        <EventsSection />
        <ScheduleSection />
        <RegistrationSection />
        <VenueFooter />
      </main>
    </>
  );
}
