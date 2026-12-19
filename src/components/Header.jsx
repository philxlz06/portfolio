import { commands, nav, site } from '../data';
import ExternalLink from './ExternalLink';
import Robot from './Robot';
import ThemeToggle from './ThemeToggle';

const nameWords = site.name.split(' ');
const lastWord = nameWords.pop();
const firstWords = nameWords.length ? `${nameWords.join(' ')} ` : '';

export default function Header() {
  return (
    <header className="header">
      <div className="topline">
        <p className="topline-cmd">
          <span className="prompt">{site.prompt}</span> {commands.whoami}
        </p>
        <ThemeToggle />
      </div>

      <div className="hero">
        <div className="hero-text">
          <h1 className="name">
            {firstWords}
            {/* keep the cursor on the same line as the last word */}
            <span className="nowrap">
              {lastWord}
              <span className="cursor" aria-hidden="true" />
            </span>
          </h1>
          <p className="tagline">{site.tagline}</p>
          <nav aria-label="Primary">
            <ul className="nav">
              {nav.map((item) => (
                <li key={item.label}>
                  <ExternalLink href={item.href}>{item.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <figure className="robot">
          <Robot label={site.robotAlt} />
          <figcaption className="robot-tag">{site.status}</figcaption>
        </figure>
      </div>
    </header>
  );
}
