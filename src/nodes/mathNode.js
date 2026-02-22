import { BaseNode } from './baseNode';

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="Math"
      inputs={[
        { id: `${id}-a` },
        { id: `${id}-b` },
      ]}
      outputs={[{ id: `${id}-result` }]}
    >
      <p>Adds two numbers</p>
    </BaseNode>
  );
};
