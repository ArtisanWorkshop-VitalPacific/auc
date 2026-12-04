import { asset } from "../lib/asset.js";
import SiteHeader, { SiteFooter } from "../components/SiteHeader.jsx";
import { ServiceIcon } from "../components/Icons.jsx";

const SERVICES = [
  ["cough", "Cough"],
  ["sprain", "Sprains and Strains"],
  ["xray", "X-Rays"],
  ["back", "Back Pain"],
  ["sports", "Sports Physicals"],
  ["family", "Adult and Pediatric Urgent Care"],
  ["bone", "Broken Bones"],
  ["toenail", "Toenail Removals"],
];

export default function Home({ onHome, onVirtual, onTelehealth, onWeightLoss }) {
  return (
    <div data-testid="home" data-screen="home">
      <SiteHeader active="home" onHome={onHome} onVirtual={onVirtual} />
      <section className="hero" aria-label="Urgent care services">
        <img src={asset("images/hero.jpg")} alt="Physician reviewing an x-ray with a patient" />
        <div className="hero-card">
          <p className="eyebrow">Urgent Care Services</p>
          <h1>Feel Better<br />Faster</h1>
          <div className="hero-actions">
            <button type="button" className="auc-btn" data-testid="cta-inperson">Schedule In-Person Visit</button>
            <button type="button" className="auc-btn dark" data-testid="cta-telehealth" onClick={onTelehealth}>Schedule TeleHealth Call</button>
            <button type="button" className="auc-btn ghost" data-testid="cta-weight" onClick={onWeightLoss}>Start Your Weight Loss Journey</button>
          </div>
        </div>
      </section>

      <section className="fast" id="fast" data-testid="fast">
        <div className="fast-copy">
          <h2>Fast Urgent Care</h2>
          <span className="rule" />
          <p>
            At Accelerated Urgent Care, our goal is to get you quality care when you need it. That’s why we have 18 convenient locations to serve you across Central and Southern California. Plus, you can{" "}
            <button type="button" className="text-link">make your appointment online</button>
            , so you can get in line, online!
          </p>
          <button type="button" className="auc-btn inline">Hours + Locations</button>
        </div>
        <div className="yt" aria-hidden="true">
          <img className="yt-thumb" src={asset("images/telemedicine-thumb.jpg")} alt="" />
          <div className="yt-top">
            <img src={asset("favicon.png")} alt="" />
            <div>
              <strong>AUC Telemedicine</strong>
              <span>Accelerated Urgent Care</span>
            </div>
          </div>
          <div className="yt-play"><span /></div>
          <div className="yt-bar">
            <img src={asset("images/logo.svg")} alt="" />
            <span>Watch on YouTube</span>
          </div>
        </div>
      </section>

      <section className="family" id="services" data-testid="services">
        <h2>Family Urgent Care Services</h2>
        <span className="rule center-rule" />
        <p className="family-lede">
          At Accelerated Urgent Care, we provide the highest quality patient care delivered by emergency-trained doctors to both Adults and Children.
        </p>
        <div className="svc-grid">
          {SERVICES.map(([name, label]) => (
            <article className="svc" key={name}>
              <ServiceIcon name={name} />
              <h3>{label}</h3>
              <button type="button" className="more">Read More</button>
            </article>
          ))}
        </div>
        <div className="center">
          <button type="button" className="auc-btn inline">View All Services</button>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
