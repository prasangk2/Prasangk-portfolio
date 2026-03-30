import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Graph from 'graphology';
import { SigmaContainer, ControlsContainer, ZoomControl, FullScreenControl } from '@react-sigma/core';
import '@react-sigma/core/lib/style.css';

// Sample Knowledge Graph Data
const graphNodes = [
  { id: "Prasang", label: "Prasang (AI PM)", color: "#FFFFFF", size: 25, x: 0, y: 0 },
  { id: "AIAgents", label: "AI Agents", color: "#00F0FF", size: 18, x: -3, y: -8 },
  { id: "RAG", label: "RAG Architecture", color: "#BB86FC", size: 18, x: 8, y: -4 },
  { id: "Metrics", label: "Success Metrics", color: "#4CAF50", size: 14, x: 10, y: 6 },
  { id: "Python", label: "Python / SQL", color: "#FFD700", size: 14, x: 14, y: -1 },
  { id: "Strategy", label: "Product Strategy", color: "#FF3366", size: 18, x: -8, y: 5 },
  { id: "LLMs", label: "LLMs (GPT-4, Claude)", color: "#00F0FF", size: 20, x: 4, y: -12 },
  { id: "UserResearch", label: "User Research", color: "#FF3366", size: 14, x: -13, y: 2 },
  { id: "Data", label: "Data Pipelines", color: "#4CAF50", size: 15, x: 12, y: 4 },
];

const graphEdges = [
  { source: "Prasang", target: "AIAgents" },
  { source: "Prasang", target: "RAG" },
  { source: "Prasang", target: "Strategy" },
  { source: "Strategy", target: "UserResearch" },
  { source: "Strategy", target: "Metrics" },
  { source: "AIAgents", target: "LLMs" },
  { source: "RAG", target: "LLMs" },
  { source: "RAG", target: "Python" },
  { source: "Python", target: "Data" },
  { source: "Metrics", target: "Data" },
  { source: "Prasang", target: "LLMs" },
];

const GraphRAGExplorer = () => {
  const [graph, setGraph] = useState(null);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Sync with theme changes
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    setIsDark(document.documentElement.classList.contains('dark'));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const g = new Graph();
    graphNodes.forEach(node => g.addNode(node.id, { ...node }));
    graphEdges.forEach(edge => {
      if (!g.hasEdge(edge.source, edge.target)) {
        g.addEdge(edge.source, edge.target, { size: 2, color: '#555555' });
      }
    });
    setGraph(g);
  }, []);

  return (
    <section id="graphrag" style={{ padding: '8rem 5%', color: 'var(--text-silver)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.03em' }}>
            GraphRAG <span className="gradient-text">Explorer</span>
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Interactive knowledge graph of my AI product management skill map.
          </p>
        </div>

        <div
          style={{
            height: '550px',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid var(--glass-border)',
            position: 'relative',
            backgroundColor: 'var(--bg-obsidian-light)',
            backdropFilter: 'blur(12px)',
            background: 'var(--glass-bg)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
          }}
        >
          {graph ? (
            <SigmaContainer
              graph={graph}
              settings={{
                renderEdgeLabels: false,
                defaultNodeColor: isDark ? "#BB86FC" : "#7928CA",
                defaultEdgeColor: isDark ? "#444" : "#CCC",
                labelColor: { color: isDark ? "#E0E0E0" : "#1A1A1A" },
                labelSize: 13,
                labelWeight: "bold",
                labelRenderedSizeThreshold: 1,
                stagePadding: 60,
              }}
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: 'transparent'
              }}
            >
              <ControlsContainer position={"bottom-right"}>
                <ZoomControl />
                <FullScreenControl />
              </ControlsContainer>
            </SigmaContainer>
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
              Loading Knowledge Graph…
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GraphRAGExplorer;
