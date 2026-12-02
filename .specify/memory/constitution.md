# Project Constitution

## Purpose

This repository publishes a multilingual architecture decision record (ADR) guide for English, German, and French.

The original project remains the source of inspiration. GitHub Spec Kit governs how new features, changes, and documentation are specified before implementation.

## Core principles

1. **Specification first**: Significant behavior changes begin with a specification describing user intent, requirements, and acceptance scenarios.
2. **ADR traceability**: Architecture decisions must explain context, options, decision rationale, consequences, and status.
3. **Static-first publishing**: The website must remain prerenderable as static content and deploy through GitHub Pages.
4. **Multilingual parity**: English, German, and French pages should keep equivalent navigation and core guidance; translations must preserve meaning.
5. **Progressive enhancement**: Core content must be usable without JavaScript. Interactive controls enhance navigation and display preferences.
6. **Accessibility**: Pages must provide semantic markup, keyboard navigation, visible focus, sufficient contrast, and assistive-technology labels.
7. **Minimal dependencies**: Add dependencies only when they provide clear, maintainable value.
8. **Reproducible builds**: Generated content, indexes, and sitemap files must be produced through repository scripts rather than manual edits.

## Quality gates

Before merging a change, run:

- `pnpm install --frozen-lockfile`
- `pnpm run content`
- `pnpm run check`
- `pnpm run build`

Every specification must include:

- A clear problem statement
- User scenarios
- Functional requirements
- Acceptance criteria
- Affected pages or components
- Accessibility considerations
- Testing approach

## Governance

The current repository maintainers approve specifications and ADR decisions. A specification becomes implementation-ready only after requirements are explicit and testable. A later specification supersedes this constitution only through a documented review and approved repository change.
