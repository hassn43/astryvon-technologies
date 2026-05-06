import { Hero, Stats, Services } from '../components/MainSections';
import { About, Process, Portfolio, Contact } from '../components/ExtraSections';
import { motion } from 'motion/react';

export function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white"
    >
      <Hero />
      <Stats />
      <Services />
      <About />
      <Process />
      <Portfolio />
      <Contact />
    </motion.div>
  );
}
