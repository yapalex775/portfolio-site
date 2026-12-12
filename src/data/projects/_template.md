---
# Unique id, also the page anchor (/#example-project). Lowercase letters, digits and
# single hyphens, max 60 chars. Must equal the filename without ".md" (not checked for
# files starting with "_", like this template).
slug: example-project
# Card heading. Required, max 80 chars.
title: Example project
# Employer or client name shown in the eyebrow line. Required, max 80 chars.
company: Example Company
# Optional. Your role, shown after the company. Max 60 chars.
role: Senior Developer
# Optional. When you worked on it, e.g. "2023 – 2024". Max 40 chars.
# period: 2023 – 2024
# One of: professional, personal, freelance. Shown as a small badge.
kind: professional
# Sort position on the page, ascending. Whole number 1–99.
order: 99
# true hides the project from the site (it is still validated). Optional, default false.
# Remove this line to publish.
draft: true
# One-sentence summary under the title. Required, max 160 chars.
tagline: A short sentence that explains what the project is and who it serves.
# Technology tags. 1–12 items, each max 30 chars, no duplicates.
stack: [Laravel, React.js, MySQL]
# Bullet groups (1–3). Each has a title (max 40 chars), a layer that sets its color
# (client, service, data, cache, infra, external, legacy) and 1–6 points (max 220 chars each).
highlights:
  - title: Backend
    layer: service
    points:
      - What you built on the server side
      - Another backend point
  - title: Frontend
    layer: client
    points:
      - What you built in the browser
# Outcome tiles (2–5). value is optional (max 12 chars, quote numbers like "800+");
# label is required (max 120 chars). Tiles without a value show a check icon.
achievements:
  - value: "50%"
    label: faster page loads (only use metrics you can defend in an interview)
  - label: An outcome without a number
# The diagram. Grid: 3 columns (col 0–2) by up to 6 rows (row 0–5); one node per cell.
architecture:
  # Shown under the diagram and used as its accessible title. Required, max 200 chars.
  caption: High-level architecture (simplified)
  # 2–9 nodes. id: lowercase letters, digits, hyphens (max 32), unique.
  # label: max 20 chars. detail: optional, max 24 chars. layer: see highlights above.
  nodes:
    - { id: web, label: Web app, detail: React.js, layer: client, col: 1, row: 0 }
    - { id: api, label: Laravel API, layer: service, col: 1, row: 1 }
    - { id: db, label: MySQL, layer: data, col: 0, row: 1 }
  # Up to 12 edges. from/to are node ids. label: optional, max 32 chars (shown in the
  # Connections list). bidirectional: optional, default false (arrowheads at both ends).
  # A straight edge on one row must not pass through another node, and a vertical run
  # must not pass through a node in the target column. Only one edge per pair of nodes.
  edges:
    - { from: web, to: api, label: HTTPS }
    - { from: api, to: db, label: queries }
# Optional links, https:// only, shown as "Live site" / "Source" buttons.
# links:
#   live: https://example.com
#   source: https://github.com/example/example
---
This is the narrative summary shown on the card. Use **bold**, *italic*, `inline code`, lists and https: or mailto: links only.
