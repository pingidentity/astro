# Storybook Documentation Authoring Convention

The standard for how `@pingux/astro` components and stories are documented on
their Storybook Docs pages. It works with the shared Docs layout
(`.storybook/storybookDocsLayout.jsx`) and Storybook 10, and requires **no
hand-written MDX**.

This document is versioned with the code it governs. Reference
implementation: `Button` (`src/components/Button/Button.tsx`,
`src/components/Button/Button.stories.tsx`, `src/types/button.ts`).

## The rule: JSDoc by default

JSDoc is the default documentation mechanism. Storybook 10's docgen renders it
directly, so the source comment and the Docs page cannot drift.

| Documentation | Where it lives | How docgen renders it |
|---|---|---|
| Component purpose and usage guidance | JSDoc block above the component's function definition | Component Description on the Docs page; Markdown `##` headers render as sections |
| Story-specific explanation | JSDoc above the story export in `.stories.tsx` | Per-story description under each story |
| Prop defaults | `@default` tag in the prop's JSDoc | Default annotation in the Controls/props table |
| Prop description | JSDoc on the prop in the props type | Prop table row description |

Do not duplicate the same text in `parameters.docs.description.component` or
`parameters.docs.description.story`. Those escape hatches exist only for the
enumerated exception cases below.

## Interaction with the shared Docs layout

The global `docs.page` setup in `.storybook/preview.jsx` points at
`storybookDocsLayout.jsx`, which renders `Title`, `Subtitle`, `Description`,
`Primary`, `Controls`, and `Stories`. Everything the convention requires —
component description, story descriptions, prop tables — flows into that layout
from JSDoc. Do not add per-story hand-written MDX docs pages. Components still
mid-migration from the MDX era may retain their legacy `docs.page` override
until converted, but no new MDX pages are created.

## Exception cases for `parameters.docs.description`

`parameters.docs.description.component` / `.story` are allowed **only** in the
following cases:

- **E1** — The description must live on a barrel/re-export or generated surface
  where the source JSDoc is not reachable by docgen (e.g. re-exported
  components).
- **E2** — The component and story descriptions would be identical and the
  distinction itself matters; a separate story description is clearer than
  duplicating JSDoc.
- **E3** — Legacy components already using `parameters.docs.description` may
  keep it until their docs-cleanup conversion; no new usage.
- **E4** — The description text must differ per story in a way JSDoc cannot
  express (e.g. programmatically composed descriptions).

Any new case requires an amendment to this document, not a silent addition.

## Docs-page content model

| Docs-page section | Verdict | Rationale |
|---|---|---|
| Component purpose & selection guidance | **Required** | Clear selection boundaries prevent incorrect usage; docgen renders source JSDoc with Markdown headers. |
| Primary example | **Required** | Canonical usage; Tier 1 of the 4-Tier Story Model (100% of components). |
| Advanced examples | **Conditional** | Tier 2/4 variants only when enum/token variants or boundary cases genuinely aid adoption. |
| Controlled vs uncontrolled behavior | **Conditional** | Skip for presentational components; required for form/stateful components. |
| Keyboard, focus & screen-reader behavior | **Required** | Accessibility is non-negotiable; must match actual implementation. |
| Usage constraints & common pitfalls | **Conditional** | Only specific technical limitations, not general advice. |
| Relationships to other Astro components | **Conditional** | Only when selection between siblings is genuinely ambiguous (e.g. Button vs IconButton vs ToggleButton). |
| Design / Figma references | **Conditional** | Added via Storybook parameters when a Figma source exists; never hand-written MDX. |
| Implementation notes for nested config / composition APIs | **Conditional** | Keep only for genuinely nested APIs (e.g. Tabs/Panel, Table sub-components). |
| Hand-written MDX page | **Unnecessary** | The global `storybookDocsLayout` covers it; per-story `docs.page` overrides remain only for MDX-era components mid-migration. |

These verdicts are final; docgen behavior has been verified.

## Standard JSDoc section shape

The component source JSDoc block should contain, in order:

1. **Purpose paragraph** — one or two sentences on what the component is.
2. **`## When to use` / `## When NOT to use`** — Markdown headers with bullets.
   Mandatory whenever the JSDoc carries any selection guidance, so it renders
   as scannable sections. A prose-only purpose paragraph is an acceptable
   fallback for components with a single-line purpose and no selection
   guidance.
3. **Accessibility behavior section** — **Required** for components with
   interactive a11y behavior (which is most components): keyboard, focus, and
   screen-reader behavior.
4. `@default` tags on props whose defaults are non-obvious.

### A11y-accuracy rule

Any screen-reader, focus, or keyboard claim in JSDoc must match the actual
implementation, verified at authoring time. Worked example: `isLoading` in
`src/types/button.ts` originally claimed the label was "still rendered for
screen readers" while the implementation hides it with `visibility: hidden`,
which removes it from the accessibility tree. The corrected wording states the
label is visually hidden and NOT announced, and advises an `aria-label` when
that matters. Never write an a11y claim from intent; read the implementation
first.

### Inherited props

Prop JSDoc belongs on the declaring type in `src/types/*.ts`, not duplicated at
the consuming component. A prop described in a shared type file must not be
re-described in the component unless the component narrows its meaning.

## Story organization: the 4-Tier Story Model

Stories are organized in four tiers, mapped to the content model:

- **Tier 1 — Canonical `Primary`/`Default`** (100% of components). The primary
  story; satisfies the Required "Primary example" section. Carries the story
  JSDoc that introduces canonical usage.
- **Tier 2 — Visual variants** (enum/token variants). Advanced/Conditional;
  include only when variants genuinely aid adoption.
- **Tier 3 — Operational states** (`Loading`/`Disabled`/`Error`/`Empty`) for
  interactive/async components. Each state story's JSDoc must meet the same
  a11y-accuracy rule as component JSDoc — a story that demonstrates a state
  must state its a11y behavior truthfully.
- **Tier 4 — Boundary cases** (`LongTextOverflow`, `ConstrainedWidth`,
  `WithoutOptionalMedia`) for dynamic/localized/user content. Advanced/Conditional.

## Migration linkage

The docs-cleanup stories convert existing components to this convention:
Button (UXE-9242), TextField (UXE-9243), Modal (UXE-9244), tooling (UXE-9245),
generator template (UXE-9246), under epic UXE-9251. Components not yet
converted are forward-looking examples of this standard, not violations.

Public documentation lives at https://pingidentity.design and
https://storybook.pingidentity.design. Storybook reference:
https://storybook.js.org/docs.
