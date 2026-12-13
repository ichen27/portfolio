import Link from "next/link";
import { PortfolioShell } from "@/components/portfolio-shell";

export const metadata = { title: "About me — Ivan Chen" };

export default function AboutPage() {
  return (
    <PortfolioShell active="About me">
      <article className="about-story" id="about">
        <h1>About me</h1>
        <p>My parents built their restaurant from the ground up. I saw how a single phone call could interrupt both the front counter and the kitchen.</p>
        <p>That’s where the idea for my <Link href="/work/restaurant-ordering/">ordering demo</Link> came from. I wanted to see if software could take a phone order, check it against the menu, and give the kitchen a clear ticket.</p>
        <p>Away from the keyboard, I love to golf. I picked up the game in 2024 and reached a 15 handicap two years later.</p>
      </article>
    </PortfolioShell>
  );
}
