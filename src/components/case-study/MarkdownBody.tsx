import type { ReactNode } from "react";
import type { Nodes, Root } from "mdast";

// Allowlist renderer for the validated mdast AST. Only known node types become
// elements; text is rendered as React text (escaped). No HTML strings, ever.

function renderChildren(children: readonly Nodes[]): ReactNode[] {
  return children.map((child, i) => renderNode(child, i));
}

function renderNode(node: Nodes, key: number): ReactNode {
  switch (node.type) {
    case "paragraph":
      return <p key={key}>{renderChildren(node.children)}</p>;
    case "text":
      return node.value;
    case "strong":
      return (
        <strong key={key} className="font-semibold text-text">
          {renderChildren(node.children)}
        </strong>
      );
    case "emphasis":
      return <em key={key}>{renderChildren(node.children)}</em>;
    case "inlineCode":
      return (
        <code key={key} className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.9em]">
          {node.value}
        </code>
      );
    case "break":
      return <br key={key} />;
    case "list":
      return node.ordered ? (
        <ol key={key} className="list-decimal space-y-1 pl-5">
          {renderChildren(node.children)}
        </ol>
      ) : (
        <ul key={key} className="list-disc space-y-1 pl-5">
          {renderChildren(node.children)}
        </ul>
      );
    case "listItem":
      return <li key={key}>{renderChildren(node.children)}</li>;
    case "link": {
      const external = node.url.startsWith("https:");
      return (
        <a
          key={key}
          href={node.url}
          className="text-accent underline underline-offset-2 hover:no-underline"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {renderChildren(node.children)}
        </a>
      );
    }
    default:
      // Defense in depth: anything not explicitly allowed renders nothing.
      return null;
  }
}

export default function MarkdownBody({ root }: { root: Root }) {
  return <div className="space-y-3 text-muted">{renderChildren(root.children)}</div>;
}
