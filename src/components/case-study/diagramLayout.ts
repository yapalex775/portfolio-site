import type { ArchEdge, ArchNode } from "@/lib/content/schema";

export const NODE_WIDTH = 160;
export const NODE_HEIGHT = 56;
export const NODE_RADIUS = 10;
const MARGIN = 20;
const COL_STEP = 220;
const ROW_STEP = 110;
const VIEW_WIDTH = 640;

export interface PositionedNode extends ArchNode {
  x: number;
  y: number;
  cx: number;
  cy: number;
}

export interface RoutedEdge extends ArchEdge {
  d: string;
}

export interface DiagramLayout {
  viewBox: string;
  nodes: PositionedNode[];
  edges: RoutedEdge[];
}

type Point = readonly [number, number];

function toPath(points: readonly Point[]): string {
  const deduped = points.filter(
    (p, i) => i === 0 || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1],
  );
  return deduped.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
}

function route(from: PositionedNode, to: PositionedNode): string {
  if (from.row === to.row) {
    const startX = from.col < to.col ? from.x + NODE_WIDTH : from.x;
    const endX = from.col < to.col ? to.x : to.x + NODE_WIDTH;
    return toPath([
      [startX, from.cy],
      [endX, to.cy],
    ]);
  }

  const fromIsUpper = from.row < to.row;
  const upper = fromIsUpper ? from : to;
  const lower = fromIsUpper ? to : from;
  // Middle of the gutter under the upper node's row.
  const gy = upper.y + NODE_HEIGHT + 27;
  const points: Point[] = [
    [upper.cx, upper.y + NODE_HEIGHT],
    [upper.cx, gy],
    [lower.cx, gy],
    [lower.cx, lower.y],
  ];
  // Reverse when `from` is the lower node so the arrow (markerEnd) ends at `to`.
  return toPath(fromIsUpper ? points : [...points].reverse());
}

/**
 * Pure geometry for the architecture SVG (D-009): a fixed 3-column grid with
 * straight (same row) or elbow (different rows) connectors.
 */
export function layoutDiagram(nodes: readonly ArchNode[], edges: readonly ArchEdge[]): DiagramLayout {
  const positioned = nodes.map((node): PositionedNode => {
    const x = MARGIN + node.col * COL_STEP;
    const y = MARGIN + node.row * ROW_STEP;
    return { ...node, x, y, cx: x + NODE_WIDTH / 2, cy: y + NODE_HEIGHT / 2 };
  });
  const byId = new Map(positioned.map((n) => [n.id, n]));
  const maxRow = Math.max(...nodes.map((n) => n.row));

  const routed = edges.flatMap((edge): RoutedEdge[] => {
    const from = byId.get(edge.from);
    const to = byId.get(edge.to);
    // Content validation guarantees both exist; skip defensively otherwise.
    return from && to ? [{ ...edge, d: route(from, to) }] : [];
  });

  return {
    viewBox: `0 0 ${VIEW_WIDTH} ${maxRow * ROW_STEP + 96}`,
    nodes: positioned,
    edges: routed,
  };
}
