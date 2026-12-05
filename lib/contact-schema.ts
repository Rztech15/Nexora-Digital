import { z } from "zod";

export const SERVICES = [
  "Custom website development",
  "Landing page development",
  "UI/UX design",
  "AI-powered solutions",
  "Business website development",
  "Branding & digital identity",
  "Portfolio website",
  "Software development",
] as const;

export const BUDGETS = ["Under $1,000", "$1,000–$3,000", "$3,000–$10,000", "$10,000+", "Not sure yet"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(200),
  company: z.string().trim().max(150).optional(),
  service: z.enum(SERVICES, { errorMap: () => ({ message: "Choose a service" }) }),
  budget: z.enum(BUDGETS).optional().or(z.literal("")),
  message: z.string().trim().min(20, "Tell us a bit more (at least 20 characters)").max(3000),
  // Spam protection: bots fill the hidden field and submit instantly.
  website: z.string().max(0).optional(),
  startedAt: z.number().int(),
});

export type ContactInput = z.infer<typeof contactSchema>;
