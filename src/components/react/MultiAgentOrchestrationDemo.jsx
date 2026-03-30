import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MultiAgentOrchestrationDemo = ({ isOpen, onClose }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { agent: "Planner 🧠", action: "Analyzing query 'Build Agentic RAG rollout plan'...", status: "done" },
    { agent: "Data Analyst 📊", action: "Retrieving metrics ($43K/mo recovered, 80% faster onboarding)...", status: "done" },
    { agent: "PM Strategist 🎯", action: "Drafting phased rollout strategy...", status: "active" },
    { agent: "Critic 🛡️", action: "Reviewing for risk & alignment...", status: "pending" },
    { agent: "Execution ⚡", action: "Generating final markdown...", status: "pending" },
  ];

  return (
    <>
      {/* Backdrop */}
      <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.8)',
              zIndex: 999
            }}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, x: '-50%' }}
            animate={{ opacity: 1, scale: 1, y: '-50%', x: '-50%' }}
            exit={{ opacity: 0, scale: 0.9, y: 50, x: '-50%' }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              width: '90%',
              maxWidth: '900px',
              height: '80vh',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              background: 'rgba(10, 10, 15, 0.98)',
              border: '1px solid rgba(0, 240, 255, 0.3)',
              borderRadius: '32px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
              willChange: 'transform, scale',
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{ 
              padding: '1.5rem 2rem', 
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-white)', margin: 0, fontWeight: 700 }}>
                  Multi-Agent <span className="gradient-text">Orchestration View</span>
                </h3>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Magentic/Dify workflow visualization</span>
              </div>
              <button 
                onClick={onClose}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Split View */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              
              {/* Left Panel: Task Ledger */}
              <div style={{ 
                flex: '0 0 350px', 
                borderRight: '1px solid rgba(255,255,255,0.05)',
                padding: '1.5rem',
                background: 'rgba(0,0,0,0.2)',
                display: 'flex', flexDirection: 'column', gap: '1rem',
                overflowY: 'auto'
              }}>
                <h4 style={{ color: 'var(--text-silver)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>Task Ledger</h4>
                
                {steps.map((step, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                    style={{
                      padding: '1rem',
                      background: step.status === 'active' ? 'rgba(0, 240, 255, 0.1)' : 'rgba(255,255,255,0.02)',
                      border: step.status === 'active' ? '1px solid var(--accent-cyan)' : '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '8px',
                      opacity: step.status === 'pending' ? 0.4 : 1
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontWeight: 600, color: step.status === 'active' ? 'var(--accent-cyan)' : 'var(--text-silver)', fontSize: '0.9rem' }}>
                        {step.agent}
                      </span>
                      {step.status === 'active' && (
                        <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }} style={{ color: 'var(--accent-cyan)' }}>
                          ●
                        </motion.span>
                      )}
                      {step.status === 'done' && <span style={{ color: '#4CAF50' }}>✓</span>}
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0, lineHeight: 1.4 }}>
                      {step.action}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Right Panel: Agent Canvas / Iframe area */}
              <div style={{ flex: 1, padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '10px' }}>
                     <span style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'rgba(187, 134, 252, 0.1)', color: 'var(--accent-purple)', borderRadius: '12px', border: '1px solid var(--accent-purple)' }}>
                        Live Demo View
                     </span>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <motion.div 
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    style={{ 
                      width: '150px', height: '150px', 
                      borderRadius: '50%', 
                      border: '2px dashed var(--accent-cyan)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 2rem',
                      background: 'radial-gradient(circle, rgba(187,134,252,0.1) 0%, transparent 70%)',
                      willChange: 'transform'
                    }}
                  >
                     <span style={{ fontSize: '3rem' }}>🧠</span>
                  </motion.div>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--text-white)' }}>Orchestration <span className="gradient-text">in Progress</span></h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '300px', margin: '0.5rem auto 0' }}>
                    In production, this area embeds the live Dify.ai/n8n multi-agent canvas or visualizes the real-time reasoning trace.
                  </p>
                  
                  {/* Simulate progress button */}
                   <button 
                    onClick={() => setActiveStep(s => (s + 1) % steps.length)}
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--text-silver)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      marginTop: '2rem',
                      cursor: 'pointer'
                    }}
                  >
                    Simulate Agent Handoff
                  </button>
                </div>
              </div>
              
            </div>
          </motion.div>
    </>
  );
};

export default MultiAgentOrchestrationDemo;
