import { BaseNode } from './baseNode';

export const LoggerNode = ({ id }) => {
  return (
    <BaseNode
      title="Logger"
      inputs={[{ id: `${id}-in` }]}
      outputs={[]}
    >
      <p>Logs output</p>
    </BaseNode>
  );
};
