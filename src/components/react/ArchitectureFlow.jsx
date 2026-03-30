import React from 'react';
import FlowDiagram from './FlowDiagram/FlowDiagram';
import Heading from './Heading';

const initialNodes = [
  {
    id: '1',
    type: 'custom',
    data: { 
      label: 'Directive Layer', 
      category: 'Layer 01',
      icon: '🎯',
      description: 'Capturing intent and converting to deterministic SOPs via LLM parsing.' 
    },
    position: { x: 250, y: 0 },
  },
  {
    id: '2',
    type: 'custom',
    data: { 
      label: 'Retrieval Engine', 
      category: 'Layer 02',
      icon: '🕸️',
      description: 'Hybrid search (GraphRAG + Vector) for extreme context accuracy.' 
    },
    position: { x: 250, y: 150 },
  },
  {
    id: '3',
    type: 'custom',
    data: { 
      label: 'Orchestration Hub', 
      category: 'Layer 03',
      icon: '🧠',
      description: 'Multi-Agent reflection loops (Planner, Critic, Executor).' 
    },
    position: { x: 250, y: 300 },
  },
  {
    id: '4',
    type: 'custom',
    data: { 
      label: 'Execution Layer', 
      category: 'Layer 04',
      icon: '⚡',
      description: 'Deterministic output with explicit citations and JSON structure.' 
    },
    position: { x: 250, y: 450 },
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#22d3ee' } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#22d3ee' } },
  { id: 'e3-4', source: '3', target: '4', animated: true, style: { stroke: '#22d3ee' } },
];

const ArchitectureFlow = () => {
  return (
    <div style={{ width: '100%' }}>
      <Heading 
        badge="System Architecture"
        title="The 4-Layer Pipeline"
        subtitle="My proprietary architecture for eliminating AI hallucination in production."
        gradient="linear-gradient(90deg, #22d3ee, #3b82f6)"
      />
      
      <div style={{ marginTop: '3rem', position: 'relative' }}>
        <FlowDiagram 
          initialNodes={initialNodes} 
          initialEdges={initialEdges} 
          height="650px" 
        />
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <p style={{
              fontSize: '10px',
              textTransform: 'uppercase',
              letterSpacing: '0.3em',
              color: 'rgba(255,255,255,0.2)',
              fontWeight: 800,
              margin: 0
          }}>
            Interactive Architecture • Zoom to Explore • Drag to Pan
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureFlow;
