# Graph Report - .  (2026-07-09)

## Corpus Check
- Corpus is ~1,098 words - fits in a single context window. You may not need a graph.

## Summary
- 70 nodes · 59 edges · 15 communities (6 shown, 9 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- TypeScript Compiler Options
- Project Docs & Framework Notes
- Dev Dependencies
- Package Metadata & Runtime Deps
- Root Layout
- NPM Scripts
- Home Page
- TSConfig File Scope
- ESLint Config
- Next.js Config
- PostCSS Config
- File Icon Asset
- Globe Icon Asset
- Next.js Logo Asset
- Window Icon Asset

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Next.js` - 6 edges
3. `scripts` - 5 edges
4. `This is NOT the Next.js You Know (Agent Rules)` - 3 edges
5. `Home()` - 2 edges
6. `paths` - 2 edges
7. `next/font` - 2 edges
8. `Geist (font family)` - 2 edges
9. `Vercel` - 2 edges
10. `geistSans` - 1 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --references--> `Vercel Logomark (SVG)`  [EXTRACTED]
  app/page.tsx → public/vercel.svg
- `This is NOT the Next.js You Know (Agent Rules)` --references--> `Next.js`  [EXTRACTED]
  AGENTS.md → README.md
- `CLAUDE.md Project Instructions` --references--> `This is NOT the Next.js You Know (Agent Rules)`  [EXTRACTED]
  CLAUDE.md → AGENTS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Repo-level documentation establishing Next.js project conventions** — claude_instructions, agents_nextjs_agent_rules, readme_nextjs [INFERRED 0.75]

## Communities (15 total, 9 thin omitted)

### Community 0 - "TypeScript Compiler Options"
Cohesion: 0.12
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 1 - "Project Docs & Framework Notes"
Cohesion: 0.22
Nodes (10): This is NOT the Next.js You Know (Agent Rules), node_modules/next/dist/docs/ (bundled Next.js docs), CLAUDE.md Project Instructions, app/page.tsx, create-next-app, Development Server (npm/yarn/pnpm/bun dev), Geist (font family), next/font (+2 more)

### Community 2 - "Dev Dependencies"
Cohesion: 0.22
Nodes (9): devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+1 more)

### Community 3 - "Package Metadata & Runtime Deps"
Cohesion: 0.25
Nodes (7): dependencies, next, react, react-dom, name, private, version

### Community 4 - "Root Layout"
Cohesion: 0.40
Nodes (3): geistMono, geistSans, metadata

### Community 5 - "NPM Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

## Knowledge Gaps
- **51 isolated node(s):** `geistSans`, `geistMono`, `metadata`, `eslintConfig`, `nextConfig` (+46 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `compilerOptions` connect `TypeScript Compiler Options` to `TSConfig File Scope`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Dev Dependencies` to `Package Metadata & Runtime Deps`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Why does `scripts` connect `NPM Scripts` to `Package Metadata & Runtime Deps`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `geistSans`, `geistMono`, `metadata` to the rest of the system?**
  _51 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript Compiler Options` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._