import { useState, useRef, useCallback } from 'react';
import NodePalette from './components/NodePalette';
import FlowCanvas from './components/FlowCanvas';
import PropertiesPanel from './components/PropertiesPanel';
import './App.css';

const Toolbar = ({ onExport, onSave, saved }) => (
  <header className="toolbar">
    <div className="toolbar-logo">
      <span style={{ fontSize: 22 }}>📞</span>
      <span className="toolbar-brand">CallFlow</span>
      <span className="toolbar-badge">DESIGNER</span>
    </div>

    <input
      className="toolbar-flow-name"
      defaultValue="My Call Flow"
      placeholder="Flow name…"
    />

    <div style={{ flex: 1 }} />

    <button className="btn-ghost" onClick={onExport}>
      ⬇ Export JSON
    </button>
    <button className={`btn-primary${saved ? ' saved' : ''}`} onClick={onSave}>
      {saved ? '✓ Saved' : '💾 Save Flow'}
    </button>
  </header>
);

const App = () => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [saved, setSaved] = useState(false);
  const canvasRef = useRef(null);

  const handleNodeSelect = useCallback((node) => {
    setSelectedNode(node);
  }, []);

  const handleUpdateNode = useCallback((nodeId, newConfig) => {
    canvasRef.current?.updateNodeData(nodeId, newConfig);
  }, []);

  const handleSave = useCallback(() => {
    const flow = canvasRef.current?.exportFlow();
    if (flow) {
      localStorage.setItem('callflow-designer-save', JSON.stringify(flow));
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, []);

  const handleExport = useCallback(() => {
    const flow = canvasRef.current?.exportFlow();
    if (!flow) return;
    const blob = new Blob([JSON.stringify(flow, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'callflow.json';
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  return (
    <div className="app-root">
      <Toolbar onSave={handleSave} onExport={handleExport} saved={saved} />
      <div className="app-workspace">
        <NodePalette />
        <FlowCanvas
          ref={canvasRef}
          onNodeSelect={handleNodeSelect}
          selectedNodeId={selectedNode?.id}
        />
        <PropertiesPanel
          selectedNode={selectedNode}
          onUpdateNode={handleUpdateNode}
        />
      </div>
    </div>
  );
};

export default App;
