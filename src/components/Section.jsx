export default function Section({ id, command, children }) {
  const headingId = `${id}-cmd`;
  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <h2 id={headingId} className="cmd">
        <span className="ps" aria-hidden="true">
          $
        </span>
        {command}
      </h2>
      <div className="output">{children}</div>
    </section>
  );
}
