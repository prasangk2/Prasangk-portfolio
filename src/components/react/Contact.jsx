import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageCircle, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { CONTACT } from '../../constants';

const Contact = () => {
  const isMobile = useMediaQuery('(max-width: 900px)');
  
  // Form States: 'idle', 'loading', 'success', 'error'
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    // botcheck must be empty (honeypot)
    if (data.botcheck) {
      setStatus('idle');
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          ...data
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Contact error:', error);
      setStatus('error');
      setErrorMessage(error.message || 'Failed to send message.');
    }
  };

  const sectionPadding = isMobile ? '4rem 5%' : '8rem 5%';

  return (
    <section id="contact" style={{ padding: sectionPadding, width: '100%', maxWidth: '1200px', margin: '0 auto', color: 'var(--text-silver)' }}>
      <div style={{ textAlign: 'center', marginBottom: isMobile ? '2.5rem' : '4rem' }}>
        <h2 style={{ fontSize: isMobile ? '2.5rem' : '3.5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.03em' }}>
          Let's Connect
        </h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
          Ready to discuss your next product idea or explore collaboration opportunities? I'd love to hear from you.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Left Column: Contact Methods */}
        <div style={{ flex: '1 1 400px', width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <a href={`mailto:${CONTACT.email}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ y: -5, background: 'var(--glass-bg-hover)' }} style={{ border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'var(--glass-bg)', transition: 'background 0.3s' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(255,100,100,0.1)', color: '#FF6B6B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mail size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.2rem 0' }}>Email</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem' }}>{CONTACT.email}</p>
              </div>
            </motion.div>
          </a>

          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ y: -5, background: 'var(--glass-bg-hover)' }} style={{ border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'var(--glass-bg)', transition: 'background 0.3s' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(37,211,102,0.1)', color: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MessageCircle size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.2rem 0' }}>WhatsApp</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem' }}>Let's chat directly</p>
              </div>
            </motion.div>
          </a>

          <a href={CONTACT.calendly} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ y: -5, background: 'var(--glass-bg-hover)' }} style={{ border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'var(--glass-bg)', transition: 'background 0.3s' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(100,150,255,0.1)', color: '#6495FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Calendar size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.2rem 0' }}>Book a Call</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem' }}>Pick a 30-minute slot that works for you.</p>
              </div>
            </motion.div>
          </a>

        </div>

        {/* Right Column: Contact Form */}
        <div style={{ flex: '1.5 1 500px', width: '100%', border: '1px solid var(--glass-border)', borderRadius: '16px', padding: isMobile ? '1.5rem' : '2.5rem', background: 'var(--glass-bg)', minHeight: '400px', display: 'flex', alignItems: 'center' }}>
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', width: '100%', padding: '2rem 0' }}
              >
                <div style={{ color: '#25D366', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                  <CheckCircle2 size={64} />
                </div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-white)' }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>
                  Thank you for reaching out. Your message has been received, and I'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', width: '100%' }} 
                onSubmit={handleSubmit}
              >
                {/* Honeypot */}
                <input type="checkbox" name="botcheck" style={{ display: 'none' }} />
                
                <input type="text" name="name" placeholder="Name *" required style={{ ...inputStyle, backgroundColor: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-white)' }} />
                <input type="email" name="email" placeholder="Email address *" required style={{ ...inputStyle, backgroundColor: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-white)' }} />
                <input type="text" name="website" placeholder="Website/Social (optional)" style={{ ...inputStyle, backgroundColor: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-white)' }} />
                <input type="text" name="subject" placeholder="Subject (optional)" style={{ ...inputStyle, backgroundColor: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-white)' }} />
                <textarea name="message" placeholder="Your message *" required style={{ ...inputStyle, minHeight: '120px', resize: 'vertical', backgroundColor: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-white)' }} />
                
                {status === 'error' && (
                  <div style={{ color: '#FF6B6B', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertCircle size={16} />
                    <span>{errorMessage}. Please email directly at {CONTACT.email}</span>
                  </div>
                )}

                <motion.button 
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={status === 'loading' ? {} : { backgroundColor: 'var(--accent-cyan)', color: '#000' }}
                  whileTap={status === 'loading' ? {} : { scale: 0.98 }}
                  style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    backgroundColor: status === 'loading' ? 'var(--input-border)' : 'var(--text-white)',
                    color: status === 'loading' ? 'var(--text-muted)' : 'var(--bg-obsidian)',
                    border: '1px solid var(--input-border)',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                    transition: 'background-color 0.3s, color 0.3s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const inputStyle = {
  width: '100%',
  padding: '1rem 1.2rem',
  backgroundColor: 'rgba(255,255,255,0.03)',
  border: '1px solid #333',
  borderRadius: '8px',
  color: 'var(--text-white)',
  fontSize: '0.95rem',
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border-color 0.2s',
};

export default Contact;
