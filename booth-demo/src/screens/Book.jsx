import { useState } from "react";
import SolvFrame from "../components/SolvFrame.jsx";
import {
  WEEKDAYS,
  isOpen,
  longDate,
  slotList,
  weekdayIndex,
  zoneLong,
} from "../lib/slots.js";

const VISIT_TYPES = ["Urgent Care Telehealth", "Weight Loss"];

export default function Book({ state, now, onBack, onPatch, onPick }) {
  const [tab, setTab] = useState("book");
  const dayOffset = state.day === "tomorrow" ? 1 : 0;
  const slots = slotList(dayOffset, now);
  const visible = state.showAllSlots ? slots : slots.slice(0, 14);
  const more = !state.showAllSlots && slots.length > visible.length;
  const groups = [];
  for (const slot of visible) {
    const last = groups[groups.length - 1];
    if (!last || last.name !== slot.group) groups.push({ name: slot.group, slots: [slot] });
    else last.slots.push(slot);
  }
  const todayIndex = weekdayIndex(now);
  const open = isOpen(now);

  return (
    <SolvFrame
      screen="book"
      title="Accelerated Urgent Care Telehealth"
      subtitle="Book your visit"
      onBack={onBack}
      logo="start"
    >
      <h2 className="solv-brand">Accelerated Urgent Care<br />Telehealth</h2>
      <div className="tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "book"} className={tab === "book" ? "on" : ""} data-testid="tab-book" onClick={() => setTab("book")}>Book</button>
        <button type="button" role="tab" aria-selected={tab === "overview"} className={tab === "overview" ? "on" : ""} data-testid="tab-overview" onClick={() => setTab("overview")}>Overview</button>
      </div>

      {tab === "book" ? (
        <>
          <label className="field-label" htmlFor="visit-type">Select a visit type</label>
          <div className="select-wrap">
            <select
              id="visit-type"
              value={state.visitType}
              onChange={(e) => onPatch({ visitType: e.target.value })}
            >
              {VISIT_TYPES.map((type) => <option key={type}>{type}</option>)}
            </select>
          </div>
          <p className="field-label choose">Choose a date and time</p>
          <div className="tabs slim">
            <button type="button" className={state.day === "today" ? "on" : ""} data-testid="tab-today" onClick={() => onPatch({ day: "today", showAllSlots: false })}>Today</button>
            <button type="button" className={state.day === "tomorrow" ? "on" : ""} data-testid="tab-tomorrow" onClick={() => onPatch({ day: "tomorrow", showAllSlots: false })}>Tomorrow</button>
          </div>
          <p className="slot-date">{longDate(dayOffset, now)}</p>
          {slots.length === 0 ? (
            <p className="empty-day">No remaining visit times today. Choose tomorrow.</p>
          ) : groups.map((group, index) => (
            <div key={group.name}>
              <p className="slot-group">{group.name}</p>
              <div className="slots">
                {group.slots.map((slot) => (
                  <button
                    type="button"
                    className="slot"
                    key={slot.iso}
                    data-testid="slot"
                    onClick={() => onPick(slot)}
                  >
                    {slot.label}
                  </button>
                ))}
                {more && index === groups.length - 1 && (
                  <button type="button" className="view-more" data-testid="view-more" onClick={() => onPatch({ showAllSlots: true })}>
                    view more
                  </button>
                )}
              </div>
            </div>
          ))}
        </>
      ) : (
        <div className="overview" data-testid="overview">
          <h3>Contact information</h3>
          <p className="overview-label">Virtual visit hours</p>
          <p className="overview-zone">{zoneLong(now)}</p>
          <ul className="hours">
            {WEEKDAYS.map((day, index) => (
              <li key={day}>
                <span>{day}</span>
                <span>8:00 am - 10:00 pm</span>
                {index === todayIndex && (
                  <em className={open ? "open" : "closed"}>{open ? "Open now" : "Closed"}</em>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </SolvFrame>
  );
}
