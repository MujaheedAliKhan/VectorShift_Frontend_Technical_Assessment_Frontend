# VectorShift Frontend Technical Assessment

This repository contains my solution to the **VectorShift Frontend Technical Assessment**, which involves building a **visual pipeline editor** using **React + ReactFlow** with **FastAPI backend integration**.

The application allows users to visually construct data-processing pipelines by dragging and connecting nodes, submit the pipeline to a backend API, and receive analytical results.

---

## 🚀 Features

### 1. Node Abstraction System
- Implemented a **BaseNode abstraction** to eliminate code duplication.
- Easily create new nodes using configuration-based design.
- Created **five additional custom nodes**:
  - Math Node
  - Delay Node
  - Merge Node
  - Condition Node
  - Logger Node

### 2. Drag & Drop Visual Pipeline Builder
- Built using **ReactFlow**
- Supports:
  - Dragging nodes
  - Connecting nodes via handles
  - Interactive UI with zoom, pan, minimap, grid snapping

### 3. Dynamic Text Node
- Auto-resizes based on input length.
- Detects variables written as `{{variableName}}`
- Dynamically generates input handles based on variables.

### 4. Backend Integration (FastAPI)
- Sends pipeline data to backend.
- Backend computes:
  - Total number of nodes
  - Total number of edges
  - DAG (Directed Acyclic Graph) validation

### 5. Full Stack Communication
- Frontend → Backend communication using REST API.
- Displays backend results using alert popup.

---

## 🛠 Tech Stack

### Frontend
- React.js
- ReactFlow
- Zustand (State Management)
- JavaScript
- CSS

### Backend
- Python
- FastAPI
- Uvicorn

---

## 📂 Project Structure

- frontend/
  - src/
    - nodes/
    - BaseNode.jsx
    - store.js
    - ui.js
    - toolbar.js
    - submit.js
  - package.json

- backend/
  - main.py


---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <https://github.com/MujaheedAliKhan/VectorShift_Frontend_Technical_Assessment.git>
cd project-folder
```
### ▶️ Running the Frontend
```bash
 cd frontend
 npm install
 npm start
```

### Frontend Runs At:
```code
http://localhost:3000
```

### ▶️ Running the Backend
Install Python Dependencies:
```bash
pip install fastapi uvicorn
Run Backend Server:
python -m uvicorn main:app --reload 
```
### Backend runs at:
```bash
http://localhost:8000
```
---

🔄 How It Works

- Drag nodes from the toolbar.

- Drop them onto the canvas.

- Connect nodes using handles.

- Build a pipeline.

- Click Submit.

- Backend returns:

    1. Number of nodes

    2. Number of edges

    3. DAG validation result.

---

### 📡 API Endpoint
```bash
POST /pipelines/parse
---
Request:
{
  "nodes": [...],
  "edges": [...]
}
---
Response:
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```
---
### 🧠 Backend Logic

## Calculates:

- Node count

- Edge count

#### Checks:
- Whether pipeline is a Directed Acyclic Graph (DAG) using topological sorting.
---

### 👤 Author

## Lavani Mujaheed Ali Khan
### Frontend Developer
- 📧 Email: <lavanimujaheedalikhan@gmail.com>
- 🔗 GitHub: <https://github.com/MujaheedAliKhan>