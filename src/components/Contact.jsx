import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Calendar } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" style={{ padding: '8rem 5%', width: '100%', maxWidth: '1200px', margin: '0 auto', color: '#FFFFFF' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.03em' }}>
          Let's Connect
        </h2>
        <p style={{ fontSize: '1.1rem', color: '#A0A0A0', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
          Ready to discuss your next product idea or explore collaboration opportunities? I'd love to hear from you.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Left Column: Contact Methods */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <a href="mailto:prasangkaradiya@gmail.com" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ y: -5 }} style={{ border: '1px solid #333', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(255,255,255,0.02)', transition: 'background 0.3s' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(255,100,100,0.1)', color: '#FF6B6B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mail size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.2rem 0' }}>Email</h3>
                <p style={{ color: '#A0A0A0', margin: 0, fontSize: '0.9rem' }}>Hit me an email</p>
              </div>
            </motion.div>
          </a>

          <a href="https://wa.me/919111985385" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ y: -5 }} style={{ border: '1px solid #333', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(255,255,255,0.02)', transition: 'background 0.3s' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(37,211,102,0.1)', color: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MessageCircle size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.2rem 0' }}>WhatsApp</h3>
                <p style={{ color: '#A0A0A0', margin: 0, fontSize: '0.9rem' }}>Let's chat directly</p>
              </div>
            </motion.div>
          </a>

          <a href="#book" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ y: -5 }} style={{ border: '1px solid #333', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(255,255,255,0.02)', transition: 'background 0.3s' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(100,150,255,0.1)', color: '#6495FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Calendar size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.2rem 0' }}>Book a Call</h3>
                <p style={{ color: '#A0A0A0', margin: 0, fontSize: '0.9rem' }}>Book a 30-minute product strategy session</p>
              </div>
            </motion.div>
          </a>

        </div>

        {/* Right Column: Contact Form */}
        <div style={{ flex: '1.5 1 500px', border: '1px solid #333', borderRadius: '16px', padding: '2.5rem', background: 'rgba(255,255,255,0.02)' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }} onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Name *" required style={inputStyle} />
            <input type="email" placeholder="Email address *" required style={inputStyle} />
            <input type="text" placeholder="Website/Social (optional)" style={inputStyle} />
            <input type="text" placeholder="Subject (optional)" style={inputStyle} />
            <textarea placeholder="Your message *" required style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }} />
            <motion.button 
              whileHover={{ backgroundColor: '#fff', color: '#000' }}
              whileTap={{ scale: 0.98 }}
              style={{
                marginTop: '1rem',
                padding: '1rem',
                backgroundColor: '#1E1E1E',
                color: '#FFF',
                border: '1px solid #333',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background-color 0.3s, color 0.3s'
              }}
            >
              Send Message
            </motion.button>
          </form>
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
  color: '#FFF',
  fontSize: '0.95rem',
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border-color 0.2s',
};

export default Contact;
