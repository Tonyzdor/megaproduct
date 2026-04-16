import { useEffect, useRef } from 'react';
import cytoscape, { type Core } from 'cytoscape';
import { getStatusStyle } from '../lib/status-colors';

interface GraphNode {
  id: string;
  title: string;
  status: string;
  edgeCount: number;
  isLocked?: boolean;
}

interface GraphEdge {
  id: string;
  fromReqId: string;
  toReqId: string;
  type: string;
}

interface GraphViewProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
}

export type { GraphNode, GraphEdge };

export function GraphView({ nodes, edges, selectedNodeId, onSelectNode }: GraphViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);
  const onSelectNodeRef = useRef(onSelectNode);
  onSelectNodeRef.current = onSelectNode;

  useEffect(() => {
    if (!containerRef.current) return;

    const cy = cytoscape({
      container: containerRef.current,
      elements: [
        ...nodes.map((n) => ({
          data: {
            id: n.id,
            label: n.title,
            status: n.status,
            isLocked: n.isLocked === true,
            weight: Math.max(20, 16 + n.edgeCount * 6),
            color: getStatusStyle(n.status),
          },
        })),
        ...edges.map((e) => ({
          data: {
            id: e.id,
            source: e.fromReqId,
            target: e.toReqId,
            edgeType: e.type,
          },
        })),
      ],
      style: [
        {
          selector: 'node',
          style: {
            label: 'data(label)',
            'text-valign': 'bottom',
            'text-halign': 'center',
            'font-size': 11,
            'font-family': 'Inter, system-ui, sans-serif',
            color: '#CBD5E1',
            'text-margin-y': 8,
            'text-outline-color': '#0F172A',
            'text-outline-width': 2,
            'text-max-width': '120px',
            'text-wrap': 'wrap',
            'background-color': 'data(color)',
            width: 'data(weight)',
            height: 'data(weight)',
            'border-width': 0,
          },
        },
        {
          selector: 'edge',
          style: {
            'curve-style': 'bezier',
            'target-arrow-shape': 'triangle',
            'target-arrow-color': '#64748B',
            'line-color': '#64748B',
            width: 1.5,
            opacity: 0.5,
            'arrow-scale': 0.7,
          },
        },
        {
          selector: 'edge[edgeType="parent_of"]',
          style: {
            'line-color': '#8B5CF6',
            'target-arrow-color': '#8B5CF6',
            width: 3,
            opacity: 0.8,
            'target-arrow-shape': 'none',
          },
        },
        {
          selector: 'edge[edgeType="depends_on"]',
          style: {
            'line-color': '#818CF8',
            'target-arrow-color': '#818CF8',
            width: 2,
            opacity: 0.7,
          },
        },
        {
          selector: 'edge[edgeType="blocks"]',
          style: {
            'line-color': '#F87171',
            'target-arrow-color': '#F87171',
            width: 2,
            'line-style': 'dashed',
            opacity: 0.8,
          },
        },
        {
          selector: 'edge[edgeType="relates_to"]',
          style: {
            'line-color': '#475569',
            width: 1,
            'line-style': 'dotted',
            'target-arrow-shape': 'none',
            opacity: 0.4,
          },
        },
        {
          selector: 'edge[edgeType="conflicts_with"]',
          style: {
            'line-color': '#F87171',
            width: 2,
            opacity: 0.7,
            'target-arrow-shape': 'none',
          },
        },
        {
          selector: 'edge[edgeType="refines"]',
          style: {
            width: 1,
            opacity: 0.6,
            'target-arrow-shape': 'none',
          },
        },
        {
          selector: '.dimmed',
          style: {
            opacity: 0.1,
          },
        },
        {
          selector: '.highlighted',
          style: {
            opacity: 1,
          },
        },
        {
          selector: 'node[status="review"]',
          style: {
            'border-width': 2,
            'border-color': '#818CF8',
            'border-style': 'dashed',
          },
        },
        {
          selector: 'node[?isLocked]',
          style: {
            'border-width': 3,
            'border-color': '#FCD34D',
          },
        },
      ],
      layout: {
        name: 'cose',
        animate: true,
        animationDuration: 800,
        nodeDimensionsIncludeLabels: true,
        nodeRepulsion: 8000,
        idealEdgeLength: 150,
        gravity: 0.3,
        numIter: 500,
        randomize: true,
      } as cytoscape.LayoutOptions,
      minZoom: 0.3,
      maxZoom: 3,
      wheelSensitivity: 0.3,
    });

    // Click node to highlight neighborhood
    cy.on('tap', 'node', (e) => {
      cy.elements().removeClass('highlighted dimmed');
      const node = e.target;
      const hood = node.neighborhood().add(node);
      hood.addClass('highlighted');
      cy.elements().not(hood).addClass('dimmed');
      onSelectNodeRef.current(node.id());
    });

    // Click background to reset
    cy.on('tap', (e) => {
      if (e.target === cy) {
        cy.elements().removeClass('highlighted dimmed');
        onSelectNodeRef.current(null);
      }
    });

    cyRef.current = cy;

    return () => {
      cy.destroy();
      cyRef.current = null;
    };
  }, [nodes, edges]);

  // Sync external selection into graph highlight
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;

    if (selectedNodeId) {
      const node = cy.getElementById(selectedNodeId);
      if (node.length) {
        cy.elements().removeClass('highlighted dimmed');
        const hood = node.neighborhood().add(node);
        hood.addClass('highlighted');
        cy.elements().not(hood).addClass('dimmed');
      }
    } else {
      cy.elements().removeClass('highlighted dimmed');
    }
  }, [selectedNodeId]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      style={{ backgroundColor: '#0F172A' }}
    />
  );
}
