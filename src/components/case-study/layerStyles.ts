import type { Layer } from "@/lib/content/schema";

// Complete literal class strings so Tailwind can see them. Never build these
// dynamically (e.g. `text-layer-${layer}`); Tailwind would not generate them.
export const layerStyles: Record<
  Layer,
  { name: string; text: string; fill: string; stroke: string; border: string; bg: string }
> = {
  client: {
    name: "Client",
    text: "text-layer-client",
    fill: "fill-layer-client/15",
    stroke: "stroke-layer-client/60",
    border: "border-layer-client/60",
    bg: "bg-layer-client",
  },
  service: {
    name: "Service",
    text: "text-layer-service",
    fill: "fill-layer-service/15",
    stroke: "stroke-layer-service/60",
    border: "border-layer-service/60",
    bg: "bg-layer-service",
  },
  data: {
    name: "Data",
    text: "text-layer-data",
    fill: "fill-layer-data/15",
    stroke: "stroke-layer-data/60",
    border: "border-layer-data/60",
    bg: "bg-layer-data",
  },
  cache: {
    name: "Cache",
    text: "text-layer-cache",
    fill: "fill-layer-cache/15",
    stroke: "stroke-layer-cache/60",
    border: "border-layer-cache/60",
    bg: "bg-layer-cache",
  },
  infra: {
    name: "Infrastructure",
    text: "text-layer-infra",
    fill: "fill-layer-infra/15",
    stroke: "stroke-layer-infra/60",
    border: "border-layer-infra/60",
    bg: "bg-layer-infra",
  },
  external: {
    name: "External",
    text: "text-layer-external",
    fill: "fill-layer-external/15",
    stroke: "stroke-layer-external/60",
    border: "border-layer-external/60",
    bg: "bg-layer-external",
  },
  legacy: {
    name: "Legacy",
    // Lighter text-only shade so headings reach 4.5:1; fills/strokes keep the base legacy color.
    text: "text-layer-legacy-text",
    fill: "fill-layer-legacy/15",
    stroke: "stroke-layer-legacy/60",
    border: "border-layer-legacy/60",
    bg: "bg-layer-legacy",
  },
};

/** Layers in enum order, for grouping and legends. */
export const layerOrder: readonly Layer[] = ["client", "service", "data", "cache", "infra", "external", "legacy"];
