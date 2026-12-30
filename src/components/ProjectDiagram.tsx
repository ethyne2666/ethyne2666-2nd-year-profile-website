import { useId } from "react";
import type { DiagramNode } from "@/lib/projectDesigns";

type Props = {
  title: string;
  height: number;
  nodes: DiagramNode[];
  edges: string[];
  classDiagram?: boolean;
};

export default function ProjectDiagram({ title, height, nodes, edges, classDiagram = false }: Props) {
  const marker = "arrow-" + useId().replace(/[^a-zA-Z0-9-]/g, "");
  const width = classDiagram ? 900 : 820;
  return <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-neutral-50">
    <svg role="img" aria-label={title} viewBox={`0 0 ${width} ${height}`} className="block w-full" style={{ minWidth: classDiagram ? 780 : 620 }}>
      <defs>
        <marker id={marker} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0L8 4L0 8Z" fill="#737373" />
        </marker>
      </defs>
      {edges.map((edge, index) => <path key={index} d={edge} fill="none" stroke="#737373" strokeWidth="1.6" strokeDasharray={classDiagram ? "5 4" : undefined} markerEnd={`url(#${marker})`} />)}
      {nodes.map(node => {
        const boxHeight = node.lines.length ? 46 + node.lines.length * 20 : 38;
        return <g key={node.title}>
          <rect x={node.x} y={node.y} width={node.width} height={boxHeight} rx="9" fill="#fff" stroke="#a3a3a3" />
          {node.lines.length > 0 && <path d={`M${node.x + 1} ${node.y + 34}H${node.x + node.width - 1}`} stroke="#d4d4d4" />}
          <text x={node.x + node.width / 2} y={node.y + (node.lines.length ? 23 : 24)} textAnchor="middle" fill="#171717" fontSize="14" fontWeight="650" fontFamily="system-ui, sans-serif">{node.title}</text>
          {node.lines.map((line, index) => <text key={line} x={node.x + 12} y={node.y + 54 + index * 20} fill="#404040" fontSize="12.5" fontFamily="ui-monospace, monospace">{line}</text>)}
        </g>;
      })}
    </svg>
  </div>;
}
