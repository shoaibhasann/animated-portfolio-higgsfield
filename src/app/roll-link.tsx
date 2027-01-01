/* A plain page link whose letters roll up one after another on hover. Always a full page load, so the page transition in globals.css plays. */
export function RollLink({ href, text, className = '' }: { href: string; text: string; className?: string }) {
  return (
    <a href={href} aria-label={text} className={`tap roll ${className}`}>
      <span aria-hidden="true" className="roll-text">
        {[...text].map((letter, index) => (
          <span key={index} style={{ '--n': index } as React.CSSProperties}>{letter}</span>
        ))}
      </span>
    </a>
  )
}
