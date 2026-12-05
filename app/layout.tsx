import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ChatAssistant } from "@/components/layout/ChatAssistant";

// The assistant is always shown. With ANTHROPIC_API_KEY it uses AI; without it, it answers from the site's own data.
const assistantOn = true;

// Runs before first paint: shows the intro once per session, never for reduced motion.
const introScript = `try{if((!sessionStorage.getItem("nx-intro")||/[?&]intro\b/.test(location.search))&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="1"}catch(e){}`;

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Nexora Digital — Ideas into Digital Experiences", template: "%s | Nexora Digital" },
  description: "Nexora Digital is a creative digital agency concept for web development, UI/UX design, AI solutions and branding.",
  openGraph: { type: "website", siteName: "Nexora Digital", title: "Nexora Digital", description: "Ideas into Digital Experiences." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: introScript }} /></head>
      <body>
        <Providers>
        <IntroLoader />
        <CustomCursor />
        <SmoothScroll />
        {assistantOn && <ChatAssistant />}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Navbar />
        <div id="main">{children}</div>
        <Footer />
        </Providers>
      </body>
    </html>
  );
}
