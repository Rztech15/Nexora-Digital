import type { SERVICES } from "@/lib/contact-schema";

export type Package = {
  id: string; name: string; pkr: string; usd: string; bestFor: string; includes: string[];
  service: (typeof SERVICES)[number]; recommended?: boolean; custom?: boolean;
};

// Starting prices (PKR): edit freely. USD is approximate (about PKR 280 per USD). Domain and hosting are billed separately.
export const PACKAGES: Package[] = [
  { id: "portfolio", name: "Portfolio website", pkr: "7,000", usd: "25", service: "Portfolio website",
    bestFor: "Shops, freelancers and creators who want a single, polished page to showcase their work or products and receive enquiries directly on WhatsApp.",
    includes: ["One responsive page", "Product or work gallery", "WhatsApp and contact buttons", "Map and opening hours for shops", "Essential SEO"] },
  { id: "simple", name: "Simple website", pkr: "10,000", usd: "36", service: "Business website development",
    bestFor: "Small businesses seeking a professional online presence: Home, About, Services and Contact.",
    includes: ["Up to 5 pages", "Contact form with email delivery", "Social media integration", "Mobile-optimised design", "Essential SEO"] },
  { id: "intermediate", name: "Intermediate website", pkr: "20,000", usd: "71", service: "Custom website development", recommended: true,
    bestFor: "Growing businesses that want a distinctive, fully branded website that stands apart from template designs.",
    includes: ["Up to 10 pages", "Custom design with refined animation", "Blog or CMS-ready structure", "Performance and advanced SEO work", "Analytics-ready setup"] },
  { id: "fullstack", name: "Full-stack store website", pkr: "40,000", usd: "143", service: "Software development",
    bestFor: "Full online stores and professional web applications: customer accounts, a database, an admin dashboard, online orders and payments.",
    includes: ["User accounts and secure authentication", "Database and admin dashboard", "Order or payment flow", "API and third-party integrations", "Deployment and handover"] },
  { id: "software", name: "Software development", pkr: "", usd: "", custom: true, service: "Software development",
    bestFor: "Bespoke tools built around the way you work, such as inventory systems, analytics dashboards and AI assistants. StockFlow and FinSight AI are live examples.",
    includes: ["Requirements and planning", "Custom backend and database", "Dashboards and reporting", "AI and data capabilities where valuable", "Documentation and handover"] },
];

/** Which packages appear in the "Learn more" offers panel of each service card. */
export const OFFERS_BY_SERVICE: Record<string, string[]> = {
  web: ["portfolio", "simple", "intermediate", "fullstack"],
  design: ["intermediate", "fullstack"],
  ai: ["fullstack", "software"],
  brand: [],
};
