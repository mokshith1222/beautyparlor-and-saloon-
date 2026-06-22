"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="services-page pb-20">
      <div className="page-header section-padding bg-section">
        <div className="container text-center">
          <h1 className="editorial-title">Service <span className="italic text-primary">Menu</span></h1>
          <p className="page-subtitle max-w-2xl mx-auto mt-4 text-muted">
            From precision haircuts to advanced color correction, our services are customized to fit your hair type, lifestyle, and goals.
          </p>
        </div>
      </div>

      <div className="container mt-12">
        <div className="service-category" id="hair-styling">
          <div className="category-image">
            <img src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80" alt="Hair Styling" />
          </div>
          <div className="category-content">
            <h2 className="editorial-title">Cut & Style</h2>
            <p className="text-muted mb-6">All haircuts include a detailed consultation, a relaxing shampoo and scalp massage, and a professional blowout.</p>
            
            <ul className="service-list">
              <li>
                <div className="service-header">
                  <h3>Women's Haircut</h3>
                  <span className="price">from $75</span>
                </div>
                <p>Tailored cut for your face shape and hair texture.</p>
              </li>
              <li>
                <div className="service-header">
                  <h3>Signature Blowout</h3>
                  <span className="price">from $55</span>
                </div>
                <p>Wash, scalp massage, and a round-brush style that lasts.</p>
              </li>
              <li>
                <div className="service-header">
                  <h3>Special Event Styling / Updo</h3>
                  <span className="price">from $95</span>
                </div>
                <p>Custom styling for weddings, galas, and special occasions. (Please arrive with dry hair).</p>
              </li>
            </ul>
            <Link href="/book" className="btn-primary mt-8 inline-flex items-center">
              Book a Cut <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>

        <div className="service-category reverse" id="hair-coloring">
          <div className="category-image">
            <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80" alt="Hair Coloring" />
          </div>
          <div className="category-content">
            <h2 className="editorial-title">Color & Highlights</h2>
            <p className="text-muted mb-6">Using premium color lines to maintain hair integrity. All color services include a basic blowout. *Olaplex added automatically to all blonding services.*</p>
            
            <ul className="service-list">
              <li>
                <div className="service-header">
                  <h3>Root Retouch</h3>
                  <span className="price">from $95</span>
                </div>
                <p>Cover grays or shift your base color (up to 1.5 inches of regrowth).</p>
              </li>
              <li>
                <div className="service-header">
                  <h3>Custom Balayage</h3>
                  <span className="price">from $210</span>
                </div>
                <p>Hand-painted, lived-in color tailored to your natural fall. Includes toner and root shadow.</p>
              </li>
              <li>
                <div className="service-header">
                  <h3>Full Foil / Highlight</h3>
                  <span className="price">from $185</span>
                </div>
                <p>Traditional foiling for maximum brightness from root to end. Includes toner.</p>
              </li>
              <li>
                <div className="service-header">
                  <h3>Color Correction</h3>
                  <span className="price">$100 / hour</span>
                </div>
                <p>Major color changes or fixing uneven tones. Requires an in-person consultation prior to booking.</p>
              </li>
            </ul>
            <Link href="/book" className="btn-primary mt-8 inline-flex items-center">
              Book Color <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>

        <div className="service-category" id="facials">
          <div className="category-image">
            <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80" alt="Skin Care" />
          </div>
          <div className="category-content">
            <h2 className="editorial-title">Skin & Facials</h2>
            <p className="text-muted mb-6">Our licensed estheticians focus on clinical results in a relaxing environment using medical-grade products.</p>
            
            <ul className="service-list">
              <li>
                <div className="service-header">
                  <h3>Signature Custom Facial (60m)</h3>
                  <span className="price">$135</span>
                </div>
                <p>Double cleanse, exfoliation, extractions, custom mask, and massage.</p>
              </li>
              <li>
                <div className="service-header">
                  <h3>Dermaplaning Add-on</h3>
                  <span className="price">$45</span>
                </div>
                <p>Removes dead skin and vellus hair (peach fuzz) for flawless makeup application.</p>
              </li>
              <li>
                <div className="service-header">
                  <h3>Chemical Peel</h3>
                  <span className="price">from $150</span>
                </div>
                <p>Targeted treatments for acne, hyperpigmentation, or fine lines. Post-care kit included.</p>
              </li>
            </ul>
            <Link href="/book" className="btn-primary mt-8 inline-flex items-center">
              Book Skincare <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>

      <div className="container mt-20">
        <div className="booking-banner bg-section text-center p-12 border-radius-8">
          <h2 className="editorial-title mb-4">Not sure what to book?</h2>
          <p className="text-muted max-w-2xl mx-auto mb-8">
            Schedule a complimentary 15-minute consultation. We'll assess your hair or skin, discuss your goals, and give you an exact quote before you commit to anything.
          </p>
          <Link href="/book" className="btn-primary">Book a Consultation</Link>
        </div>
      </div>

      <style jsx>{`
        .services-page {
          min-height: 100vh;
          padding-top: 80px;
        }
        .page-header { padding: 4rem 0; }
        .page-title { font-size: clamp(3rem, 6vw, 4.5rem); margin-bottom: 1rem; font-family: var(--font-playfair), serif; }
        .page-subtitle { font-size: 1.1rem; line-height: 1.6; }
        .text-center { text-align: center; }
        .max-w-2xl { max-width: 42rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .mt-4 { margin-top: 1rem; }
        .mt-8 { margin-top: 2rem; }
        .mt-12 { margin-top: 3rem; }
        .mt-20 { margin-top: 5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .text-muted { color: var(--text-muted); }
        .pb-20 { padding-bottom: 5rem; }
        .p-12 { padding: 3rem; }
        .border-radius-8 { border-radius: 8px; }
        .inline-flex { display: inline-flex; }
        .items-center { align-items: center; }
        .ml-2 { margin-left: 0.5rem; }

        .service-category {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 6rem;
        }
        .service-category.reverse .category-image {
          order: 2;
        }
        .service-category.reverse .category-content {
          order: 1;
        }

        .category-image {
          border-radius: 8px;
          overflow: hidden;
          height: 500px;
        }
        .category-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .category-content h2 {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          margin-bottom: 1rem;
          font-family: var(--font-playfair), serif;
        }
        
        .service-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .service-list li {
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1.5rem;
        }
        .service-list li:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .service-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 0.5rem;
        }
        .service-header h3 {
          font-family: var(--font-inter), sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
        }
        .service-header .price {
          font-weight: 500;
          color: var(--primary);
        }
        .service-list p {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        @media (max-width: 992px) {
          .service-category, .service-category.reverse {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .service-category.reverse .category-image, .service-category .category-image {
            order: 1;
            height: 350px;
          }
          .service-category.reverse .category-content, .service-category .category-content {
            order: 2;
          }
        }
        @media (max-width: 768px) {
          .page-title { font-size: 2.5rem; }
          .category-content h2 { font-size: 2rem; }
          .p-12 { padding: 2rem 1.5rem; }
        }
      `}</style>
    </div>
  );
}
