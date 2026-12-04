import { useState } from "react";
import { asset } from "../lib/asset.js";
import { Caret } from "./Icons.jsx";

const LOCATIONS = [
  "Bakersfield",
  "Chino",
  "Clovis",
  "Fresno",
  "Lake Elsinore",
  "Los Angeles",
  "Murrieta",
  "Temecula",
  "Wildomar",
];

export default function SiteHeader({ active, onHome, onVirtual }) {
  const [open, setOpen] = useState(null);

  return (
    <header className="site-header">
      <div className="util">
        <nav className="util-links" aria-label="Primary">
          <button type="button" className={active === "home" ? "on" : ""} onClick={onHome}>Home</button>
          <button
            type="button"
            className={open === "locations" ? "on" : ""}
            aria-expanded={open === "locations"}
            onClick={() => setOpen(open === "locations" ? null : "locations")}
          >
            Locations <Caret />
          </button>
          <button
            type="button"
            className={active === "services" || open === "services" ? "on" : ""}
            aria-expanded={open === "services"}
            data-testid="menu-services"
            onClick={() => setOpen(open === "services" ? null : "services")}
          >
            Services <Caret />
          </button>
          <button type="button">Insurance</button>
          <button type="button">Emergencies</button>
          <button type="button">Careers</button>
          <button type="button">Contact</button>
        </nav>
        <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="sr" htmlFor="site-search">Search</label>
          <input id="site-search" placeholder="SEARCH" autoComplete="off" />
        </form>
      </div>
      {open && (
        <>
          <button type="button" className="menu-backdrop" aria-label="Close menu" onClick={() => setOpen(null)} />
          <div className="menu" role="menu">
            {open === "locations" && LOCATIONS.map((name) => (
              <button type="button" role="menuitem" key={name} onClick={() => setOpen(null)}>{name}</button>
            ))}
            {open === "services" && (
              <>
                <button type="button" role="menuitem" data-testid="link-virtual" onClick={() => { setOpen(null); onVirtual(); }}>Virtual Care</button>
                <button type="button" role="menuitem" onClick={() => setOpen(null)}>Medical Weight Loss</button>
                <button type="button" role="menuitem" onClick={() => setOpen(null)}>Personal Injury</button>
                <button type="button" role="menuitem" onClick={() => setOpen(null)}>Covid-19</button>
              </>
            )}
          </div>
        </>
      )}
      <div className="mast">
        <button type="button" className="logo-btn" onClick={onHome} aria-label="Accelerated Urgent Care, home">
          <img src={asset("images/logo.svg")} alt="" />
        </button>
        <button type="button" className="auc-btn inline">Book an Appointment</button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-foot">
      <img src={asset("images/logo.svg")} alt="" />
      <p>212 Coffee Road, Suite 100 · Bakersfield, CA 93309</p>
      <p>© {new Date().getFullYear()} Accelerated Urgent Care</p>
      <p className="foot-demo">Booth demo. No appointment is booked. Nothing you type is saved or sent.</p>
    </footer>
  );
}
