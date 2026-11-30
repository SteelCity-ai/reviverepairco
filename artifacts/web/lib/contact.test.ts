// Focused tests for the shared phone constants: the display string and the
// dial link must describe the same E.164 number. No network access.
import assert from "node:assert/strict";
import { test } from "node:test";
import { PHONE_CALL_LABEL, PHONE_DISPLAY, PHONE_TEL } from "./contact.ts";

const digits = (value: string) => value.replace(/\D/g, "");

test("PHONE_TEL is an E.164 US dial link", () => {
  assert.match(PHONE_TEL, /^tel:\+1\d{10}$/);
  const national = digits(PHONE_TEL).slice(1);
  assert.equal(national.length, 10);
});

test("PHONE_DISPLAY formats the same ten digits as PHONE_TEL", () => {
  assert.match(PHONE_DISPLAY, /^\(\d{3}\) \d{3}-\d{4}$/);
  assert.equal(digits(PHONE_DISPLAY), digits(PHONE_TEL).slice(1));
});

test("the call label names Revive and the display number", () => {
  assert.equal(PHONE_CALL_LABEL, `Call Revive at ${PHONE_DISPLAY}`);
  assert.match(PHONE_CALL_LABEL, /^Call Revive at \(\d{3}\) \d{3}-\d{4}$/);
});
