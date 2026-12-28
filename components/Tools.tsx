const TILES = [
  { tag: "OSINT", title: "Open-Source Intelligence" },
  { tag: "HUMINT", title: "Human Intelligence" },
  { tag: "CYBINT", title: "Cyber Intelligence" },
  { tag: "FININT", title: "Financial Intelligence" },
  { tag: "SOFTWARE", title: "Investigative Software" },
  { tag: "ANALYSIS", title: "Intelligence Analysis" },
];

export default function Tools() {
  return (
    <section className="tools section theme-light" id="tools">
      <div className="container">
        <div className="section-head">
          <h2>Cyber Tools, Software &amp; Resources</h2>
          <p style={{ maxWidth: 720, marginTop: "0.75rem" }}>
            We use commercial platforms, closed databases, OSINT frameworks, and custom
            tooling — selected for each engagement to produce admissible, reproducible
            results.
          </p>
        </div>

        <div className="tool-grid">
          {TILES.map((t) => (
            <a key={t.tag} href="#services" className="tool-tile">
              <span className="tag">{t.tag}</span>
              <h4>{t.title}</h4>
              <span className="arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
