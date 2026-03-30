import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { ArrowUpRight, ExternalLink, ChevronRight, ChevronLeft } from 'lucide-react';

/* ── Core Skills Data ── */
const coreSkills = [
  {
    title: "Product Strategy",
    skills: ["Product Vision & Roadmap", "Go-to-Market Strategy", "Competitive Analysis", "OKRs & KPIs", "Stakeholder Management"]
  },
  {
    title: "AI / ML Product",
    skills: ["LLM Integration", "RAG Architecture", "Prompt Engineering", "Agentic Workflows", "Model Evaluation"]
  },
  {
    title: "User & Growth",
    skills: ["User Research", "A/B Testing", "Funnel Optimization", "Jobs-to-be-Done", "Retention Strategy"]
  },
  {
    title: "Data & Analytics",
    skills: ["SQL & Python", "Tableau / Power BI", "Product Analytics", "Cohort Analysis", "Experimentation"]
  },
  {
    title: "Engineering",
    skills: ["React / Next.js", "REST & GraphQL APIs", "CI/CD Pipelines", "System Design", "Agile / Scrum"]
  },
  {
    title: "Leadership",
    skills: ["Cross-functional Teams", "Sprint Planning", "Stakeholder Alignment", "Mentorship", "Risk Mitigation"]
  }
];

/* ── Tech Stack Data ── */
const techCategories = [
  {
    title: "AI & Advanced Tech",
    items: ["OpenAI", "Anthropic", "Gemini", "LangChain", "LangSmith", "LlamaIndex", "Pinecone", "Vellum AI", "Cursor", "Antigravity", "Claude Code"]
  },
  {
    title: "Analytics & Data Science",
    items: ["Mixpanel", "Amplitude", "Google Analytics", "PostHog", "CleverTap", "Bloomreach", "Hotjar", "PostgreSQL", "MongoDB", "Python", "SQL"]
  },
  {
    title: "Growth & Automation",
    items: ["Shopify", "Stripe", "PayPal", "Klarna", "Razorpay", "Adyen", "Klaviyo", "Gorgias", "Make.com", "Zapier", "n8n", "Pabbly Connect", "Gumloop"]
  },
  {
    title: "Product & Infrastructure",
    items: ["Figma", "Notion", "Miro", "Jira", "Linear", "Loom", "ClickUp", "Maze", "Dovetail", "Productboard", "Webflow", "Next.js", "Vercel", "Render", "Railway", "Supabase", "Postman", "Storybook", "Replit"]
  }
];

/* ── Logo Data for Marquee ── */
const rollingTools1 = [
  { name: "OpenAI", logo: "https://api.iconify.design/logos:openai-icon.svg" },
  { name: "Anthropic", logo: "https://api.iconify.design/logos:anthropic-icon.svg" },
  { name: "Gemini", logo: "https://api.iconify.design/logos:google-gemini.svg" },
  { name: "Hugging Face", logo: "https://api.iconify.design/simple-icons:huggingface.svg?color=FFD21E" },
  { name: "LangChain", logo: "https://cdn.simpleicons.org/langchain/1C3C3C" },
  { name: "LangSmith", logo: "https://api.iconify.design/lucide:activity.svg?color=FF9800" },
  { name: "LlamaIndex", logo: "https://api.iconify.design/mdi:brain.svg?color=E91E63" },
  { name: "Pinecone", logo: "https://api.iconify.design/logos:pinecone.svg" },
  { name: "Vellum AI", logo: "https://api.iconify.design/lucide:sparkles.svg?color=BB86FC" },
  { name: "Cursor", logo: "https://cdn.simpleicons.org/cursor/FFFFFF" },
  { name: "Antigravity", logo: "https://api.iconify.design/mdi:box-arrow-up.svg?color=00F0FF" },
  { name: "Claude Code", logo: "https://api.iconify.design/logos:anthropic-icon.svg" },
  { name: "Google Stitch", logo: "https://api.iconify.design/logos:google-icon.svg" },
  { name: "Bolt.new", logo: "https://cdn.simpleicons.org/stackblitz/1389FD" },
  { name: "Lindy.ai", logo: "https://api.iconify.design/lucide:bot.svg?color=00F0FF" },
  { name: "Lovable.dev", logo: "https://api.iconify.design/lucide:heart.svg?color=FF4081" },
  { name: "PyTorch", logo: "https://api.iconify.design/logos:pytorch-icon.svg" },
];

const rollingTools2 = [
  { name: "Mixpanel", logo: "https://cdn.simpleicons.org/mixpanel/6673FF" },
  { name: "Amplitude", logo: "https://api.iconify.design/logos:amplitude-icon.svg" },
  { name: "Google Analytics", logo: "https://api.iconify.design/logos:google-analytics.svg" },
  { name: "PostHog", logo: "https://cdn.simpleicons.org/posthog/F9BD10" },
  { name: "CleverTap", logo: "https://api.iconify.design/lucide:users.svg?color=FF5722" },
  { name: "Bloomreach", logo: "https://api.iconify.design/lucide:line-chart.svg?color=4CAF50" },
  { name: "Hotjar", logo: "https://api.iconify.design/logos:hotjar-icon.svg" },
  { name: "PostgreSQL", logo: "https://api.iconify.design/logos:postgresql.svg" },
  { name: "MongoDB", logo: "https://api.iconify.design/logos:mongodb-icon.svg" },
  { name: "MySQL", logo: "https://api.iconify.design/logos:mysql-icon.svg" },
  { name: "Python", logo: "https://api.iconify.design/logos:python.svg" },
];

const rollingTools3 = [
  { name: "Shopify", logo: "https://cdn.simpleicons.org/shopify/96BF48" },
  { name: "Stripe", logo: "https://api.iconify.design/logos:stripe.svg" },
  { name: "PayPal", logo: "https://api.iconify.design/logos:paypal.svg" },
  { name: "Klarna", logo: "https://cdn.simpleicons.org/klarna/FFB3C7" },
  { name: "Razorpay", logo: "https://cdn.simpleicons.org/razorpay/008CFF" },
  { name: "Adyen", logo: "https://cdn.simpleicons.org/adyen/00FF66" },
  { name: "Klaviyo", logo: "https://upload.wikimedia.org/wikipedia/commons/2/23/Klaviyo-primary-logo-charcoal.svg" },
  { name: "Gorgias", logo: "https://api.iconify.design/lucide:headset.svg?color=5A2CDE" },
  { name: "Make.com", logo: "https://api.iconify.design/simple-icons:make.svg?color=6D6E71" },
  { name: "Zapier", logo: "https://api.iconify.design/logos:zapier-icon.svg" },
  { name: "n8n", logo: "https://api.iconify.design/simple-icons:n8n.svg?color=FF6C37" },
  { name: "Pabbly Connect", logo: "https://api.iconify.design/lucide:workflow.svg?color=6200EA" },
  { name: "Gumloop", logo: "https://api.iconify.design/lucide:repeat.svg?color=00E676" },
];

const rollingTools4 = [
  { name: "Figma", logo: "https://api.iconify.design/logos:figma.svg" },
  { name: "Notion", logo: "https://api.iconify.design/logos:notion-icon.svg" },
  { name: "Jira", logo: "https://api.iconify.design/logos:jira.svg" },
  { name: "Linear", logo: "https://api.iconify.design/logos:linear-icon.svg" },
  { name: "Miro", logo: "https://api.iconify.design/logos:miro.svg" },
  { name: "Loom", logo: "https://api.iconify.design/logos:loom-icon.svg" },
  { name: "ClickUp", logo: "https://cdn.simpleicons.org/clickup/7B68EE" },
  { name: "Maze", logo: "https://cdn.simpleicons.org/maze/13111A" },
  { name: "Dovetail", logo: "https://cdn.simpleicons.org/dovetail/0C1D2A" },
  { name: "Productboard", logo: "https://api.iconify.design/lucide:layout-dashboard.svg?color=00B4FF" },
  { name: "Webflow", logo: "https://api.iconify.design/logos:webflow.svg" },
  { name: "Next.js", logo: "https://api.iconify.design/logos:nextjs-icon.svg" },
  { name: "Vercel", logo: "https://api.iconify.design/logos:vercel-icon.svg" },
  { name: "Render", logo: "https://cdn.simpleicons.org/render/000000" },
  { name: "Railway", logo: "https://cdn.simpleicons.org/railway/FFFFFF" },
  { name: "Supabase", logo: "https://api.iconify.design/logos:supabase-icon.svg" },
  { name: "Postman", logo: "https://api.iconify.design/logos:postman-icon.svg" },
  { name: "Storybook", logo: "https://api.iconify.design/logos:storybook-icon.svg" },
  { name: "Replit", logo: "https://api.iconify.design/logos:replit-icon.svg" },
];

/* ── Pill tag component ── */
const Pill = ({ text }) => (
  <span style={{
    display: 'inline-block',
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '0.82rem',
    fontWeight: 500,
    color: 'var(--text-silver)',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    whiteSpace: 'nowrap'
  }}>
    {text}
  </span>
);

/* ── Marquee Row component (Refactored to Pure Inline Style with Framer Motion) ── */
const MarqueeRow = ({ items, direction = 'ltr', speed = 40 }) => {
  const isLTR = direction === 'ltr';
  // Triple the items to ensure seamless loop
  const duplicatedItems = [...items, ...items];
  
  return (
    <div style={{ 
      padding: '1rem 0', 
      overflow: 'hidden', 
      width: '100%', 
      position: 'relative',
      maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
      WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
    }}>
      <motion.div 
        animate={{ x: isLTR ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ 
          repeat: Infinity, 
          duration: parseFloat(speed), 
          ease: "linear" 
        }}
        style={{ 
          display: 'flex', 
          gap: '20px', 
          width: 'max-content' 
        }}
      >
        {duplicatedItems.map((item, idx) => (
          <motion.div 
            key={idx} 
            whileHover={{ y: -8, borderColor: 'var(--accent-cyan)', background: 'var(--glass-bg-hover)' }}
            style={{ 
              flexShrink: 0, 
              width: '150px',
              height: '140px',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              <img 
                src={item.logo} 
                alt={item.name}
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'contain'
                }}
                onError={(e) => { 
                  e.target.style.display='none'; 
                  e.target.parentElement.innerHTML = `<div style="font-size: 24px; font-weight: 700; color: #666;">${item.name[0]}</div>`;
                }}
              />
            </div>
            <span style={{ 
              fontSize: '0.8rem', 
              fontWeight: 800, 
              color: 'var(--text-muted)',
              textAlign: 'center',
              maxWidth: '120px',
              letterSpacing: '0.02em'
            }}>
              {item.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

const Tools = () => {
  const isMobile = useMediaQuery('(max-width: 900px)');
  return (
    <section id="tools" style={{ padding: isMobile ? '4rem 5%' : '8rem 5%', background: 'transparent', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* ── Section Header ── */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '3.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
            Core Skills <span className="gradient-text">+ Tech Stack</span>
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            A fusion of product leadership, AI architecture, and the comprehensive technical toolkit I've built through hands-on experience.
          </p>
        </div>

        {/* ── Core Skills Grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.25rem',
          marginBottom: '6rem'
        }}>
          {coreSkills.map((group) => (
            <motion.div
              key={group.title}
              whileHover={{ y: -4, borderColor: 'var(--accent-cyan)' }}
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '16px',
                padding: '1.5rem',
                transition: 'all 0.3s'
              }}
            >
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-white)' }}>
                {group.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {group.skills.map(s => <Pill key={s} text={s} />)}
              </div>
            </motion.div>
          ))}
        </div>


        <div style={{ marginBottom: '6rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <MarqueeRow items={rollingTools1} direction="ltr" speed={80} />
          <MarqueeRow items={rollingTools2} direction="rtl" speed={75} />
          <MarqueeRow items={rollingTools3} direction="ltr" speed={85} />
          <MarqueeRow items={rollingTools4} direction="rtl" speed={90} />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem'
        }}>
          {techCategories.map((cat) => (
            <motion.div
              key={cat.title}
              whileHover={{ y: -4, borderColor: 'var(--accent-cyan)' }}
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '16px',
                padding: '1.5rem',
                transition: 'all 0.3s'
              }}
            >
              <h4 style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                color: 'var(--text-muted)',
                marginBottom: '1rem',
                fontWeight: 600
              }}>
                {cat.title}
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {cat.items.map(i => <Pill key={i} text={i} />)}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Tools;
