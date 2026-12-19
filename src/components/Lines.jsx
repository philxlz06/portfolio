// Renders "> " lines. Each line is a string or { text, link: { label, href } }.
export default function Lines({ lines }) {
  return (
    <ul className="lines">
      {lines.map((line) => {
        const { text, link } = typeof line === 'string' ? { text: line } : line;
        return (
          <li key={text}>
            <span>
              {text}
              {link && <a href={link.href}>{link.label}</a>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
