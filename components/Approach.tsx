const STEPS = [
  {
    num: "01",
    title: "Scope",
    body: "We define the mission, stakeholders, and legal boundaries in writing before touching a single system.",
  },
  {
    num: "02",
    title: "Collect",
    body: "Evidence is acquired forensically with chain-of-custody preserved for regulatory and legal use.",
  },
  {
    num: "03",
    title: "Analyze",
    body: "Multi-source analysis: endpoint, network, cloud, OSINT, HUMINT, and financial — correlated into a single picture.",
  },
  {
    num: "04",
    title: "Deliver",
    body: "Clear briefings and reports written for executives, counsel, and regulators — not just engineers.",
  },
];

export default function Approach() {
  return (
    <section className="approach section theme-light" id="approach">
      <div className="container">
        <div className="section-head center">
          <h2>Our Approach</h2>
        </div>

        <div className="steps">
          {STEPS.map((s) => (
            <div key={s.num} className="step">
              <span className="step-num">{s.num}</span>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
