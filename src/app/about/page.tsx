"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="about-page pb-20">
      <div className="page-header section-padding bg-section">
        <div className="container text-center">
          <h1 className="editorial-title">Welcome to <span className="italic text-primary">Veloura</span></h1>
          <p className="page-subtitle max-w-2xl mx-auto mt-4 text-muted">
            We are a locally owned salon in Dallas dedicated to providing exceptional hair care in a welcoming, unpretentious environment.
          </p>
        </div>
      </div>

      <div className="container mt-12">
        <div className="about-grid">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80" alt="Salon Front Desk" />
          </div>
          
          <div className="about-content">
            <h2 className="editorial-title">Our <span className="italic text-primary">Story</span></h2>
            <p>
              Veloura Salon was opened in 2018 with a simple goal: to create a space where clients and stylists alike feel at home. After working in the Dallas beauty industry for over a decade, our founder saw a need for a salon that balanced high-end techniques with a warm, down-to-earth atmosphere.
            </p>
            <p>
              We believe that getting your hair done shouldn't feel intimidating. From the moment you walk in, you'll be greeted with a smile, offered a beverage, and treated to a thorough consultation so we understand exactly what you're looking for.
            </p>
            
            <div className="core-values mt-8">
              <h3>What We Stand For</h3>
              <ul className="mt-4">
                <li>
                  <CheckCircle size={20} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <strong>Continuing Education</strong>
                    <p className="text-sm text-muted">Our stylists regularly attend workshops to stay updated on the latest color and cutting trends.</p>
                  </div>
                </li>
                <li>
                  <CheckCircle size={20} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <strong>Transparent Pricing</strong>
                    <p className="text-sm text-muted">We quote your final price during the consultation. No surprise fees at checkout.</p>
                  </div>
                </li>
                <li>
                  <CheckCircle size={20} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <strong>Quality Products</strong>
                    <p className="text-sm text-muted">We exclusively use premium, cruelty-free color lines that protect the integrity of your hair.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <Link href="/team" className="btn-primary mt-8 inline-flex items-center">
              Meet Our Team <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-page {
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
        .text-muted { color: var(--text-muted); }
        .pb-20 { padding-bottom: 5rem; }
        .inline-flex { display: inline-flex; }
        .items-center { align-items: center; }
        .flex-shrink-0 { flex-shrink: 0; }
        .ml-2 { margin-left: 0.5rem; }
        .mt-1 { margin-top: 0.25rem; }
        .text-sm { font-size: 0.875rem; }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
          align-items: center;
        }

        .about-image {
          border-radius: 8px;
          overflow: hidden;
          height: 600px;
        }
        .about-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .about-content h2 {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          margin-bottom: 1.5rem;
          font-family: var(--font-playfair), serif;
        }
        .about-content p {
          color: var(--text-muted);
          font-size: 1rem;
          line-height: 1.8;
          margin-bottom: 1.25rem;
        }

        .core-values h3 {
          font-size: 1.2rem;
          font-family: var(--font-inter), sans-serif;
          font-weight: 600;
        }
        .core-values ul {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .core-values li {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }
        .core-values strong {
          display: block;
          margin-bottom: 0.25rem;
          color: var(--text-primary);
        }

        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .about-image {
            height: 400px;
            order: 2;
          }
          .about-content {
            order: 1;
          }
        }
        @media (max-width: 768px) {
          .page-title { font-size: 2.5rem; }
          .about-content h2 { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
}
