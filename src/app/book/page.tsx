"use client";

import BookingForm from "@/components/booking/BookingForm";

export default function BookPage() {
  return (
    <div className="book-page pb-20">
      <div className="page-header section-padding">
        <div className="container text-center">
          <h1 className="page-title">Reserve Your <span className="text-gold">Experience</span></h1>
          <p className="page-subtitle max-w-2xl mx-auto mt-4 text-muted">
            Select your preferred service, stylist, and time to schedule your personalized luxury beauty experience at Veloura.
          </p>
        </div>
      </div>
      
      <div className="container">
        <BookingForm />
      </div>

      <style jsx>{`
        .book-page {
          min-height: 100vh;
          padding-top: 100px; /* Offset for sticky nav */
        }
        .page-header {
          padding: 4rem 0;
        }
        .page-title {
          font-size: 3.5rem;
          margin-bottom: 1rem;
        }
        .page-subtitle {
          font-size: 1.1rem;
          line-height: 1.6;
        }
        .text-center { text-align: center; }
        .max-w-2xl { max-width: 42rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .mt-4 { margin-top: 1rem; }
        .text-muted { color: var(--text-muted); }
        .pb-20 { padding-bottom: 5rem; }

        @media (max-width: 768px) {
          .page-title { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
}
