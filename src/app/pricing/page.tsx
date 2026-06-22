"use client";

import Link from "next/link";
import { Info } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="pricing-page pb-20">
      <div className="page-header section-padding bg-section">
        <div className="container text-center">
          <h1 className="editorial-title">Salon <span className="italic text-primary">Pricing</span></h1>
          <p className="page-subtitle max-w-2xl mx-auto mt-4 text-muted">
            Transparent, straightforward pricing based on the level of your stylist and the density/length of your hair.
          </p>
        </div>
      </div>

      <div className="container mt-12">
        <div className="pricing-notice mb-12 flex items-start gap-4">
          <Info size={24} className="text-primary flex-shrink-0" />
          <p className="text-sm text-muted">
            <strong>Please Note:</strong> The prices listed below are starting rates. Final pricing depends on the amount of product used and the time required for your specific hair type. Your stylist will provide an exact quote during your initial consultation before beginning any service.
          </p>
        </div>

        <div className="pricing-grid">
          {/* Haircuts */}
          <div className="pricing-category">
            <div className="category-header bg-dark">
              <h2>Haircuts & Styling</h2>
            </div>
            <ul className="price-list">
              <li>
                <div className="item-details">
                  <span className="item-name">Women's Haircut</span>
                  <span className="item-desc">Includes wash and blowout</span>
                </div>
                <span className="item-price">from $75</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Men's Haircut</span>
                  <span className="item-desc">Includes wash and style</span>
                </div>
                <span className="item-price">from $45</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Signature Blowout</span>
                  <span className="item-desc">Wash and round-brush style</span>
                </div>
                <span className="item-price">from $55</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Formal Updo</span>
                  <span className="item-desc">Special event styling</span>
                </div>
                <span className="item-price">from $95</span>
              </li>
            </ul>
          </div>

          {/* Color */}
          <div className="pricing-category">
            <div className="category-header bg-dark">
              <h2>Color Services</h2>
            </div>
            <ul className="price-list">
              <li>
                <div className="item-details">
                  <span className="item-name">Root Touch-Up</span>
                  <span className="item-desc">Up to 1.5 inches of regrowth</span>
                </div>
                <span className="item-price">from $95</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">All-Over Color</span>
                  <span className="item-desc">Single process color, roots to ends</span>
                </div>
                <span className="item-price">from $130</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Partial Highlight</span>
                  <span className="item-desc">Crown and face-framing foils</span>
                </div>
                <span className="item-price">from $145</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Full Highlight / Balayage</span>
                  <span className="item-desc">Custom dimensional color</span>
                </div>
                <span className="item-price">from $210</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Gloss / Toner Add-on</span>
                  <span className="item-desc">Refresh tone and add shine</span>
                </div>
                <span className="item-price">+$40</span>
              </li>
            </ul>
          </div>

          {/* Skincare */}
          <div className="pricing-category">
            <div className="category-header bg-dark">
              <h2>Skin Care</h2>
            </div>
            <ul className="price-list">
              <li>
                <div className="item-details">
                  <span className="item-name">Custom Facial</span>
                  <span className="item-desc">60 minutes</span>
                </div>
                <span className="item-price">$135</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Chemical Peel</span>
                  <span className="item-desc">Includes post-care kit</span>
                </div>
                <span className="item-price">from $150</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Dermaplaning Add-on</span>
                  <span className="item-desc">Vellus hair and dead skin removal</span>
                </div>
                <span className="item-price">+$45</span>
              </li>
              <li>
                <div className="item-details">
                  <span className="item-name">Brow Wax & Tint</span>
                  <span className="item-desc">Mapping, wax, and semi-permanent tint</span>
                </div>
                <span className="item-price">$45</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link href="/book" className="btn-primary">Book Your Appointment</Link>
        </div>
      </div>

      <style jsx>{`
        .pricing-page {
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
        .mt-12 { margin-top: 3rem; }
        .mb-12 { margin-bottom: 3rem; }
        .text-muted { color: var(--text-muted); }
        .pb-20 { padding-bottom: 5rem; }
        .flex { display: flex; }
        .items-start { align-items: flex-start; }
        .gap-4 { gap: 1rem; }
        .flex-shrink-0 { flex-shrink: 0; }
        .text-sm { font-size: 0.875rem; }

        .pricing-notice {
          background: var(--background);
          padding: 1.5rem;
          border-radius: 0;
          border-left: 4px solid var(--primary);
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .pricing-category {
          background: var(--background);
          border: 1px solid var(--border-color);
          border-radius: 0;
          overflow: hidden;
        }

        .category-header {
          padding: 1.5rem;
          text-align: center;
        }
        .category-header h2 {
          font-family: var(--font-playfair), serif;
          font-size: 1.5rem;
          font-weight: 400;
          margin: 0;
        }

        .price-list {
          padding: 1.5rem;
        }
        .price-list li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 0;
          border-bottom: 1px dashed var(--border-color);
        }
        .price-list li:last-child {
          border-bottom: none;
        }

        .item-details {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .item-name {
          font-weight: 600;
          font-family: var(--font-inter), sans-serif;
          color: var(--text-primary);
        }
        .item-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .item-price {
          font-weight: 600;
          color: var(--primary);
          white-space: nowrap;
          margin-left: 1rem;
        }

        @media (max-width: 992px) {
          .pricing-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .pricing-grid {
            grid-template-columns: 1fr;
          }
          .page-title { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
}
