export default function HoverLink({ text, href, className = '', ...props }) {
  const Tag = href ? 'a' : 'span';
  return (
    <Tag href={href} className={`hover-link ${className}`} {...props}>
      <span className="hover-in inline-flex flex-col">
        <span>{text}</span>
        <span className="hover-clone" aria-hidden="true">
          {text}
        </span>
      </span>
    </Tag>
  );
}
