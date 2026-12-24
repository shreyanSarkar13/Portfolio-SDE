"use client";

import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { defaults, gradient, warmPalette } from "@/theme";
import { Mesh } from "./mesh";
import "./enquiry.css";

export const OPEN_ENQUIRY = "portfolio:open-enquiry";
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvkrvbok";

export function EnquiryTrigger({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button className={className} type="button" onClick={() => window.dispatchEvent(new Event(OPEN_ENQUIRY))}>
      {children}
    </button>
  );
}

export function ContactMesh() {
  const reduceMotion = useReducedMotion();
  return <Mesh {...defaults} palette={gradient} paused={reduceMotion !== false} />;
}

export function EnquiryOverlay() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();


  useEffect(() => {
    function show() {
      opener.current = document.activeElement as HTMLElement;
      setStatus("idle");
      setOpen(true);
    }
    window.addEventListener(OPEN_ENQUIRY, show);
    return () => window.removeEventListener(OPEN_ENQUIRY, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const nodes = document.querySelectorAll<HTMLElement>(".enquiry-screen button:not(:disabled), .enquiry-screen input:not(:disabled), .enquiry-screen select:not(:disabled), .enquiry-screen textarea:not(:disabled), .enquiry-screen a[href]");
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      opener.current?.focus({ preventScroll: true });
    };
  }, [open]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
    } catch {
      setMessage("The message could not be sent. Please try again or email me directly.");
      setStatus("error");
    }
  }

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="enquiry-screen"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-title"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 20 }}
          transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="enquiry-inner">
            <Mesh {...defaults} palette={warmPalette} paused={reduceMotion !== false} />
            <header className="enquiry-header">
              <Image src="/brand/logo-primary.svg" alt="Shreyan" width={190} height={51} />
              <button ref={closeButton} className="enquiry-close" type="button" onClick={() => setOpen(false)} aria-label="Close enquiry form"><span>Close</span><X size={19} /></button>
            </header>
            <div className="enquiry-grid">
              <div className="enquiry-intro">
                <span className="enquiry-eyebrow">CONNECT / SHREYAN SARKAR</span>
                <h2 id="enquiry-title">LET’S MAKE<br /><em>IT HAPPEN.</em></h2>
                <p>Have a role, a software idea, or a collaboration in mind? Tell me about it and I’ll get back to you.</p>
                <span className="enquiry-rule" aria-hidden="true" />
                <span className="enquiry-aside">OPEN TO ROLES &amp; PROJECTS</span>
              </div>
              <div className="enquiry-form-wrap">
                {status === "success" ? (
                  <div className="enquiry-success" role="status"><span>MESSAGE RECEIVED</span><h3>THANK YOU.<br />I’LL BE IN TOUCH.</h3><button type="button" onClick={() => { setStatus("idle"); setOpen(false); }}>Back to portfolio <ArrowUpRight size={18} /></button></div>
                ) : (
                  <form onSubmit={submit}>
                    <div className="enquiry-row"><label>YOUR NAME <input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label><label>EMAIL ADDRESS <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label></div>
                    <label>I’M REACHING OUT ABOUT <select name="enquiry_type" required defaultValue=""><option value="" disabled>Select an option</option><option>Job opportunity</option><option>Software project</option><option>Collaboration</option></select></label>
                    <label><span className="enquiry-label-line">COMPANY OR ORGANISATION <small>(OPTIONAL)</small></span><input name="company" autoComplete="organization" placeholder="Where you work" maxLength={120} /></label>
                    <label>YOUR MESSAGE <textarea name="message" placeholder="Tell me about the opportunity or what you have in mind…" required minLength={10} maxLength={3000} rows={4} /></label>
                    <div className="enquiry-actions"><button className="enquiry-submit" disabled={status === "sending"} type="submit">{status === "sending" ? "Sending…" : "Send enquiry"}<ArrowUpRight size={19} /></button></div>
                    {status === "error" && <p className="enquiry-error" role="alert">{message}</p>}
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
