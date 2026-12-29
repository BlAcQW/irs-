import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="footer-tag">
            Intelligence Recovery Service. Cyber intelligence, digital investigations,
            and evidence-grade work.
          </p>
        </div>

        <div>
          <h5>Services</h5>
          <ul>
            <li><a href="#services">Asset &amp; Crypto Tracing</a></li>
            <li><a href="#services">Cyber Intelligence</a></li>
            <li><a href="#services">Cyber Investigation Team</a></li>
            <li><a href="#services">Crypto Compliance</a></li>
            <li><a href="#tools">Intelligence Tools</a></li>
            <li><a href="#software">Case Management</a></li>
          </ul>
        </div>

        <div>
          <h5>Company</h5>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#memberships">Memberships</a></li>
            <li><a href="#approach">Approach</a></li>
            <li><a href="#offices">Offices</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div>
          <h5>Contact</h5>
          <ul className="contact-list">
            <li>
              24/7 Incident Line
              <br />
              <a href="tel:+16123801116"><strong>+1 (612) 380-1116</strong></a>
            </li>
            <li><a href="mailto:Cwinkel@intelligencerecoveryservice.com">Cwinkel@intelligencerecoveryservice.com</a></li>
            <li>Los Angeles · Washington DC · London</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <small>&copy; {year} Intelligence Recovery Service, Inc. All rights reserved.</small>
          <small>
            <a href="#">Privacy</a> · <a href="#">Terms</a> ·{" "}
            <a href="#">Responsible Disclosure</a>
          </small>
        </div>
      </div>
    </footer>
  );
}
