// Opens http(s) links in a new tab; leaves in-page, mailto and local links alone.
export default function ExternalLink({ href, children, ...rest }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
