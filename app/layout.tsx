import type { Metadata } from "next";
import "@fontsource-variable/figtree";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://ivanzhchen.com"),
  title: "Ivan Chen",
  description: "Cloudflare Global Intern Hackathon winner. I build AI products, evaluate coding agents and train vision models for robotics and golf. Syracuse CS, 2027.",
  openGraph: { title: "Ivan Chen", description: "Agent systems, robotics and product engineering. Cloudflare Global Intern Hackathon winner.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>
    <script dangerouslySetInnerHTML={{ __html: `try { if (localStorage.getItem("portfolio-theme") === "light") document.documentElement.dataset.theme = "light" } catch {}` }} /><a className="skip-link" href="#main">Skip to content</a>{children}</body></html>;
}
