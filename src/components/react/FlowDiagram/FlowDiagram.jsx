import React, { useCallback } from 'react';
import ReactFlow, { 
  addEdge, 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState 
} from 'reactflow';
import 'reactflow/dist/style.css';
import CustomNode from './CustomNode';

const nodeTypes = {
  custom: CustomNode,
};

const FlowDiagram = ({ initialNodes, initialEdges, height = "400px" }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div style={{ 
      width: '100%', 
      height, 
      borderRadius: '24px', 
      overflow: 'hidden', 
      border: '1px solid var(--glass-border)', 
      background: '#0d0d0e',
      boxShadow: 'inset 0 2px 20px rgba(0,0,0,0.5)'
    }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        style={{ background: 'transparent' }}
        minZoom={0.5}
        maxZoom={1.5}
      >
        <Background color="#222" gap={24} size={1} />
        <Controls 
          style={{ 
            background: '#1a1a1b', 
            border: '1px solid rgba(255,255,255,0.1)', 
            borderRadius: '8px',
            fill: '#FFFFFF',
            padding: '4px'
          }} 
          showInteractive={false}
        />
      </ReactFlow>
    </div>
  );
};

export default FlowDiagram;
