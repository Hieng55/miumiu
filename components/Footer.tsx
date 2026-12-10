import Image from "next/image";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Our Team", href: "/our-team" },
  { label: "Services", href: "/services" },
  { label: "Gift Cards", href: "/gift-cards" },
  { label: "Contact us", href: "/contact" },
  { label: "Salon policy", href: "/policy" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__ornament" aria-hidden="true">
        <span />
        <svg viewBox="0 0 16 16"><path d="M8 1.5 14.5 8 8 14.5 1.5 8 8 1.5Z" /><circle cx="8" cy="8" r="2" /></svg>
        <span />
      </div>

      <div className="footer__inner">
        <div className="footer__cta">
          <div>
            <p>Make time for yourself</p>
            <h2>Your next beautiful set <em>starts here.</em></h2>
          </div>
          <a href="https://www.lldtek.org/salon/appt/UTBGZk1USTBOVFU9">
            Book an appointment
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5" /></svg>
          </a>
        </div>

        <div className="footer__content">
          <div className="footer__brand">
            <a href="/" aria-label="Menlona Nail Design home">
              <Image
            src="/image/logo-menlona.png"
                alt="Menlona Nail Design"
                width={728}
                height={778}
                loading="lazy"
              />
            </a>
            <p>
              Thoughtful nail care, refined technique, and a warm salon
              experience in the heart of Menlo Park.
            </p>
          </div>

          <nav className="footer__column" aria-label="Footer navigation">
            <p>Explore</p>
            {footerLinks.map((link) => (
              <a href={link.href} key={link.label}>{link.label}</a>
            ))}
          </nav>

          <div className="footer__column footer__visit">
            <p>Visit us</p>
            <address>
              1150 El Camino Real<br />Menlo Park, CA 94025
            </address>
            <a href="tel:+16507396575">(650) 739-6575</a>
          </div>

          <div className="footer__column footer__hours">
            <p>Opening hours</p>
            <div><span>Monday–Thursday</span><strong>9:30 AM–7:00 PM</strong></div>
            <div><span>Friday–Saturday</span><strong>9:00 AM–7:00 PM</strong></div>
            <div><span>Sunday</span><strong>9:00 AM–5:00 PM</strong></div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Menlona Nail Design. All rights reserved. Designed by TD Transactions LLC.</p>
          <a href="https://miumiunaildesign.com/">Menlona Nail Design</a>
        </div>
      </div>
    </footer>
  );
}
