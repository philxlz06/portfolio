import Hero from './sections/Hero';
import Achievements from './sections/Achievements';
import Research from './sections/Research';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="relative">
      <Hero />
      <Achievements />
      <Research />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
