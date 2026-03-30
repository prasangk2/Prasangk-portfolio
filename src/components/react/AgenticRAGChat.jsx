import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AgenticRAGChat = ({ onClose }) => {
  const [isClassicRag, setIsClassicRag] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I am the Agentic replica of Prasang (powered by Dify). Ask me anything about his impact metrics, resume, or the 3-Layer AI Architecture.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => setInput(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate Agentic Response
    setTimeout(() => {
      const assistantMessage = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: `I've analyzed your query about "${input}". In my experience, Prasang excels at bridging the gap between advanced RAG architectures and business ROI. Would you like to see the specific impact metrics for the $43K/mo recovery project?`
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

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
              background: 'rgba(0,0,0,0.7)',
              zIndex: 999
            }}
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0, right: 0, bottom: 0,
              width: '100%',
              maxWidth: '450px',
              borderLeft: '1px solid var(--glass-border)',
              borderRadius: '24px 0 0 24px',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              background: 'rgba(10, 10, 15, 0.9)',
              backdropFilter: 'blur(8px)',
              padding: '2rem',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
              willChange: 'transform'
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--text-white)' }}>Agentic RAG Demo</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                  <span style={{ 
                    display: 'inline-block', 
                    width: '8px', 
                    height: '8px', 
                    background: 'var(--accent-cyan)', 
                    borderRadius: '50%',
                    boxShadow: '0 0 8px var(--accent-cyan)'
                  }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-silver)' }}>Dify Backend Connected</span>
                </div>
              </div>
              <button 
                onClick={onClose}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Toggle: Classic vs Agentic */}
            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px', marginBottom: '1.5rem' }}>
              <button 
                onClick={() => setIsClassicRag(true)}
                style={{ 
                  flex: 1, 
                  padding: '8px', 
                  background: isClassicRag ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: isClassicRag ? 'var(--text-white)' : 'var(--text-muted)',
                  border: 'none', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.85rem'
                }}
              >
                Classic RAG
              </button>
              <button 
                onClick={() => setIsClassicRag(false)}
                style={{ 
                  flex: 1, 
                  padding: '8px', 
                  background: !isClassicRag ? 'var(--accent-cyan)' : 'transparent',
                  color: !isClassicRag ? 'var(--bg-obsidian)' : 'var(--text-muted)',
                  fontWeight: !isClassicRag ? 'bold' : 'normal',
                  border: 'none', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.85rem'
                }}
              >
                Agentic RAG
              </button>
            </div>

            {/* Chat Messages */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingRight: '10px' }}>
              <AnimatePresence>
                {messages.map((m, index) => (
                  <motion.div 
                    key={m.id || index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                      maxWidth: '85%'
                    }}
                  >
                    <div style={{
                      background: m.role === 'user' ? 'var(--text-silver)' : 'rgba(255,255,255,0.05)',
                      color: m.role === 'user' ? 'var(--bg-obsidian)' : 'var(--text-silver)',
                      padding: '12px 16px',
                      borderRadius: m.role === 'user' ? '16px 16px 0 16px' : '16px 16px 16px 0',
                      fontSize: '0.95rem',
                      lineHeight: 1.5,
                      border: m.role !== 'user' ? '1px solid rgba(255,255,255,0.1)' : 'none'
                    }}>
                      {m.content}
                      
                      {/* Fake Citation & Confidence for AI messages to simulate Agentic RAG */}
                      {m.role !== 'user' && !isClassicRag && (
                        <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'rgba(0, 240, 255, 0.1)', color: 'var(--accent-cyan)', borderRadius: '12px', border: '1px solid var(--accent-cyan)' }}>
                            ✓ 98% Confidence
                          </span>
                          <span style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'rgba(187, 134, 252, 0.1)', color: 'var(--accent-purple)', borderRadius: '12px', border: '1px solid var(--accent-purple)' }}>
                            [📄 Read Resume]
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: 'flex-start', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }}>●</motion.span>{' '}
                  <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}>●</motion.span>{' '}
                  <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}>●</motion.span>
                </motion.div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', position: 'relative' }}>
              <input
                value={input}
                onChange={handleInputChange}
                placeholder="Ask about Prasang's impact..."
                style={{
                  width: '100%',
                  padding: '16px 48px 16px 20px',
                  borderRadius: '30px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--text-white)',
                  fontSize: '0.95rem',
                  outline: 'none',
                }}
              />
              <button 
                type="submit" 
                disabled={isLoading || !input}
                style={{
                  position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)',
                  background: 'var(--accent-cyan)', color: 'var(--bg-obsidian)',
                  border: 'none', borderRadius: '50%', width: '32px', height: '32px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: (isLoading || !input) ? 'not-allowed' : 'pointer',
                  opacity: (isLoading || !input) ? 0.5 : 1
                }}
              >
                ↑
              </button>
            </form>
          </motion.div>
    </>
  );
};

export default AgenticRAGChat;
