"use client";

import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { defaults, warmPalette } from "@/theme";
import { Mesh } from "./mesh";
import { OPEN_ENQUIRY } from "./enquiry";
import "./floating-nav.css";

const sections = ["Work", "About", "Experience", "Services"];
const socials = [
  ["Email", "mailto:shreyan.tti@gmail.com", "/icons/connect/gmail_icon.svg"],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/shreyan-sarkar-884373268/",
    "/icons/connect/linkedin_icon.svg",
  ],
  [
    "GitHub",
    "https://github.com/shreyanSarkar13",
    "/icons/connect/github_icon.svg",
  ],
];

export function FloatingNav() {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScroll = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const connectLink = useRef<HTMLAnchorElement>(null);
  const mobileConnectButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      const y = window.scrollY;
      const down = y > lastScroll.current + 4;
      const up = y < lastScroll.current - 4;
      setScrolled(y > 90);
      if (y < 110 || up) setHidden(false);
      else if (down && y > 300 && !menuOpen && !contactOpen) setHidden(true);
      lastScroll.current = y;
      const ids = [...sections.map((s) => s.toLowerCase()), "contact"];
      const current = [...ids].reverse().find((id) => {
        const node = document.getElementById(id);
        return node && node.getBoundingClientRect().top < innerHeight * 0.45;
      });
      setActive(current || "");
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [menuOpen, contactOpen]);

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (
        contactOpen &&
        !menuOpen &&
        !headerRef.current?.contains(event.target as Node)
      ) {
        setContactOpen(false);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (contactOpen) {
          setContactOpen(false);
          if (menuOpen) mobileConnectButton.current?.focus();
          else connectLink.current?.focus();
        } else if (menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen, contactOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function jump() {
    setMenuOpen(false);
    setContactOpen(false);
    setHidden(false);
  }
  return (
    <>
      <header
        ref={headerRef}
        className={`floating-nav ${scrolled ? "compact" : ""} ${hidden ? "nav-hidden" : ""} ${menuOpen ? "menu-active" : ""} ${contactOpen ? "contact-open" : ""}`}
      >
        <a
          className="floating-brand"
          href="#home"
          aria-label="Shreyan, back to top"
          onClick={jump}
        >
          <Image
            className="floating-brand-full"
            src="/brand/logo-primary.svg"
            alt=""
            width={190}
            height={51}
            priority
          />
          <Image
            className="floating-brand-full-inverse"
            src="/brand/logo-inverse.svg"
            alt=""
            width={190}
            height={51}
          />
          <Image
            className="floating-brand-mark"
            src="/brand/mark-inverse.svg"
            alt=""
            width={36}
            height={36}
            priority
          />
        </a>
        <nav className="floating-links" aria-label="Main navigation">
          {sections.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              aria-current={
                active === label.toLowerCase() ? "location" : undefined
              }
              onClick={jump}
            >
              {label}
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ))}
          <a
            ref={connectLink}
            href="#contact"
            aria-current={active === "contact" ? "location" : undefined}
            aria-expanded={contactOpen}
            aria-controls="contact-strip"
            onClick={(event) => {
              event.preventDefault();
              setContactOpen(!contactOpen);
              setHidden(false);
            }}
          >
            Connect
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </nav>
        {contactOpen && (
          <div className="contact-strip" id="contact-strip">
            <div className="contact-strip-intro">
              <strong>LET&apos;S TALK.</strong>
            </div>
            {socials.map(([label, href, icon]) => (
              <a
                className="contact-strip-link"
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                onClick={() => setContactOpen(false)}
              >
                <span className="social-link-label">
                  <Image
                    className={`social-icon ${label.toLowerCase()}`}
                    src={icon}
                    alt=""
                    width={20}
                    height={20}
                  />
                  {label}
                </span>
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            ))}
            <button className="contact-strip-enquiry" type="button" onClick={() => { setContactOpen(false); window.dispatchEvent(new Event(OPEN_ENQUIRY)); }}>
              Contact <ArrowUpRight aria-hidden="true" size={18} />
            </button>
          </div>
        )}
        <button
          className="mobile-menu-button"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setContactOpen(false);
            setHidden(false);
          }}
        >
          {menuOpen ? "Close" : "Menu"}{" "}
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>
      <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="mobile-navigation"
          id="mobile-navigation"
          data-lenis-prevent
          role="dialog"
          aria-label="Mobile navigation"
          aria-modal="true"
          initial={reduceMotion ? false : { opacity: 0, y: -28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
          transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mobile-navigation-header">
            <div className="grain" style={{ opacity: defaults.grain / 100 }} aria-hidden="true" />
            <a className="mobile-navigation-brand" href="#home" onClick={jump} aria-label="Shreyan, back to top">
              <Image src="/brand/logo-primary.svg" alt="Shreyan" width={190} height={51} />
            </a>
          </div>
          <div className="mobile-navigation-content">
          <Mesh {...defaults} palette={warmPalette} paused={reduceMotion !== false} />
          <nav aria-label="Mobile navigation links">
            {sections.map((label, i) => (
              <a key={label} href={`#${label.toLowerCase()}`} onClick={jump} style={{ "--item-index": i } as React.CSSProperties}>
                <small>0{i + 1}</small>
                <span>{label}</span><ArrowUpRight aria-hidden="true" />
              </a>
            ))}
            <button
              className="mobile-connect-toggle"
              ref={mobileConnectButton}
              type="button"
              aria-expanded={contactOpen}
              aria-controls="mobile-contact-strip"
              onClick={() => setContactOpen(!contactOpen)}
            >
              <small>05</small><span>Connect</span><ArrowUpRight aria-hidden="true" />
            </button>
            {contactOpen && (
              <div className="mobile-contact-strip" id="mobile-contact-strip">
                <button className="mobile-enquiry-link" type="button" onClick={() => { setMenuOpen(false); setContactOpen(false); window.dispatchEvent(new Event(OPEN_ENQUIRY)); }}>
                  Contact <ArrowUpRight aria-hidden="true" size={18} />
                </button>
                {socials.map(([label, href, icon]) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    onClick={jump}
                  >
                    <span className="social-link-label">
                      <Image
                        className={`social-icon ${label.toLowerCase()}`}
                        src={icon}
                        alt=""
                        width={22}
                        height={22}
                      />
                      {label}
                    </span>
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </a>
                ))}
              </div>
            )}
          </nav>
          <div className="mobile-navigation-footer"><span>SHREYAN SARKAR</span><span>KOLKATA, WEST BENGAL</span></div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
