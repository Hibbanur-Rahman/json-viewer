import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Copy } from 'lucide-react';

const CustomNode = ({ data }) => {
  const { label, value, nodeType, color, path, highlighted } = data;

  return (
    <div
      className={`custom-node ${nodeType} ${highlighted ? 'highlighted' : ''}`}
      style={{
        borderColor: color,
        boxShadow: highlighted ? `0 0 20px ${color}` : 'none',
      }}
    >
      <Handle type="target" position={Position.Left} className="node-handle" />
      
      <div className="node-content">
        <div className="node-header" style={{ backgroundColor: color }}>
          <span className="node-label">{label}</span>
          {nodeType === 'object' && <span className="node-icon">{'{}'}</span>}
          {nodeType === 'array' && <span className="node-icon">{'[]'}</span>}
        </div>
        
        <div className="node-body">
          <span className="node-value">{value}</span>
        </div>
        
        <div className="node-path" title={path}>
          <span>{path}</span>
        </div>
      </div>
      
      <Handle type="source" position={Position.Right} className="node-handle" />
    </div>
  );
};

export default memo(CustomNode);
