"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Team", href: "/team" },
  { name: "Pricing", href: "/pricing" },
  { name: "VIP", href: "/vip" },
  { name: "Journal", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // On the homepage, the nav starts transparent. On other pages, it starts solid.
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClass = `navbar ${isScrolled || !isHome || mobileMenuOpen ? "scrolled" : "transparent"}`;

  return (
    <>
      <header className={navClass}>
        <div className="container nav-container">
          {/* Desktop Left Nav */}
          <nav className="desktop-nav left-nav">
            <ul className="nav-list">
              <li><Link href="/" className="nav-link">Home</Link></li>
              <li><Link href="/about" className="nav-link">About</Link></li>
              <li><Link href="/services" className="nav-link">Services</Link></li>
              <li><Link href="/gallery" className="nav-link">Gallery</Link></li>
            </ul>
          </nav>

          <Link href="/" className="logo">
            VELOURA
          </Link>

          {/* Desktop Right Nav */}
          <nav className="desktop-nav right-nav">
            <ul className="nav-list">
              <li><Link href="/team" className="nav-link">Team</Link></li>
              <li><Link href="/pricing" className="nav-link">Pricing</Link></li>
              <li><Link href="/blog" className="nav-link">Journal</Link></li>
              <li><Link href="/contact" className="nav-link">Contact</Link></li>
              <li><Link href="/book" className="nav-book-btn">Book Appointment</Link></li>
            </ul>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <div className="mobile-nav-content">
              <ul className="mobile-nav-list">
                {navLinks.map((link, i) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + (i * 0.05) }}
                  >
                    <Link 
                      href={link.href} 
                      className="mobile-nav-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mobile-footer"
              >
                <Link 
                  href="/book" 
                  className="btn-primary mobile-book-btn"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book Appointment
                </Link>
                <div className="mobile-contact mt-8">
                  <p>123 Local Avenue, Ste 100<br/>Dallas, TX 75201</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all var(--transition-speed) ease;
        }
        .navbar.transparent {
          background: transparent;
          color: #fff;
        }
        .navbar.scrolled {
          background: var(--background);
          color: var(--text-primary);
          padding: 1rem 0;
          border-bottom: 1px solid var(--border-color);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          font-family: var(--font-playfair), serif;
          font-size: 1.5rem;
          font-weight: 400;
          letter-spacing: 4px;
          text-transform: uppercase;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          width: 40%;
        }
        .right-nav {
          justify-content: flex-end;
        }
        .nav-list {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }
        
        .nav-link {
          font-family: var(--font-inter), sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 1px;
          background-color: currentColor;
          transform: scaleX(0);
          transition: transform 0.3s ease;
          transform-origin: right;
        }
        .nav-link:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .nav-book-btn {
          font-family: var(--font-inter), sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          border: 1px solid currentColor;
          padding: 0.5rem 1.25rem;
          border-radius: 4px;
          transition: all 0.3s ease;
        }
        .nav-book-btn:hover {
          background: var(--primary);
          color: var(--background);
          border-color: var(--primary);
        }
        .navbar.transparent .nav-book-btn:hover {
          background: #fff;
          color: var(--primary);
          border-color: #fff;
        }

        .mobile-toggle {
          display: none;
          color: inherit;
          background: none;
          border: none;
          cursor: pointer;
        }
        
        .mobile-nav {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: var(--background);
          z-index: 999;
          display: flex;
          align-items: center;
          padding: 0 2rem;
        }
        .mobile-nav-content {
          width: 100%;
          margin-top: 4rem;
        }
        .mobile-nav-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-bottom: 4rem;
        }
        .mobile-nav-link {
          font-family: var(--font-playfair), serif;
          font-size: 2.5rem;
          color: var(--text-primary);
        }
        .mobile-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
        }
        .mobile-book-btn {
          width: 100%;
        }
        .mobile-contact p {
          font-family: var(--font-inter), sans-serif;
          font-size: 0.85rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          line-height: 1.6;
        }

        @media (max-width: 992px) {
          .desktop-nav { display: none; }
          .logo { position: static; transform: none; }
          .mobile-toggle { 
            display: flex; 
            align-items: center;
            justify-content: center;
            z-index: 1001; 
            width: 50px;
            height: 50px;
            background-color: var(--primary);
            color: var(--background);
            border-radius: 50%;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            transition: all 0.3s ease;
          }
          .mobile-toggle:active {
            transform: scale(0.95);
          }
          /* When menu is open, make button text black on white background */
          .navbar.scrolled .mobile-toggle {
            background-color: var(--text-primary);
            color: var(--background);
          }
        }
      `}</style>
    </>
  );
}
