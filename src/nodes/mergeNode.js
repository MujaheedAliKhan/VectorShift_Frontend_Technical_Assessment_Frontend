import { BaseNode } from './baseNode';

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      title="Merge"
      inputs={[
        { id: `${id}-a` },
        { id: `${id}-b` },
      ]}
      outputs={[{ id: `${id}-out` }]}
    >
      <p>Merges two inputs</p>
    </BaseNode>
  );
};
