"use client";

import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { useLenis } from "lenis/react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { defaults, warmPalette } from "@/theme";
import { Mesh } from "./mesh";
import "./selected-work.css";

const projects = [
  {
    id: "zen-health",
    name: "Zen Health",
    summary:
      "Zen Health is a longevity platform that brings lab results and biological age estimates together so people can track changes between checkups and wellness providers can plan follow-up.",
    role: "Co-built the marketing site and contributed to the product frontend.",
    stack: ["Next.js", "Tailwind CSS"],
    site: "https://zenhealth.io/",
    caption: "Marketing homepage",
    image: {
      src: "/projects/zen-health/marketing-hero.jpg",
      alt: "Zen Health marketing homepage with its corporate wellness headline and teal Join Zen Health button",
      width: 1250,
      height: 712,
    },
  },
  {
    id: "revmaxx",
    name: "RevMaxx Voice AI",
    summary:
      "RevMaxx Voice AI is a 24/7 voice receptionist for businesses that rely on phone calls. It answers incoming calls, helps callers book appointments, and makes outbound calls for reminders and follow-ups. Teams can capture inquiries that might otherwise go unanswered and spend less time on routine calls.",
    role: "Co-built the marketing website and the full product frontend, working with a teammate on each.",
    stack: ["React", "Tailwind CSS"],
    site: "https://www.revmaxx.online/",
    caption: "Marketing homepage",
    image: {
      src: "/projects/revmaxx/marketing-hero.jpg",
      alt: "RevMaxx Voice AI marketing homepage with a clinical operations headline over a colorful gradient",
      width: 1250,
      height: 712,
    },
  },
];

export function SelectedWork() {
  const reduceMotion = useReducedMotion();
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (projects.length < 2) return;

    function updateActive() {
      const index = rows.current.reduce(
        (current, row, i) =>
          row && row.getBoundingClientRect().top <= 160 ? i : current,
        0,
      );
      setActive(index);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  function move(offset: number) {
    const row = rows.current[active + offset];
    if (!row) return;

    if (lenis && !reduceMotion) {
      lenis.scrollTo(row);
      return;
    }

    row.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <section className="selected-work" id="work" aria-labelledby="work-heading">
      <Mesh {...defaults} palette={warmPalette} paused={reduceMotion !== false} />
      <div className="selected-work-content">
        <h2 id="work-heading">Selected Work</h2>
        {projects.length > 1 && (
          <nav
            className="selected-work-navigation"
            aria-label="Project navigation"
          >
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={active === 0}
              aria-label="Previous project"
            >
              <ArrowUp aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              disabled={active === projects.length - 1}
              aria-label="Next project"
            >
              <ArrowDown aria-hidden="true" />
            </button>
          </nav>
        )}
        <div className="selected-work-projects">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              ref={(row) => {
                rows.current[index] = row;
              }}
              aria-labelledby={`${project.id}-title`}
              initial={false}
              whileInView={reduceMotion ? undefined : { y: [12, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <div className="selected-work-story">
                <h3 id={`${project.id}-title`}>{project.name}</h3>
                <p className="selected-work-summary">{project.summary}</p>
                <p className="selected-work-stack">My role: {project.role}</p>
                <div className="selected-work-tech">
                  <span className="selected-work-tech-label">Tech stack</span>
                  <div className="selected-work-tech-list">
                    {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                </div>
                <a href={project.site} target="_blank" rel="noopener noreferrer">
                  Visit site <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
              <figure>
                <div className="selected-work-frame">
                  <div className="selected-work-address">
                    {new URL(project.site).hostname}
                  </div>
                  <div className="selected-work-image">
                    <Image
                      {...project.image}
                      alt={project.image.alt}
                      sizes="(max-width: 740px) 90vw, (max-width: 1300px) 54vw, 720px"
                    />
                  </div>
                </div>
                <figcaption>{project.caption}</figcaption>
              </figure>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
