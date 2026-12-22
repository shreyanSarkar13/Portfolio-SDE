"use client";

import { useReducedMotion } from "motion/react";
import { Mesh } from "./mesh";
import { defaults } from "@/theme";
import "./about.css";

const palette = ["#171818", "#242522", "#363832", "#272a27", "#191a19"];

const focus = [
  {
    number: "01",
    label: "Purpose",
    title: "Useful experiences",
    description:
      "Designing software that makes everyday work simpler and gives people more room to focus.",
  },
  {
    number: "02",
    label: "Process",
    title: "Collaboration",
    description:
      "Working closely with teams and clients to understand the problem before shaping the solution.",
  },
  {
    number: "03",
    label: "Practice",
    title: "AI, thoughtfully",
    description:
      "Using AI thoughtfully to improve how software is designed and built.",
  },
];

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <Mesh {...defaults} palette={palette} paused={reduceMotion !== false} />
      <div className="about-content">
        <div className="about-intro-grid">
          <h2 id="about-heading" className="about-headline">
            <span>Built for</span>
            <span>real</span>
            <span>needs.</span>
          </h2>
          <div className="about-description">
            <div className="about-rule" aria-hidden="true" />
            <p>
              I build software around what people actually need. I enjoy turning
              complex requirements and repetitive work into clear, useful
              experiences—and working with others to make those ideas real.
            </p>
          </div>
        </div>

        <div className="about-focus" aria-label="What I focus on">
          {focus.map((item) => (
            <div className="about-focus-item" key={item.number}>
              <small>{item.number} / {item.label}</small>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="about-bottomline">
          <span>Thoughtful software, practical impact.</span>
          <span>Kolkata, West Bengal</span>
        </div>
      </div>
    </section>
  );
}
