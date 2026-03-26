import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Navbar = ({ onChatToggle, textColor }) => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    // Only hide if scrolling down and past the hero initial fold
    if (latest > previous && latest > 3000) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const navLinks = [
    { label: 'About', href: '#hero' },
    { label: 'Impact', href: '#impact' },
    { label: 'Skills', href: '#demos' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Projects', href: '#architecture' },
    { label: 'Contact', href: '#footer' },
  ];

  // Derive resume button background
  const resumeBtnBg = textColor;
  const resumeBtnText = typeof textColor === 'string' 
    ? (textColor.toLowerCase() === '#ffffff' ? '#000000' : '#FFFFFF') 
    : '#000000';

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{
        position: 'fixed', // Keep it sticky/fixed
        top: 0,
        left: 0,
        right: 0,
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 5%',
        zIndex: 100,
        background: 'transparent',
        // Increased blur for premium feel on sticky
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      {/* Logo */}
      <motion.div style={{ 
        fontWeight: 900, 
        fontSize: '1.3rem', 
        color: textColor,
        fontFamily: "'Outfit', sans-serif",
        letterSpacing: '-0.02em'
      }}>
        Prasang Karadiya
      </motion.div>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {navLinks.map((link) => (
          <motion.a 
            key={link.label}
            href={link.href} 
            style={{ 
              color: textColor, 
              textDecoration: 'none', 
              fontSize: '0.9rem', 
              fontWeight: 600,
              transition: 'opacity 0.3s',
            }}
            onMouseEnter={(e) => e.target.style.opacity = '0.6'}
            onMouseLeave={(e) => e.target.style.opacity = '1'}
          >
            {link.label}
          </motion.a>
        ))}
        
        {/* View Resume button */}
        <motion.a
          href="/Prasang-Karadiya-Resume_2026.pdf"
          target="_blank"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: resumeBtnBg,
            color: resumeBtnText,
            border: 'none',
            padding: '10px 24px',
            borderRadius: '50px',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
            textDecoration: 'none',
            display: 'inline-block',
            transition: 'background-color 0.2s, color 0.2s'
          }}
        >
          View Resume
        </motion.a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
