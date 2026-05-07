# System Design Visualizer Design System

## Brand Position

System Design Visualizer makes complex architecture visible. It is a local-first canvas for engineers, architects, educators, and technical founders who need to map services, data flow, failure paths, and design tradeoffs without turning the interface into a dense dashboard.

The brand should feel like a precision instrument: black, quiet, technical, legible, and decisive. The product is not a generic AI tool. It is an architecture workbench.

## Core Idea

**Make architecture visible.**

Every visual decision should support one promise: a messy system becomes a readable map.

Use this sentence as the north star for landing pages, product surfaces, empty states, export screens, and marketing assets.

## Logo Direction

### Concept

The logo is a reduced **SDV system mark**: a nested frame, routed path, and selected node. It should read as:

- a system boundary
- a dependency route
- a focused diagram node
- a subtle `S` path inside a technical frame

Do not use literal servers, clouds, robots, sparkles, or generic network icons. The mark should be geometric enough for an app icon and precise enough for a toolbar wordmark.

### Mark Construction

- Outer shape: square technical frame with one open corner.
- Inner gesture: one continuous routed line that implies an `S`.
- Nodes: two small square or circular endpoints.
- Accent: one amber active node or route segment.
- Radius: 4px to 8px max.
- Stroke: even, mechanical, never hand-drawn.

### Wordmark

Use the full name in product and marketing contexts:

`System Design Visualizer`

Short UI contexts may use:

`SDV`

The wordmark should be set in a refined grotesk or Swiss rational sans. Use normal or medium weight. Avoid heavy all-caps branding except for tiny utility labels.

## Palette

Black is the brand. Amber is the signal.

| Token | Hex | Use |
| --- | --- | --- |
| `--sdv-black` | `#020202` | Primary background, hero, chrome |
| `--sdv-graphite` | `#141414` | Panels, raised surfaces |
| `--sdv-charcoal` | `#202020` | Secondary surfaces, grids |
| `--sdv-ash` | `#75716A` | Hairlines, muted labels |
| `--sdv-cream` | `#F3F0E8` | Primary text |
| `--sdv-amber` | `#FFB000` | CTAs, active routes, selected nodes |
| `--sdv-amber-soft` | `#FFB00024` | Subtle selected backgrounds |
| `--sdv-red` | `#EF4444` | Destructive/error only |
| `--sdv-green` | `#22C55E` | Success only |

### Color Rules

- Use black or graphite as the dominant surface in every major view.
- Use amber sparingly. It should mean action, focus, selected path, or active state.
- Keep existing semantic colors for true system states only.
- Avoid purple/blue AI gradients, rainbow diagrams, neon glows, and decorative color noise.
- Prefer hairline contrast over thick borders.

## Typography

Use a Swiss rational sans or refined grotesk.

Preferred stack:

```css
font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

Marketing typography should feel calmer and larger than the current app chrome:

- Hero headline: 72px to 112px desktop, 44px to 56px mobile.
- Section headline: 40px to 64px desktop, 32px to 40px mobile.
- Product panel label: 11px to 13px.
- Body copy: 15px to 18px.
- Utility labels: 11px to 12px, medium weight, neutral tracking.

Do not use gradient text. Do not overuse uppercase. Avoid long wrapped headlines.

## Layout Principles

- Spacious first, dense only where the canvas needs it.
- Use a 12-column marketing grid and a strict product shell grid.
- Major landing sections should have generous vertical space and one clear visual job.
- Product screens should prioritize canvas clarity over decorative panels.
- Avoid identical card rows. Use editorial offsets, crop frames, and diagram-led sections.
- Keep border radius between 4px and 8px unless a native component requires otherwise.

## Landing Page Direction

The landing page should follow the eight-section visual rhythm from the generated concept set:

1. **Hero**: full-bleed black, luminous amber architecture diagram, headline `See the system.`
2. **Use Cases**: mini minimalist proof bar, no fake logos or metrics.
3. **Feature Grid**: off-grid editorial layout with three sparse feature blocks.
4. **Product Showcase**: large canvas UI panel stack with dependency routes.
5. **Workflow**: four-step gapless bento: Describe, Generate, Refine, Present.
6. **Visual Explanations**: side-image section showing diagram-to-walkthrough transformation.
7. **Pricing / Access**: two restrained paths, no cluttered comparison table.
8. **Final CTA**: atmospheric black room, amber projected diagram, `Make architecture visible.`

### Landing Copy Tone

Use short, concrete lines:

- `See the system.`
- `Turn architecture into diagrams people understand.`
- `A canvas for serious systems.`
- `Explain what changed.`
- `Make architecture visible.`

Avoid:

- `unleash`
- `revolutionize`
- `next-gen`
- `seamless`
- `powerful solution`
- generic AI claims

## Product UI Direction

The editor should feel like a technical instrument, not a SaaS dashboard.

### Canvas

- Background: near-black with subtle dot/grid texture.
- Default nodes: graphite fill, low-contrast border, readable cream labels.
- Selected node: amber border or amber route highlight, not full-card glow.
- Groups: transparent fill, hairline boundary, subtle label.
- Edges: semantic type colors may remain, but amber is reserved for selected/active route emphasis.
- Minimap and controls: quiet graphite surfaces with hairline borders.

### Panels

- Use matte graphite panels over black.
- Labels should be small, calm, and precise.
- Prefer compact controls, icon buttons with tooltips, and segmented controls for modes.
- Avoid stacked cards inside cards.
- Use amber only for primary action, active selection, or high-value focus state.

### Simulation

Simulation should read as a route inspection:

- Active route: amber path highlight with restrained motion.
- Visited path: cream/gray route with lower opacity.
- Active node: amber outline plus small pulse, not a large glow.
- Traffic dots: small and sparse.

## Imagery

Use imagery as a structural material on marketing pages:

- luminous architecture diagrams emerging from black
- matte black product surfaces
- smoked glass and brushed metal
- projected diagrams in dark rooms
- layered diagram crop frames
- subtle technical grids and scanline texture

Do not use:

- generic office photography
- cliché robots
- floating blobs
- purple/blue AI mesh gradients
- meaningless abstract spheres

## Motion

Motion should imply clarity and inspection:

- diagram paths drawing in
- selected node focus transitions
- panel stack parallax
- route scrub/replay
- fade-through section reveals

Keep motion short and purposeful. Avoid constant ambient animation that competes with the canvas.

## Components

### Primary Button

- Amber background, black text.
- Radius: 999px for marketing CTAs, 6px to 8px inside product chrome.
- Hover: slightly brighter amber or subtle lift.
- Do not use multiple identical primary buttons in one viewport.

### Secondary Action

- Underlined text link or ghost button.
- Cream or ash text.
- Amber arrow or underline only on hover/focus.

### Cards / Panels

- Use panels for real grouped tools, pricing paths, or repeated content.
- Do not use cards as page-section wrappers.
- Keep shadows extremely subtle; rely on surface contrast and hairlines.

### Diagram Nodes

- Shape language: rounded rectangles, cylinders for databases, small square handles.
- Active/selected: amber route or node stroke.
- Idle: graphite/ash.
- Error/warning states: semantic colors only when tied to analysis findings.

## Accessibility

- Maintain at least 4.5:1 contrast for all primary text.
- Amber CTAs need black text for contrast.
- Do not communicate route state by color only; pair color with selection outline, label, motion, or icon.
- Keep hit targets at least 40px in product chrome where practical.
- Respect reduced-motion preferences.

## Implementation Notes

When updating `src/styles.css`, migrate gradually from the current indigo-heavy theme toward the SDV palette. Do not break existing edge-type semantics unless the graph design is updated at the same time.

Suggested CSS variables:

```css
@theme {
  --color-canvas-bg: #020202;
  --color-sidebar-bg: #141414;
  --color-panel-bg: #202020;
  --color-border: #33312d;
  --color-accent: #ffb000;
  --color-accent-hover: #ffc13d;
  --color-text-primary: #f3f0e8;
  --color-text-secondary: #b8b2a8;
  --color-text-muted: #75716a;
  --color-node-bg: #181818;
  --color-node-border: #38352f;
  --color-node-selected: #ffb000;
}
```

## Anti-Patterns

Do not ship:

- purple/blue AI gradients
- random glowing orbs
- overpacked dashboard panels
- fake metrics
- logo walls with meaningless brands
- long marketing paragraphs
- glassmorphism stacks without purpose
- thick neon glows
- decorative diagrams that do not explain a system

## Design Review Checklist

Before merging visual work, check:

- Does the view make system structure easier to read?
- Is black still the dominant brand surface?
- Is amber reserved for action, focus, or active route?
- Is the layout spacious enough?
- Is there one clear CTA or primary task?
- Are labels readable at real screen sizes?
- Are diagrams useful, not decorative?
- Does this still feel like System Design Visualizer?

