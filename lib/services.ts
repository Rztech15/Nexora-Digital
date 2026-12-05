import { SERVICES } from "@/lib/contact-schema";

export type ServiceDetail = {
  id: string; // anchor used by homepage cards: /services#<id>
  title: (typeof SERVICES)[number];
  summary: string;
  deliverables: string[];
  suitedFor: string;
  approach: string;
};

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    id: "web", title: "Custom website development",
    summary: "A website designed around your objectives rather than a template. We plan the structure, engineer the code and set everything up so your team can keep it growing.",
    deliverables: ["Site architecture and page plan", "Responsive, accessible front end", "Forms and third-party integrations", "SEO foundations and metadata", "Deployment and handover documentation"],
    suitedFor: "Growing businesses and start-ups that need more than a template can offer.",
    approach: "Built with Next.js, TypeScript and Tailwind CSS and deployed on Vercel, delivered in short stages with working previews.",
  },
  {
    id: "landing", title: "Landing page development",
    summary: "A focused page with a single purpose: to guide visitors towards one clear action, such as booking a call, joining a waitlist or making a purchase.",
    deliverables: ["Messaging and page structure", "Responsive page design", "Form or checkout integration", "Analytics-ready setup", "Fast-loading build"],
    suitedFor: "Product launches, campaigns and early-stage ideas that need a page quickly.",
    approach: "Lean builds with minimal scripts and optimised images, so the page loads quickly on mobile connections.",
  },
  {
    id: "design", title: "UI/UX design",
    summary: "Interfaces designed around how people genuinely use them. We map the journey first, then design each screen so that the next step is always obvious.",
    deliverables: ["User flows and wireframes", "Visual design for key screens", "Component library and style guide", "Clickable prototype", "Developer-ready handoff"],
    suitedFor: "Teams building a new product, or improving an interface that confuses customers.",
    approach: "Research and flow mapping, followed by wireframes and high-fidelity design, with feedback rounds at each stage.",
  },
  {
    id: "ai", title: "AI-powered solutions",
    summary: "Practical AI capabilities that save time, such as support assistants, content tools and workflow automation, integrated into your product or operations.",
    deliverables: ["Use-case assessment", "Working prototype", "Integration with your existing tools", "Safeguards and fallback behaviour", "Documentation for your team"],
    suitedFor: "Businesses with repetitive tasks or customer enquiries they wish to handle faster.",
    approach: "We begin with one focused use case, test it against your real content, and expand only once it performs reliably.",
  },
  {
    id: "business", title: "Business website development",
    summary: "A clear, professional website that explains what you do, builds trust and makes it easy for customers to contact you.",
    deliverables: ["Home, About, Services and Contact pages", "Copy structure and layout", "Mobile-friendly design", "Contact form with email delivery", "Essential SEO setup"],
    suitedFor: "Small and medium-sized businesses establishing an online presence or replacing an outdated website.",
    approach: "A proven page structure adapted to your brand, delivering a polished result without a lengthy project.",
  },
  {
    id: "brand", title: "Branding & digital identity",
    summary: "A cohesive visual identity that remains consistent across your website, social profiles and documents, so you are instantly recognisable everywhere.",
    deliverables: ["Logo and variations", "Colour palette and typography", "Brand usage guidelines", "Social and web assets", "Presentation and document templates"],
    suitedFor: "New businesses, and established companies whose look no longer reflects who they are.",
    approach: "We define your positioning first, explore directions with you, then refine one into a complete system.",
  },
];
