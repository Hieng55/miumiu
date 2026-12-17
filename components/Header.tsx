"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { CalendarDays, House, Menu, Phone, Sparkles, X } from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

const primaryLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gift Cards", href: "/gift-cards" },
];

const secondaryLinks: NavItem[] = [
  { label: "Our Team", href: "/our-team" },
  { label: "Contact us", href: "/contact" },
  { label: "Policy", href: "/policy" },
  { label: "Booking", href: "https://www.lldtek.org/salon/appt/UTBGZk1USTBOVFU9" },
];

const mobileLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Our Team", href: "/our-team" },
  { label: "Services", href: "/services" },
  { label: "Gift Cards", href: "/gift-cards" },
  { label: "Booking", href: "https://www.lldtek.org/salon/appt/UTBGZk1USTBOVFU9" },
  { label: "Contact us", href: "/contact" },
  { label: "Policy", href: "/policy" },
];

const appLinks = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Services", href: "/services", icon: "services" },
  { label: "Book", href: "https://www.lldtek.org/salon/appt/UTBGZk1USTBOVFU9", icon: "book", featured: true },
  { label: "Contact", href: "/contact", icon: "contact" },
] as const;

function AppNavIcon({ name }: { name: (typeof appLinks)[number]["icon"] }) {
  const Icon = name === "home"
    ? House
    : name === "services"
      ? Sparkles
      : name === "book"
        ? CalendarDays
        : Phone;

  return <Icon aria-hidden="true" strokeWidth={1.7} />;
}

export default function Header() {
  const pathname = usePathname();
  const normalizedPathname = pathname === "/" ? pathname : pathname.replace(/\/+$/, "");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const hasSolidBackground = normalizedPathname !== "/" || isScrolled;
  const showGoldLogo = normalizedPathname === "/" && !isScrolled && !isMenuOpen;
  const activeAppTab = appLinks.findIndex(
    (link) => link.href.startsWith("/") && normalizedPathname === link.href,
  );

  useEffect(() => {
    let animationFrame = 0;
    const updateHeader = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        const nextScrolled = window.scrollY > 24;
        setIsScrolled((current) => current === nextScrolled ? current : nextScrolled);
        animationFrame = 0;
      });
    };

    setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header
        className={`site-header${hasSolidBackground ? " is-scrolled" : ""}${
          isMenuOpen ? " is-menu-open" : ""
        }`}
      >
      <div className="header-shell">
        <nav className="desktop-nav desktop-nav--left" aria-label="Primary navigation">
          {primaryLinks.map((link) => (
            <Link
              className={`nav-link${normalizedPathname === link.href ? " is-active" : ""}`}
              href={link.href}
              aria-current={normalizedPathname === link.href ? "page" : undefined}
              key={link.label}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          className={`brand${showGoldLogo ? " shows-gold-logo" : ""}`}
          href="/"
          aria-label="Menlona Nail Design home"
        >
          <Image
            className="brand__logo brand__logo--original"
            src="/image/logo-menlona.png"
            alt="Menlona Nail Design"
            width={728}
            height={778}
            priority
          />
          <Image
            className="brand__logo brand__logo--gold"
            src="/image/logo-menlona-gold.png"
            alt=""
            width={1240}
            height={1240}
            priority
            aria-hidden="true"
          />
        </Link>

        <nav className="desktop-nav desktop-nav--right" aria-label="Secondary navigation">
          {secondaryLinks.map((link) => link.href.startsWith("/") ? (
            <Link className={`nav-link${normalizedPathname === link.href ? " is-active" : ""}`} href={link.href} key={link.label}>
              {link.label}
            </Link>
          ) : (
            <a className="nav-link" href={link.href} key={link.label}>{link.label}</a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <X className="menu-toggle__close" aria-hidden="true" /> : <Menu className="menu-toggle__menu" aria-hidden="true" />}
        </button>
      </div>

      <div
        className={`mobile-menu${isMenuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
      >
        <div className="mobile-menu__glow" aria-hidden="true" />
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {mobileLinks.map((link, index) => {
            const content = <><span>{String(index + 1).padStart(2, "0")}</span>{link.label}</>;
            const className = normalizedPathname === link.href ? "is-active" : undefined;

            return link.href.startsWith("/") ? (
              <Link href={link.href} className={className} aria-current={normalizedPathname === link.href ? "page" : undefined} onClick={closeMenu} key={link.label}>
                {content}
              </Link>
            ) : (
              <a href={link.href} onClick={closeMenu} key={link.label}>{content}</a>
            );
          })}
        </nav>

        <div className="mobile-menu__footer">
          <a className="mobile-call" href="tel:+16507396575">
            (650) 739-6575
          </a>
          <span
            className="mobile-address"
          >
            1150 El Camino Real
            <br />
            Menlo Park, CA 94025
          </span>
        </div>
      </div>

      <nav className="mobile-app-nav" aria-label="Quick navigation">
        {activeAppTab >= 0 && (
          <span
            className="mobile-app-nav__indicator"
            style={{ "--active-index": activeAppTab } as CSSProperties}
            aria-hidden="true"
          />
        )}
        {appLinks.map((link) => {
          const isActive = normalizedPathname === link.href;

          const className = `${isActive ? "is-active" : ""}${"featured" in link && link.featured ? " is-featured" : ""}`;
          const content = <><span><AppNavIcon name={link.icon} /></span><small>{link.label}</small></>;

          return link.href.startsWith("/") ? (
            <Link href={link.href} className={className} aria-current={isActive ? "page" : undefined} aria-label={link.label} key={link.label}>
              {content}
            </Link>
          ) : (
            <a href={link.href} className={className} aria-label="Book an appointment" key={link.label}>
              {content}
            </a>
          );
        })}
      </nav>
      </header>
    </>
  );
}
