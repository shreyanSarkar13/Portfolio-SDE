"use client";

import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { defaults } from "@/theme";
import { EnquiryTrigger } from "./enquiry";
import { Mesh } from "./mesh";
import "./services.css";

const palette = ["#1a2220", "#242b2a", "#363832", "#272a27", "#191a19"];

const offerings = [
  {
    number: "01",
    name: "Websites",
    description:
      "Clear, professional websites that help people understand what you do and take the next step.",
  },
  {
    number: "02",
    name: "Web applications",
    description:
      "Software built around real workflows, making complex or repetitive work easier to manage.",
  },
];

export function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="services-section" id="services" aria-labelledby="services-heading">
      <Mesh {...defaults} palette={palette} paused={reduceMotion !== false} />
      <div className="services-content">
        <div className="services-top">
          <div>
            <h2 id="services-heading"><span>What I</span><span>build.</span></h2>
          </div>
          <div className="services-intro">
            <p>I work with people and teams to turn requirements into clear, dependable software.</p>
            <EnquiryTrigger className="services-contact">Contact <ArrowUpRight aria-hidden="true" size={19} /></EnquiryTrigger>
          </div>
        </div>
        <div className="services-offerings">
          {offerings.map((offering) => (
            <article className="services-offering" key={offering.number}>
              <h3>{offering.name}</h3>
              <p>{offering.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
