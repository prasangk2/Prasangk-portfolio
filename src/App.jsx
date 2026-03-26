import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useSpring, useMotionValue } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import ImpactMetrics from './components/ImpactMetrics';
import LiveDemosGrid from './components/LiveDemosGrid';
import ArchitectureFlow from './components/ArchitectureFlow';
import AgenticRAGChat from './components/AgenticRAGChat';
import GraphRAGExplorer from './components/GraphRAGExplorer';
import MultiAgentOrchestrationDemo from './components/MultiAgentOrchestrationDemo';
import CaseStudies from './components/CaseStudies';
import VaultGrid from './components/VaultGrid';
import Process from './components/Process';
import Tools from './components/Tools';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isOrchestrationOpen, setIsOrchestrationOpen] = useState(false);
  const containerRef = useRef(null);

  // Motion Values for performant mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const followerX = useSpring(0, { stiffness: 800, damping: 50 });
  const followerY = useSpring(0, { stiffness: 800, damping: 50 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      followerX.set(e.clientX);
      followerY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, followerX, followerY]);

  return (
    <motion.div 
      ref={containerRef}
      className="app-container" 
      style={{ 
        cursor: 'none',
        backgroundColor: '#0A0A0F',
        minHeight: '100vh',
        width: '100%'
      }}
    >
      {/* Custom Cursor Elements */}
      <motion.div 
        className="custom-cursor" 
        style={{ 
          x: mouseX, 
          y: mouseY, 
          left: 0, 
          top: 0,
          translateX: '-50%',
          translateY: '-50%',
          position: 'fixed',
          zIndex: 9999
        }} 
      />
      <motion.div 
        className="cursor-follower" 
        style={{ 
          x: followerX, 
          y: followerY, 
          left: 0, 
          top: 0,
          translateX: '-50%',
          translateY: '-50%',
          position: 'fixed',
          zIndex: 9998 
        }} 
      />

      <Navbar onChatToggle={() => setIsChatOpen(true)} textColor="#FFFFFF" />
      
      <main>
        <Hero />
        <AboutMe />
        <Experience />
        <ImpactMetrics />
        <Tools />
        <Process />
        <LiveDemosGrid 
          onOpenChat={() => setIsChatOpen(true)} 
          onOpenMultiAgent={() => setIsOrchestrationOpen(true)} 
        />
        <ArchitectureFlow />
        <GraphRAGExplorer />
        <CaseStudies />
        <VaultGrid />
        <Contact />
      </main>

      <Footer />

      {/* Overlays / Modals */}
      <AnimatePresence>
        {isChatOpen && (
          <AgenticRAGChat key="chat-modal" onClose={() => setIsChatOpen(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOrchestrationOpen && (
          <MultiAgentOrchestrationDemo key="orch-modal" isOpen={isOrchestrationOpen} onClose={() => setIsOrchestrationOpen(false)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default App;
