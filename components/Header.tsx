import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LINKS } from '../constants';
import { ShoppingBag } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);
  const headerBackdrop = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);
  const headerBg = useTransform(scrollY, [0, 100], ["rgba(250, 247, 245, 0)", "rgba(250, 247, 245, 0.85)"]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      style={{ 
        opacity: headerOpacity, 
        backdropFilter: headerBackdrop,
        backgroundColor: headerBg
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled ? 'border-divider py-4' : 'border-transparent py-6'}`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-2xl font-serif font-semibold tracking-tight text-burgundy">
          zZzlim<span className="text-sm align-top">®</span>
        </a>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-dark/80">
          <a href="#problem-section" className="hover:text-burgundy transition-colors">Ursachen</a>
          <a href="#pillars-section" className="hover:text-burgundy transition-colors">Wirkung</a>
          <a href="#product-section" className="hover:text-burgundy transition-colors">Anwendung</a>
        </nav>

        <a 
          href={LINKS.SHOP}
          className="flex items-center gap-2 bg-burgundy text-white px-5 py-2.5 rounded-full text-xs font-medium tracking-wide hover:bg-burgundy/90 transition-all transform hover:scale-105"
        >
          <span>SHOP</span>
          <ShoppingBag size={14} />
        </a>
      </div>
    </motion.header>
  );
};