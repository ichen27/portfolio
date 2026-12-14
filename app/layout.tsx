import type { Metadata } from "next";
import "@fontsource-variable/figtree";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://ivanzhchen.com"),
  title: "Ivan Chen",
  description: "Projects and research by Ivan Chen, a computer science student at Syracuse University and winner of the Cloudflare Global Intern Hackathon.",
  openGraph: { title: "Ivan Chen", description: "Agent systems, robotics and product engineering. Cloudflare Global Intern Hackathon winner.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>
    <script dangerouslySetInnerHTML={{ __html: `try { if (localStorage.getItem("portfolio-theme") === "light") document.documentElement.dataset.theme = "light" } catch {}` }} /><a className="skip-link" href="#main">Skip to content</a>{children}</body></html>;
}
