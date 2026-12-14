"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

export function SkillsSection({children}:{children:ReactNode}) {
  const [paused, setPaused] = useState(false);
  return <section className="skills-section" data-paused={paused}>
    <div className="section-heading">
      <h2>My skills</h2>
      <button className="motion-control" aria-label={paused?"Play skill rows":"Pause skill rows"} onClick={()=>setPaused(!paused)}>
        {paused?<Play size={13}/>:<Pause size={13}/>}
      </button>
    </div>
    {children}
  </section>;
}
