import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook, Twitter, Instagram, Linkedin, Youtube,
  Send, Phone, Mail, MapPin, Stethoscope, Activity
} from "lucide-react";
import { footerStyles } from "../../assets/dummyStyles";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Doctors", href: "/doctors" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  { name: "Appointments", href: "/appointment" },
];

const services = [
  { name: "Blood Pressure Check", href: "/services" },
  { name: "Blood Sugar Test", href: "/services" },
  { name: "Full Blood Count", href: "/services" },
  { name: "X-Ray Scan", href: "/services" },
  { name: "Physiotherapy", href: "/services" },
];

const socialLinks = [
  { Icon: Facebook, color: footerStyles.facebookColor, name: "Facebook", href: "https://www.facebook.com" },
  { Icon: Twitter, color: footerStyles.twitterColor, name: "Twitter", href: "https://www.twitter.com" },
  { Icon: Instagram, color: footerStyles.instagramColor, name: "Instagram", href: "https://www.instagram.com" },
  { Icon: Linkedin, color: footerStyles.linkedinColor, name: "LinkedIn", href: "https://www.linkedin.com" },
  { Icon: Youtube, color: footerStyles.youtubeColor, name: "YouTube", href: "https://www.youtube.com" },
];

export default function Footer() {
  return (
    <footer className={footerStyles.footerContainer}>
      <style>{footerStyles.animationStyles}</style>
      <div className={footerStyles.floatingIcon1}>
        <Stethoscope className={footerStyles.stethoscopeIcon} />
      </div>
      <div className={footerStyles.floatingIcon2}>
        <Activity className={footerStyles.activityIcon} />
      </div>

      <div className={footerStyles.mainContent}>
        <div className={footerStyles.gridContainer}>
          {/* Company Info */}
          <div className={footerStyles.companySection}>
            <div className={footerStyles.logoContainer}>
              <div className={footerStyles.logoWrapper}>
                <Stethoscope className="w-10 h-10 text-emerald-600" />
              </div>
              <div>
                <h2 className={footerStyles.companyName}>MediCare</h2>
                <p className={footerStyles.companyTagline}>Your Health, Our Priority</p>
              </div>
            </div>
            <p className={footerStyles.companyDescription}>
              Providing compassionate, world-class healthcare services with a patient-first approach.
            </p>
            <div className={footerStyles.contactContainer}>
              <div className={footerStyles.contactItem}>
                <div className={footerStyles.contactIconWrapper}>
                  <Phone className={footerStyles.contactIcon} />
                </div>
                <span className={footerStyles.contactText}>+91 82994 31275</span>
              </div>
              <div className={footerStyles.contactItem}>
                <div className={footerStyles.contactIconWrapper}>
                  <Mail className={footerStyles.contactIcon} />
                </div>
                <span className={footerStyles.contactText}>medicare@example.com</span>
              </div>
              <div className={footerStyles.contactItem}>
                <div className={footerStyles.contactIconWrapper}>
                  <MapPin className={footerStyles.contactIcon} />
                </div>
                <span className={footerStyles.contactText}>Gomti Nagar, Lucknow, UP</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className={footerStyles.linksSection}>
            <h3 className={footerStyles.sectionTitle}>Quick Links</h3>
            <ul className={footerStyles.linksList}>
              {quickLinks.map(({ name, href }) => (
                <li key={name} className={footerStyles.linkItem}>
                  <Link to={href} className={footerStyles.quickLink}>
                    <span className={footerStyles.quickLinkIconWrapper}>
                      <span className={footerStyles.quickLinkIcon}>›</span>
                    </span>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className={footerStyles.linksSection}>
            <h3 className={footerStyles.sectionTitle}>Our Services</h3>
            <ul className={footerStyles.linksList}>
              {services.map(({ name, href }) => (
                <li key={name} className={footerStyles.linkItem}>
                  <Link to={href} className={footerStyles.serviceLink}>
                    <span className={footerStyles.serviceIcon} />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className={footerStyles.newsletterSection}>
            <h3 className={footerStyles.newsletterTitle}>Stay Connected</h3>
            <p className={footerStyles.newsletterDescription}>
              Subscribe for health tips, medical updates, and wellness insights delivered to your inbox.
            </p>

            <div className={footerStyles.newsletterForm}>
              {/* Mobile newsletter */}
              <div className={footerStyles.mobileNewsletterContainer}>
                <input type="email" placeholder="Enter your email" className={footerStyles.emailInput} />
                <button className={footerStyles.mobileSubscribeButton}>
                  <Send className={footerStyles.mobileButtonIcon} />
                  Subscribe
                </button>
              </div>

              {/* Desktop newsletter */}
              <div className={footerStyles.desktopNewsletterContainer}>
                <input type="email" placeholder="Enter your email" className={footerStyles.desktopEmailInput} />
                <button className={footerStyles.desktopSubscribeButton}>
                  <Send className={footerStyles.desktopButtonIcon} />
                  <span className={footerStyles.desktopButtonText}>Subscribe</span>
                </button>
              </div>

              {/* Social icons */}
              <div className={footerStyles.socialContainer}>
                {socialLinks.map(({ Icon, color, name, href }, index) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerStyles.socialLink}
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <div className={footerStyles.socialIconBackground} />
                    <Icon className={`${footerStyles.socialIcon} ${color}`} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className={footerStyles.bottomSection}>
          <p className={footerStyles.copyright}>
            © {new Date().getFullYear()} MediCare. All rights reserved.
          </p>
          <p className={footerStyles.designerText}>
            Designed with ❤️ by{" "}
            <a href="https://hexagondigitalservices.com" target="_blank" rel="noopener noreferrer" className={footerStyles.designerLink}>
              Hexagon Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
