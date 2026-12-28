import { ReactNode } from "react";

type Service = { icon: ReactNode; title: string; body: string };

const SERVICES: Service[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 3c3 3 6 7 6 11a6 6 0 11-12 0c0-4 3-8 6-11z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 14a3 3 0 006 0" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
    title: "Asset & Cryptocurrency Tracing",
    body:
      "We specialize in tracing traditional and digital assets with a focus on cryptocurrency. Our experts follow blockchain movements across chains, exchanges, and jurisdictions to produce evidence-grade reports.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2l9 4v6c0 5-3.5 9-9 10-5.5-1-9-5-9-10V6l9-4z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Cyber Intelligence Services",
    body:
      "Leveraging OSINT, HUMINT, and closed-source collection, our analysts deliver actionable evidence for litigation, compliance, and recovery actions. Threat briefs mapped to your actual risk.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
        <path d="M20 20l-4-4M9 11h4M11 9v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    title: "Cyber Investigation Team",
    body:
      "Certified investigators with backgrounds in federal law enforcement and national intelligence. We run global inquiries across six continents in coordination with counsel and regulators.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 9h6M9 13h6M9 17h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    title: "Crypto Compliance Services",
    body:
      "Stay ahead of regulators. We provide AML audits, consulting, risk assessments, and travel-rule support for exchanges, VASPs, and institutional clients.",
  },
];

export default function Services() {
  return (
    <section className="services section theme-light" id="services">
      <div className="container">
        <div className="section-head">
          <h2>What We Do</h2>
        </div>

        <div className="service-row">
          {SERVICES.map((s) => (
            <div key={s.title} className="service-item">
              <div className="service-icon-lg">{s.icon}</div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
