// Single source of truth for the public Revive phone number, shared by both
// brands. Keep the display string and the E.164 dial link in sync; the focused
// test in contact.test.ts guards the pair.

export const PHONE_DISPLAY = "(717) 500-1434";

export const PHONE_TEL = "tel:+17175001434";

export const PHONE_CALL_LABEL = `Call Revive at ${PHONE_DISPLAY}`;
