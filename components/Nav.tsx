"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#awards", label: "Awards" },
  { href: "#blog", label: "Blog" },
  { href: "#connect", label: "Connect" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`navbar${scrolled ? " is-scrolled" : ""}`}>
      <a href="#top" className="brand">
        <Image src="/images/logo.png" alt="" width={22} height={22} className="brand-mark" />
        <span>portfolio.wlstmd.cloud</span>
      </a>
      <div className="navbar-links">
        {links.map((l) => (
          <a key={l.href} href={l.href} className={active === l.href ? "is-active" : undefined}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
