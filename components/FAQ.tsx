const ITEMS = [
  {
    q: "What is Intelligence Recovery Service and what do you do?",
    a: "Intelligence Recovery Service (IR·Service) is a cyber intelligence and digital investigations firm. We help enterprises, law firms, and government agencies investigate cyber incidents, trace digital assets, and recover from compromise.",
  },
  {
    q: "Is Intelligence Recovery Service a legitimate company?",
    a: "Yes. Intelligence Recovery Service is a registered entity operating under applicable federal, state, and international licensing. We maintain professional liability insurance and operate under industry certifications.",
  },
  {
    q: "What countries does Intelligence Recovery Service operate in?",
    a: "Our investigators operate across more than 40 jurisdictions on six continents, in coordination with local counsel, law enforcement liaisons, and regulators.",
  },
  {
    q: "How do I get started with Intelligence Recovery Service?",
    a: "Reach out through the contact form or call our 24/7 incident line. We scope a confidential conversation, send a mutual NDA, and begin work under a written engagement letter — typically within 24 hours.",
  },
  {
    q: "Does Intelligence Recovery Service guarantee fund recovery?",
    a: "No reputable firm can guarantee recovery. We provide evidence-grade investigation and lawful recovery coordination with exchanges, law enforcement, and counsel. Recovery outcomes depend on many factors outside any investigator's control.",
  },
  {
    q: "What tools does Intelligence Recovery Service use for investigations?",
    a: "Commercial blockchain analytics, OSINT frameworks, closed intelligence databases, and custom tooling built by our engineers. Tool selection is case-by-case and preserves chain of custody.",
  },
  {
    q: "Is Intelligence Recovery Service a law enforcement agency or law firm?",
    a: "No. Intelligence Recovery Service is a private intelligence and investigations firm. We work alongside — and under instruction of — law firms, in-house counsel, and government agencies, but we are neither of those ourselves.",
  },
  {
    q: "How can I verify this is the real Intelligence Recovery Service website?",
    a: "Our official domain is ir-service.example (placeholder). We never ask for upfront crypto transfers or recovery fees paid in cryptocurrency. If someone claims to be Intelligence Recovery Service and requests either, it is an impostor.",
  },
  {
    q: "Do you work with external counsel under privilege?",
    a: "Yes. The majority of our investigative engagements are run under attorney-client privilege and attorney work product, with counsel directing the engagement.",
  },
  {
    q: "Who uses Intelligence Recovery Service?",
    a: "Enterprises responding to incidents and insider threats, law firms conducting litigation and arbitration, insurers handling cyber claims, exchanges and VASPs on compliance, and government agencies on cross-border matters.",
  },
];

export default function FAQ() {
  return (
    <section className="faq section theme-light" id="faq">
      <div className="container faq-grid">
        <div>
          <h2>Frequently Asked Questions</h2>
          <p className="muted">
            Don't see your question? <a href="#contact">Reach our team.</a>
          </p>
        </div>
        <div className="faq-list">
          {ITEMS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
