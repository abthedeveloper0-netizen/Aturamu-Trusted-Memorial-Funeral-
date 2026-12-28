import { z } from "zod";

const phonePattern = /^[+\d()\s-]{7,24}$/;

export const immediateDispatchSchema = z.object({
  serviceType: z.string().min(2, "Select a dispatch service type."),
  urgencyLevel: z.enum([
    "Immediate (Now / Within 1 Hour)",
    "Same-Day Urgent Release",
    "Scheduled Transfer (Within 24–48 Hours)",
  ]),
  pickupLocation: z
    .string()
    .min(4, "Enter a pickup address, hospital, or landmark.")
    .max(240),
  destination: z
    .string()
    .min(3, "Enter destination facility, mortuary, or area.")
    .max(240),
  callbackNumber: z
    .string()
    .trim()
    .regex(phonePattern, "Enter a valid phone or WhatsApp number."),
  faithTimingNote: z.string().max(180).optional(),
  additionalNote: z.string().max(320).optional(),
  // Honeypot must stay empty
  websiteUrl: z.string().max(0).optional(),
});

export const plannedQuoteSchema = z.object({
  contactName: z
    .string()
    .trim()
    .min(2, "Enter the primary family contact name.")
    .max(120),
  callbackNumber: z
    .string()
    .trim()
    .regex(phonePattern, "Enter a valid phone or WhatsApp number."),
  packageTier: z.string().min(2, "Select a package tier."),
  faithTradition: z.string().min(2, "Select a ceremony tradition."),
  expectedDates: z
    .string()
    .trim()
    .min(3, "Enter expected date range or month.")
    .max(120),
  corridorNeeded: z.boolean(),
  corridorRoute: z.string().max(160).optional(),
  diasporaNote: z.string().max(280).optional(),
  websiteUrl: z.string().max(0).optional(),
});

export type ImmediateDispatchInput = z.infer<typeof immediateDispatchSchema>;
export type PlannedQuoteInput = z.infer<typeof plannedQuoteSchema>;
