"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer bg-dark">
      <div className="container">
        
        {/* Newsletter / CTA Top Half */}
        <div className="footer-top">
          <div className="newsletter-section">
            <h2 className="editorial-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>The Veloura Digest</h2>
            <p className="mt-4 mb-6" style={{ color: 'rgba(250, 247, 242, 0.7)', maxWidth: '400px' }}>
              Subscribe to receive exclusive insights on hair health, skincare rituals, and early access to VIP appointments.
            </p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" required />
              <button type="submit"><ArrowRight size={20} /></button>
            </form>
          </div>
          <div className="booking-cta">
            <p className="editorial-caption mb-4" style={{ color: 'rgba(250, 247, 242, 0.7)' }}>Ready to begin?</p>
            <Link href="/book" className="btn-outline" style={{ color: 'var(--dark-text)', borderColor: 'var(--border-color)' }}>
              Reserve an Appointment
            </Link>
          </div>
        </div>

        {/* Structured Links Bottom Half */}
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">VELOURA</Link>
            <p className="address mt-6">
              123 Local Avenue, Ste 100<br/>
              Dallas, Texas 75201
            </p>
            <p className="contact mt-4">
              <a href="tel:2145558472">214.555.8472</a><br/>
              <a href="mailto:concierge@velourasalon.com">concierge@velourasalon.com</a>
            </p>
          </div>

          <div className="footer-links">
            <h3 className="editorial-caption">Explore</h3>
            <ul>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/team">The Team</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/blog">Journal</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="editorial-caption">Support</h3>
            <ul>
              <li><Link href="/pricing">Pricing Details</Link></li>
              <li><Link href="/contact">Location & Hours</Link></li>
              <li><Link href="/faq">Policies & FAQ</Link></li>
            </ul>
          </div>

          <div className="footer-social">
            <h3 className="editorial-caption">Connect</h3>
            <ul>
              <li><a href="#" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer">Pinterest</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer">TikTok</a></li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Veloura Salon LLC.</p>
          <div className="legal-links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          padding-top: 6rem;
        }
        
        .footer-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-bottom: 6rem;
          border-bottom: 1px solid rgba(250, 247, 242, 0.15);
          margin-bottom: 6rem;
        }

        .newsletter-form {
          display: flex;
          border-bottom: 1px solid rgba(250, 247, 242, 0.3);
          max-width: 400px;
        }
        .newsletter-form input {
          background: transparent;
          border: none;
          color: var(--dark-text);
          font-family: var(--font-inter), sans-serif;
          font-size: 0.9rem;
          padding: 1rem 0;
          flex-grow: 1;
        }
        .newsletter-form input:focus {
          outline: none;
        }
        .newsletter-form input::placeholder {
          color: rgba(250, 247, 242, 0.5);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.75rem;
        }
        .newsletter-form button {
          color: var(--dark-text);
          padding: 0 1rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 4rem;
          margin-bottom: 6rem;
        }
        
        .logo {
          font-family: var(--font-playfair), serif;
          font-size: 1.5rem;
          font-weight: 400;
          letter-spacing: 4px;
          color: var(--dark-text);
          text-transform: uppercase;
        }

        .address, .contact {
          font-family: var(--font-inter), sans-serif;
          font-size: 0.85rem;
          line-height: 1.8;
          color: rgba(250, 247, 242, 0.7);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .contact a {
          transition: color 0.3s ease;
        }
        .contact a:hover {
          color: var(--dark-text);
        }

        .footer-links h3, .footer-social h3 {
          margin-bottom: 2rem;
          color: var(--dark-text);
        }

        .footer-links ul, .footer-social ul {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .footer-links a, .footer-social a {
          font-family: var(--font-inter), sans-serif;
          font-size: 0.85rem;
          color: rgba(250, 247, 242, 0.7);
          transition: color 0.3s ease;
        }
        .footer-links a:hover, .footer-social a:hover {
          color: var(--dark-text);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          padding: 2rem 0;
          border-top: 1px solid rgba(250, 247, 242, 0.15);
        }
        .footer-bottom p, .legal-links a {
          font-family: var(--font-inter), sans-serif;
          font-size: 0.75rem;
          color: rgba(250, 247, 242, 0.5);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .legal-links {
          display: flex;
          gap: 2rem;
        }
        .legal-links a:hover {
          color: var(--dark-text);
        }

        /* Utils */
        .mt-4 { margin-top: 1rem; }
        .mt-6 { margin-top: 1.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }

        @media (max-width: 992px) {
          .footer-top {
            flex-direction: column;
            align-items: flex-start;
            gap: 4rem;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            row-gap: 4rem;
          }
        }
        @media (max-width: 576px) {
          .footer { padding-top: 4rem; }
          .footer-top { margin-bottom: 4rem; padding-bottom: 4rem; }
          .footer-grid { grid-template-columns: 1fr; gap: 3rem; }
          .footer-bottom { flex-direction: column; gap: 1rem; text-align: center; }
          .legal-links { justify-content: center; }
        }
      `}</style>
    </footer>
  );
}
