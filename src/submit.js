import { useStore } from "./store";

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();

      alert(
        `Pipeline Info:\n\nNodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag}`
      );
    } catch (error) {
      alert("Backend error. Is server running?");
      console.error(error);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", margin: 20 }}>
      <button
        onClick={handleSubmit}
        style={{
          padding: "15px 30px",
          borderRadius: 8,
          border: "none",
          background: "darkblue",
          color: "#fff",
          fontSize: "14px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};
