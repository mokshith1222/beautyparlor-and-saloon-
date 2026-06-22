"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const teamMembers = [
  {
    id: "sophia",
    name: "Sophia Martinez",
    role: "Owner & Master Stylist",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80",
    bio: "Sophia has been behind the chair in Dallas since 2012. She opened Veloura to create a space that focuses on healthy, lived-in hair. When she's not at the salon, she's probably at a local coffee shop or taking advanced balayage classes.",
    specialties: ["Lived-in Color", "Dimensional Blondes", "Long Layers"]
  },
  {
    id: "emma",
    name: "Emma Wilson",
    role: "Senior Colorist",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=600&q=80",
    bio: "Emma is our resident blonde specialist. She loves the technical challenge of color corrections and making sure every client leaves with hair that looks great even months after their appointment.",
    specialties: ["Color Correction", "Platinum Blonding", "Foilayage"]
  },
  {
    id: "olivia",
    name: "Olivia Bennett",
    role: "Stylist & Extension Specialist",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    bio: "Olivia specializes in hand-tied extensions and bridal styling. She loves helping clients achieve the volume and length they've always wanted while protecting their natural hair.",
    specialties: ["Hand-tied Extensions", "Bridal Updos", "Brunette Balayage"]
  },
  {
    id: "ava",
    name: "Ava Thompson",
    role: "Lead Esthetician",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80",
    bio: "Ava takes a practical, results-oriented approach to skincare. She customizes every facial to address your specific concerns, whether it's acne, aging, or just needing a good glow.",
    specialties: ["Custom Facials", "Chemical Peels", "Dermaplaning"]
  }
];

export default function TeamPage() {
  return (
    <div className="team-page pb-20">
      <div className="page-header section-padding bg-section">
        <div className="container text-center">
          <h1 className="editorial-title">Meet Your <span className="italic text-primary">Stylists</span></h1>
          <p className="page-subtitle max-w-2xl mx-auto mt-4 text-muted">
            Our team is composed of passionate, down-to-earth professionals who love what they do and care about your experience.
          </p>
        </div>
      </div>

      <div className="container mt-12">
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <motion.div 
              key={member.id} 
              className="team-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="member-image">
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <div className="member-info">
                <h2>{member.name}</h2>
                <span className="role">{member.role}</span>
                <p className="bio">{member.bio}</p>
                
                <div className="specialties">
                  <strong>Specialties:</strong>
                  <ul>
                    {member.specialties.map((spec, i) => (
                      <li key={i}>{spec}</li>
                    ))}
                  </ul>
                </div>
                
                <Link href={`/book?stylist=${member.id}`} className="btn-outline book-btn">
                  Book with {member.name.split(' ')[0]}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .team-page {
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
        .text-muted { color: var(--text-muted); }
        .pb-20 { padding-bottom: 5rem; }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3rem;
        }

        .team-card {
          background: var(--background);
          border: 1px solid var(--border-color);
          border-radius: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .member-image {
          width: 100%;
          height: 350px;
          position: relative;
        }
        .member-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .member-info {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .member-info h2 {
          font-size: 2rem;
          margin-bottom: 0.25rem;
          font-family: var(--font-playfair), serif;
        }
        .role {
          font-family: var(--font-inter), sans-serif;
          font-size: 0.95rem;
          color: var(--primary);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 1.5rem;
          display: block;
        }
        .bio {
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }

        .specialties {
          margin-bottom: 2rem;
          background: var(--background);
          padding: 1.5rem 0;
          border-top: 1px solid var(--border-color);
          border-radius: 0;
        }
        .specialties strong {
          display: block;
          margin-bottom: 0.75rem;
          color: var(--text-primary);
          font-family: var(--font-inter), sans-serif;
        }
        .specialties ul {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .specialties li {
          color: var(--text-muted);
          font-size: 0.9rem;
          display: flex;
          align-items: center;
        }
        .specialties li::before {
          content: "•";
          color: var(--primary);
          margin-right: 0.5rem;
          font-size: 1.2rem;
        }

        .book-btn {
          width: 100%;
          text-align: center;
        }

        @media (max-width: 992px) {
          .team-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .member-image { height: 400px; }
        }
        @media (max-width: 768px) {
          .page-title { font-size: 2.5rem; }
          .member-image { height: 350px; }
        }
      `}</style>
    </div>
  );
}
