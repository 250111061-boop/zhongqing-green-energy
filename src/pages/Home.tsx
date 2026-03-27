import { Hero } from '../components/home/Hero';
import { AboutSnapshot } from '../components/home/AboutSnapshot';
import { TechMatrix } from '../components/home/TechMatrix';
import { BusinessModels } from '../components/home/BusinessModels';
import { TrustedBy } from '../components/home/TrustedBy';
import { useEffect } from 'react';

export const Home = () => {
  useEffect(() => {
    document.title = '中氢绿能 - 氢启未来，绿动世界';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero />
      <AboutSnapshot />
      <TechMatrix />
      <BusinessModels />
      <TrustedBy />
    </>
  );
};
