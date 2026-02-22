import { useState } from 'react';
import { BaseNode } from './baseNode';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.inputName || id);

  return (
    <BaseNode
      title="Input"
      outputs={[{ id: `${id}-value` }]}
    >
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 6, borderRadius: 6, border: 'none'}}
        />
      </label>
    </BaseNode>
  );
};
