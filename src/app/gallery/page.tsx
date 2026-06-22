"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const galleryFeatures = [
  {
    id: 1,
    src: "/images/media__1782117825554.jpg",
    alt: "The Veloura Salon Interior",
    service: "Our Space",
    stylist: "The Veloura Experience",
    story: "We designed our studio to feel like a private sanctuary. Warm lighting, minimalist architecture, and organic textures create an environment where you can truly disconnect from the city outside.",
    result: "A deeply relaxing atmosphere that enhances every service.",
    reverse: false
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    alt: "Lived-in blonde balayage",
    service: "Custom Balayage & Toning",
    stylist: "Emma Wilson",
    story: "Our client arrived with harsh, brassy bands from a previous salon. We spent three hours meticulously hand-painting fine sections to create a seamless, lived-in blonde that will grow out effortlessly over the next six months.",
    result: "A low-maintenance, dimensional blonde with maximum hair integrity.",
    reverse: true
  },
  {
    id: 3,
    src: "/images/media__1782117834474.jpg",
    alt: "Close up eye aesthetic",
    service: "Lash & Brow Architecture",
    stylist: "Ava Thompson",
    story: "Focusing on the natural architecture of the face, we implemented a custom lash lift and subtle brow lamination. The goal was not to dramatically alter her features, but to elevate and awaken her natural structure.",
    result: "Effortless, structured brows and lifted lashes requiring zero daily makeup.",
    reverse: false
  },
  {
    id: 4,
    src: "/images/media__1782117836909.jpg",
    alt: "Facial Mask Application",
    service: "Clinical Resurfacing Facial",
    stylist: "Ava Thompson",
    story: "Addressing concerns of dullness and texture, we utilized a medical-grade botanical enzyme mask followed by intense hydration therapy. The clinical approach is balanced with profound relaxation.",
    result: "Immediate glass-skin radiance and deeply hydrated cellular turnover.",
    reverse: true
  },
  {
    id: 5,
    src: "/images/media__1782117831632.jpg",
    alt: "Nail Polish Wall",
    service: "Nail Artistry & Care",
    stylist: "Olivia Bennett",
    story: "Our nail services go beyond standard manicures. We focus on cuticle health, strengthening natural nails, and providing an extensive curation of non-toxic, highly pigmented polishes for the perfect finish.",
    result: "Impeccably groomed, long-lasting nails that protect your natural nail bed.",
    reverse: false
  }
];

export default function GalleryPage() {
  return (
    <div className="gallery-page pb-20">
      <div className="page-header section-padding bg-section">
        <div className="container text-center">
          <h1 className="editorial-title">The <span className="italic text-primary">Portfolio</span></h1>
          <p className="page-subtitle max-w-2xl mx-auto mt-4 text-muted">
            A curated look at our transformative work, the environment we've built, and the meticulous attention to detail that defines Veloura.
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <Link href="/book" className="btn-primary">Book Your Transformation</Link>
            <a href="#" className="instagram-link btn-outline inline-flex">
              <span className="mr-2 font-bold">IG</span> Follow us on Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="container mt-20">
        <div className="editorial-gallery">
          {galleryFeatures.map((item, index) => (
            <motion.div 
              key={item.id} 
              className={`gallery-feature ${item.reverse ? 'reverse' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="feature-img">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
              <div className="feature-content">
                <span className="service-tag">{item.service}</span>
                <h3 className="editorial-title text-3xl mt-4 mb-2">{item.alt}</h3>
                <p className="text-sm font-semibold mb-6 uppercase tracking-wider text-muted">By {item.stylist}</p>
                
                <div className="story-block mb-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-2">The Process</h4>
                  <p className="text-muted leading-relaxed">{item.story}</p>
                </div>
                
                <div className="result-block">
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-2">The Result</h4>
                  <p className="text-primary italic font-playfair text-xl">{item.result}</p>
                </div>
                
                <div className="mt-10">
                  <Link href="/book" className="btn-link inline-flex items-center">
                    Request this Service <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <section className="cta-section section-padding bg-section mt-20 text-center">
        <div className="container max-w-3xl">
          <h2 className="editorial-title mb-6">Ready for your <span className="italic text-primary">own</span> transformation?</h2>
          <p className="text-muted mb-10 leading-relaxed">
            Every service begins with a comprehensive consultation to ensure we achieve your exact goals while maintaining the absolute integrity of your hair and skin.
          </p>
          <Link href="/book" className="btn-primary">Schedule a Consultation</Link>
        </div>
      </section>

      <style jsx>{`
        .gallery-page {
          min-height: 100vh;
          padding-top: 80px;
        }
        .page-header { padding: 4rem 0 6rem 0; }
        .page-subtitle { font-size: 1.1rem; line-height: 1.6; }
        .text-center { text-align: center; }
        .max-w-2xl { max-width: 42rem; }
        .max-w-3xl { max-width: 48rem; margin: 0 auto; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .mt-4 { margin-top: 1rem; }
        .mt-8 { margin-top: 2rem; }
        .mt-10 { margin-top: 2.5rem; }
        .mt-20 { margin-top: 5rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-10 { margin-bottom: 2.5rem; }
        .text-muted { color: var(--text-muted); }
        .pb-20 { padding-bottom: 5rem; }
        .flex { display: flex; }
        .justify-center { justify-content: center; }
        .gap-4 { gap: 1rem; }
        .inline-flex { display: inline-flex; align-items: center; justify-content: center; }
        .items-center { align-items: center; }
        .ml-2 { margin-left: 0.5rem; }
        .mr-2 { margin-right: 0.5rem; }
        .font-bold { font-weight: 700; font-family: var(--font-inter), sans-serif; }
        .font-semibold { font-weight: 600; }
        .uppercase { text-transform: uppercase; }
        .tracking-wider { letter-spacing: 1px; }
        .text-sm { font-size: 0.85rem; }
        .text-xl { font-size: 1.25rem; }
        .text-3xl { font-size: clamp(2rem, 4vw, 2.5rem); }
        .leading-relaxed { line-height: 1.8; }
        .italic { font-style: italic; }
        .font-playfair { font-family: var(--font-playfair), serif; }
        .bg-section { background: var(--section-bg); }

        .editorial-gallery {
          display: flex;
          flex-direction: column;
          gap: 8rem;
        }

        .gallery-feature {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 5rem;
          align-items: center;
        }
        .gallery-feature.reverse {
          grid-template-columns: 1fr 1.2fr;
        }
        .gallery-feature.reverse .feature-img {
          order: 2;
        }
        .gallery-feature.reverse .feature-content {
          order: 1;
        }

        .feature-img {
          height: 700px;
          overflow: hidden;
        }
        .feature-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .feature-content {
          padding: 2rem 0;
        }

        .service-tag {
          display: inline-block;
          font-family: var(--font-inter), sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 1rem;
        }

        @media (max-width: 992px) {
          .gallery-feature, .gallery-feature.reverse {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .gallery-feature.reverse .feature-img, .gallery-feature .feature-img {
            order: 1;
            height: 500px;
          }
          .gallery-feature.reverse .feature-content, .gallery-feature .feature-content {
            order: 2;
            padding: 0;
          }
          .editorial-gallery { gap: 6rem; }
          .page-header .flex { flex-direction: column; width: 100%; max-width: 300px; margin-left: auto; margin-right: auto; }
        }
      `}</style>
    </div>
  );
}
