/**
 * Layout for the architecture drawings. Pure geometry, run at build time;
 * the Astro components turn the result into SVG.
 *
 * Coordinate space: viewBox "0 -2 200 102". Delivery lane at x 5-35, layers start at x 44.
 */

export type NodeType = "box" | "db" | "ext" | "agent" | "lock";

export type DrawingNode = {
  id: string;
  /** Column 1-4 (fractions allowed) or "L" for the delivery lane. */
  c: number | "L";
  /** Layer: 0 clients, 1 edge/identity, 2 services, 3 data. */
  r: 0 | 1 | 2 | 3;
  l: string;
  s?: string;
  t?: NodeType;
  /** Faded: part of the system, outside my role. */
  f?: boolean;
};

export type DrawingEdge = {
  a: string;
  b: string;
  /** Horizontal offset of the start / end point, to keep parallel arrows apart. */
  sx?: number;
  tx?: number;
  /** y of the horizontal run of an elbow connector. */
  my?: number;
  f?: boolean;
};

export type DrawingCallout = {
  ax: number;
  ay: number;
  /** x where the leader line ends. */
  lead?: number;
  tx: number;
  ty: number;
  anchor?: "start" | "end";
  k: string;
  v: string;
};

export type Drawing = {
  nodes: DrawingNode[];
  edges: DrawingEdge[];
  scope: string[];
  callouts: DrawingCallout[];
};

export type Box = { x: number; y: number; w: number; h: number };

export const VIEWBOX = "0 -2 200 102";
export const ROWS = [9, 32, 55, 79] as const;
export const ROW_LABELS = ["Clients", "Edge · identity", "Services", "Data"];
const H = 13;
const MAIN_W = 32;
const LANE_W = 30;
const LANE_X = 5;

const colX = (c: number | "L") => (c === "L" ? LANE_X : 44 + (c - 1) * 38);

/** Shrink text to fit a width, using an average glyph width per em. */
const fit = (text: string, room: number, perEm: number, max: number) =>
  Number(Math.min(max, room / (text.length * perEm)).toFixed(2));

export type PlacedNode = DrawingNode & Box & {
  /** SVG path for the outline (cylinder) or null for a rectangle. */
  shape: string | null;
  lip: string | null;
  labelX: number;
  labelY: number;
  subY: number;
  labelSize: number;
  subSize: number;
  delay: number;
};

export function placeNode(n: DrawingNode): PlacedNode {
  const w = n.c === "L" ? LANE_W : MAIN_W;
  const x = colX(n.c);
  const y = ROWS[n.r];
  const isDb = n.t === "db";
  const isAgent = n.t === "agent";
  const room = isAgent ? w - 8 : w - 3;
  const half = w / 2;
  return {
    ...n,
    x,
    y,
    w,
    h: H,
    shape: isDb ? `M0 2.4 A${half} 2.4 0 0 1 ${w} 2.4 V10.6 A${half} 2.4 0 0 1 0 10.6 Z` : null,
    lip: isDb ? `M0 2.4 A${half} 2.4 0 0 0 ${w} 2.4` : null,
    labelX: isAgent ? half + 2.4 : half,
    labelY: isDb ? 7.6 : 5.9,
    subY: isDb ? 10.9 : 10.1,
    labelSize: fit(n.l, room, 0.43, 4),
    subSize: n.s ? fit(n.s, room, 0.6, 2.55) : 0,
    delay: Number((0.1 + n.r * 0.09).toFixed(2)),
  };
}

function edgePath(a: PlacedNode, b: PlacedNode, e: DrawingEdge) {
  if (a.r === b.r) {
    const cy = a.y + H / 2;
    return a.x < b.x ? `M${a.x + a.w} ${cy} H${b.x - 0.3}` : `M${a.x} ${cy} H${b.x + b.w + 0.3}`;
  }
  const x1 = a.x + a.w / 2 + (e.sx ?? 0);
  const y1 = a.y + H;
  const x2 = b.x + b.w / 2 + (e.tx ?? 0);
  const y2 = b.y - 0.3;
  if (Math.abs(x1 - x2) < 0.01) return `M${x1} ${y1} V${y2}`;
  const my = e.my ?? y1 + 4;
  return `M${x1} ${y1} V${my} H${x2} V${y2}`;
}

export function layoutDrawing(d: Drawing) {
  const nodes = d.nodes.map(placeNode);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const get = (id: string) => {
    const n = byId.get(id);
    if (!n) throw new Error(`Drawing references unknown node "${id}"`);
    return n;
  };
  const edges = d.edges.map((e) => ({ d: edgePath(get(e.a), get(e.b), e), f: !!e.f }));

  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const id of d.scope) {
    const n = get(id);
    x0 = Math.min(x0, n.x);
    y0 = Math.min(y0, n.y);
    x1 = Math.max(x1, n.x + n.w);
    y1 = Math.max(y1, n.y + n.h);
  }
  const scope: Box = { x: x0 - 3.5, y: y0 - 3.5, w: x1 - x0 + 7, h: y1 - y0 + 7 };

  return { nodes, edges, callouts: d.callouts, scope };
}

/** Separator lines and labels shared by every drawing. */
export const gridLines = [
  { x1: 39, y1: 3, x2: 39, y2: 97 },
  ...ROWS.slice(1).map((y) => ({ x1: 42, y1: y - 4.6, x2: 196, y2: y - 4.6 })),
];
export const rowLabels = [
  { x: 5, y: 7.2, text: "Delivery" },
  ...ROW_LABELS.map((text, i) => ({ x: 44, y: ROWS[i] - 1.8, text })),
];
