import type { ArchNode } from "@/lib/content/schema";
import { layerOrder, layerStyles } from "./layerStyles";

interface ArchitectureListProps {
  nodes: readonly ArchNode[];
}

/** Text version of the diagram: nodes grouped by layer, in layer-enum order. */
export default function ArchitectureList({ nodes }: ArchitectureListProps) {
  const groups = layerOrder
    .map((layer) => ({ layer, nodes: nodes.filter((n) => n.layer === layer) }))
    .filter((g) => g.nodes.length > 0);

  return (
    <div className="space-y-4 md:sr-only">
      {groups.map(({ layer, nodes: groupNodes }) => {
        const style = layerStyles[layer];
        return (
          <div key={layer}>
            <h5 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
              <span aria-hidden="true" className={`size-2 rounded-full ${style.bg}`} />
              {style.name}
            </h5>
            <ul className="mt-2 space-y-2">
              {groupNodes.map((node) => (
                <li key={node.id} className={`border-l-2 pl-3 ${style.border}`}>
                  <span className="text-sm text-text">{node.label}</span>
                  {node.detail && <span className="ml-2 font-mono text-xs text-muted">{node.detail}</span>}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
