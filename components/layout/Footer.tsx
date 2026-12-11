import Link from "next/link";
import { MapPin, Phone, Wind } from "lucide-react";

const quickLinks = [
  ["Home", "/"], ["About Us", "/about"], ["Services", "/services"],
  ["Why Choose Us", "/why-choose-us"], ["FAQs", "/faqs"], ["Contact", "/contact"],
  ["Privacy Policy", "/privacy-policy"], ["Terms", "/terms"],
];
const serviceLinks = [
  ["AC Repair", "/services/ac-repair"],
  ["AC Installation", "/services/ac-installation"],
  ["AC Cleaning", "/services/ac-cleaning"],
  ["AC Maintenance", "/services/ac-maintenance"],
  ["AMC Plans", "/services"],
  ["Gas Filling", "/services"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand-col">
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark"><Wind size={38} /></span>
            <span className="brand-words"><strong>CoolCare</strong><small>AC SERVICE</small></span>
          </Link>
          <p>Independent AC repair and maintenance services in Ahmedabad.</p>
        </div>
        <div className="footer-col">
          <h3>Quick Links</h3>
          {quickLinks.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
        </div>
        <div className="footer-col">
          <h3>Our Services</h3>
          {serviceLinks.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
        </div>
        <div className="footer-col footer-contact">
          <h3>Contact Info</h3>
          <a href="tel:6388639424"><Phone size={14} /> 63886 39424</a>
          <p><MapPin size={14} /> New SG Road, Gota, Ahmedabad, Gujarat 382481</p>
          <a href="https://wa.me/916388639424" target="_blank" rel="noopener noreferrer">WhatsApp CoolCare</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container"><span>© 2026 CoolCare. All Rights Reserved.</span><span>AC Service in Ahmedabad</span></div>
      </div>
    </footer>
  );
}
