export default function AnimatedSection({ children, delay = 0, className = '' }) {
  return (
    <section className={`card-entrance ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </section>
  );
}
