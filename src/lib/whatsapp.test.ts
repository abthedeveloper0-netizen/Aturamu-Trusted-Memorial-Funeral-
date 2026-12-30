import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeWhatsAppNumber,
  buildWhatsAppUrl,
  buildPackageQuoteMessage,
} from "./whatsapp.ts";

test("normalizeWhatsAppNumber converts local Nigerian 080 format to 234", () => {
  assert.equal(normalizeWhatsAppNumber("0803 123 4567"), "2348031234567");
  assert.equal(normalizeWhatsAppNumber("+234 800-000-0000"), "2348000000000");
  assert.equal(normalizeWhatsAppNumber("2348095551234"), "2348095551234");
});

test("buildWhatsAppUrl produces properly encoded wa.me URL", () => {
  const url = buildWhatsAppUrl("+234 800 000 0000", "Hello & welcome\nLine 2");
  assert.equal(
    url,
    "https://wa.me/2348000000000?text=Hello%20%26%20welcome%0ALine%202"
  );
});

test("buildPackageQuoteMessage omits pricing figures and confirms WhatsApp-only payment", () => {
  const msg = buildPackageQuoteMessage({
    businessName: "Aturamu Trusted Memorial Funeral Home",
    packageName: "Executive Full-Service",
  });
  assert.match(msg, /Executive Full-Service/);
  assert.match(msg, /strictly on WhatsApp/i);
  assert.doesNotMatch(msg, /₦|NGN|\$|£/i);
});
