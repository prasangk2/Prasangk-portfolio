import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { CONTACT, SOCIAL } from '../../constants';

const Footer = () => {
  return (
    <footer id="footer" style={{ 
      padding: '8rem 5% 4rem 5%', 
      textAlign: 'center', 
      color: 'var(--text-silver)',
      borderTop: '1px solid var(--footer-border)',
      background: 'var(--footer-bg)'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <h2 style={{ 
          fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
          fontWeight: 800, 
          letterSpacing: '-0.03em',
          lineHeight: 1.2,
          marginBottom: '1rem' 
        }}>
          🎉 Congratulations. Your search for the right PM ends here.
        </h2>
        
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'var(--text-muted)', 
          marginBottom: '3rem' 
        }}>
          ⏳ The time is ticking. Let's stop searching and start building.
        </p>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '1rem', 
          marginBottom: '4rem',
          flexWrap: 'wrap'
        }}>
          {/* LinkedIn Inline SVG */}
          <SocialButton 
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            } 
            href={SOCIAL.linkedin} 
          />
          
          {/* GitHub Inline SVG */}
          <SocialButton 
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            } 
            href={SOCIAL.github} 
          />
          
          <SocialButton 
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.54 12a6.8 6.8 0 11-6.77-6.82A6.77 6.77 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42s-3.38-2.88-3.38-6.42 1.51-6.42 3.38-6.42 3.38 2.88 3.38 6.42zM24 12c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75 1.19 2.58 1.19 5.75z"></path>
              </svg>
            } 
            href={SOCIAL.medium} 
          />
          
          <motion.a 
            href={CONTACT.resume} 
            target="_blank"
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.8rem 1.5rem', 
              borderRadius: '50px', 
              border: '1px solid var(--glass-border)', 
              background: 'var(--text-white)', 
              color: 'var(--bg-obsidian)', 
              textDecoration: 'none', 
              fontWeight: 600,
              fontSize: '0.95rem'
            }}
          >
            <FileText size={18} /> Resume
          </motion.a>
        </div>

        <div style={{ 
          borderTop: '1px solid var(--footer-border)', 
          paddingTop: '2rem', 
          fontSize: '0.85rem', 
          color: 'var(--text-muted)' 
        }}>
          © 2026 Prasang Karadiya. Powered by Astro 6, React, Framer Motion, custom RAG and lots of tea. ☕
        </div>
      </div>
    </footer>
  );
};

const SocialButton = ({ icon, href }) => (
  <motion.a
    href={href}
    target="_blank"
    whileHover={{ y: -3, backgroundColor: 'rgba(255,255,255,0.1)' }}
    whileTap={{ scale: 0.95 }}
    style={{
      width: '50px',
      height: '50px',
      borderRadius: '12px',
      border: '1px solid var(--glass-border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-silver)',
      textDecoration: 'none',
      transition: 'background-color 0.2s'
    }}
  >
    {icon}
  </motion.a>
);

export default Footer;
