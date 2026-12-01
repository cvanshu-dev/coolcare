
import Link from "next/link";
import {
  Wind,
  Phone,
  MapPin,
  Mail,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  "AC Installation",
  "AC Repair",
  "AC Cleaning",
  "AMC Plans",
  "Gas Filling",
  "Spare Parts Replacement",
];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">

        {/* BRAND */}
        <div className="footer-brand-col">
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">
              <Wind size={38} />
            </span>

            <span className="brand-words">
              <strong>CoolCare</strong>
              <small>AC SERVICE</small>
            </span>
          </Link>

          <p>Cool Solutions for a Better Tomorrow.</p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3>Quick Links</h3>

          {quickLinks.map((link) => (
            <Link href={link.href} key={link.label}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* SERVICES */}
        <div className="footer-col">
          <h3>Our Services</h3>

          {serviceLinks.map((service) => (
            <Link href="/services" key={service}>
              {service}
            </Link>
          ))}
        </div>

        {/* CONTACT */}
        <div className="footer-col footer-contact">
          <h3>Contact Info</h3>

          <a href="tel:6388639424">
            <Phone size={14} />
            63886 39424
          </a>

          <p>
            <MapPin size={14} />
            Divya Prakash Complex 6A,
            Prahlad Nagar, Ahmedabad,
            Gujarat 380015
          </p>

          <a href="mailto:support@coolcareacservice.in">
            <Mail size={14} />
            support@coolcareacservice.in
          </a>

          {/* SOCIAL LINKS */}
          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <FacebookIcon />
            </a>

            <a href="#" aria-label="Instagram">
              <InstagramIcon />
            </a>

            <a href="#" aria-label="YouTube">
              <YoutubeIcon />
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <div className="container">
          <span>
            © 2026 CoolCare AC Service. All Rights Reserved.
          </span>

          <span>Designed for comfort.</span>
        </div>
      </div>
    </footer>
  );
}
