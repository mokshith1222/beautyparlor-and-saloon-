"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "How to Make Your Balayage Last 6 Months",
    excerpt: "The secret to low-maintenance hair color is in the home care. Here are the 3 products you actually need to keep your blonde bright.",
    date: "Aug 12, 2026",
    category: "Hair Care",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Prepping Your Skin for a Big Event",
    excerpt: "When should you book your facial? Should you try a peel? Our lead esthetician breaks down the ideal timeline for event prep.",
    date: "Jul 28, 2026",
    category: "Skin Care",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Why We Switched to Ammonia-Free Color",
    excerpt: "We made a massive change to our backbar this year. Here's why we prioritized healthier, clean color lines for our clients and staff.",
    date: "Jul 15, 2026",
    category: "Behind the Scenes",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80"
  }
];

export default function BlogPage() {
  return (
    <div className="blog-page pb-20">
      <div className="page-header section-padding bg-section">
        <div className="container text-center">
          <h1 className="editorial-title">Salon <span className="italic text-primary">Journal</span></h1>
          <p className="page-subtitle max-w-2xl mx-auto mt-4 text-muted">
            Practical advice, product recommendations, and behind-the-scenes updates from the team at Veloura Salon.
          </p>
        </div>
      </div>

      <div className="container mt-12">
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="img-container">
                <img src={post.image} alt={post.title} loading="lazy" />
                <span className="category-badge">{post.category}</span>
              </div>
              <div className="content">
                <span className="date">{post.date}</span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <Link href={`#`} className="read-more">
                  Read Article <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .blog-page {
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

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
        }

        .blog-card {
          background: var(--background);
          border: 1px solid var(--border-color);
          border-radius: 0;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          border-color: var(--primary);
        }

        .img-container {
          position: relative;
          height: 250px;
        }
        .img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .category-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--background);
          color: var(--text-primary);
          font-family: var(--font-inter), sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 0.35rem 0.75rem;
          border-radius: 4px;
        }

        .content {
          padding: 2rem;
        }
        .date {
          display: block;
          color: var(--text-muted);
          font-family: var(--font-inter), sans-serif;
          font-size: 0.85rem;
          margin-bottom: 0.75rem;
        }
        .content h2 {
          font-family: var(--font-playfair), serif;
          font-size: 1.5rem;
          margin-bottom: 1rem;
          line-height: 1.4;
        }
        .content p {
          color: var(--text-muted);
          line-height: 1.6;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }
        .read-more {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-inter), sans-serif;
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--primary);
          transition: color 0.3s ease;
        }
        .read-more:hover {
          color: var(--text-primary);
        }

        @media (max-width: 992px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
        }
        @media (max-width: 768px) {
          .blog-grid { grid-template-columns: 1fr; }
          .page-title { font-size: 2.5rem; }
          .content { padding: 1.5rem; }
        }
      `}</style>
    </div>
  );
}
