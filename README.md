# Step reporting concepts

An interactive prototype for four ways members can self-report moving between the
post-document-creation steps: **review documents → sign & notarize → fund trust**.

Each concept places the "mark this step done" control differently:

| Concept | Where the control lives |
| --- | --- |
| **Floating action bar** | Pill that floats over the page, bottom center |
| **Top action card** | Status card in the page header, top right |
| **Bottom of page** | Inline card after the page content |
| **Fixed footer** | Bar pinned to the bottom of the app frame |

This is a static mock. It is not wired to the component library or any live service,
but it uses the real Trust & Will color swatches and type scale so it reads as the real
product.

## Run locally

No build step and no dependencies. Use the bundled no-cache server so edits show
up on a normal reload (plain `python3 -m http.server` caches CSS and JS):

```bash
cd tw-step-reporting-prototype
python3 serve.py            # defaults to port 4599
```

Then open http://localhost:4599. Opening `index.html` directly with `file://` also works.
Any static server works for a quick look, but `serve.py` sends `Cache-Control: no-store`
so you always get the latest files without a hard refresh.

## Using the prototype

A dev toolbar runs across the top:

- **Concept** — switch between the four treatments.
- **View** — desktop or mobile frame.
- **Flow** — step back and forward through the journey (Dashboard → Review → Sign → Fund → Complete).
- **Reset state** — return to the dashboard in the "review your documents" step.

Every flow starts on the dashboard in the review step and advances linearly. The hero
and milestone card on the dashboard, and the step CTA, all move the user to the next
step. Marking a step complete shows a confirmation and advances.

## Deploy to GitHub Pages

The site is plain HTML/CSS/JS at the repo root, so Pages needs no configuration.

1. Push this folder to a GitHub repo (root of the repo, or a `docs/` folder).
2. In the repo, **Settings → Pages**.
3. **Source**: Deploy from a branch. **Branch**: `main`, folder `/ (root)` (or `/docs`).
4. Save. The site publishes at `https://<org-or-user>.github.io/<repo>/`.

## Files

- `index.html` — page shell, fonts, and the dev toolbar.
- `styles.css` — real T&W color tokens, type scale, layout, and the four CTA treatments.
- `app.js` — screens, state machine, inline SVG icons, and flow logic.

## Notes

- Body copy uses **DM Sans**. Titles use **Fraunces** as a stand-in for the proprietary
  New Spirit typeface, which is not free to redistribute.
- Responsive behavior is included but was a nice-to-have, not a requirement; the mobile
  frame is the primary small-screen reference.
