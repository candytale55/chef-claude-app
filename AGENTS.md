# Project Documentation Policy

## Context

- React 19 with JavaScript/JSX and Vite.
- AI integrations live in `src/utils/ai.js`.
- `src/components/MainContent.jsx` owns ingredient, provider, loading, and error state.
- Components under `src/components/` are intentionally simple and mostly presentational.
- Write source comments and JSDoc in English.

## Documentation scope

Document application-specific reasoning, not ordinary React or JavaScript syntax.

Add comments when they explain:

- Provider responsibilities, prompt rationale, browser-side API constraints, response handling, or meaningful errors in `src/utils/ai.js`.
- State relationships, provider selection, request lifecycle, or duplicate-request prevention in `MainContent.jsx`.
- The three-ingredient threshold or loading behavior in `IngredientsList.jsx`.
- Future validation, caching, provider, or workaround logic that is not self-explanatory.

Usually do not add comments to:

- `App.jsx`, `main.jsx`, `Header.jsx`, `Recipe.jsx`, or trivial utilities.
- Straightforward state declarations, JSX, event handlers, Vite setup, or CSS declarations.
- Generated files, dependencies, assets, and build output.

## Rules

- Use concise, idiomatic JSDoc only for meaningful functions, components, side effects, or constraints.
- Document parameters, returns, and errors only when useful for maintenance.
- Explain why rather than restating what the code does.
- Remove stale TODOs, tutorial comments, and redundant descriptions.
- Never invent behavior, add unrelated documentation, or change executable behavior while documenting.
