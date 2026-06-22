"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { use } from "react";

// Mock database for service details
const serviceData = {
  "hair-styling": {
    title: "Signature Hair Styling",
    caption: "Architecture & Movement",
    heroImg: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80",
    description: "Our signature styling goes beyond a standard cut. We analyze your bone structure, hair density, and lifestyle to create a shape that requires minimal daily effort while maximizing movement and volume.",
    benefits: [
      "Customized to your facial architecture",
      "Techniques designed for long-lasting shape",
      "Dry-cutting methodology for natural fall",
      "Includes a personalized blowout lesson"
    ],
    process: "We begin with a thorough dry consultation to understand your natural texture. After a double-cleanse and scalp massage, the foundation is cut wet. We then blowdry and refine the shape completely dry, ensuring perfection in its natural state.",
    pricing: "Starting at $125",
    galleryImages: [
      "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=600&q=80"
    ]
  },
  "hair-coloring": {
    title: "Dimensional Color",
    caption: "Depth & Reflection",
    heroImg: "https://images.unsplash.com/photo-1600948836101-f9ff16823439?auto=format&fit=crop&w=1600&q=80",
    description: "From seamless grey blending to rich, reflective brunettes, our dimensional color services prioritize hair health while delivering incredible, multifaceted tone.",
    benefits: [
      "Low-ammonia and ammonia-free options",
      "Bond-building technology in every formula",
      "Customized glossing for maximum shine",
      "Fade-resistant pigmentation"
    ],
    process: "Following a color consultation, your custom formulation is mixed at our color bar. After application and processing, we finish with a restorative pH-balancing treatment to lock the cuticle and secure the pigment.",
    pricing: "Starting at $185",
    galleryImages: [
      "https://images.unsplash.com/photo-1521590832167-7bfc17454f20?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?auto=format&fit=crop&w=600&q=80"
    ]
  },
  "balayage": {
    title: "Custom Balayage",
    caption: "Lived-In Luxury",
    heroImg: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1600&q=80",
    description: "The ultimate low-maintenance color. Our hand-painted balayage technique creates a soft, natural gradient that mimics the way the sun naturally lightens the hair, allowing for a seamless grow-out over 4-6 months.",
    benefits: [
      "Extremely low maintenance (requires touch-ups 2-3x a year)",
      "Softer regrowth lines",
      "Customized placement to contour the face",
      "Preserves the integrity of the root"
    ],
    process: "Lightener is meticulously hand-painted onto the surface of the hair in a sweeping motion. We then process, rinse, and apply a custom root smudge and all-over gloss to perfectly melt the tones together.",
    pricing: "Starting at $285",
    galleryImages: [
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620331317312-74b88bf40907?auto=format&fit=crop&w=600&q=80"
    ]
  },
  "bridal-beauty": {
    title: "Bridal Aesthetics",
    caption: "The Ultimate Preparation",
    heroImg: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80",
    description: "A comprehensive, months-long approach to ensuring you radiate on your wedding day. We combine clinical skin prep with trial hair and makeup sessions for an entirely stress-free experience.",
    benefits: [
      "Dedicated bridal coordinator",
      "Pre-wedding skin resurfacing schedule",
      "On-site or in-studio styling options",
      "Extensive trials included"
    ],
    process: "We begin 6 months prior with a skin and hair health audit. Month by month, we execute a tailored plan. The week of the wedding includes final glossing and facials, culminating in flawless day-of execution.",
    pricing: "Custom Quoted",
    galleryImages: [
      "https://images.unsplash.com/photo-1596813362035-3edcff0c2487?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1537249141016-b8160824b2be?auto=format&fit=crop&w=600&q=80"
    ]
  },
  "facials": {
    title: "Clinical Resurfacing Facials",
    caption: "Cellular Renewal",
    heroImg: "/images/media__1782117836909.jpg",
    description: "Bridging the gap between a spa facial and a dermatological treatment. We use medical-grade botanicals, enzymes, and micro-current technology to dramatically shift the texture and tone of your skin.",
    benefits: [
      "Immediate, visible glow without downtime",
      "Stimulates deep collagen production",
      "Clears congestion and reduces pore visibility",
      "Deeply relaxing lymphatic drainage"
    ],
    process: "After a double cleanse and skin analysis, we apply a custom exfoliant or enzyme peel. Extractions are performed if necessary, followed by targeted serums, a customized mask, and a lifting facial massage.",
    pricing: "Starting at $175",
    galleryImages: [
      "/images/media__1782117834474.jpg",
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80"
    ]
  },
  "nail-services": {
    title: "Luxury Nail Artistry",
    caption: "Detail & Polish",
    heroImg: "/images/media__1782117831632.jpg",
    description: "Our nail suite provides a hyper-hygienic, waterless manicure and pedicure experience focused entirely on the health of the nail bed and the precision of the cuticle work.",
    benefits: [
      "Medical-grade sterilization",
      "E-file cuticle work for flawless polish application",
      "Extensive curation of non-toxic, vegan polishes",
      "Strengthening builder gel options"
    ],
    process: "Cuticles are gently pushed back and refined using dry e-file techniques. Nails are shaped, buffed, and prepped. After precise polish application, we finish with a hot towel and a deeply hydrating hand or foot massage.",
    pricing: "Starting at $65",
    galleryImages: [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80"
    ]
  },
  "luxury-packages": {
    title: "The Veloura Day Retreat",
    caption: "Total Immersion",
    heroImg: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80",
    description: "For those requiring a complete reset. Spend half a day with us moving seamlessly between our clinical skincare suite, the color bar, and the nail lounge.",
    benefits: [
      "Synchronized services to respect your time",
      "Includes a curated lunch and champagne",
      "Total head-to-toe transformation",
      "A deeply restorative mental break"
    ],
    process: "Begin the morning with a 90-minute facial. Transition to the salon floor for custom color and styling. Conclude the afternoon in the nail suite. You leave entirely renewed.",
    pricing: "Starting at $550",
    galleryImages: [
      "/images/media__1782117825554.jpg",
      "/images/media__1782117829011.jpg"
    ]
  }
};

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const data = serviceData[resolvedParams.slug as keyof typeof serviceData];

  if (!data) {
    notFound();
  }

  return (
    <div className="service-detail-page bg-background">
      {/* Hero */}
      <section className="service-hero">
        <div className="hero-img-wrapper">
          <img src={data.heroImg} alt={data.title} className="w-full h-full object-cover" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container relative z-10 hero-content">
          <Link href="/services" className="back-link flex items-center gap-2 mb-8 text-background opacity-80 hover:opacity-100 transition">
            <ArrowLeft size={16} /> Back to Services
          </Link>
          <span className="editorial-caption text-background opacity-90">{data.caption}</span>
          <h1 className="editorial-title text-background text-6xl mt-4 mb-6">{data.title}</h1>
          <p className="text-background opacity-90 text-xl max-w-2xl">{data.description}</p>
        </div>
      </section>

      {/* Content Split */}
      <section className="service-details section-padding">
        <div className="container flex gap-16 wrap-mobile">
          <div className="w-1/2">
            <h3 className="editorial-title text-3xl mb-8">The <span className="italic text-primary">Benefits</span></h3>
            <ul className="benefits-list mb-12">
              {data.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-4 mb-4">
                  <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-lg text-muted">{benefit}</span>
                </li>
              ))}
            </ul>

            <h3 className="editorial-title text-3xl mb-6">The <span className="italic text-primary">Process</span></h3>
            <p className="text-muted text-lg leading-relaxed">{data.process}</p>
          </div>
          
          <div className="w-1/2">
            <div className="booking-card bg-secondary p-12 sticky top-32">
              <span className="editorial-caption">Investment</span>
              <h3 className="editorial-title text-4xl mt-2 mb-6">{data.pricing}</h3>
              <p className="text-muted mb-8">A comprehensive consultation is included with every service to ensure we meet your exact goals.</p>
              <Link href="/book" className="btn-primary w-full text-center">Book {data.title}</Link>
              <p className="text-xs text-center mt-4 text-muted uppercase tracking-wider">Requires 48hr cancellation notice</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Showcase */}
      <section className="service-gallery section-padding bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="editorial-title text-3xl">Related <span className="italic text-primary">Work</span></h2>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {data.galleryImages.map((img, i) => (
              <div key={i} className="gallery-img-wrapper h-96">
                <img src={img} alt="Service Gallery" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/gallery" className="btn-outline">View Full Portfolio</Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .service-hero {
          position: relative;
          height: 70vh;
          min-height: 600px;
          display: flex;
          align-items: flex-end;
          padding-bottom: 6rem;
        }
        .hero-img-wrapper {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,71,65,0.9) 0%, rgba(0,71,65,0.2) 100%);
        }
        .text-6xl { font-size: clamp(3rem, 6vw, 4.5rem); }
        .text-4xl { font-size: 2.5rem; }
        .text-3xl { font-size: 2rem; }
        .text-xl { font-size: 1.25rem; }
        .text-lg { font-size: 1.125rem; }
        .text-xs { font-size: 0.75rem; }
        .text-background { color: var(--background); }
        .bg-background { background: var(--background); }
        .bg-secondary { background: var(--section-bg); }
        .text-primary { color: var(--primary); }
        .text-muted { color: var(--text-muted); }
        
        .flex { display: flex; }
        .flex-shrink-0 { flex-shrink: 0; }
        .items-center { align-items: center; }
        .items-start { align-items: flex-start; }
        .justify-between { justify-content: space-between; }
        .gap-16 { gap: 4rem; }
        .gap-8 { gap: 2rem; }
        .gap-4 { gap: 1rem; }
        .gap-2 { gap: 0.5rem; }
        .w-1/2 { width: 50%; }
        .w-full { width: 100%; }
        .h-full { height: 100%; }
        .h-96 { height: 24rem; }
        .max-w-2xl { max-width: 42rem; }
        
        .mb-12 { margin-bottom: 3rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mt-12 { margin-top: 3rem; }
        .mt-4 { margin-top: 1rem; }
        .mt-2 { margin-top: 0.5rem; }
        .mt-1 { margin-top: 0.25rem; }
        .p-12 { padding: 3rem; }
        .text-center { text-align: center; }
        
        .opacity-100 { opacity: 1; }
        .opacity-90 { opacity: 0.9; }
        .opacity-80 { opacity: 0.8; }
        .transition { transition: all 0.3s ease; }
        .leading-relaxed { line-height: 1.8; }
        .tracking-wider { letter-spacing: 1px; }
        .uppercase { text-transform: uppercase; }
        .italic { font-style: italic; }
        .object-cover { object-fit: cover; }
        .sticky { position: sticky; }
        .top-32 { top: 8rem; }
        
        .grid { display: grid; }
        .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
        
        @media (max-width: 992px) {
          .wrap-mobile { flex-direction: column; }
          .w-1/2 { width: 100%; }
          .grid-cols-2 { grid-template-columns: 1fr; }
          .p-12 { padding: 2rem; }
          .sticky { position: static; }
        }
      `}</style>
    </div>
  );
}
