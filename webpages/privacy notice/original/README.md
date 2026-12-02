# Mechanism 3 — Privacy notice link (original baseline)

This is the **unmutated original** website for the study *Evaluating Accessibility Testing Tools for Detecting Inaccessible Security Information in Software*.

## Purpose and supporting literature

Inspired by Schnell and Roy (2021), *Website Privacy Notification for the Visually Impaired*. The homepage displays a text link labelled **Privacy** in the **footer at the bottom**. Clicking the link navigates to a separate, readable privacy-notice page. This location and wording reflect characteristics reported in the paper; they are **not** accessibility defects by themselves.

The normal version uses readable text, a descriptive and keyboard-accessible link, adequate focus indication, and a working destination. No deliberate accessibility mutations have been applied. It is an intended accessible baseline, **not a claim of independently audited WCAG 2.2 conformance**.

## Files

- `index.html`: full realistic marketing landing page; the Privacy footer link is the target mechanism
- `privacy.html`: working, illustrative privacy notice destination
- `styles.css`: shared responsive visual style
- `script.js`: optional demo request form confirmation; no network requests/storage
- `assets/workflow-overview.svg`: local explanatory graphic (with meaningful alt text)

## How to run

Open `index.html` in Chrome. The site works **offline**, with no third-party dependencies. Click **Privacy** at the bottom of the page to open `privacy.html`. For more reliable browser-extension testing, start a local server from this directory:

```bash
python3 -m http.server 8000
```

Then browse `http://localhost:8000/` and `http://localhost:8000/privacy.html`.

## What is functional?

- Header and footer navigation anchors
- Footer Privacy link that opens a standalone privacy notice
- Native expandable FAQ sections
- Accessible labeled demo contact form with HTML validation and an on-page success message
- Plan comparison table with header cells and scroll container for narrow screens
- Responsive layout and keyboard focus styles

The demonstration form does **not** send, store, or transmit inputs. Use only synthetic data.

## Future experiment

Keep this original directory unchanged. Create a separate `mutated/` copy and document any six Ma11y-inspired accessibility mutations (five on ordinary elements, one on the Privacy link). Map each candidate defect to WCAG 2.2 and W3C failures, and validate the ground truth. Run WAVE, IBM Equal Access Accessibility Checker, and axe DevTools on consistent rendered page states; identify individual element findings rather than rely on total issue counts.
