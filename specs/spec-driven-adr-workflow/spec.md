# Feature Specification: Spec-Driven ADR Workflow

## Status

Draft

## Source

Inspired by the architecture decision record documentation originally published in this repository. This fork now adopts GitHub Spec Kit as its active specification workflow.

## Problem

The project needs a consistent way to describe intended changes before implementation, especially for website features, locale-specific content, and ADR governance.

## User scenarios

### Scenario 1: Propose a website change

As a contributor, I create a specification that defines the user need, requirements, and acceptance criteria before changing Svelte components or content.

### Scenario 2: Add or update ADR guidance

As a maintainer, I can identify the affected English, German, or French content and ensure the equivalent guidance remains consistent.

### Scenario 3: Review a pull request

As a reviewer, I can compare the implementation against explicit functional and accessibility requirements.

## Functional requirements

- FR-1: The project must provide a repository constitution under `.specify/memory/constitution.md`.
- FR-2: The project must store feature specifications under `specs/<feature-name>/spec.md`.
- FR-3: Specifications must distinguish requirements, assumptions, acceptance criteria, and out-of-scope items.
- FR-4: The English, German, and French sites must expose equivalent core ADR guidance.
- FR-5: Generated content and indexes must remain reproducible through existing repository scripts.
- FR-6: The static build must succeed without server-side runtime dependencies.
- FR-7: A change affecting navigation or locale behavior must define keyboard and language fallback scenarios.
- FR-8: The project must link to GitHub Spec Kit as its active specification framework.

## Acceptance criteria

- AC-1: A contributor can find the constitution and this specification from the repository root.
- AC-2: The constitution lists project principles and quality gates.
- AC-3: The specification names testable requirements and acceptance scenarios.
- AC-4: `pnpm run check` and `pnpm run build` pass after implementation changes.
- AC-5: The website continues to build as static output in `build/`.
- AC-6: The language routing fallback resolves to `/en-001/` when no supported browser language matches.

## Affected areas

- Repository documentation
- `.specify/memory/constitution.md`
- `specs/`
- Locale content under `src/content/locales/`
- Locale routing under `src/lib/locales.js`

## Assumptions

- GitHub Spec Kit is used as a workflow and repository convention, not as a runtime dependency.
- English, German, and French remain the supported locales for this fork unless a later specification changes them.
- The original project content is retained as contextual inspiration unless explicitly replaced.

## Out of scope

- Installing or vendoring the complete Spec Kit CLI
- Translating every existing project locale
- Migrating all existing content into specifications
- Changing the build framework or deployment target

## Testing approach

1. Run static analysis with `pnpm run check`.
2. Run the content generation pipeline with `pnpm run content`.
3. Build the static site with `pnpm run build`.
4. Verify `/`, `/en-001/`, `/de-001/`, and `/fr-001/` route correctly.
5. Verify keyboard use and language picker behavior at desktop and mobile widths.

## ADR guidance

Use a separate ADR for architectural decisions that introduce lasting consequences, such as changing the build framework, locale model, deployment target, or content source structure.
