import React from 'react';
import UIComparison from './UIComparison';
import EvidenceNode from './EvidenceNode';

const InteractiveGroww = () => {
  return (
    <div style={{ color: 'var(--text-silver)', lineHeight: 1.8, fontSize: '1.1rem' }}>
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ color: 'var(--text-white)', fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
          1. The Core Growth Challenge
        </h2>
        <p>
          Groww has masterfully simplified the entry-level investing experience in India. However, as the platform matures, a core psychological friction remains: <strong>The Trust Deficit</strong>. New investors often hesitate not because the app is complex, but because they are unsure <em>what</em> to buy.
        </p>
      </section>

      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ color: 'var(--text-white)', fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
          2. Evidence from the Ground
        </h2>
        <p>I analyzed user sentiment across multiple channels. The friction is palpable:</p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1.5rem', 
          margin: '3rem 0' 
        }}>
          <EvidenceNode 
            author="@Investor_Navin" 
            content="The onboarding on Groww is 10/10, but then I'm just staring at a list of 5000 funds. How do I know which one is actually good for the long term?" 
            date="Feb 2024"
          />
          <EvidenceNode 
            type="playstore"
            author="Aadarsh K." 
            content="Great app, but I wish I could see what my friends or experienced investors are holding. It's hard to trust just the 'Star Ratings'." 
            date="Mar 2024"
          />
        </div>
      </section>

      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ color: 'var(--text-white)', fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
          3. UI/UX Intervention: The 'Top Investors' Module
        </h2>
        <p>
          To solve this, I proposed a system that leverages <strong>Social Proof</strong> to drive confidence. By allowing users to discover portfolios of "Top Performers" (anonymized but verified), we lower the barrier to the first transaction.
        </p>

        <h3 style={{ color: 'var(--accent-cyan)', fontSize: '1.2rem', marginTop: '2rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Interactive UI Comparison
        </h3>
        <p style={{ marginBottom: '2rem' }}>Drag the slider below to see how the standard fund list transforms into a community-driven discovery engine:</p>

        <UIComparison 
          beforeImage="/vault/groww_before.png" 
          afterImage="/vault/groww_after.png" 
          beforeLabel="Standard List View" 
          afterLabel="Enhanced Discovery"
        />
      </section>

      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ color: 'var(--text-white)', fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
          4. Why This Works
        </h2>
        <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <li><strong>Reduced Cognitive Load</strong>: Follow specialized "Strategy Templates" from proven investors.</li>
          <li><strong>Built-in Trust</strong>: Seeing a "Top Rated" badge on a portfolio creator increases safety.</li>
          <li><strong>Retention Loop</strong>: Users return to see how the "Top Portfolios" are evolving.</li>
        </ul>
      </section>

      <div style={{ 
        padding: '3rem', 
        background: 'var(--glass-bg)', 
        borderRadius: '24px', 
        border: '1px solid var(--glass-border)',
        textAlign: 'center',
        marginTop: '4rem'
      }}>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-white)', margin: 0 }}>
          This intervention moves Groww from a <strong>transactional utility</strong> to a <strong>social financial ecosystem</strong>.
        </p>
      </div>
    </div>
  );
};

export default InteractiveGroww;
