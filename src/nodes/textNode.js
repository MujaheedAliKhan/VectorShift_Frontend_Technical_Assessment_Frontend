import { useState, useEffect } from "react";
import { BaseNode } from "./baseNode";

const VAR_REGEX = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [variables, setVariables] = useState([]);

  useEffect(() => {
    const vars = new Set();
    let match;

    while ((match = VAR_REGEX.exec(text)) !== null) {
      vars.add(match[1]);
    }

    setVariables([...vars]);
  }, [text]);

  const rows = Math.max(3, Math.min(10, text.split("\n").length + 1));

  return (
    <BaseNode
      title="Text"
      inputs={variables.map((v) => ({ id: `${id}-${v}` }))}
      outputs={[{ id: `${id}-output` }]}
      width={260}
    >
      <textarea
        value={text}
        rows={rows} 
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text... use {{variable}}"
        style={{
          width: "95%",
          resize: "none",
          background: "#0f172a",
          color: "#fff",
          border: "1px solid #334155",
          borderRadius: 6,
          padding: 6,
        }}
      />
    </BaseNode>
  );
};
