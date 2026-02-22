import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  title,
  inputs = [],
  outputs = [],
  children,
  width = 220,
  minHeight = 90,
}) => {
  return (
    <div
      style={{
        width,
        minHeight,
        borderRadius: '12px',
        border: '1px solid #2a2f45',
        background: '#121826',
        color: '#ffffff',
        padding: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
        position: 'relative',
      }}
    >
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
            background: '#6366f1',
            width: 10,
            height: 10,
          }}
        />
      ))}

      {/* Title */}
      <div
        style={{
          textAlign: 'center',
          fontWeight: 600,
          marginBottom: 6,
          borderBottom: '1px solid #1f2937',
          paddingBottom: 4,
        }}
      >
        {title}
      </div>

      {/* Content */}
      <div style={{ fontSize: '12px' }}>{children}</div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
            background: '#22c55e',
            width: 10,
            height: 10,
          }}
        />
      ))}
    </div>
  );
};
