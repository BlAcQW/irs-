const OFFICES = [
  {
    city: "Los Angeles",
    label: "Headquarters",
    address: "1 Intelligence Plaza, Los Angeles, CA 90014",
  },
  {
    city: "Washington, DC",
    label: "Government & Federal",
    address: "K Street NW, Washington, DC 20006",
  },
  {
    city: "London",
    label: "EMEA Operations",
    address: "Canary Wharf, London E14",
  },
];

export default function Offices() {
  return (
    <section className="offices section theme-light" id="offices">
      <div className="container">
        <div className="section-head">
          <h2>Our Office Locations</h2>
        </div>

        <div className="office-grid">
          {OFFICES.map((o) => (
            <article key={o.city} className="office-card">
              <h3>{o.city}</h3>
              <p>
                {o.label}
                <br />
                {o.address}
              </p>
              <a href="#contact">Get in touch →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
