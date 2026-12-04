import test from "node:test";
import assert from "node:assert/strict";
import { digitsOnly, formatPhone, isValidPhone, isValidDob } from "./phone.js";

test("formats a US number as the booking field shows it", () => {
  assert.equal(formatPhone("5555555555"), "(555) 555-5555");
  assert.equal(digitsOnly("(555) 555-5555"), "5555555555");
});

test("accepts the prefilled demo number and rejects the screenshot error number", () => {
  assert.equal(isValidPhone("5555555555"), true);
  assert.equal(isValidPhone("(555) 555-0100"), false);
  assert.equal(isValidPhone("5555550100"), false);
  assert.equal(isValidPhone("123"), false);
  assert.equal(isValidPhone("0555555555"), false);
});

test("demo date of birth is valid", () => {
  assert.equal(isValidDob("01/15/1990"), true);
  assert.equal(isValidDob("02/31/1990"), false);
  assert.equal(isValidDob("1990-01-15"), false);
});
