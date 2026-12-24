import { PhotoCarousel } from "./photo-carousel";
import { Globe2, ArrowUpRight } from "lucide-react";
import { ThemePreview } from "./theme-preview";
import { FloatingNav } from "./floating-nav";
import { SelectedWork } from "./selected-work";
import { About } from "./about";
import { Experience } from "./experience";
import { Services } from "./services";
import Image from "next/image";
import { ContactMesh, EnquiryOverlay, EnquiryTrigger } from "./enquiry";
import "./hero.css";

const contact = "mailto:shreyan.tti@gmail.com";

export function Hero() {
  return (
    <ThemePreview>
      <FloatingNav />
      <EnquiryOverlay />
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
              <EnquiryTrigger className="cta">
                Let’s talk <ArrowUpRight size={20} />
              </EnquiryTrigger>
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
        <About />
        <Experience />
        <Services />
        <section id="contact" className="section-preview contact-section">
          <ContactMesh />
          <h2>
            Let’s build
            <br />
            something useful.
          </h2>
          <div className="contact-links">
            <EnquiryTrigger>Contact <ArrowUpRight /></EnquiryTrigger>
            <a href={contact}>
              <Image className="contact-social-icon" src="/icons/connect/gmail_icon.svg" alt="" width={20} height={20} /> Email
            </a>
            <a
              href="https://www.linkedin.com/in/shreyan-sarkar-884373268/"
              target="_blank"
              rel="noreferrer"
            >
              <Image className="contact-social-icon" src="/icons/connect/linkedin_icon.svg" alt="" width={20} height={20} /> LinkedIn
            </a>
            <a
              href="https://github.com/shreyanSarkar13"
              target="_blank"
              rel="noreferrer"
            >
              <Image className="contact-social-icon github" src="/icons/connect/github_icon.svg" alt="" width={20} height={20} /> GitHub
            </a>
          </div>
        </section>
      </div>
    </ThemePreview>
  );
}
