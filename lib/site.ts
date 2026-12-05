export const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const CONTACT_EMAIL = "hello@nexora.example"; // TODO: replace with a real address

export { PROJECTS } from "./projects";

export const WHY = [
  ["Strategy-led development", "Every build begins with your objectives, and the technology is chosen to serve them."],
  ["User-focused design", "Each screen is shaped and tested around what your customers need to accomplish."],
  ["Responsive experiences", "Seamless performance and presentation across mobile, tablet and desktop."],
  ["Performance-conscious engineering", "Lean code and optimised assets keep every page fast and reliable."],
] as const;

export const PROCESS = [
  ["Discover", "We take time to understand your objectives, audience and constraints."],
  ["Design", "Wireframes and visual concepts, presented early so you can shape the direction."],
  ["Develop", "Clean, thoroughly tested code delivered in short, visible stages."],
  ["Launch", "Final quality checks, deployment and a clear handover."],
] as const;

export const FAQ = [
  ["How do we work together?", "You receive a clear scope, regular progress updates and working previews throughout the project, with no surprises at the end."],
  ["What do you need from me to begin?", "A brief outline of your goals and audience, along with any existing brand materials."],
  ["Can you work with an existing brand?", "Yes. We can build on your current identity or help refine it."],
  ["Do you work with international clients?", "Yes. We work remotely and schedule communication around your time zone."],
] as const;
