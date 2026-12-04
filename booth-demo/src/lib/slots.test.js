import test from "node:test";
import assert from "node:assert/strict";
import { slotList, longDate, isOpen, appointmentWhen } from "./slots.js";

test("slots after 5:30pm Pacific start at the next quarter hour and stop before 10pm", () => {
  const now = new Date("2026-12-04T01:30:00Z");
  const slots = slotList(0, now);
  assert.equal(slots[0].label, "5:45 pm");
  assert.equal(slots.at(-1).label, "9:45 pm");
  assert.equal(slots[0].group, "Evening and after hours");
  assert.equal(longDate(0, now), "Thursday, December 3 (PST)");
  assert.equal(isOpen(now), true);
  assert.equal(appointmentWhen(0, slots[3], now), "Today, Dec. 3 at 6:30 PM");
});

test("today is empty after close and tomorrow is a full day", () => {
  const now = new Date("2026-12-04T07:00:00Z");
  assert.equal(slotList(0, now).length, 0);
  assert.equal(isOpen(now), false);
  const tomorrow = slotList(1, now);
  assert.equal(tomorrow[0].label, "8:00 am");
  assert.equal(tomorrow.at(-1).label, "9:45 pm");
  assert.equal(tomorrow.length, 56);
});
