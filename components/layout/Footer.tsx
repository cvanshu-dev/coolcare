import Link from "next/link";
import { MapPin, Mail, Phone, Wind } from "lucide-react";

const quickLinks = [
  ["Home", "/"], ["About Us", "/about"], ["Services", "/services"],
  ["Why Choose Us", "/why-choose-us"], ["Contact", "/contact"],
];
const serviceLinks = [
  "AC Installation", "AC Repair", "AC Cleaning", "AMC Plans", "Gas Filling", "Spare Parts Replacement",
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
          <p>Cool Solutions for a Better Tomorrow.</p>
        </div>
        <div className="footer-col">
          <h3>Quick Links</h3>
          {quickLinks.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
        </div>
        <div className="footer-col">
          <h3>Our Services</h3>
          {serviceLinks.map((label) => <Link href="/services" key={label}>{label}</Link>)}
        </div>
        <div className="footer-col footer-contact">
          <h3>Contact Info</h3>
          <a href="tel:6388639424"><Phone size={14} /> 63886 39424</a>
          <p><MapPin size={14} />  New SG Road, Gota
             
                  Ahmedabad, 382481</p>
          <a href="mailto:support@coolcareacservice.in"><Mail size={14} /> support@coolcareacservice.in</a>
       <div className="footer-socials">
  <a href="#" aria-label="Facebook">Facebook</a>
  <a href="#" aria-label="Instagram">Instagram</a>
  <a href="#" aria-label="YouTube">YouTube</a>
</div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container"><span>© 2026 CoolCare AC Service. All Rights Reserved.</span><span>Designed for comfort.</span></div>
      </div>
    </footer>
  );
}
