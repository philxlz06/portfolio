import ExternalLink from './ExternalLink';

export default function ProjectCard({ project }) {
  const { name, badge, description, detail, links } = project;
  return (
    <article id={name} className="card">
      <header className="card-head">
        <h3 className="card-name">{name}</h3>
        {badge && <span className="badge">{badge}</span>}
      </header>
      <p className="card-desc">{description}</p>
      {detail && <p className="card-detail">{detail}</p>}
      {links?.length > 0 && (
        <p className="card-links">
          {links.map((link) => (
            <ExternalLink key={link.href} href={link.href}>
              → {link.label}
            </ExternalLink>
          ))}
        </p>
      )}
    </article>
  );
}
