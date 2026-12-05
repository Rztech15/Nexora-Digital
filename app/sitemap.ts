import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/about", "/services", "/work", "/pricing", ...PROJECTS.map((p) => `/work/${p.slug}`), "/contact", "/privacy", "/terms"].map((p) => ({ url: `${base}${p}`, lastModified: new Date() })); }
