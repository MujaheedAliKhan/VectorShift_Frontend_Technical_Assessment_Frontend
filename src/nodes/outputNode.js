import { useState } from 'react';
import { BaseNode } from './baseNode';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.outputName || id);

  return (
    <BaseNode
      title="Output"
      inputs={[{ id: `${id}-value` }]}
    >
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 6, borderRadius: 6, border: 'none' }}
        />
      </label>
    </BaseNode>
  );
};
