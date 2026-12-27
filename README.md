# Agentic SDLC: A System Design Challenge
Interactive technical talk in Ukrainian, with English engineering terminology.

## Run
Open `index.html` directly in a modern browser. No npm, dependencies, build, backend or network required for the presentation. External reference links are optional.

Controls: ←/→, Space, Home/End, O (overview), N (speaker notes), R (reading mode), F (fullscreen); keyboard shortcuts do not intercept form inputs. Each slide has a hash link. Simulations reset when leaving a slide in presentation mode.

## Architecture

- `index.html`: semantic presentation shell.
- `style.css`: responsive visual language, diagrams, components, accessible focus and reduced-motion.
- `components.js`: shared diagram, matrix and control rendering helpers.
- `slides/chapter-01.js`–`chapter-06.js`: slide definitions and scoped UI bindings, grouped by narrative chapters.
- `models.js`: pure deterministic models for state transitions, authorization, queue simulation, and retry statistics; no DOM or network effects.
- `app.js`: navigation, rendering lifecycle, reading mode, modal focus, deep links.
- `tests/models.test.cjs`: executable model tests using Node's built-in test runner (optional developer tool only).

Run optional tests with `node --test tests/models.test.cjs`.
The models are deliberately simple teaching examples, not security controls, production controllers or empirical results.

## Deploy to GitHub Pages

Create a repository (for example, `agentic-sdlc`), copy these files to the root and commit.
In GitHub: Settings → Pages → Build and deployment → Deploy from a branch → main / (root).
The static site requires no workflow or build. A `.nojekyll` file is included.
