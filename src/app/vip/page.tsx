"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

// Removed metadata from Client Component

export default function VIPPage() {
  return (
    <div className="vip-page bg-dark min-h-screen pt-32 pb-24 text-white">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="editorial-caption text-accent">The Inner Circle</span>
          <h1 className="editorial-title text-5xl md:text-6xl mt-4 mb-6">Veloura <span className="italic">VIP</span></h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto leading-relaxed">
            An exclusive, invitation-only membership designed for our most discerning clients who require priority access, continuous maintenance, and the highest level of personalized service.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1615397323602-181cb2876646?auto=format&fit=crop&w=800&q=80" 
              alt="VIP Membership" 
              className="w-full h-auto object-cover rounded-sm"
            />
          </div>
          <div className="w-full md:w-1/2">
            <h3 className="editorial-title text-3xl mb-6">Membership <span className="italic">Privileges</span></h3>
            <ul className="flex flex-col gap-4 mb-8">
              {[
                "Priority booking & after-hours access",
                "Complimentary monthly gloss or deep conditioning",
                "Curated seasonal Oribe & Aesop product boxes",
                "Invitations to private studio events",
                "Direct line to your master stylist"
              ].map((privilege, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-accent mt-1 flex-shrink-0" />
                  <span className="text-lg opacity-90">{privilege}</span>
                </li>
              ))}
            </ul>
            <div className="bg-white text-dark p-8 rounded-sm">
              <h4 className="editorial-title text-2xl mb-2">Request an Invitation</h4>
              <p className="opacity-80 mb-6 text-sm">Membership is currently capped to ensure the highest quality of service. Please submit your inquiry to join the waitlist.</p>
              <Link href="/contact" className="btn-primary w-full text-center">Inquire Now</Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-dark { background: #1a1a1a; }
        .text-white { color: #fff; }
        .text-dark { color: #1a1a1a; }
        .text-accent { color: var(--accent); }
        .pt-32 { padding-top: 8rem; }
        .pb-24 { padding-bottom: 6rem; }
        .min-h-screen { min-height: 100vh; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .mb-16 { margin-bottom: 4rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mt-4 { margin-top: 1rem; }
        .mt-1 { margin-top: 0.25rem; }
        .p-8 { padding: 2rem; }
        .gap-12 { gap: 3rem; }
        .gap-4 { gap: 1rem; }
        .gap-3 { gap: 0.75rem; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .items-center { align-items: center; }
        .items-start { align-items: flex-start; }
        .flex-shrink-0 { flex-shrink: 0; }
        .text-center { text-align: center; }
        .text-5xl { font-size: 3rem; }
        .text-3xl { font-size: 2rem; }
        .text-2xl { font-size: 1.5rem; }
        .text-lg { font-size: 1.125rem; }
        .text-sm { font-size: 0.875rem; }
        .opacity-90 { opacity: 0.9; }
        .opacity-80 { opacity: 0.8; }
        .leading-relaxed { line-height: 1.8; }
        .w-full { width: 100%; }
        .h-auto { height: auto; }
        .object-cover { object-fit: cover; }
        .rounded-sm { border-radius: 4px; }
        
        @media (min-width: 768px) {
          .md\\:flex-row { flex-direction: row; }
          .md\\:w-1\\/2 { width: 50%; }
          .md\\:text-6xl { font-size: 4rem; }
        }
      `}</style>
    </div>
  );
}
