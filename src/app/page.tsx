"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Plus, Star, MapPin } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="home-wrapper">
      
      {/* 1. LUXURY HERO */}
      <section className="hero-section">
        <div className="hero-bg">
          <img src="/images/hero-bg-2.jpg" alt="Luxury Spa Environment" className="hero-img" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-main-content">
            <motion.div 
              className="hero-trust-badge mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 text-primary">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <span className="font-semibold text-sm tracking-wider ml-2 uppercase">5.0 From 500+ Reviews</span>
              </div>
            </motion.div>
            
            <motion.h1 
              className="hero-title mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              A Sanctuary for <br/> <span className="italic text-background">Elevated</span> Beauty
            </motion.h1>
            
            <motion.div 
              className="hero-cta-group"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <p className="hero-subtitle mb-8 text-background opacity-90 max-w-md">
                Award-winning hair and skincare in Dallas, Texas. Where refined technique meets holistic care for a profoundly transformative experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/book" className="btn-primary hero-btn-main">Book Your Appointment</Link>
                <Link href="/services" className="btn-outline hero-btn-alt">Explore Services</Link>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            className="hero-metrics"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="metric">
              <span className="metric-number">10+</span>
              <span className="metric-label">Years Experience</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric">
              <span className="metric-number">5k+</span>
              <span className="metric-label">Clients Served</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric">
              <span className="metric-number">12</span>
              <span className="metric-label">Master Artisans</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. THE WELCOME DESK (New Image 1) */}
      <section className="welcome-section section-padding bg-secondary">
        <div className="container">
          <div className="split-screen reverse">
            <div className="split-img-wrapper">
              <img src="/images/media__1782117829011.jpg" alt="Veloura Front Desk" />
            </div>
            <div className="split-content p-12">
              <span className="editorial-caption">The Arrival</span>
              <h2 className="editorial-title text-4xl mt-4 mb-6">Leave the City <span className="italic text-primary">Behind.</span></h2>
              <p className="text-muted leading-relaxed mb-8 text-lg">
                From the moment you step through our doors, your experience is entirely curated. You are greeted with a curated beverage menu, a warm towel, and a dedicated consultation space before your service begins.
              </p>
              <Link href="/about" className="btn-link inline-flex items-center">Discover Our Story <ArrowRight size={16} className="ml-2" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE SERVICES */}
      <section className="signature-services section-padding">
        <div className="container">
          <div className="section-header text-center mb-20">
            <h2 className="editorial-title">Curated <span className="italic text-primary">Rituals</span></h2>
            <p className="editorial-subtitle mx-auto mt-6 max-w-2xl text-muted">
              Our service menu is designed as a series of rituals—each tailored to restore balance, enhance your natural architecture, and elevate your daily life.
            </p>
          </div>

          <div className="split-screen mb-24">
            <div className="split-img-wrapper">
              <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80" alt="Hair Rituals" />
            </div>
            <div className="split-content bg-secondary p-12">
              <span className="editorial-caption">01. Architecture & Tone</span>
              <h3 className="editorial-title text-4xl mt-4 mb-6">Hair Rituals</h3>
              <p className="text-muted leading-relaxed mb-8 text-lg">
                We approach hair as a sculptural element. Through precise cutting techniques and dimensional coloring, we create lived-in styles that evolve beautifully between appointments.
              </p>
              <div className="flex gap-4">
                <Link href="/services#hair" className="btn-primary">View Hair Services</Link>
                <Link href="/book" className="btn-outline">Book Hair</Link>
              </div>
            </div>
          </div>

          <div className="split-screen reverse mb-24">
            <div className="split-img-wrapper">
              <img src="/images/media__1782117836909.jpg" alt="Skin Rituals Mask" />
            </div>
            <div className="split-content bg-secondary p-12">
              <span className="editorial-caption">02. Clarity & Radiance</span>
              <h3 className="editorial-title text-4xl mt-4 mb-6">Skin Rituals</h3>
              <p className="text-muted leading-relaxed mb-8 text-lg">
                Combining clinical efficacy with profound relaxation, our facial treatments are customized to address your skin's immediate needs while promoting long-term cellular health.
              </p>
              <div className="flex gap-4">
                <Link href="/services#skin" className="btn-primary">View Skin Services</Link>
                <Link href="/book" className="btn-outline">Book Facial</Link>
              </div>
            </div>
          </div>
          
          <div className="split-screen">
            <div className="split-img-wrapper">
              <img src="/images/media__1782117831632.jpg" alt="Nail Polish Wall" />
            </div>
            <div className="split-content bg-secondary p-12">
              <span className="editorial-caption">03. Detail & Polish</span>
              <h3 className="editorial-title text-4xl mt-4 mb-6">Nail Artistry</h3>
              <p className="text-muted leading-relaxed mb-8 text-lg">
                Our grooming services utilize non-toxic, high-performance lacquers and deep hydration masks to ensure your hands and feet receive the same level of care as your hair and skin.
              </p>
              <div className="flex gap-4">
                <Link href="/services#nails" className="btn-primary">View Nail Services</Link>
                <Link href="/book" className="btn-outline">Book Manicure</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BRAND STORY */}
      <section className="brand-story bg-primary section-padding">
        <div className="container narrative-grid">
          <div className="narrative-text">
            <span className="editorial-caption" style={{color: 'var(--accent)'}}>Our Heritage</span>
            <h2 className="editorial-title text-white mt-6 mb-8 text-5xl">Quiet <br/> <span className="italic">Luxury.</span></h2>
            <p className="text-lg mb-6 text-white opacity-90 leading-relaxed">
              Founded on the belief that beauty should not be rushed or mass-produced, Veloura was conceived as an antidote to the chaotic, high-turnover salon environment.
            </p>
            <p className="mb-10 text-white opacity-70 leading-relaxed text-lg">
              Here, time slows down. The light is soft. The materials are natural. Every detail—from the weight of our linens to the scent of our oils—is intentionally curated to ground you in the present moment. We do not chase fleeting trends; we cultivate timeless, effortless beauty that belongs entirely to you.
            </p>
            <Link href="/about" className="btn-outline" style={{color: '#fff', borderColor: 'rgba(255,255,255,0.3)'}}>Read Our Full Story</Link>
          </div>
          <div className="narrative-image">
            <img src="/images/media__1782117834474.jpg" alt="Aesthetic Eye Detail" />
          </div>
        </div>
      </section>

      {/* 5. MEET OUR EXPERTS */}
      <section className="experts section-padding bg-background">
        <div className="container">
          <div className="flex justify-between items-end mb-16 wrap-mobile gap-6">
            <div className="max-w-2xl">
              <h2 className="editorial-title">The <span className="italic text-primary">Artisans</span></h2>
              <p className="text-muted mt-4 text-lg">Masters of their craft, our team is rigorously trained in advanced techniques and dedicated to your ongoing transformation.</p>
            </div>
            <div className="flex gap-4">
              <Link href="/team" className="btn-outline">View Full Roster</Link>
              <Link href="/book" className="btn-primary">Book an Expert</Link>
            </div>
          </div>

          <div className="magazine-grid">
            <div className="mag-card">
              <div className="mag-img"><img src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80" alt="Sophia M." /></div>
              <h4 className="editorial-title text-2xl mt-6 mb-1">Sophia Martinez</h4>
              <span className="editorial-caption text-xs">Founder & Master Stylist</span>
            </div>
            <div className="mag-card pt-12">
              <div className="mag-img"><img src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80" alt="Emma W." /></div>
              <h4 className="editorial-title text-2xl mt-6 mb-1">Emma Wilson</h4>
              <span className="editorial-caption text-xs">Director of Color</span>
            </div>
            <div className="mag-card">
              <div className="mag-img"><img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80" alt="Ava T." /></div>
              <h4 className="editorial-title text-2xl mt-6 mb-1">Ava Thompson</h4>
              <span className="editorial-caption text-xs">Lead Esthetician</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LUXURY EXPERIENCE BANNER */}
      <section className="luxury-experience">
        <div className="full-width-banner">
          <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=2000&q=80" alt="Relaxing environment" />
          <div className="banner-content text-center">
            <h2 className="editorial-title text-white mb-6 text-6xl">An Escape from <br/>the <span className="italic">Ordinary.</span></h2>
            <Link href="/book" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)', borderColor: '#fff' }}>Experience Veloura</Link>
          </div>
        </div>
      </section>

      {/* 7. PREMIUM PRODUCTS SHOWCASE */}
      <section className="products section-padding bg-secondary">
        <div className="container">
          <div className="text-center mb-16">
            <span className="editorial-caption">The Apothecary</span>
            <h2 className="editorial-title mt-4">Curated <span className="italic text-primary">Formulations</span></h2>
            <p className="text-muted mt-4 max-w-2xl mx-auto text-lg">We partner exclusively with brands that share our reverence for clinical efficacy and environmental stewardship. Take the salon experience home.</p>
          </div>
          
          <div className="product-grid">
            <div className="product-card bg-background p-8 text-center border-radius-4">
              <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=400&q=80" alt="Hair Care" className="mb-6 mx-auto h-48 object-cover w-full" />
              <h3 className="editorial-title text-2xl mb-2">Hair Care</h3>
              <p className="text-muted text-sm mb-6">Biodynamic formulations for scalp health and color longevity.</p>
              <button className="btn-outline w-full">Shop Oribe & Davines</button>
            </div>
            <div className="product-card bg-background p-8 text-center border-radius-4">
              <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80" alt="Skin Care" className="mb-6 mx-auto h-48 object-cover w-full" />
              <h3 className="editorial-title text-2xl mb-2">Skin Care</h3>
              <p className="text-muted text-sm mb-6">Medical-grade botanicals for deep cellular repair and hydration.</p>
              <button className="btn-outline w-full">Shop Biologique</button>
            </div>
            <div className="product-card bg-background p-8 text-center border-radius-4">
              <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80" alt="Body Care" className="mb-6 mx-auto h-48 object-cover w-full" />
              <h3 className="editorial-title text-2xl mb-2">Body Care</h3>
              <p className="text-muted text-sm mb-6">Sensorial aromatics designed to ground your daily rituals.</p>
              <button className="btn-outline w-full">Shop Aesop</button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLIENT SUCCESS / TESTIMONIALS */}
      <section className="testimonials bg-primary section-padding text-center">
        <div className="container max-w-5xl">
          <span className="editorial-caption" style={{color: 'var(--accent)'}}>Client Dialogue</span>
          <div className="testimonial-slider mt-12 mb-12">
            <h2 className="font-playfair italic text-3xl md:text-4xl leading-relaxed text-white">
              "A masterclass in subtle luxury. I came in for a color correction and left not only with the most dimensional, healthy hair I've ever had, but feeling profoundly rested and cared for. The attention to detail is unmatched in Dallas."
            </h2>
            <p className="text-white opacity-70 mt-8 tracking-wider uppercase text-sm">— E. Kensington, Client since 2021</p>
          </div>
          <Link href="/gallery" className="btn-outline" style={{color: '#fff', borderColor: 'rgba(255,255,255,0.3)'}}>View Client Transformations</Link>
        </div>
      </section>

      {/* 9. SALON ENVIRONMENT (New Image 2) */}
      <section className="environment section-padding bg-background">
        <div className="container">
          <div className="env-grid">
            <div className="env-text flex-center pr-12">
              <div className="max-w-md">
                <span className="editorial-caption">The Studio</span>
                <h2 className="editorial-title mb-6 mt-4 text-4xl">Intentional <span className="italic text-primary">Design.</span></h2>
                <p className="text-muted leading-relaxed text-lg mb-8">
                  Designed to evoke the warmth of a private residence, our studio features organic textures, diffused lighting, and private treatment suites to ensure your comfort and absolute discretion.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold mb-8">
                  <MapPin size={20} /> <span>123 Local Avenue, Arts District, Dallas</span>
                </div>
                <Link href="/contact" className="btn-primary">Get Directions</Link>
              </div>
            </div>
            <div className="env-img">
              <img src="/images/media__1782117825554.jpg" alt="Salon Interior Mirrors" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. VIP MEMBERSHIP */}
      <section className="membership section-padding bg-dark text-white">
        <div className="container flex wrap-mobile items-center gap-16">
          <div className="w-1/2">
            <span className="editorial-caption" style={{color: 'rgba(250,247,242,0.6)'}}>Exclusive Access</span>
            <h2 className="editorial-title mt-4 mb-6 text-5xl">The <span className="italic">Collective.</span></h2>
            <p className="text-white opacity-80 leading-relaxed mb-8 max-w-md text-lg">
              An invitation-only membership providing priority booking, seasonal formulation boxes, complimentary gloss treatments, and access to private after-hours events at the studio.
            </p>
            <div className="flex gap-4">
              <Link href="/vip" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)', borderColor: '#fff' }}>Explore Membership</Link>
              <Link href="/contact" className="btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>Inquire Now</Link>
            </div>
          </div>
          <div className="w-1/2 membership-img">
            <img src="https://images.unsplash.com/photo-1615397323602-181cb2876646?auto=format&fit=crop&w=800&q=80" alt="Membership Box" />
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="faq section-padding bg-secondary">
        <div className="container max-w-4xl">
          <div className="flex justify-between items-end mb-12 wrap-mobile gap-6">
            <div>
              <h2 className="editorial-title text-4xl">Common <span className="italic text-primary">Inquiries</span></h2>
            </div>
            <Link href="/contact" className="btn-link">View All Policies</Link>
          </div>
          <div className="faq-list">
            {[
              { q: "How should I prepare for a color appointment?", a: "Please arrive with dry, relatively clean hair. If you have reference photos, we welcome them as part of our initial consultation so our colorists can understand your exact vision." },
              { q: "What is your cancellation policy?", a: "We require 48 hours notice to adjust or cancel an appointment. This allows us to offer the time to guests on our waiting list. Late cancellations may incur a 50% fee." },
              { q: "Do you offer consultations prior to booking?", a: "Yes. We highly recommend a complimentary 15-minute consultation for all new color, extension, and advanced skincare clients to ensure we allocate the perfect amount of time for your transformation." }
            ].map((faq, i) => (
              <div key={i} className="faq-item" onClick={() => toggleFaq(i)}>
                <div className="faq-header">
                  <h4 className="font-playfair text-xl">{faq.q}</h4>
                  <Plus className={`transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`} />
                </div>
                <div className={`faq-body ${openFaq === i ? 'open' : ''}`}>
                  <p className="text-muted mt-4 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. APPOINTMENT CTA */}
      <section className="cta-section section-padding text-center bg-background">
        <div className="container max-w-4xl">
          <span className="editorial-caption mb-6">Begin Your Journey</span>
          <h2 className="editorial-title mb-10" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)' }}>
            Reserve Your <span className="italic text-primary">Time.</span>
          </h2>
          <p className="text-muted text-xl mb-10 max-w-2xl mx-auto">
            Our schedule opens 60 days in advance. We recommend booking ahead to secure your preferred artisan and time slot.
          </p>
          <div className="flex justify-center gap-4 wrap-mobile">
            <Link href="/book" className="btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.1rem' }}>Book Your Appointment</Link>
            <Link href="/contact" className="btn-outline" style={{ padding: '1.25rem 3rem', fontSize: '1.1rem' }}>Call Front Desk</Link>
          </div>
        </div>
      </section>

      {/* 13. INSTAGRAM SHOWCASE */}
      <section className="instagram-grid">
        <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=500&q=80" alt="IG 1" />
        <img src="https://images.unsplash.com/photo-1600948836101-f9ff16823439?auto=format&fit=crop&w=500&q=80" alt="IG 2" />
        <img src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=500&q=80" alt="IG 3" />
        <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=500&q=80" alt="IG 4" />
      </section>

      <style jsx>{`
        /* Typography Helpers */
        .font-playfair { font-family: var(--font-playfair), serif; }
        .italic { font-style: italic; }
        .text-4xl { font-size: clamp(2rem, 4vw, 2.5rem); }
        .text-5xl { font-size: clamp(2.5rem, 5vw, 3.5rem); }
        .text-6xl { font-size: clamp(3rem, 6vw, 4.5rem); }
        .text-2xl { font-size: 1.5rem; }
        .text-xl { font-size: 1.25rem; }
        .text-lg { font-size: 1.125rem; }
        .text-sm { font-size: 0.875rem; }
        .text-xs { font-size: 0.75rem; }
        .leading-relaxed { line-height: 1.8; }
        .font-semibold { font-weight: 600; }
        .tracking-wider { letter-spacing: 1px; }
        .uppercase { text-transform: uppercase; }
        
        /* Layout Helpers */
        .mb-24 { margin-bottom: 6rem; }
        .mb-20 { margin-bottom: 5rem; }
        .mb-16 { margin-bottom: 4rem; }
        .mb-12 { margin-bottom: 3rem; }
        .mb-10 { margin-bottom: 2.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-1 { margin-bottom: 0.25rem; }
        .mt-16 { margin-top: 4rem; }
        .mt-12 { margin-top: 3rem; }
        .mt-6 { margin-top: 1.5rem; }
        .mt-4 { margin-top: 1rem; }
        .pt-12 { padding-top: 3rem; }
        .p-12 { padding: 3rem; }
        .p-8 { padding: 2rem; }
        .max-w-5xl { max-width: 64rem; margin: 0 auto; }
        .max-w-4xl { max-width: 56rem; margin: 0 auto; }
        .max-w-2xl { max-width: 42rem; }
        .max-w-md { max-width: 28rem; }
        .w-1/2 { width: 50%; }
        .w-full { width: 100%; }
        .h-48 { height: 12rem; }
        .object-cover { object-fit: cover; }
        .text-white { color: #fff; }
        .text-background { color: var(--background); }
        .bg-background { background: var(--background); }
        .bg-secondary { background: var(--section-bg); }
        .bg-dark { background: #1a1a1a; }
        .text-center { text-align: center; }
        .flex { display: flex; }
        .flex-wrap { flex-wrap: wrap; }
        .flex-col { flex-direction: column; }
        .justify-between { justify-content: space-between; }
        .justify-center { justify-content: center; }
        .items-center { align-items: center; }
        .items-end { align-items: flex-end; }
        .gap-16 { gap: 4rem; }
        .gap-6 { gap: 1.5rem; }
        .gap-4 { gap: 1rem; }
        .gap-2 { gap: 0.5rem; }
        .opacity-90 { opacity: 0.9; }
        .opacity-80 { opacity: 0.8; }
        .opacity-70 { opacity: 0.7; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .border-radius-4 { border-radius: 4px; }
        .inline-flex { display: inline-flex; }
        .ml-2 { margin-left: 0.5rem; }
        
        /* 1. Hero */
        .hero-section {
          position: relative;
          height: 100vh;
          min-height: 800px;
          display: flex;
          align-items: center;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(0,71,65,0.85) 0%, rgba(0,71,65,0.4) 50%, rgba(0,0,0,0) 100%),
                      linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 15%);
        }
        .hero-content {
          color: var(--background);
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-top: 8rem;
          position: relative;
          z-index: 10;
        }
        .hero-main-content {
          max-width: 800px;
        }
        .hero-title {
          font-family: var(--font-playfair), serif;
          font-size: clamp(4rem, 8vw, 7rem);
          line-height: 1.05;
          font-weight: 400;
        }
        .hero-btn-main {
          background: var(--background);
          color: var(--primary);
          border-color: var(--background);
        }
        .hero-btn-alt {
          color: var(--background);
          border-color: rgba(250,247,242,0.4);
        }
        .hero-btn-alt:hover {
          background: rgba(250,247,242,0.1);
        }
        .hero-metrics {
          display: flex;
          background: rgba(250,247,242,0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(250,247,242,0.1);
          padding: 2rem 3rem;
          border-radius: 4px;
          gap: 3rem;
        }
        .metric {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .metric-number {
          font-family: var(--font-playfair), serif;
          font-size: 2.5rem;
          color: var(--background);
        }
        .metric-label {
          font-family: var(--font-inter), sans-serif;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: rgba(250,247,242,0.7);
        }
        .metric-divider {
          width: 1px;
          background: rgba(250,247,242,0.2);
        }

        /* 3. Services Split Screen */
        .split-screen {
          display: flex;
          align-items: stretch;
          min-height: 600px;
        }
        .split-screen.reverse {
          flex-direction: row-reverse;
        }
        .split-img-wrapper {
          width: 50%;
        }
        .split-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .split-content {
          width: 50%;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* 4. Brand Story */
        .narrative-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
        }
        .narrative-image img {
          width: 100%;
          height: 700px;
          object-fit: cover;
        }

        /* 5. Experts */
        .magazine-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .mag-img {
          height: 450px;
          overflow: hidden;
        }
        .mag-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s ease;
        }
        .mag-card:hover .mag-img img {
          transform: scale(1.03);
        }

        /* 6. Luxury Experience */
        .full-width-banner {
          position: relative;
          height: 80vh;
        }
        .full-width-banner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .banner-content {
          position: absolute;
          inset: 0;
          background: rgba(0,71,65,0.5);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        /* 7. Product Grid */
        .product-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .product-card {
          border: 1px solid var(--border-color);
        }

        /* 9. Environment */
        .env-grid {
          display: grid;
          grid-template-columns: 45% 55%;
        }
        .env-img img {
          width: 100%;
          height: 700px;
          object-fit: cover;
        }

        /* 10. Membership */
        .membership-img img {
          width: 100%;
          height: 600px;
          object-fit: cover;
        }

        /* 11. FAQ */
        .faq-item {
          border-bottom: 1px solid var(--border-color);
          padding: 2rem 0;
          cursor: pointer;
        }
        .faq-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--primary);
        }
        .faq-body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease;
        }
        .faq-body.open {
          max-height: 300px;
        }
        .rotate-45 { transform: rotate(45deg); }
        .transition-transform { transition: transform 0.3s ease; }

        /* 13. IG Grid */
        .instagram-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }
        .instagram-grid img {
          width: 100%;
          aspect-ratio: 1/1;
          object-fit: cover;
        }

        /* Mobile Adjustments */
        @media (max-width: 1024px) {
          .hero-content { flex-direction: column; align-items: flex-start; justify-content: center; gap: 4rem; padding-top: 6rem; }
          .hero-metrics { flex-wrap: wrap; width: 100%; gap: 1.5rem; padding: 1.5rem; }
          .metric-divider { display: none; }
        }
        @media (max-width: 992px) {
          .wrap-mobile { flex-direction: column; align-items: flex-start !important; }
          .split-screen, .split-screen.reverse { flex-direction: column; }
          .split-img-wrapper, .split-content { width: 100%; margin: 0; }
          .split-img-wrapper { height: 400px; }
          .split-content { padding: 3rem; }
          .narrative-grid { grid-template-columns: 1fr; gap: 3rem; }
          .narrative-image { order: -1; }
          .magazine-grid { grid-template-columns: 1fr; }
          .mag-card.pt-12 { padding-top: 0; }
          .product-grid { grid-template-columns: 1fr; }
          .w-1/2 { width: 100%; }
          .env-grid { grid-template-columns: 1fr; }
          .env-text { padding-right: 0; margin-bottom: 3rem; }
          .instagram-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}
