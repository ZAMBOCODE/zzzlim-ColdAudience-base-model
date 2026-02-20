import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { LINKS } from '../constants';
import { ShoppingBag } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  const headerBg = useTransform(scrollY, [0, 100], ["rgba(250, 247, 245, 0)", "rgba(250, 247, 245, 0.92)"]);
  const headerBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(16px)"]);

  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        style={{
          backdropFilter: headerBlur,
          WebkitBackdropFilter: headerBlur,
          backgroundColor: headerBg
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled ? 'border-divider/50 py-3' : 'border-transparent py-5'}`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="text-2xl font-serif font-semibold tracking-tight text-burgundy">
            zZzlim<span className="text-sm align-top">®</span>
          </a>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-dark/70">
            <a href="#problem-section" className="hover:text-burgundy transition-colors duration-300">Ursachen</a>
            <a href="#pillars-section" className="hover:text-burgundy transition-colors duration-300">Wirkung</a>
            <a href="#faq-section" className="hover:text-burgundy transition-colors duration-300">FAQ</a>
          </nav>

          <a
            href={LINKS.SHOP}
            className="flex items-center gap-2 bg-burgundy text-white px-5 py-2.5 rounded-full text-xs font-medium tracking-wide hover:bg-burgundy/90 transition-all duration-300 hover:shadow-lg hover:shadow-burgundy/20"
          >
            <span>SHOP</span>
            <ShoppingBag size={14} />
          </a>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-burgundy/80 to-burgundy/40 origin-left"
        />
      </motion.header>
    </>
  );
};