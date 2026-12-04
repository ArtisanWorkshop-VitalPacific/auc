import { asset } from "../lib/asset.js";
import { isVirtualOpen } from "../lib/slots.js";
import SiteHeader, { SiteFooter } from "../components/SiteHeader.jsx";
import { Check } from "../components/Icons.jsx";

const PLANS = [
  ["aetna.png", "Aetna"],
  ["cigna.png", "Cigna"],
  ["anthem.png", "Anthem"],
  ["uhc.png", "UnitedHealthcare"],
];

export default function VirtualCare({ now, onHome, onVirtual, onSchedule }) {
  const open = isVirtualOpen(now);
  return (
    <div data-testid="virtual" data-screen="virtual">
      <SiteHeader active="services" onHome={onHome} onVirtual={onVirtual} />
      <main className="vc-wrap">
        <section className="vc-hero">
          <div>
            <p className="open-pill">{open ? "Open Now · Providers Available" : "Video Visits · 8 a.m. to 9 p.m."}</p>
            <h1>Same-Day Virtual Care, From Wherever You Are</h1>
            <span className="rule" />
            <p className="lede">
              Talk to a provider from our local care team by phone, tablet, or computer, with no waiting room required. Video visits are available 8 a.m. to 9 p.m., seven days a week, for the everyday illnesses that come up when you least expect them.
            </p>
            <ul className="checks">
              <li><Check /> Open 8 a.m. to 9 p.m., 7 days a week</li>
              <li><Check /> Same-day visits</li>
              <li><Check /> A real provider, live on video</li>
              <li><Check /> No app download or account needed</li>
            </ul>
            <button type="button" className="auc-btn inline" data-testid="cta-schedule-online" onClick={onSchedule}>
              Schedule Your Online Visit
            </button>
          </div>
          <img src={asset("images/virtual-care.jpg")} alt="Patient on a video visit from a yellow sofa" />
        </section>
        <section className="insure" aria-label="Accepted insurance">
          <p>We accept most major insurance plans</p>
          <div className="insure-row">
            {PLANS.map(([file, name]) => (
              <div key={name} className="insure-logo">
                <img src={asset(`images/insurance/${file}`)} alt={name} />
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
