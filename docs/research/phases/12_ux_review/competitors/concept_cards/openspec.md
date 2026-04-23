# OpenSpec

**Tagline**: Open-source spec framework for coding agents, with delta-based change tracking in a CLI.

---

## Neutral description

OpenSpec is a TypeScript CLI tool that stores specifications as Markdown files in a project repository and tracks changes as "deltas" marked ADDED, MODIFIED, or REMOVED. It is designed for brownfield codebases: a team adopts it by running `openspec init`, which adds an `openspec/` folder and optional AGENTS.md/CLAUDE.md entries so coding agents pick up the spec automatically. The CLI can render a dependency graph between specs (command-line output, not an interactive UI). The project launched with Y Combinator in the W26 batch and reached over 27,000 GitHub stars in under six months; v1.2.0 shipped in early 2026 with profiles and support for Pi and Kiro. Free and open source (MIT-style license).

## Source

- https://openspec.dev/
- https://github.com/Fission-AI/OpenSpec/
- https://www.ycombinator.com/launches/Pdc-openspec-the-spec-framework-for-coding-agents
