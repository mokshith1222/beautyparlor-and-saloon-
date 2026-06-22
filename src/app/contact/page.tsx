"use client";

import { MapPin, Phone, Mail, Clock, HelpCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="contact-page pb-20">
      <div className="page-header section-padding bg-section">
        <div className="container text-center">
          <h1 className="editorial-title">Contact & <span className="italic text-primary">Location</span></h1>
          <p className="page-subtitle max-w-2xl mx-auto mt-4 text-muted">
            Have a question about a service or need help booking? We're here for you. Reach out to our front desk team during business hours.
          </p>
        </div>
      </div>

      <div className="container mt-12">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="editorial-title">Salon Details</h2>
            <p className="text-muted mb-8">Located in the Arts District with dedicated client parking available in the rear lot.</p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="icon-wrapper"><MapPin size={24} /></div>
                <div className="details">
                  <h3>Address</h3>
                  <p>123 Local Avenue, Ste 100<br/>Dallas, TX 75201</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon-wrapper"><Phone size={24} /></div>
                <div className="details">
                  <h3>Phone</h3>
                  <p>(214) 555-8472</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon-wrapper"><Mail size={24} /></div>
                <div className="details">
                  <h3>Email</h3>
                  <p>hello@velourasalon.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon-wrapper"><Clock size={24} /></div>
                <div className="details">
                  <h3>Hours of Operation</h3>
                  <p>Tuesday - Friday: 9:00 AM - 7:00 PM<br/>Saturday: 9:00 AM - 5:00 PM<br/>Sunday & Monday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="faq-section bg-section p-8 border-radius-8">
            <h2 className="flex items-center gap-2 mb-6"><HelpCircle size={28} className="text-primary" /> Frequently Asked Questions</h2>
            
            <div className="faq-item">
              <h4>What is your cancellation policy?</h4>
              <p>We require a 24-hour notice for any cancellations or rescheduling. Cancellations within 24 hours will be charged 50% of the scheduled service fee.</p>
            </div>
            
            <div className="faq-item">
              <h4>Do you accept walk-ins?</h4>
              <p>We operate primarily by appointment to ensure every client gets the dedicated time they deserve. However, you can call our front desk to check for same-day availability.</p>
            </div>
            
            <div className="faq-item">
              <h4>What if I don't know what color service to book?</h4>
              <p>No problem! Book a "Complimentary 15-Minute Consultation" online. You can come in, chat with a stylist, and we'll figure out exactly what you need.</p>
            </div>
            
            <div className="faq-item">
              <h4>Do you offer refunds?</h4>
              <p>We do not offer refunds on services. However, if you are unsatisfied with your hair, please contact us within 7 days and we will gladly adjust it at no extra cost.</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-page {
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
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .text-muted { color: var(--text-muted); }
        .pb-20 { padding-bottom: 5rem; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .gap-2 { gap: 0.5rem; }
        .p-8 { padding: 2.5rem 0; }
        .border-radius-8 { border-radius: 0; }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }

        .contact-info h2 {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          margin-bottom: 1rem;
          font-family: var(--font-playfair), serif;
        }

        .info-items {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
        }
        .icon-wrapper {
          background: var(--background);
          color: var(--primary);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .details h3 {
          font-family: var(--font-inter), sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }
        .details p {
          color: var(--text-muted);
          line-height: 1.6;
        }

        .faq-section h2 {
          font-family: var(--font-playfair), serif;
          font-size: clamp(2rem, 4vw, 2.5rem);
        }
        .faq-item {
          margin-bottom: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }
        .faq-item:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }
        .faq-item h4 {
          font-family: var(--font-inter), sans-serif;
          font-size: 1.05rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        .faq-item p {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
          .faq-section { margin-top: 1rem; }
        }
        @media (max-width: 576px) {
          .page-title { font-size: 2.5rem; }
          .p-8 { padding: 1.5rem; }
        }
      `}</style>
    </div>
  );
}
