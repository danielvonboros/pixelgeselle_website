// Läuft mit `yarn test`. Node entfernt die TypeScript-Typen beim Import selbst.
import assert from "node:assert/strict";
import { test } from "node:test";
import { validateContact } from "./validateContact.ts";

const messages = { required: "Pflicht", email: "E-Mail", phone: "Telefon" };
const valid = { name: "Anna", company: "", email: "anna@example.de", phone: "", message: "Hallo", captcha: "7" };

test("gültige Eingabe hat keine Fehler", () => {
  assert.deepEqual(validateContact(valid, messages), {});
});

test("Pflichtfelder dürfen nicht nur aus Leerzeichen bestehen", () => {
  const errors = validateContact({ ...valid, name: "  ", message: "", captcha: " " }, messages);
  assert.deepEqual(errors, { name: "Pflicht", message: "Pflicht", captcha: "Pflicht" });
});

test("E-Mail und Telefon werden geprüft, Telefon nur wenn ausgefüllt", () => {
  assert.equal(validateContact({ ...valid, email: "anna@" }, messages).email, "E-Mail");
  assert.equal(validateContact({ ...valid, phone: "abc" }, messages).phone, "Telefon");
  assert.equal(validateContact({ ...valid, phone: "+49 30 123456" }, messages).phone, undefined);
});
