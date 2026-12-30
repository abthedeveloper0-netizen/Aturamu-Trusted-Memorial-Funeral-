import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeWhatsAppNumber,
  buildWhatsAppUrl,
  buildPackageQuoteMessage,
  buildImmediateDispatchMessage,
  buildPlannedQuoteMessage,
  buildCorridorInquiryMessage,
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

test("buildImmediateDispatchMessage includes required urgent fields and privacy notice", () => {
  const msg = buildImmediateDispatchMessage({
    businessName: "Aturamu Trusted Memorial Funeral Home",
    serviceType: "Rapid Body Pickup / Evacuation to Mortuary",
    pickupLocation: "Ado-Ekiti, Ekiti State",
    destination: "Ekiti State University Teaching Hospital (EKSUTH)",
    urgencyLevel: "Immediate (Now / Within 1 Hour)",
    callbackNumber: "+2348030001111",
    faithTimingNote: "Urgent family transfer requested",
  });
  assert.match(msg, /URGENT DISPATCH REQUEST/);
  assert.match(msg, /Ado-Ekiti/);
  assert.match(msg, /WhatsApp chat/);
});

test("buildPlannedQuoteMessage records corridor and diaspora notes when provided", () => {
  const msg = buildPlannedQuoteMessage({
    businessName: "Aturamu Trusted Memorial Funeral Home",
    packageTier: "Standard",
    expectedDates: "Late January 2027",
    faithTradition: "Christian Multi-Day Rites",
    corridorNeeded: true,
    corridorRoute: "Ekiti to Enugu",
    diasporaNote: "Siblings coordinating from London (GMT)",
    contactName: "Adaeze O.",
    callbackNumber: "+447700900123",
  });
  assert.match(msg, /Ekiti to Enugu/);
  assert.match(msg, /London \(GMT\)/);
  assert.match(msg, /Interstate \/ International Corridor: Yes/);
});

test("buildCorridorInquiryMessage produces structured route handoff", () => {
  const msg = buildCorridorInquiryMessage({
    businessName: "Aturamu Trusted Memorial Funeral Home",
    corridorName: "Ekiti ↔ Abuja / FCT",
    serviceType: "Dedicated Hearse & Repatriation",
  });
  assert.match(msg, /Ekiti ↔ Abuja \/ FCT/);
  assert.match(msg, /documentation checklist/i);
});
