import { useState, useCallback, useRef, forwardRef, useImperativeHandle } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  addEdge,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import CustomNode from './CustomNode';
import { NODE_TYPES_CONFIG } from '../nodeConfig';

const nodeTypes = { callflowNode: CustomNode };

const INITIAL_NODES = [
  {
    id: 'node-start',
    type: 'callflowNode',
    position: { x: 80, y: 200 },
    data: {
      type: 'incomingCall',
      label: 'Incoming Call',
      config: { phoneNumber: '+1 (555) 000-1000', name: 'Main Flow' },
    },
  },
];

const edgeDefaults = {
  animated: true,
  style: { stroke: '#6366f1', strokeWidth: 2 },
  markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' },
};

let nodeIdCounter = 1;

const FlowCanvas = forwardRef(({ onNodeSelect, selectedNodeId }, ref) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [rfInstance, setRfInstance] = useState(null);
  const wrapperRef = useRef(null);

  useImperativeHandle(ref, () => ({
    updateNodeData: (nodeId, newConfig) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId ? { ...n, data: { ...n.data, config: newConfig } } : n,
        ),
      );
    },
    exportFlow: () => rfInstance ? rfInstance.toObject() : null,
  }));

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) => addEdge({ ...params, ...edgeDefaults }, eds)),
    [setEdges],
  );

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('application/reactflow-type');
      if (!type || !NODE_TYPES_CONFIG[type] || !rfInstance) return;

      const bounds = wrapperRef.current.getBoundingClientRect();
      const position = rfInstance.screenToFlowPosition({
        x: e.clientX - bounds.left,
        y: e.clientY - bounds.top,
      });

      setNodes((nds) =>
        nds.concat({
          id: `node-${Date.now()}-${nodeIdCounter++}`,
          type: 'callflowNode',
          position,
          data: {
            type,
            label: NODE_TYPES_CONFIG[type].label,
            config: {},
          },
        }),
      );
    },
    [rfInstance, setNodes],
  );

  const onNodeClick = useCallback(
    (_e, node) => onNodeSelect(node),
    [onNodeSelect],
  );

  const onPaneClick = useCallback(() => onNodeSelect(null), [onNodeSelect]);

  const onNodesDelete = useCallback(
    (deleted) => {
      if (deleted.some((n) => n.id === selectedNodeId)) onNodeSelect(null);
    },
    [selectedNodeId, onNodeSelect],
  );

  return (
    <div ref={wrapperRef} style={{ flex: 1, height: '100%', position: 'relative' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setRfInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onNodesDelete={onNodesDelete}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={edgeDefaults}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        deleteKeyCode="Delete"
        snapToGrid
        snapGrid={[16, 16]}
        style={{ background: '#f8fafc' }}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1.2} color="#d1d5db" />
        <MiniMap
          style={{ background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 8 }}
          nodeColor={(n) => NODE_TYPES_CONFIG[n.data?.type]?.color ?? '#94a3b8'}
          maskColor="rgba(15,23,42,0.06)"
        />
        <Controls />

        {nodes.length === 1 && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-30%, -50%)',
              pointerEvents: 'none',
              textAlign: 'center',
              color: '#cbd5e1',
              userSelect: 'none',
            }}
          >
            <div style={{ fontSize: 52, marginBottom: 10 }}>⬅</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#94a3b8' }}>
              Drag nodes from the palette
            </div>
            <div style={{ fontSize: 12, marginTop: 5, color: '#cbd5e1' }}>
              Then connect them to build your call flow
            </div>
          </div>
        )}
      </ReactFlow>
    </div>
  );
});

FlowCanvas.displayName = 'FlowCanvas';
export default FlowCanvas;
