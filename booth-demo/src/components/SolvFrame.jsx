import { asset } from "../lib/asset.js";
import { ChevronLeft, Globe } from "./Icons.jsx";

const PROGRESS = {
  book: 0.18,
  reason: 0.34,
  phone: 0.5,
  otp: 0.6,
  patient: 0.72,
  insurance: 0.84,
  review: 0.94,
  confirmed: 1,
};

export default function SolvFrame({ screen, title, subtitle, onBack, logo = "end", children }) {
  const mark = <img className="solv-logo" src={asset("images/logo.svg")} alt="Accelerated Urgent Care" />;
  return (
    <div className="solv-shell" data-screen={screen}>
      <header className="solv-top">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Back" data-testid="back">
          <ChevronLeft />
        </button>
        <div className="solv-titles">
          <p>{title}</p>
          <strong>{subtitle}</strong>
        </div>
        <button type="button" className="icon-btn globe" aria-label="Time zone" tabIndex={-1}>
          <Globe />
        </button>
      </header>
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${(PROGRESS[screen] || 0.2) * 100}%` }} />
      </div>
      <main className="solv-main">
        <section className="solv-card">
          {logo === "start" && mark}
          {children}
          {logo === "end" && mark}
        </section>
      </main>
    </div>
  );
}

export function Continue({ children = "Continue", onClick, testId = "continue" }) {
  return (
    <button type="button" className="solv-btn" onClick={onClick} data-testid={testId}>
      {children}
    </button>
  );
}
