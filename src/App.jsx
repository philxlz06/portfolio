import Header from './components/Header';
import ProjectCard from './components/ProjectCard';
import Section from './components/Section';
import { about, commands, exit, now, projects, projectsNote, research, stack } from './data';

function App() {
  return (
    <div className="page">
      <Header />

      <main>
        <Section id="projects" command={commands.projects}>
          <div className="cards">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
          <p className="note">{projectsNote}</p>
        </Section>

        <Section id="now" command={commands.now}>
          {now.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </Section>

        <Section id="research" command={commands.research}>
          {research.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </Section>

        <Section id="about" command={commands.about}>
          <p>{about}</p>
        </Section>

        <Section id="stack" command={commands.stack}>
          <dl className="stack">
            {stack.map(({ label, items }) => (
              <div key={label} className="stack-row">
                <dt>{label}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer>
        <Section id="exit" command={commands.exit}>
          {exit.lines.map((line) => (
            <p key={line} className="dim">
              {line}
            </p>
          ))}
          <p className="footer-note">{exit.footer}</p>
        </Section>
      </footer>
    </div>
  );
}

export default App;
