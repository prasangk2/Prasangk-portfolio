import React from 'react';

const InteractiveNetflix = () => {
  return (
    <div style={{ color: 'var(--text-silver)', lineHeight: 1.8, fontSize: '1.1rem' }}>
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ color: 'var(--text-white)', fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
          1. The OTT Bottleneck
        </h2>
        <p>
          Unlike Prime Video (Amazon) or Disney+ (Disney), Netflix lacks a primary physical revenue engine or a massive ecosystem. This prevents them from offering the aggressive loss-leader pricing that competitors use to hook subscribers.
        </p>
        
        <div style={{ 
          background: 'rgba(239, 68, 68, 0.1)', 
          border: '1px solid rgba(239, 68, 68, 0.2)', 
          padding: '1.5rem', 
          borderRadius: '16px', 
          marginTop: '2rem' 
        }}>
          <strong>The Danger:</strong> OTT-only revenue makes Netflix vulnerable to pure price-based competition and churn.
        </div>
      </section>

      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ color: 'var(--text-white)', fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
          2. Physical Touchpoints: Netflix Theatres
        </h2>
        <p>I proposed a shift into the physical world. Netflix Theatres wouldn't just be about movies; they would be "Experience Hubs" designed around Netflix’s IP.</p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '1.5rem', 
          margin: '3rem 0' 
        }}>
          <div style={{ 
            padding: '2rem', 
            background: 'var(--glass-bg)', 
            border: '1px solid var(--glass-border)', 
            borderRadius: '24px' 
          }}>
            <h4 style={{ color: 'var(--accent-cyan)', marginBottom: '1rem' }}>Exclusive Screeenings</h4>
            <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Early access to series finales and originals for 'Premium' subscribers.</p>
          </div>
          <div style={{ 
            padding: '2rem', 
            background: 'var(--glass-bg)', 
            border: '1px solid var(--glass-border)', 
            borderRadius: '24px' 
          }}>
            <h4 style={{ color: 'var(--accent-cyan)', marginBottom: '1rem' }}>Community Hubs</h4>
            <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Watch parties and live events that build deep brand loyalty.</p>
          </div>
          <div style={{ 
            padding: '2rem', 
            background: 'var(--glass-bg)', 
            border: '1px solid var(--glass-border)', 
            borderRadius: '24px' 
          }}>
            <h4 style={{ color: 'var(--accent-cyan)', marginBottom: '1rem' }}>Data Synergy</h4>
            <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Using watch habits to curate physical screenings in specific cities.</p>
          </div>
        </div>
      </section>

      <div style={{ 
        padding: '3rem', 
        background: 'rgba(0, 112, 243, 0.1)', 
        borderRadius: '24px', 
        border: '1px solid rgba(0, 112, 243, 0.2)',
        textAlign: 'center',
        marginTop: '4rem'
      }}>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-white)', margin: 0 }}>
          Netflix Theatres transforms the brand from an <strong>app on a screen</strong> to a <strong>physical communal standard</strong> for cinematic entertainment.
        </p>
      </div>
    </div>
  );
};

export default InteractiveNetflix;
