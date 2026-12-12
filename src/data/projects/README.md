# Case studies

Each case study on the home page is one Markdown file in this folder. The structured
fields and the architecture diagram live in YAML frontmatter; the text below the
closing `---` is the narrative summary. Files are validated at build time, and any
mistake fails `npm run build` with a message naming the file and field (or line).

## 1. How to add a project

1. Copy `_template.md` to `<slug>.md`, e.g. `my-new-project.md`.
2. Set `slug` to match the filename (without `.md`).
3. Fill in the fields and remove the `draft: true` line.
4. Run `npm run dev` to preview at http://localhost:3000, then `npm run build` to validate.

Files starting with `_` (like the template) are validated but never published. Files
with `draft: true` are validated but hidden. This README is ignored.

## 2. Field reference

| Field | Type | Limits | Required |
|---|---|---|---|
| `slug` | string | lowercase kebab-case, max 60, must equal the filename | yes |
| `title` | string | max 80 | yes |
| `company` | string | max 80 | yes |
| `role` | string | max 60 | no |
| `period` | string | max 40 | no |
| `kind` | `professional` \| `personal` \| `freelance` | | yes |
| `order` | whole number | 1–99, ascending sort | yes |
| `draft` | boolean | default `false` | no |
| `tagline` | string | max 160 | yes |
| `stack` | list of strings | 1–12 items, each max 30; no duplicates | yes |
| `highlights` | list | 1–3 groups | yes |
| `highlights[].title` | string | max 40 | yes |
| `highlights[].layer` | layer (see below) | | yes |
| `highlights[].points` | list of strings | 1–6 items, each max 220 | yes |
| `achievements` | list | 2–5 tiles | yes |
| `achievements[].value` | string | max 12 (quote numbers, e.g. `"800+"`) | no |
| `achievements[].label` | string | max 120 | yes |
| `architecture.caption` | string | max 200 | yes |
| `architecture.nodes` | list | 2–9 nodes | yes |
| `nodes[].id` | string | lowercase letters, digits, hyphens; 1–32; unique | yes |
| `nodes[].label` | string | max 20 | yes |
| `nodes[].detail` | string | max 24 | no |
| `nodes[].layer` | layer | | yes |
| `nodes[].col` | whole number | 0–2 | yes |
| `nodes[].row` | whole number | 0–5 | yes |
| `architecture.edges` | list | up to 12 | yes (may be `[]`) |
| `edges[].from` / `edges[].to` | node id | must exist, must differ | yes |
| `edges[].label` | string | max 32 | no |
| `edges[].bidirectional` | boolean | default `false` | no |
| `links.live` / `links.source` | `https://` URL | max 200 | no |

All text fields are trimmed, must not be empty and must not contain control
characters. Unknown keys (including typos like `titel`) fail the build. YAML anchors and
aliases (`&a` / `*a`) and duplicate keys are not allowed. Each file must be 64 KB or less.

## 3. Diagram guide

Nodes sit on a grid of **3 columns** (`col` 0–2) and **up to 6 rows** (`row` 0–5), one
node per cell.

Layers and their colors:

| Layer | Name in legend | Color |
|---|---|---|
| `client` | Client | sky blue |
| `service` | Service | violet |
| `data` | Data | blue |
| `cache` | Cache | emerald |
| `infra` | Infrastructure | pink |
| `external` | External | slate |
| `legacy` | Legacy | dark slate, dashed border |

Routing rules (checked at build time):

- **Same row:** the edge is a straight horizontal line, so no node may sit in the
  columns between the two ends.
- **Different rows:** the line leaves the bottom of the upper node, runs along the gap
  under that node's row, then drops straight into the top of the lower node. No node
  may sit in the lower node's column between the two rows.
- Only one edge per pair of nodes. If data flows both ways, use `bidirectional: true`.

```
col:     0           1           2
row 0  [ A ] -----> [ B ]       [ C ]
         |
row 1    |          [ D ]
         v
row 2  [ F ]        [ E ]
```

- `A -> B`: OK (adjacent cells on the same row)
- `A -> F`: OK (nothing in column 0 at row 1)
- `A -> C`: not allowed (`B` is in the way)
- `B -> E`: not allowed (`D` is in column 1 between rows 0 and 2)

Arrowheads point at the `to` node; `bidirectional: true` adds one at the `from` end too.
Edge labels are not drawn on the lines. They appear in the **Connections** list under
the diagram, e.g. "Laravel API → MySQL · Eloquent ORM".

## 4. Markdown allowed in the body

- Paragraphs, **bold**, *italic*, `inline code`, bulleted and numbered lists, line breaks
- Links to `https:` or `mailto:` addresses only

Not allowed (the build fails): raw HTML, headings, images, code blocks, blockquotes,
horizontal rules, reference-style links, and `http:`, `javascript:`, `data:` or
relative links. The body must be 1–2000 characters.

## 5. Confidentiality checklist

Before publishing a case study, confirm that it contains:

- [ ] No internal hostnames, IP addresses, credentials or API keys
- [ ] No customer data or customer names that aren't public
- [ ] Nothing covered by an NDA, and no details of security controls
- [ ] Only high-level, generic component names in the diagram
- [ ] Only metrics you can defend in an interview

## 6. Deploying

Changes go live on the next Vercel deploy (push to git).
