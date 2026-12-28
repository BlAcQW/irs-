/**
 * Shaped SVG divider that sits at the top or bottom of a dark section to
 * create CNC-style organic transitions between light and dark sections.
 * `fill` must match the color of the adjacent (outside) section — typically
 * white (#ffffff) since dark sections sit between white ones.
 */
type Props = {
  position: "top" | "bottom";
  shape?: "wave" | "diagonal";
  fill?: string;
};

export default function SectionCurve({ position, shape = "wave", fill = "#ffffff" }: Props) {
  const paths: Record<string, Record<string, string>> = {
    wave: {
      top: "M0,0 C360,110 1080,-30 1440,90 L1440,0 L0,0 Z",
      bottom: "M0,120 C360,10 1080,150 1440,30 L1440,120 L0,120 Z",
    },
    diagonal: {
      top: "M0,0 L1440,80 L1440,0 L0,0 Z",
      bottom: "M0,40 L1440,120 L1440,120 L0,120 Z",
    },
  };

  return (
    <div className={`section-curve section-curve-${position}`} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d={paths[shape][position]} fill={fill} />
      </svg>
    </div>
  );
}
