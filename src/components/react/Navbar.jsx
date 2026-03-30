import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { CONTACT } from '../../constants';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ onChatToggle, textColor }) => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 900px)');

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
      setIsMenuOpen(false);
    } else {
      setHidden(false);
    }
  });

  const navLinks = [
    { label: 'Work', href: '/projects' },
    { label: 'Experience', href: '/experience' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' }
  ];

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: '-100%' },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '80px',
          background: isMenuOpen ? 'var(--bg-obsidian-light)' : 'rgba(var(--bg-obsidian-rgb), 0.8)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--glass-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center', // Center the child container
          zIndex: 1000,
          transition: 'background 0.3s ease, color 0.3s ease'
        }}
      >
        <div style={{
          width: '100%',
          maxWidth: '1440px',
          padding: '0 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {/* Logo */}
          <motion.a 
            href="/"
            style={{ 
              fontSize: '1.2rem', 
              fontWeight: 800, 
              color: 'var(--text-white)', 
              textDecoration: 'none',
              letterSpacing: '-0.02em',
              zIndex: 1001
            }}
            whileHover={{ opacity: 0.8 }}
          >
            Prasang Karadiya
          </motion.a>

          {/* Desktop Links */}
          {!isMobile && (
            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
              {navLinks.map((link) => (
                <motion.a 
                  key={link.label}
                  href={link.href} 
                  style={{ 
                    color: 'var(--text-silver)', 
                    textDecoration: 'none', 
                    fontSize: '0.9rem', 
                    fontWeight: 500,
                    opacity: 0.8
                  }}
                  whileHover={{ opacity: 1 }}
                >
                  {link.label}
                </motion.a>
              ))}
              
              {/* View Resume button */}
              <motion.a
                href={CONTACT.resume}
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  padding: '8px 18px',
                  borderRadius: '30px',
                  color: 'var(--text-white)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FileText size={14} />
                Resume
              </motion.a>
              <ThemeToggle />
            </div>
          )}

          {/* Mobile Hamburger Button */}
          {isMobile && (
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-white)',
                cursor: 'pointer',
                zIndex: 1001,
                padding: '8px'
              }}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </motion.button>
          )}
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobile && isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed',
              top: '80px',
              left: 0,
              right: 0,
              background: 'var(--bg-obsidian)',
              backdropFilter: 'blur(16px)',
              padding: '2.5rem 5% 4rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              zIndex: 999,
              borderBottom: '1px solid var(--glass-border)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              maxHeight: 'calc(100vh - 80px)',
              overflowY: 'auto'
            }}
          >
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  color: 'var(--text-white)',
                  textDecoration: 'none',
                  opacity: 0.9,
                  borderBottom: '1px solid var(--glass-border)',
                  paddingBottom: '0.75rem'
                }}
                whileTap={{ scale: 0.95 }}
              >
                {link.label}
              </motion.a>
            ))}
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '1.1rem' }}>Switch Theme</span>
              <ThemeToggle />
            </div>

            <motion.a
              href={CONTACT.resume}
              target="_blank"
              onClick={() => setIsMenuOpen(false)}
              style={{
                background: 'var(--accent-cyan, #00F0FF)',
                color: '#000',
                padding: '16px 24px',
                borderRadius: '12px',
                fontSize: '1.1rem',
                fontWeight: 800,
                textDecoration: 'none',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                marginTop: '1rem'
              }}
            >
              <FileText size={18} />
              View Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
