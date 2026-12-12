import type { CaseStudy } from "@/lib/content/projects";
import { layoutDiagram, NODE_HEIGHT, NODE_RADIUS, NODE_WIDTH } from "./diagramLayout";
import { layerStyles } from "./layerStyles";

interface ArchitectureDiagramProps {
  slug: string;
  architecture: CaseStudy["architecture"];
}

// Like an Angular component whose template loops over nodes inside an <svg>,
// but rendered once at build time with no client JS.
export default function ArchitectureDiagram({ slug, architecture }: ArchitectureDiagramProps) {
  const { viewBox, nodes, edges } = layoutDiagram(architecture.nodes, architecture.edges);
  const titleId = `${slug}-diagram-title`;
  const markerId = `${slug}-arrow`;

  return (
    <svg viewBox={viewBox} role="img" aria-labelledby={titleId} className="h-auto w-full">
      <title id={titleId}>{architecture.caption}</title>
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="8"
          markerHeight="8"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 8 4 L 0 8 z" className="fill-white/50" />
        </marker>
      </defs>

      <g>
        {edges.map((edge, i) => (
          <path
            key={i}
            d={edge.d}
            fill="none"
            strokeWidth={1}
            className="stroke-white/25"
            markerEnd={`url(#${markerId})`}
            markerStart={edge.bidirectional ? `url(#${markerId})` : undefined}
          />
        ))}
      </g>

      <g>
        {nodes.map((node) => {
          const style = layerStyles[node.layer];
          return (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                rx={NODE_RADIUS}
                strokeWidth={1}
                strokeDasharray={node.layer === "legacy" ? "4 3" : undefined}
                className={`${style.fill} ${style.stroke}`}
              />
              <text
                x={node.cx}
                y={node.y + 24}
                textAnchor="middle"
                className="fill-text font-sans text-[13px]"
              >
                {node.label}
              </text>
              {node.detail && (
                <text x={node.cx} y={node.y + 42} textAnchor="middle" className="fill-muted font-mono text-[11px]">
                  {node.detail}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
