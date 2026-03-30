import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';

const CustomNode = ({ data }) => {
  return (
    <div 
      style={{
        padding: '12px 16px',
        background: '#1a1a1b',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px',
        minWidth: '180px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent-cyan)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          {data.icon && <span style={{ fontSize: '1.1rem' }}>{data.icon}</span>}
          <div style={{ 
            fontSize: '9px', 
            fontWeight: 800, 
            textTransform: 'uppercase', 
            letterSpacing: '0.2em', 
            color: 'var(--accent-cyan)',
            opacity: 0.8
          }}>
            {data.category || 'Layer'}
          </div>
        </div>
        <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-white)' }}>
          {data.label}
        </div>
        {data.description && (
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '6px', lineHeight: 1.5 }}>
            {data.description}
          </div>
        )}
      </div>

      <Handle
        type="target"
        position={Position.Top}
        style={{ width: '8px', height: '8px', background: 'var(--accent-cyan)', border: 'none' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ width: '8px', height: '8px', background: 'var(--accent-cyan)', border: 'none' }}
      />
    </div>
  );
};

export default memo(CustomNode);
