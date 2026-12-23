"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Mesh } from "./mesh";
import { defaults } from "@/theme";
import "./experience.css";

const palette = ["#cbd6d0", "#d8e0d9", "#e4e7de", "#d5ded8", "#c3d0cb"];

const chapters = [
  {
    id: "marketing-website",
    label: "Marketing Website",
    title: "Clear product communication.",
    description:
      "Built a modern marketing website that helps businesses understand the voice AI product and where it could fit their operations.",
  },
  {
    id: "product-frontend",
    label: "Product Frontend",
    title: "Interactive product experience.",
    description:
      "Developed an interactive product frontend with responsive interfaces and integrations that bring product data into the experience.",
  },
  {
    id: "backend",
    label: "Backend",
    title: "API and data integration.",
    description:
      "Created RESTful APIs and connected the product to a Neon database to support its working features.",
  },
];

const tools = ["Next.js", "React", "Tailwind CSS", "TanStack Query", "Lucide", "Neon"];

function Diagrams({ active }: { active: number }) {
  return (
    <div className="experience-diagrams" aria-hidden="true">
      <svg className={active === 0 ? "active" : ""} viewBox="0 0 210 150" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="13" y="15" width="184" height="120" rx="4" />
        <path d="M13 38h184M25 27h8m9 0h8m9 0h8M31 61h88M31 74h70M31 87h80M31 113h42" />
        <rect x="139" y="57" width="39" height="54" />
      </svg>
      <svg className={active === 1 ? "active" : ""} viewBox="0 0 210 150" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="13" y="15" width="184" height="120" rx="4" />
        <path d="M65 15v120M13 38h184M27 56h24M27 70h21M27 84h26M27 98h18M84 57h96M84 69h65M84 88h45M84 111h95" />
        <circle cx="158" cy="94" r="15" />
      </svg>
      <svg className={active === 2 ? "active" : ""} viewBox="0 0 210 150" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M45 40 105 73l61-39M45 40v75l60-42m61-39v80l-61-41m-60 42 60-42 61 41" />
        <rect x="23" y="20" width="44" height="39" rx="4" />
        <rect x="83" y="53" width="44" height="39" rx="4" />
        <rect x="144" y="16" width="44" height="39" rx="4" />
        <rect x="144" y="95" width="44" height="39" rx="4" />
        <rect x="23" y="96" width="44" height="39" rx="4" />
      </svg>
    </div>
  );
}

export function Experience() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [mobileActive, setMobileActive] = useState(0);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const mobileSequence = useRef<HTMLDivElement>(null);
  const mobileCopyTrack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      if (window.matchMedia("(max-width: 800px)").matches) return;
      const focus = window.innerHeight * 0.56;
      let closest = 0;
      let distance = Infinity;

      rows.current.forEach((row, index) => {
        if (!row) return;
        const rect = row.getBoundingClientRect();
        const next = Math.abs(rect.top + rect.height / 2 - focus);
        if (next < distance) {
          distance = next;
          closest = index;
        }
      });

      setActive((current) => current === closest ? current : closest);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      if (!window.matchMedia("(max-width: 800px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const sequence = mobileSequence.current;
      const copy = mobileCopyTrack.current;
      if (!sequence || !copy) return;
      const rect = sequence.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / distance));
      const shift = -progress * (200 / 3);
      copy.style.transform = `translate3d(0, ${shift}%, 0)`;
      setMobileActive((current) => {
        const next = Math.round(progress * (chapters.length - 1));
        return current === next ? current : next;
      });
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-heading">
      <Mesh {...defaults} palette={palette} paused={reduceMotion !== false} />
      <div className="experience-content">
        <div className="experience-intro">
          <div>
            <h2 id="experience-heading" className="experience-headline"><span>Work</span><span>in</span><span>motion.</span></h2>
          </div>
          <p className="experience-intro-copy">Building clear experiences and dependable product foundations in a healthcare-focused startup.</p>
        </div>

        <div className="experience-role">
          <div>
            <p className="experience-date">Jul 2026 — Jan 2027 (planned)</p>
            <h3>Full Stack<br />Developer Intern <span className="experience-company">- RevMaxx Voice AI</span></h3>
          </div>
        </div>

        <div className="experience-story">
          <div className="experience-visual" aria-hidden="true">
            <div className="experience-visual-top"><span>In practice</span><span>{String(active + 1).padStart(2, "0")} / 03</span></div>
            <div className="experience-visual-copy" key={active}>
              <span className="experience-visual-index">{String(active + 1).padStart(2, "0")}</span>
              <span className="experience-visual-title">{chapters[active].label}</span>
            </div>
            <Diagrams active={active} />
          </div>

          <div className="experience-chapters">
            {chapters.map((chapter, index) => (
              <article
                className={`experience-chapter ${active === index ? "active" : ""}`}
                key={chapter.id}
                ref={(row) => { rows.current[index] = row; }}
                aria-labelledby={`experience-${chapter.id}`}
              >
                <h4 id={`experience-${chapter.id}`}>{chapter.title}</h4>
                <p>{chapter.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="experience-mobile-sequence" ref={mobileSequence}>
          <div className="experience-mobile-stage">
            <Mesh {...defaults} palette={palette} paused={reduceMotion !== false} />
            <div className="experience-mobile-visual-window" aria-hidden="true">
              <div className="experience-mobile-card">
                <div className="experience-visual-top"><span>In practice</span><span>{String(mobileActive + 1).padStart(2, "0")} / 03</span></div>
                <div className="experience-visual-copy" key={mobileActive}>
                  <span className="experience-visual-index">{String(mobileActive + 1).padStart(2, "0")}</span>
                  <span className="experience-visual-title">{chapters[mobileActive].label}</span>
                </div>
                <Diagrams active={mobileActive} />
              </div>
            </div>
            <div className="experience-mobile-copy-window">
              <div className="experience-mobile-copy-track" ref={mobileCopyTrack}>
                {chapters.map((chapter) => (
                  <article className="experience-mobile-copy" key={chapter.id} aria-labelledby={`experience-mobile-${chapter.id}`}>
                    <h4 id={`experience-mobile-${chapter.id}`}>{chapter.title}</h4>
                    <p>{chapter.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="experience-mobile-progress" aria-hidden="true">
              {chapters.map((chapter, index) => <span className={index <= mobileActive ? "active" : ""} key={chapter.id} />)}
            </div>
          </div>
        </div>

        <div className="experience-stack">
          <span className="experience-stack-label">Tools &amp; technologies</span>
          {tools.map((tool) => <span className="experience-stack-tool" key={tool}>{tool}</span>)}
        </div>
      </div>
    </section>
  );
}
