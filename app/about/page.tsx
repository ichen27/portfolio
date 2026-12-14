import Link from "next/link";
import { Portrait } from "@/components/site-tools";
import { ContactLinks, PortfolioShell } from "@/components/portfolio-shell";

export const metadata = { title: "About me — Ivan Chen" };

export default function AboutPage() {
  return (
    <PortfolioShell active="About me">
      <article className="about-story" id="about">
        <header className="about-header"><Portrait/><div><h1>About me</h1><ContactLinks/></div></header>
        <p>I study computer science at Syracuse University and expect to graduate in May 2027. I like projects where I can build the product and design the experiment that tells me whether it works.</p>
        <p>My parents built their restaurant from the ground up. I saw how a single phone call could interrupt both the front counter and the kitchen.</p>
        <p>That’s where the idea for my <Link href="/work/restaurant-ordering/">voice agent, Mei.ai</Link> came from. I wanted to see if software could take a phone order, check it against the menu, and give the kitchen a clear ticket.</p>
        <p>Away from the keyboard, I love to golf. I picked up the game in 2024 and reached a 15 handicap two years later. Now I’m building <Link href="/work/swingscope/">SwingScope</Link> to study what one phone can measure about my swing.</p>
      </article>
    </PortfolioShell>
  );
}
