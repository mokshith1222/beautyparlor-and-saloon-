"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for the premium feel
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="loading-content">
            <motion.div
              className="logo-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              VELOURA
            </motion.div>
            <motion.div 
              className="loading-bar-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <motion.div
                className="loading-bar"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </motion.div>
          </div>

          <style jsx>{`
            .loading-screen {
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background-color: var(--background);
              z-index: 99999;
              display: flex;
              justify-content: center;
              align-items: center;
            }
            .loading-content {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 2rem;
            }
            .logo-text {
              font-family: var(--font-playfair), serif;
              font-size: 3rem;
              letter-spacing: 10px;
              color: var(--primary-gold);
            }
            .loading-bar-container {
              width: 200px;
              height: 2px;
              background: rgba(255, 255, 255, 0.1);
              overflow: hidden;
            }
            .loading-bar {
              height: 100%;
              background: var(--primary-gold);
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
