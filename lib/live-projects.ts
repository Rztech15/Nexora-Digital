// Real, working projects by Muhammad Ramzan (descriptions follow his own portfolio).
export type LiveProject = {
  id: string; title: string; category: string; text: string; tech: string[]; href: string; logo?: string;
};

const ASSETS = "https://rztech15.github.io/RZ-Portfolio-Website";

export const LIVE_PROJECTS: LiveProject[] = [
  { id: "rz-commerce", title: "RZ Commerce", category: "E-commerce store", text: "A responsive online skincare store featuring a product slider, shopping cart and WhatsApp checkout.", tech: ["HTML", "CSS", "JavaScript"], href: "https://rzcommerce.online/", logo: `${ASSETS}/rz-commerce-logo.png` },
  { id: "finsight-ai", title: "FinSight AI", category: "AI financial intelligence", text: "An AI-powered platform that transforms financial data into actionable business insights.", tech: ["AI", "Financial analysis", "Vercel"], href: "https://finsight-ai-mrzb.vercel.app/", logo: `${ASSETS}/finsight-logo.png` },
  { id: "stockflow", title: "StockFlow", category: "Inventory management software", text: "Inventory management for small businesses, with MySQL triggers that update stock automatically, prevent overselling and raise low-stock alerts.", tech: ["MySQL", "HTML / CSS / JS", "API"], href: "https://stock-flow-api-iota.vercel.app/", logo: `${ASSETS}/stockflow-logo.png` },
  { id: "portfolio", title: "RZ Portfolio", category: "Personal portfolio", text: "A portfolio showcasing data analysis, machine learning and AI-powered web applications built with Python and JavaScript.", tech: ["Portfolio", "GitHub Pages"], href: "https://rztech15.github.io/RZ-Portfolio-Website/" },
];
