import { motion, useScroll, useTransform } from 'framer-motion';
import Hero from './sections/Hero';
import Achievements from './sections/Achievements';
import Research from './sections/Research';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function App() {
  const { scrollYProgress } = useScroll();

  // Smooth background color transitions as user scrolls
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [
      '#ffffff',    // Hero - Pure white
      '#f5f5f7',    // Achievements - Light gray
      '#ffffff',    // Research - White
      '#f5f5f7',    // Projects - Light gray
      '#ffffff',    // Contact - White
      '#ffffff'     // End - White
    ]
  );

  return (
    <motion.div
      style={{ backgroundColor }}
      className="relative"
    >
      <Hero />
      <Achievements />
      <Research />
      <Projects />
      <Contact />
    </motion.div>
  );
}

export default App;
