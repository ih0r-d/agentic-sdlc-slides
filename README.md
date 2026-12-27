# Agentic SDLC: A System Design Challenge
Interactive technical talk in Ukrainian, with English engineering terminology.

## Run
Open `index.html` directly in a modern browser. No npm, dependencies, build, backend or network required for the presentation. External reference links are optional.

Controls: ←/→, Space, Home/End, O (overview), N (speaker notes), R (reading mode), F (fullscreen). Keyboard shortcuts do not intercept form inputs. On progressive slides, Next / → / Space reveal the next fragment, then move to the next slide; Previous / ← reverse the reveal. Returning to the previous slide lands on its final reveal. Reading mode shows every fragment and the stage details at once. Each slide has a hash link. Simulations reset when leaving a slide in presentation mode.

## Architecture

- `index.html`: semantic presentation shell.
- `style.css`: responsive visual language, diagrams, components, accessible focus and reduced-motion.
- `components.js`: shared diagram, matrix and control rendering helpers.
- `slides/chapter-01.js`–`chapter-06.js`: slide definitions and scoped UI bindings, grouped by narrative chapters.
- `models.js`: pure deterministic models for state transitions, authorization, queue simulation, and retry statistics; no DOM or network effects.
- `app.js`: navigation, rendering lifecycle, reading mode, modal focus, deep links.
- `tests/*.test.cjs`: executable model and content tests using Node's built-in test runner (optional developer tool only).
- `.github/workflows/pages.yml`: validation and static-only GitHub Pages deployment.
- Progressive slides declare `revealSteps` and numbered `data-reveal` elements; `app.js` owns the interaction and emits a locally scoped `slide:reveal` event when the presenter advances.

Run optional tests with `node --test tests/*.test.cjs`.
The models are deliberately simple teaching examples, not security controls, production controllers or empirical results.

## Deploy to GitHub Pages

1. Repository **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Merge the pull request into `main` (or run the workflow manually on `main`).
3. The workflow validates JavaScript and tests before uploading only the static website files, and deploys via the protected `github-pages` environment.

Expected project URL: https://ih0r-d.github.io/agentic-sdlc-slides/

The deployment workflow does not require npm, a build, server or repository secrets. Pull requests run validation only; they do not publish. Restrict the `github-pages` environment to the default branch for additional protection.

See [GitHub Docs — Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

The local presentation still opens directly from `index.html`.
