"use client";

import { useState } from "react";

const navigationLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <a className="logo" href="#" onClick={closeMenu}>
        <span className="logo-mark">S</span>
        <span>SAI.OS</span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        {navigationLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="talk-button desktop-talk-button" href="#contact">
        Let&apos;s Talk
      </a>

      <button
        className={`menu-button ${menuOpen ? "menu-button-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        <nav aria-label="Mobile navigation">
          {navigationLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
            >
              <span>0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="mobile-contact-button"
          href="mailto:nerususaikrishnateja1@gmail.com"
          onClick={closeMenu}
        >
          Start a conversation
          <span aria-hidden="true">→</span>
        </a>

        <div className="mobile-menu-footer">
          <span>Glasgow, United Kingdom</span>
          <span>Available for opportunities</span>
        </div>
      </div>
    </header>
  );
}