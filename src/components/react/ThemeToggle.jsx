import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const theme = document.documentElement.classList.contains('dark');
    setIsDark(theme);
  }, []);

  const toggleTheme = (e) => {
    const isNewDark = !isDark;
    
    if (!document.startViewTransition) {
      applyTheme(isNewDark);
      return;
    }

    const x = e.clientX;
    const y = e.clientY;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme(isNewDark);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'ease-in-out',
          pseudoElement: isDark 
            ? '::view-transition-old(root)' 
            : '::view-transition-new(root)',
        }
      );
    });
  };

  const applyTheme = (dark) => {
    setIsDark(dark);
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      style={{
        position: 'relative',
        width: '56px',
        height: '28px',
        borderRadius: '100px',
        background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0.2)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: '4px',
        transition: 'all 0.3s ease',
        outline: 'none'
      }}
      aria-label="Toggle theme"
    >
      <motion.div
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: isDark ? 'var(--accent-cyan)' : '#FFFFFF',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2
        }}
      >
        {isDark ? (
          <Moon size={12} color="#0a0a0f" fill="currentColor" />
        ) : (
          <Sun size={12} color="#f59e0b" fill="currentColor" />
        )}
      </motion.div>
    </button>
  );
};

export default ThemeToggle;
