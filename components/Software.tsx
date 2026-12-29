import ArrowIcon from "./ArrowIcon";
import MotionReveal from "./MotionReveal";
import SectionCurve from "./SectionCurve";
import SoftwareArt from "./SoftwareArt";

export default function Software() {
  return (
    <section className="dark-feature software-dark" id="software">
      <SectionCurve position="top" shape="diagonal" />

      <div className="container dark-feature-inner">
        <MotionReveal className="dark-feature-text">
          <div className="feature-kicker">Software</div>
          <h2 className="feature-heading">Investigation Management</h2>
          <p>
            Intelligence Recovery Service operators work from a case-management platform
            designed by ex-law-enforcement and intelligence professionals — purpose-built for
            the field and tuned for the most effective evidence gathering.
          </p>
          <a href="mailto:Cwinkel@intelligencerecoveryservice.com?subject=Investigation%20Management%20%E2%80%94%20Speak%20to%20an%20Expert" className="btn btn-primary btn-lg">
            Speak to an Expert <ArrowIcon />
          </a>
        </MotionReveal>
        <MotionReveal className="dark-feature-art" delay={0.1}>
          <SoftwareArt />
        </MotionReveal>
      </div>

      <SectionCurve position="bottom" shape="diagonal" />
    </section>
  );
}
