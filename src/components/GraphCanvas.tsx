import { useCallback, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useFamilyStore } from '../store';
import PersonNode from './PersonNode';
import Toolbar from './Toolbar';

const nodeTypes = {
  personNode: PersonNode,
};

const GraphCanvas = () => {
  const { family, positions, focusedPersonId, setFocusedPerson, updatePosition, autoLayout } = useFamilyStore();

  // Convert family data to React Flow format
  const initialNodes: Node[] = useMemo(() => {
    return family.people.map((person) => ({
      id: person.id,
      type: 'personNode',
      position: positions[person.id] || { x: 0, y: 0 },
      data: { person },
    }));
  }, [family.people, positions]);

  const initialEdges: Edge[] = useMemo(() => {
    const edges: Edge[] = [];
    
    family.relationships.forEach((rel) => {
      if (rel.type === 'parent') {
        edges.push({
          id: `parent-${rel.parentId}-${rel.childId}`,
          source: rel.parentId,
          target: rel.childId,
          type: 'smoothstep',
          markerEnd: { type: 'arrowclosed' },
          className: 'relationship-parent',
        });
      } else if (rel.type === 'spouse') {
        edges.push({
          id: `spouse-${rel.aId}-${rel.bId}`,
          source: rel.aId,
          target: rel.bId,
          type: 'smoothstep',
          className: 'relationship-spouse',
          label: '❤️',
          labelStyle: { fontSize: '12px' },
        });
      }
    });
    
    return edges;
  }, [family.relationships]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeDragStop = useCallback(
    (_event: any, node: Node) => {
      updatePosition(node.id, node.position);
    },
    [updatePosition]
  );

  const handleAutoLayout = useCallback(() => {
    autoLayout();
  }, [autoLayout]);

  const handleResetFocus = useCallback(() => {
    setFocusedPerson(undefined);
  }, [setFocusedPerson]);

  return (
    <div className="w-full h-[600px] border border-gray-300 rounded-lg bg-white">
      <ReactFlowProvider>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeDragStop={onNodeDragStop}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-left"
        >
          <Background />
          <Controls />
          <Toolbar 
            onAutoLayout={handleAutoLayout}
            onResetFocus={handleResetFocus}
            focusedPersonId={focusedPersonId}
          />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
};

export default GraphCanvas;
