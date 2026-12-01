
import Link from "next/link";
import {
  Wind,
  Phone,
  MapPin,
  Mail,
  Facebook,
  Instagram,
  Youtube,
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

          <p>
            Cool Solutions for a Better Tomorrow.
          </p>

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

          <div className="social-links">

            <a href="#" aria-label="Facebook">
              <Facebook size={16} />
            </a>

            <a href="#" aria-label="Instagram">
              <Instagram size={16} />
            </a>

            <a href="#" aria-label="YouTube">
              <Youtube size={16} />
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

          <span>
            Designed for comfort.
          </span>
        </div>
      </div>

    </footer>
  );
}
