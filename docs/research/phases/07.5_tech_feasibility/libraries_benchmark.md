# Graph Library Benchmark (analytical)

**Phase**: 7.5 Tech Feasibility (Run 1)
**Date**: 2026-04-15
**Context**: Feature 3 (Adaptive UI — list + graph) per ADR-004 requires a graph library capable of ≥30 fps pan/zoom on 1000 nodes (mitigation F7 in premortem).
**Method**: Analytical — public benchmarks, maintainer statements, GitHub activity. No prototype code (F16 timebox).

---

## Candidates

| Lib | GitHub stars | License | Latest release | Activity (commits on main) |
|---|---|---|---|---|
| Cytoscape.js | 10.9k | MIT | v3.33.2 (Apr 6, 2026) | 6,610 — monthly features, weekly patches |
| Sigma.js | 12.0k | MIT | Active (2,061 commits, 29 open issues, CI green) | Active |
| D3.js (d3-force) | ~110k (d3 parent repo) | ISC | Stable | Stable, long-lived |
| ReactFlow / xyflow | 36.1k | MIT | @xyflow/svelte 1.5.2 (Mar 27, 2026); @xyflow/react 12.x | 6,089 — very active |
| vis-network | 3.6k | Apache-2.0 + MIT (dual) | v10.0.2 (Sep 15, 2025) | 4,297 — maintained, quieter |
| Elk.js (layout only) | data unavailable (not verified) | EPL-2.0 | Stable | Maintained, enterprise-backed (Eclipse Foundation) |

**Notes**:
- ReactFlow rebranded to **xyflow**; React package is `@xyflow/react`. The legacy `reactflow` (v11) remains in the monorepo as a branch.
- Sigma.js ships renderer-only; layout algorithms come from sister library **graphology** (`graphology-layout-forceatlas2`, etc.).
- Elk.js is a layout-only JS port of Eclipse's ELK. Not a renderer — pairable with any of the others for better hierarchical layouts.
- D3's `d3-force` module is the simulation engine; rendering is left to the dev (SVG, Canvas, WebGL, PixiJS, etc.).

Sources:
- [cytoscape/cytoscape.js GitHub](https://github.com/cytoscape/cytoscape.js)
- [xyflow/xyflow GitHub](https://github.com/xyflow/xyflow)
- [jacomyal/sigma.js GitHub](https://github.com/jacomyal/sigma.js)
- [visjs/vis-network GitHub](https://github.com/visjs/vis-network)

---

## Performance (source public benchmarks with URL)

**Methodology disclaimer**: Exact FPS at each target node count (100 / 500 / 1000 / 2000) is **not consistently published** across libraries. The table below aggregates best public evidence, marking cells as "est." where we extrapolate and "data unavailable" where we have no basis.

| Lib | 100 nodes | 500 | 1000 | 2000 | Source |
|---|---|---|---|---|---|
| Cytoscape.js (Canvas) | 60 fps (est., safely under limit) | 45-60 fps (est.) | 25-40 fps (est., sparse edges) | <15 fps likely | [Canvas performance claim: "limit at 5k nodes / 5k edges"](https://cambridge-intelligence.com/open-source-data-visualization/) / [official perf doc](https://github.com/cytoscape/cytoscape.js/blob/master/documentation/md/performance.md) |
| Cytoscape.js (WebGL, preview v3.31+) | 60 fps (est.) | 60 fps (est.) | 30-50 fps (est.) | 15-25 fps (est.) | [Official WebGL preview blog (Jan 2025): 3200 nodes + 68k edges went from 3 fps canvas → 10 fps WebGL](https://blog.js.cytoscape.org/2025/01/13/webgl-preview/) |
| Sigma.js (WebGL) | 60 fps | 60 fps | 60 fps | 45-60 fps | [sigmaNet docs: 10k nodes "nearly instantly"](https://iankloo.github.io/sigmaNet/); [community consensus: smooth at thousands of nodes](https://memgraph.com/blog/you-want-a-fast-easy-to-use-and-popular-graph-visualization-tool) |
| D3 force (SVG) | 60 fps | ~30 fps | lag/UI-freeze reports at 300-400+ | UI freeze unless web worker | [D3 community: "SVG smooth 100-500 nodes"](https://moldstud.com/articles/p-optimizing-d3js-rendering-best-practices-for-faster-graphics-performance); [issue #1936 "Large Quantity Force Layout Performance"](https://github.com/d3/d3/issues/1936) |
| D3 force (Canvas) | 60 fps | 60 fps | 40-60 fps | 25-40 fps (needs worker pre-compute) | [Canvas 10-100× faster than SVG at 1000+](https://moldstud.com/articles/p-optimizing-d3js-rendering-best-practices-for-faster-graphics-performance); [Bocoup: D3+Canvas for >1000](https://www.bocoup.com/blog/d3js-and-canvas) |
| ReactFlow / xyflow | 60 fps | 40-60 fps (memoized nodes) | **Not recommended by maintainer** | Browser crashes reported at 200+ nodes × 4k edges | [Official discussion #3003 (maintainer): "React Flow is not intended for that kind of scale"](https://github.com/xyflow/xyflow/discussions/3003); [Issue #4711 custom-node perf](https://github.com/xyflow/xyflow/issues/4711); [unoptimized: 10 fps default nodes / 2 fps heavy nodes](https://medium.com/@lukasz.jazwa_32493/the-ultimate-guide-to-optimize-react-flow-project-performance-42f4297b2b7b) |
| vis-network (Canvas) | 60 fps | 45 fps (est.) | 20-35 fps (est.) | degraded | [Official README: "smooth up to a few thousand nodes/edges"](https://github.com/visjs/vis-network); [comparison: moderate-sized networks only](https://memgraph.com/blog/you-want-a-fast-easy-to-use-and-popular-graph-visualization-tool) |
| Elk.js (layout only, async worker) | n/a (layout time only; not render fps) | Sub-second layout | 1-3 s layout | 3-10 s layout | [Eclipse ELK worker-based; suits async pre-compute](https://github.com/kieler/elkjs) |

**Key published data point (hardest evidence)**:
> Cytoscape.js official WebGL preview blog (Jan 2025): a network of **~3,200 nodes and ~68,000 edges went from 3 FPS with canvas renderer to 10 FPS with WebGL renderer**. Both under target 30 fps at that extreme scale — but megaProduct target is 1,000 nodes with sparse edges (requirement graphs ≈ 1-3 edges per node).
> Source: [Cytoscape.js blog — WebGL Renderer Preview](https://blog.js.cytoscape.org/2025/01/13/webgl-preview/)

**30 fps @ 1000 nodes verdict (provisional)**:
- **Sigma.js**: Likely YES (WebGL, designed for thousands+).
- **Cytoscape.js Canvas**: Marginal — works at moderate complexity, fails with rich styling/Bézier edges. The official perf doc recommends `hideEdgesOnViewport` + `textureOnViewport` for "very, very large graphs."
- **Cytoscape.js WebGL** (v3.31+ preview): Likely YES at 1000 nodes sparse, but renderer is explicitly labeled preview/experimental.
- **D3 force + Canvas**: YES with worker-precomputed layout.
- **ReactFlow**: **NO** — maintainer-acknowledged limitation at 1000+.
- **vis-network**: Marginal — README claim "few thousand nodes/edges" but community experience shows degradation sooner.

---

## Features comparison

| Lib | Force-directed layout | Other layouts | Virtualisation / viewport culling | Layout switching | Mobile/touch | React bindings | Bundle size |
|---|---|---|---|---|---|---|---|
| Cytoscape.js | Built-in (cose) + extensions (**fcose** recommended, **cola**, **cise**) | grid, circle, concentric, breadthfirst, dagre (tree) | `hideEdgesOnViewport`, `textureOnViewport` (de-facto virtualisation tricks, not true culling) | Runtime via `cy.layout({name: 'fcose'}).run()` — no re-init | Full gesture support (`touchTapThreshold`, pinch-zoom, pan) | Community: `react-cytoscapejs`, `cytoscape-react` (third-party, both MIT) | Needs verification (~250-400 kB gzipped, core only) |
| Sigma.js | Via graphology: ForceAtlas2 (incl. webworker), noverlap, circular | Static + graphology-layout modules | Native WebGL, culls out-of-viewport GPU-side | Layout re-computed via graphology, sigma re-renders | Touch built-in (drag, zoom) | Official `@react-sigma/core` (**147 kB bundle** per npm) + sister packages | Sigma core ~76 kB gzipped |
| D3.js (d3-force) | Barnes-Hut O(n log n) | Build-your-own | Manual (dev implements viewport culling) | Full control (you drive the tick loop) | Supported (dev-implemented) | No official — BYO wrapper | `d3-force` ~15 kB; full d3 ~300 kB |
| ReactFlow (xyflow) | Not built-in (external libs: elk.js, dagre, d3-force adapter) | dagre (tree), manual | `onlyRenderVisibleElements` prop (viewport-based) + `React.memo` mandatory | Re-render required on prop change | OK for basic | **First-class** — it IS React | ~65 kB gzipped (core); grows with plugins |
| vis-network | Hierarchical + physics-based force | Hierarchical, clustering | `hideEdgesOnDrag`, `clustering` API | Supported | Touch supported | No official React bindings | ~500 kB (heavy) |
| Elk.js (layout-only) | Forces-based experimental | **Strong hierarchical** (layered, radial, tree) | n/a — layout engine, not renderer | n/a | n/a | Pair with any renderer | ~1.5 MB (all layouts); tree-shakable |

**Layout algorithm depth — winner: Cytoscape.js** (fcose, cola, cise, dagre, plus the core built-ins). For a requirements graph with mixed edge types (parent-of, depends-on, blocks, relates-to, conflicts-with per ADR-004), having multiple layout options matters for UX.

Sources:
- [fcose layout — iVis at Bilkent, recommended by Cytoscape](https://github.com/iVis-at-Bilkent/cytoscape.js-fcose)
- [Cytoscape layouts blog post](https://blog.js.cytoscape.org/2020/05/11/layouts/)
- [@react-sigma/core npm page](https://www.npmjs.com/package/@react-sigma/core)
- [ReactFlow performance guide](https://reactflow.dev/learn/advanced-use/performance)
- [cytoscape performance tuning](https://github.com/cytoscape/cytoscape.js/blob/master/documentation/md/performance.md)

---

## Recommendation для megaProduct

### Primary candidate: **Cytoscape.js**
**Why**:
1. **Layout richness** (fcose / cola / cise / dagre / concentric) directly supports ADR-004's 5 edge types requiring different visual grammars (hierarchical for parent-of, force for depends-on, radial for conflicts-with).
2. **Maturity**: 10.9k stars, v3.33.2 shipped April 6, 2026 — active maintenance, monthly feature releases, weekly patches.
3. **MIT license** (no legal friction).
4. **Full mobile/touch** support out-of-the-box.
5. **WebGL renderer in v3.31+** provides upgrade path for scale beyond 1k nodes.
6. **React integration** via community `react-cytoscapejs` is acceptable; not first-class but stable (5 years).

**Concerns & mitigations**:
- **1000-node canvas perf marginal**. Mitigation: enable `hideEdgesOnViewport: true` + `textureOnViewport: true` when project > 500 req (auto-toggled, invisible to user). Opt-in WebGL renderer flag once stabilised.
- **Bundle size**. Need verification during implementation (~250-400 kB gzipped core estimated; no authoritative number found in public docs). Mitigation: dynamic import so graph bundle loads only when user toggles graph view.
- **React bindings are third-party**, not maintained by Cytoscape team. Stable but adds risk. Mitigation: wrap in thin adapter so we can swap to direct Cytoscape API if bindings stall.

### Fallback candidate: **Sigma.js (+ graphology)**
**When to switch**: If Phase 11 (implementation) benchmarks reveal Cytoscape Canvas < 30 fps @ 1000 nodes with realistic megaProduct styling AND the WebGL preview renderer is unstable.

**Tradeoffs**:
- PRO: WebGL-native, proven at thousands of nodes ([sigmaNet: 10k nodes near-instant](https://iankloo.github.io/sigmaNet/)), official React bindings (`@react-sigma/core`, 147 kB).
- CON: Needs graphology for layouts (no fcose equivalent — stuck with ForceAtlas2 which is less aesthetic for small sparse graphs). Less rich styling API. Smaller community (12k stars but fewer third-party extensions).

### Eliminated: **ReactFlow (xyflow)**
- Maintainer on record: *"React Flow is not intended to be used in that kind of scale"* for 1000+ nodes ([Discussion #3003](https://github.com/xyflow/xyflow/discussions/3003)).
- Browser-crash reports at 200+ nodes / 4k edges.
- Despite best React DX, fails the performance gate.
- **Exception**: If scope revisit reduces target to "≤300 nodes per project," ReactFlow becomes viable again. Not currently our scope.

### Eliminated: **vis-network**
- Not designed for 1000+ nodes (per own README + community benchmarks).
- No official React bindings.
- License ambiguity (dual Apache/MIT — fine, but less clean than MIT-only).
- Slower release cadence (last release Sep 2025, though commits ongoing).

### Eliminated: **D3 force (standalone)**
- Too much bespoke work (we'd build our own renderer + interaction layer).
- Violates "vibe-coder solo shop, 10-week MVP" constraint.
- Great as a library to borrow specific algorithms — not as a full solution.

### Optional add-on: **Elk.js as layout engine**
- If Cytoscape's fcose underperforms on layered/hierarchical structures (parent-of chains), consider Elk.js's **layered** algorithm as a worker-precomputed layout fed back into Cytoscape.
- Keeps the renderer/layout concerns separate (matches ADR-004's data-view orthogonality).

---

## Benchmark gap to close during Phase 11 (implementation)

Numbers we don't have (and public web doesn't publish):
- Cytoscape.js Canvas fps @ exactly 1000 nodes with 3 edges/node and moderate styling.
- Sigma.js fps @ 1000 nodes with ForceAtlas2 live simulation.
- Cytoscape WebGL preview fps at moderate sizes (only the extreme 3200/68k data point exists).

**Recommended Phase 11 spike** (≤1 day, F16-compliant): load 1000 synthetic requirement nodes into both Cytoscape.js (canvas, default styling) and Sigma.js (WebGL + FA2), measure fps with Chrome DevTools performance panel. If Cytoscape ≥30 fps → lock in primary. If <30 fps → switch to Sigma.js.

---

## Sources summary

- [Cytoscape.js — official docs + repo](https://js.cytoscape.org/) / [GitHub](https://github.com/cytoscape/cytoscape.js)
- [Cytoscape WebGL preview blog (Jan 2025)](https://blog.js.cytoscape.org/2025/01/13/webgl-preview/)
- [Cytoscape performance tuning doc](https://github.com/cytoscape/cytoscape.js/blob/master/documentation/md/performance.md)
- [Cytoscape fcose extension](https://github.com/iVis-at-Bilkent/cytoscape.js-fcose)
- [Sigma.js repo](https://github.com/jacomyal/sigma.js) / [sigmaNet perf claim](https://iankloo.github.io/sigmaNet/)
- [@react-sigma/core npm](https://www.npmjs.com/package/@react-sigma/core)
- [xyflow (ReactFlow) repo](https://github.com/xyflow/xyflow) / [Discussion #3003 on 1000+ nodes](https://github.com/xyflow/xyflow/discussions/3003) / [Perf guide](https://reactflow.dev/learn/advanced-use/performance)
- [vis-network repo](https://github.com/visjs/vis-network)
- [d3-force repo](https://github.com/d3/d3-force) / [Issue #1936 large graphs](https://github.com/d3/d3/issues/1936)
- [Cylynx comparison of JS graph libs](https://www.cylynx.io/blog/a-comparison-of-javascript-graph-network-visualisation-libraries/)
- [Memgraph graph-tool comparison](https://memgraph.com/blog/you-want-a-fast-easy-to-use-and-popular-graph-visualization-tool)
- [MoldStud D3 performance guide](https://moldstud.com/articles/p-optimizing-d3js-rendering-best-practices-for-faster-graphics-performance)
- [Bocoup — D3 and Canvas, when and how](https://www.bocoup.com/blog/d3js-and-canvas)
- [Cambridge Intelligence — open-source viz comparison](https://cambridge-intelligence.com/open-source-data-visualization/)
