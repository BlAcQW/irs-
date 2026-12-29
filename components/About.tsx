import ArrowIcon from "./ArrowIcon";
import InvestigationArt from "./InvestigationArt";
import MotionReveal from "./MotionReveal";
import SectionCurve from "./SectionCurve";

export default function About() {
  return (
    <section className="dark-feature about-dark" id="about">
      <SectionCurve position="top" shape="wave" />

      <div className="container dark-feature-inner">
        <MotionReveal className="dark-feature-art">
          <InvestigationArt />
        </MotionReveal>
        <MotionReveal className="dark-feature-text" delay={0.1}>
          <div className="feature-kicker">About</div>
          <h2 className="feature-heading">Asset Tracing Reports</h2>
          <p>
            We provide our clients with tailor-made Asset Tracing Reports that match their
            budget and take into account the individual aspects of the case — providing the
            best value for the resources committed.
          </p>
          <p>
            Reports are prepared by investigators with backgrounds in national intelligence
            and federal law enforcement, and delivered under NDA to counsel and principals.
          </p>
          <a href="mailto:Cwinkel@intelligencerecoveryservice.com?subject=Asset%20Tracing%20Report%20Inquiry" className="btn btn-outline-on-dark">
            Order an Asset Tracing Report <ArrowIcon />
          </a>
        </MotionReveal>
      </div>

      <SectionCurve position="bottom" shape="wave" />
    </section>
  );
}
