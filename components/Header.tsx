"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from "./Logo";

type Section = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const SECTIONS: Section[] = [
  {
    label: "About",
    href: "#about",
    children: [
      { label: "Who We Are", href: "#about" },
      { label: "Our Approach", href: "#approach" },
      { label: "Offices", href: "#offices" },
    ],
  },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Asset & Crypto Tracing", href: "#services" },
      { label: "Cyber Intelligence", href: "#services" },
      { label: "Cyber Investigation Team", href: "#services" },
      { label: "Crypto Compliance", href: "#services" },
      { label: "Intelligence Tools", href: "#tools" },
      { label: "Case Management Software", href: "#software" },
    ],
  },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  // scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // body scroll lock when drawer open
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = original; };
    }
  }, [open]);

  // escape to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeAll = () => { setOpen(false); setExpanded(null); };

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="container nav-wrap">
          <Logo />

          {/* Desktop nav */}
          <nav className="main-nav" aria-label="Primary">
            <ul>
              {SECTIONS.map((s) => (
                <li key={s.label} className={s.children ? "has-dropdown" : ""}>
                  <a href={s.href}>
                    {s.label}
                    {s.children && <span className="caret">▾</span>}
                  </a>
                  {s.children && (
                    <ul className="dropdown">
                      {s.children.map((c) => (
                        <li key={c.label}><a href={c.href}>{c.label}</a></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="mailto:Cwinkel@intelligencerecoveryservice.com?subject=Speak%20with%20an%20Expert"
            className="btn btn-primary nav-cta"
          >
            Speak with an Expert
          </a>

          <button
            className="nav-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeAll}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-drawer"
              className="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              aria-label="Mobile navigation"
            >
              <div className="drawer-head">
                <Logo />
                <button
                  className="drawer-close"
                  aria-label="Close navigation"
                  onClick={closeAll}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <nav className="drawer-nav" aria-label="Primary">
                <ul>
                  {SECTIONS.map((s) => {
                    const isOpen = expanded === s.label;
                    return (
                      <li key={s.label} className={s.children ? "drawer-group" : ""}>
                        {s.children ? (
                          <>
                            <button
                              className={`drawer-item drawer-toggle${isOpen ? " open" : ""}`}
                              aria-expanded={isOpen}
                              onClick={() => setExpanded(isOpen ? null : s.label)}
                            >
                              <span>{s.label}</span>
                              <span className="drawer-caret" aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </span>
                            </button>
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.ul
                                  className="drawer-sublist"
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                >
                                  {s.children.map((c) => (
                                    <li key={c.label}>
                                      <a className="drawer-subitem" href={c.href} onClick={closeAll}>
                                        {c.label}
                                      </a>
                                    </li>
                                  ))}
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (
                          <a className="drawer-item" href={s.href} onClick={closeAll}>
                            {s.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="drawer-foot">
                <a
                  href="mailto:Cwinkel@intelligencerecoveryservice.com?subject=Speak%20with%20an%20Expert"
                  className="btn btn-primary btn-lg"
                  onClick={closeAll}
                >
                  Speak with an Expert
                </a>
                <p className="drawer-contact">
                  24/7 Incident Line
                  <br />
                  <a href="tel:+15550100911"><strong>+1 (555) 010-0911</strong></a>
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
