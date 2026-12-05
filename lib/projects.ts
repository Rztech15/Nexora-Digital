export const CATEGORIES = ["Web Design", "E-commerce", "SaaS", "Fintech", "Business Websites"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Project = {
  slug: string;
  title: string;
  category: string; // display label
  categories: Category[]; // filter tags
  text: string;
  tech: string[];
  overview: string;
  problem: string;
  objectives: string[];
  approach: string;
  solution: string;
  showcase: [string, string][]; // [caption, description]
};

export const PROJECTS: Project[] = [
  {
    slug: "lumora", title: "Lumora", category: "E-commerce experience", categories: ["E-commerce", "Web Design"],
    text: "A refined storefront with a streamlined checkout, designed to reduce drop-off.",
    tech: ["Next.js", "Tailwind", "Stripe"],
    overview: "Lumora is a concept online boutique for a home-lighting brand. It demonstrates how a product-led store can feel premium while remaining fast on mobile.",
    problem: "Many independent stores crowd their product pages and lengthen the checkout, which is precisely where customers abandon their purchase.",
    objectives: ["Make products effortless to browse and compare", "Reduce checkout to the fewest possible steps", "Deliver fast load times on mobile connections"],
    approach: "A restrained layout lets product photography lead. Strong contrast and a single accent direct attention to the primary action on every screen.",
    solution: "A product grid with intuitive filters, focused product pages, a slide-in cart and a single-page checkout that keeps the order summary in view.",
    showcase: [["Product grid", "Generous tiles with simple filters"], ["Product page", "One clear purchasing action"], ["Checkout", "A single page with a persistent summary"]],
  },
  {
    slug: "finova", title: "Finova", category: "Fintech dashboard", categories: ["Fintech", "SaaS"],
    text: "A clear financial overview that turns dense data into confident decisions.",
    tech: ["React", "TypeScript", "Recharts"],
    overview: "Finova is a concept dashboard for managing business cash flow. It explores how financial data can be presented clearly without overwhelming the user.",
    problem: "Financial tools frequently present every figure at once, making it difficult to see what requires attention.",
    objectives: ["Surface the few figures that matter first", "Make trends legible at a glance", "Keep detailed views one click away"],
    approach: "A strict hierarchy places balance and cash flow first, with charts that use a single highlight colour and plain-language labels.",
    solution: "An overview screen with summary figures, a cash-flow chart and a recent-activity feed, supported by drill-down views for detail.",
    showcase: [["Overview", "Key figures and a single primary chart"], ["Cash flow", "Trends with plain-language labels"], ["Activity", "A scannable feed with filters"]],
  },
  {
    slug: "forma", title: "Forma", category: "Creative business website", categories: ["Business Websites", "Web Design"],
    text: "An editorial portfolio website that allows a studio’s work to take centre stage.",
    tech: ["Next.js", "Motion", "CMS-ready"],
    overview: "Forma is a concept website for a boutique creative studio. It shows how a business website can feel editorial while still generating enquiries.",
    problem: "Studio websites often bury their work behind menus and hide the route to contact, so visitors leave without making an enquiry.",
    objectives: ["Place the work on the first screen", "Describe services in clear, confident language", "Make contacting the studio effortless"],
    approach: "Large typography and asymmetrical layouts establish an editorial tone, while a persistent contact action keeps the next step visible.",
    solution: "A bold homepage, a project index, concise service pages and a contact form, structured so that a CMS can be introduced later.",
    showcase: [["Home", "A commanding headline with featured work"], ["Project index", "A clean, scannable list"], ["Contact", "A short form with clear next steps"]],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
