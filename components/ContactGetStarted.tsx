const PHONES = [
  { label: "US", value: "+1 (612) 380-1116" },
  { label: "Denmark", value: "+45 89 88 01 00" },
  { label: "Australia", value: "+61 2 8880 0100" },
  { label: "Israel", value: "+972 3 720 0100" },
  { label: "International", value: "+1 202 010 0199" },
];

export default function ContactGetStarted() {
  return (
    <section className="contact-getstarted" id="contact">
      <div className="container">
        <div className="combined-card">
          {/* LEFT — Contact Us */}
          <div className="combined-left">
            <h2>Contact Us</h2>
            <ul className="phone-list">
              {PHONES.map((p) => (
                <li key={p.label}>
                  <span className="phone-label">{p.label}:</span>
                  <a
                    className="phone-value"
                    href={`tel:${p.value.replace(/[^+\d]/g, "")}`}
                  >
                    {p.value}
                  </a>
                </li>
              ))}
            </ul>
            <a className="combined-email" href="mailto:Cwinkel@intelligencerecoveryservice.com">
              Cwinkel@intelligencerecoveryservice.com
            </a>
            <address className="combined-address">
              <strong>
                1 Intelligence Plaza,
                <br />
                Los Angeles, CA 90014
              </strong>
              <br />
              <span className="combined-hours">Monday–Friday: 8am – 6pm PT</span>
            </address>
          </div>

          {/* RIGHT — Get Started with diagonal gradient */}
          <div className="combined-right">
            <div className="combined-right-inner">
              <h2>Get Started</h2>
              <p>We look forward to your business</p>
              <a href="mailto:Cwinkel@intelligencerecoveryservice.com" className="btn btn-dark-pill">
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
