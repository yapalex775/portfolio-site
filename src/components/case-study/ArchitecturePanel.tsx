import type { CaseStudy } from "@/lib/content/projects";
import ArchitectureDiagram from "./ArchitectureDiagram";
import ArchitectureList from "./ArchitectureList";
import { layerOrder, layerStyles } from "./layerStyles";

interface ArchitecturePanelProps {
  slug: string;
  architecture: CaseStudy["architecture"];
}

export default function ArchitecturePanel({ slug, architecture }: ArchitecturePanelProps) {
  const labelOf = new Map(architecture.nodes.map((n) => [n.id, n.label]));
  const usedLayers = layerOrder.filter((layer) => architecture.nodes.some((n) => n.layer === layer));

  return (
    <div className="dot-grid rounded-2xl border border-border bg-surface-2 p-5 sm:p-6">
      <h4 className="text-base font-medium text-text">System architecture</h4>

      <figure className="mt-4">
        <div className="hidden md:block">
          <ArchitectureDiagram slug={slug} architecture={architecture} />
        </div>
        <ArchitectureList nodes={architecture.nodes} />
        <figcaption className="mt-4 text-sm text-muted">{architecture.caption}</figcaption>
      </figure>

      <ul aria-label="Legend" className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        {usedLayers.map((layer) => (
          <li key={layer} className="flex items-center gap-2 font-mono text-xs text-muted">
            <span aria-hidden="true" className={`size-2.5 rounded-sm ${layerStyles[layer].bg}`} />
            {layerStyles[layer].name}
          </li>
        ))}
      </ul>

      {architecture.edges.length > 0 && (
        <div className="mt-5 border-t border-border pt-4">
          <h5 className="font-mono text-xs uppercase tracking-wider text-muted">Connections</h5>
          <ul className="mt-2 space-y-1.5 text-sm text-text">
            {architecture.edges.map((edge, i) => (
              <li key={i}>
                {labelOf.get(edge.from)} {edge.bidirectional ? "↔" : "→"} {labelOf.get(edge.to)}
                {edge.label && <span className="text-muted"> · {edge.label}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
