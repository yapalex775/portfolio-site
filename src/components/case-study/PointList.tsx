import type { Layer } from "@/lib/content/schema";
import { layerStyles } from "./layerStyles";

interface PointListProps {
  title: string;
  layer: Layer;
  points: readonly string[];
}

/** A highlight group: an <h4> colored by its layer, followed by bullets. */
export default function PointList({ title, layer, points }: PointListProps) {
  return (
    <div>
      <h4 className={`text-base font-bold ${layerStyles[layer].text}`}>{title}</h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-white/30">
        {points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    </div>
  );
}
