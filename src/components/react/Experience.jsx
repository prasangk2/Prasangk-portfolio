import React from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const experiences = [
  {
    role: "Technical Product Manager",
    company: "GemGem.com",
    period: "Apr 2025 – Present",
    current: true,
    description: "Leading product strategy for an online marketplace, focusing on international expansion and premium seller growth through AI-driven automation.",
    achievements: [
      "Built 'One-Click Listing' feature using Computer Vision and Multimodal LLMs that auto-fills 50+ gemological attributes (cut, clarity, metal type, purity) from seller photos; reduced seller onboarding time from 45 mins to 9 mins and unlocked inventory from non-expert sellers.",
      "Architected a 3-way AI comparison framework (competitor benchmarks + US retail standards + GemGem listings), enabling side-by-side quality/price evaluation; improved purchase confidence without discounts and strengthened buyer confidence metrics by 31%",
      "Led full website design revamp & owned design system buildout with 40+ reusable components & design tokens; cut design iteration cycles from 5 days to 3 days, minimised duplicate code across projects, & raised design consistency across the platform from 62% to 94%.",
      "Partnered with ops and finance teams to map order issues to product gaps; Established visibility dashboards and negotiated vendor contracts; cut support costs by 35% monthly, saved $26K in vendor spend, and freed up $18K to reinvest in high-impact features.",
      "Shipped a recommendation engine that suggests relevant products based on browsing and purchase history; generated 28% growth in discovery traffic, boosted cross-sell rate by 18%, and increased average order value by $45–60 per buyer.",
      "Optimised conversion audits on checkout flow; implemented key improvements like progress indicators, trust signals, guest checkout system and BNPL finance model; lowered checkout abandonment by 22%."
    ],
    tags: ["Product Strategy", "Computer Vision", "Multimodal LLMs", "Design Systems"]
  },
  {
    role: "Product Manager",
    company: "Fxbytes Technologies",
    period: "Sept 2022 – Mar 2025",
    current: false,
    description: "Managed full-lifecycle delivery for E-commerce, Fintech, and SaaS products, reporting directly to leadership.",
    achievements: [
      "Led product delivery for 10+ concurrent client engagements across fintech, retail, and real estate sectors; maintained 95% on-time delivery while coordinating cross-functional teams of designers, engineers, and marketers.",
      "Redesigned checkout and user flows for 3 e-commerce clients based on user research and session analysis; drove down average cart abandonment by 15% and lifted CSAT scores by 35% across implementations.",
      "Delivered multi-provider payment gateway integration for a fintech client with intelligent routing logic; elevated transaction success rate from 85% to 94%, recovering approximately $43K/month in previously declined recurring revenue.",
      "Engineered a custom CRM and brokerage management platform for a real estate client; centralised lead tracking and automated follow ups, resulting in 35% higher lead-to-lease conversion and 20% improvement in tenant retention.",
      "Owned requirements gathering, roadmap planning, and stakeholder communication for diverse product types (SaaS platforms, e-commerce sites, internal tools); balanced client expectations with technical constraints to deliver high-quality solutions on budget."
    ],
    tags: ["E-commerce", "Fintech", "Payment Gateways", "SaaS"]
  },
  {
    role: "Co-Founder & Product Lead",
    company: "Anhence (Bootstrapped)",
    period: "Oct 2023 – Jan 2024",
    current: false,
    description: "Built an adaptive LMS for professional skill development. Led a 5-person team from ideation to launch.",
    achievements: [
      "Bootstrapped and led a 5-person team (2 engineers, 1 designer, 2 GTM) to develop and launch a fully functional LMS in 4 months; acquired 200+ registered users through community partnerships and organic channels.",
      "Designed adaptive learning features (spaced repetition, personalised nudges, progress accountability) that achieved 25% course completion rate—4x the industry baseline of ~3%—validated across the active user cohort.",
      "Conducted 60+ user interviews to refine product-market fit; identified professional certification learners in tech and finance as the highest-value segment and repositioned GTM strategy accordingly.",
      "Directed the strategic wind-down of operations after identifying unsustainable Unit Economics (CAC exceeding LTV); demonstrated financial discipline by prioritising capital preservation over vanity metrics."
    ],
    tags: ["EdTech", "LMS", "User Research", "MVP Strategy"]
  },
  {
    role: "Product & Project Manager",
    company: "Farziengineer",
    period: "Dec 2021 – Sept 2022",
    current: false,
    description: "Led product strategy and delivery for India's top D2C brands including Boat, Mamaearth, Safari, and Wow Science.",
    achievements: [
      "Promoted from Associate to Product Manager in 3 months (Dec 2021) after successfully leading the delivery of a complex e-commerce project when a senior PM departed; the youngest PM in the organisation at the time.",
      "Guided end-to-end product delivery for 8 major D2C e-commerce clients (Boat, Mamaearth, Safari, Wow Science) across web and mobile platforms; coordinated teams of 6-10 developers and designers to ship custom storefronts, checkout systems, and backend integrations.",
      "Optimised site performance and conversion funnels for Lotus Organic; slashed average page load time from 4.2s to 1.8s, bolstered conversion rate by 18%, and scaled monthly order volume by 35% through targeted UI/UX improvements and technical optimisations.",
      "Led checkout redesign for Wow Science based on user session analysis and A/B testing; simplified 5-step flow to 3 steps, added trust signals and progress indicators, resulting in 22% reduction in cart abandonment.",
      "Deployed 3 custom content management systems and admin dashboards for operations teams; shortened content publishing time from 24 hours to 4 hours, eliminated manual inventory updates, and enabled non-technical staff to manage 500+ product catalogues.",
      "Conducted user research and competitive analysis for Mamaearth redesign; synthesised insights from analytics, heatmaps, and customer feedback into a retention-focused roadmap that drove 25% improvement in user engagement metrics and 30% increase in repeat purchases."
    ],
    tags: ["D2C E-commerce", "Performance Optimization", "Checkout Design", "CMS"]
  },
  {
    role: "Project Coordinator",
    company: "Applore Technologies",
    period: "Jan 2021 – Dec 2021",
    current: false,
    description: "Coordinated delivery of 18+ international projects across the US, Australia, and UK.",
    achievements: [
      "Coordinated delivery of 18+ projects for clients across US, Australia, and UK in hospitality, healthcare, and social app sectors; handled requirements gathering, timeline tracking, and stakeholder communication between international clients and teams.",
      "Served as primary liaison between clients and development teams; facilitated daily standups, sprint planning sessions, and client review meetings; translated technical constraints into business language.",
      "Negotiated vendor contracts and optimized resource allocation across multiple projects; identified cost-saving opportunities through scope refinement and vendor consolidation, reducing overall project costs by 22% and saving approximately $26K over the year."
    ],
    tags: ["Project Management", "Agile", "International Clients", "SaaS"]
  }
];

/* ── Timeline Dot ── */
const TimelineDot = ({ current }) => (
  <div style={{
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    border: current ? '3px solid var(--accent-cyan)' : '3px solid var(--glass-border)',
    background: current ? 'var(--accent-cyan)' : 'var(--bg-obsidian-light)',
    flexShrink: 0,
    zIndex: 2,
    boxShadow: current ? '0 0 12px rgba(var(--accent-cyan-rgb), 0.4)' : 'none'
  }} />
);

/* ── Tag Pill ── */
const Tag = ({ text }) => (
  <span style={{
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '14px',
    fontSize: '0.75rem',
    fontWeight: 500,
    color: 'var(--text-muted)',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)'
  }}>
    {text}
  </span>
);

const Experience = () => {
  const isMobile = useMediaQuery('(max-width: 900px)');
  return (
    <section id="experience" style={{ padding: isMobile ? '4rem 5%' : '8rem 5%', background: 'transparent', color: 'var(--text-silver)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>
            Professional Experience
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)' }}>
            Building AI products and driving data-driven transformation
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '7px',
            top: '8px',
            bottom: '8px',
            width: '2px',
            background: 'linear-gradient(to bottom, var(--accent-cyan) 0%, var(--glass-border) 30%, var(--glass-border) 100%)',
            zIndex: 1
          }} />

          {experiences.map((exp, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: '1.5rem',
                marginBottom: i < experiences.length - 1 ? '2.5rem' : 0,
                alignItems: 'flex-start'
              }}
            >
              {/* Dot */}
              <div style={{ paddingTop: '1.5rem' }}>
                <TimelineDot current={exp.current} />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ borderColor: 'var(--accent-cyan)' }}
                style={{
                  flex: 1,
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '16px',
                  padding: '1.5rem 1.75rem',
                  transition: 'all 0.3s'
                }}
              >
                {/* Top row: Role + Date */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.3rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-white)', margin: 0 }}>
                    {exp.role}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      fontSize: '0.8rem',
                      color: '#999',
                      whiteSpace: 'nowrap'
                    }}>
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        color: 'var(--accent-cyan)',
                        background: 'rgba(var(--accent-cyan-rgb),0.1)',
                        border: '1px solid rgba(var(--accent-cyan-rgb),0.3)',
                        padding: '2px 8px',
                        borderRadius: '10px'
                      }}>
                        Current
                      </span>
                    )}
                  </div>
                </div>

                {/* Company */}
                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: '0 0 0.75rem 0', fontWeight: 500 }}>
                  {exp.company}
                </p>

                {/* Description */}
                <p style={{ fontSize: '0.88rem', color: 'var(--text-silver)', lineHeight: 1.6, margin: '0 0 1rem 0' }}>
                  {exp.description}
                </p>

                {/* Achievements */}
                <ul style={{ margin: '0 0 1rem 0', padding: '0 0 0 1.2rem', listStyle: 'none' }}>
                  {exp.achievements.map((a, j) => (
                    <li key={j} style={{
                      fontSize: '0.85rem',
                      color: 'var(--text-silver)',
                      lineHeight: 1.7,
                      position: 'relative',
                      paddingLeft: '0.5rem'
                    }}>
                      <span style={{ position: 'absolute', left: '-1rem', color: 'var(--accent-cyan)' }}>▸</span>
                      {a}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {exp.tags.map(t => <Tag key={t} text={t} />)}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
