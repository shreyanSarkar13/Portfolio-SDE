import { PhotoCarousel } from "./photo-carousel";
import { Globe2, ArrowUpRight } from "lucide-react";
import { ThemePreview } from "./theme-preview";
import { FloatingNav } from "./floating-nav";
import { SelectedWork } from "./selected-work";
import Image from "next/image";
import "./hero.css";

const contact = "mailto:shreyan.tti@gmail.com";

export function Hero() {
  return (
    <ThemePreview>
      <FloatingNav />
      <div className="poster role" id="home">
        <div className="hero-header-space">
          <a className="mobile-hero-brand" href="#home" aria-label="Shreyan, back to top">
            <Image src="/brand/logo-primary.svg" alt="Shreyan" width={190} height={51} priority />
          </a>
        </div>
        <section className="composition" aria-label="Introduction">
          <PhotoCarousel />
          <div className="type">
            <div className="kicker">Shreyan Sarkar</div>
            <h1>
              <span>Software</span> <span>Developer</span>
            </h1>
            <div className="intro">
              <p>
                Solving problems with code.
                <br />
                Building software that earns trust.
              </p>
              <a className="cta" href={contact}>
                Let’s talk <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </section>
        <footer>
          <span>
            <Globe2 size={16} /> Kolkata, West Bengal
          </span>
          <span className="availability">Open to roles &amp; projects</span>
        </footer>
      </div>
      <div className="section-previews">
        <SelectedWork />
        {[
          ["about", "About", "The person and principles behind the work."],
          ["experience", "Experience", "A record of roles and collaborations."],
          ["services", "Services", "Software built around real needs."],
        ].map(([id, title, description]) => (
          <section id={id} key={id} className="section-preview">
            <p>Navigation preview</p>
            <h2>{title}</h2>
            <p>{description}</p>
          </section>
        ))}
        <section id="contact" className="section-preview contact-section">
          <p>Connect</p>
          <h2>
            Let’s build
            <br />
            something useful.
          </h2>
          <p>For roles, products, or a project you have in mind.</p>
          <div className="contact-links">
            <a href={contact}>
              Email <ArrowUpRight />
            </a>
            <a
              href="https://www.linkedin.com/in/shreyan-sarkar-884373268/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight />
            </a>
            <a
              href="https://github.com/shreyanSarkar13"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight />
            </a>
          </div>
        </section>
      </div>
    </ThemePreview>
  );
}
