import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import content from './data/content.json';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SongketEdge from './components/SongketEdge';
import HistorySection from './components/HistorySection';
import VisionSection from './components/VisionSection';
import CommitteeSection from './components/CommitteeSection';
import FestivalSection from './components/FestivalSection';
import JoinAndFooter from './components/JoinAndFooter';
import ActionDialog from './components/ActionDialog';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [modalState, setModalState] = useState({
    open: false,
    mode: 'tickets',
    preset: '',
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(refreshId);
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const openModal = (mode, preset = '') => {
    setModalState({ open: true, mode, preset });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-navy">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-yellow focus:text-navy focus:font-bold focus:rounded-[6px]"
      >
        Skip to main content
      </a>

      <Header onOpenModal={openModal} />

      <main id="main-content" className="flex-1">
        <HeroSection about={content.about} onOpenModal={openModal} />
        <SongketEdge dark />
        <AboutSection about={content.about} />
        <HistorySection history={content.history} />
        <VisionSection visionMission={content.vision_mission} />
        <CommitteeSection committee={content.committee} />
        <SongketEdge />
        <FestivalSection festival={content.flagship_event} onOpenModal={openModal} />
        <JoinAndFooter
          optionalExtras={content.optional_extras}
          contact={content.contact}
          footer={content.footer}
          onOpenModal={openModal}
        />
      </main>

      <ActionDialog modalState={modalState} onClose={closeModal} />
    </div>
  );
}
