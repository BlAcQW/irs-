// Real association logos live in /public. File name → organization.
type Member = { file: string; name: string };

const MEMBERS: Member[] = [
  { file: "abi.png", name: "Association of British Investigators" },
  { file: "cali.png", name: "California Association of Licensed Investigators" },
  { file: "fali.png", name: "Florida Association of Licensed Investigators" },
  { file: "foi.png", name: "Fraternal Order of Investigators" },
  { file: "gasa.png", name: "Global Anti-Scam Alliance" },
  { file: "gba.png", name: "GBA" },
  { file: "na.png", name: "National Council of Investigation & Security Services" },
  { file: "tali.png", name: "Texas Association of Licensed Investigators" },
  { file: "wad.png", name: "World Association of Detectives" },
];

export default function Memberships() {
  return (
    <section className="memberships theme-light" id="memberships">
      <div className="container">
        <h2>Professional Memberships of Our Team Members</h2>
        <div className="logo-wall">
          {MEMBERS.map((m) => (
            <div key={m.file} className="member-logo" title={m.name}>
              <img src={`/${m.file}`} alt={m.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
