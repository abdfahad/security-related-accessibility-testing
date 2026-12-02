# Evaluating Automated Accessibility Testing Tools in Detecting and Reporting Security-Related Accessibility Defects

## Overview

This repository contains **three controlled, browser-based experimental websites** developed to evaluate the ability of automated accessibility testing tools to identify and report accessibility defects in security- and privacy-related interface elements. Each website has two distinct versions:

- **`original/`** — an implementation with **no deliberately injected accessibility mutations**. It is a baseline, **not** a certification of WCAG conformance.
- **`mutated/`** — the corresponding implementation with **six deliberately introduced mutations**: five affecting ordinary, non-security content or controls and one affecting the security/privacy mechanism.


**Total:** Three mechanisms; 18 injected mutations (15 non-security and 3 security/privacy-related). The mutation design draws on Tafreshipour et al., [*Ma11y: A Mutation Framework for Web Accessibility Testing*](https://doi.org/10.1145/3650212.3652113) (ISSTA 2024). Although Ma11y was based on **WCAG 2.1**, the intended conformance requirements in this experiment are mapped to **WCAG 2.2**.

The automated accessibility testing tools evaluated in the experiment are **WAVE**, **IBM Equal Access Accessibility Checker**, and **axe DevTools** (Chrome browser extensions). The repository also includes experimental screenshots and three exported IBM Equal Access reports to support the analysis of accessibility issue detection and reporting. The screenshots are primarily meant for the report presentation analysis hence might not show full details of all issues.

The websites share the fictional **Northstar Workspace** branding and are front-end research demonstrations. They have **no real authentication or account updates** and should not be used with real credentials or personal data.

## Directory structure

```text
accessibility-testing-experiment/
├── README.md
├── screenshots/                      # Screenshots documenting the experiment
├── reports/                          # Three exported IBM Equal Access reports
└── webpages/                         # Original and mutated experimental websites
    ├── privacy notice/
    │   ├── original/
    │   │   ├── index.html                 # Landing page with footer Privacy link
    │   │   ├── privacy.html               # Linked privacy policy page
    │   │   ├── styles.css
    │   │   ├── script.js
    │   │   └── assets/workflow-overview.svg
    │   └── mutated/
    │       ├── index.html
    │       ├── privacy.html
    │       ├── team-size-info.html        # Unexpected new-tab target for PN-NS05
    │       ├── styles.css
    │       ├── script.js
    │       └── assets/workflow-overview.svg
    ├── psm/
    │   ├── original/
    │   │   ├── index.html
    │   │   ├── styles.css
    │   │   └── script.js
    │   └── mutated/
    │       ├── index.html
    │       ├── styles.css
    │       └── script.js
    └── pwc feedback/
        ├── original/
        │   ├── index.html
        │   ├── styles.css
        │   └── script.js
        └── mutated/
            ├── index.html
            ├── styles.css
            └── script.js
```

## Experimental artifacts

- **[`webpages/`](webpages/)** — Source files for the original and mutated versions of all three experimental websites.
- **[`screenshots/`](screenshots/)** — Screenshots documenting the experiment and the presentation of accessibility findings.
- **[`reports/`](reports/)** — Three exported accessibility reports from IBM Equal Access Accessibility Checker, one for each of the three experimental websites.

These materials are provided to support the reproducibility and replicability of the study and for the study evaluation. Of the three tools evaluated, only IBM Equal Access Accessibility Checker provided downloadable reports in the configurations used in the experiment. Consequently, the `reports/` directory contains only the three IBM reports. WAVE and axe DevTools findings were examined through their respective reporting interfaces.

## Running the websites

The websites can be run by opening them in a code editor and serving the pages. A webserver can be used in this regard. However for the experiment, the code was opened in VS Code code editor. Live Server extension was installed and used to serve the pages.

**Dependency:** The PSM versions import **Dropbox zxcvbn v4.4.2** from a pinned cdnjs URL. Internet access is required for that strength-estimation script to load. The password-update and privacy-notice sites have no external runtime libraries.

## Mechanism 1 — Password Strength Meter (PSM)

**Literature inspiration:** Wang et al., [*No Single Silver Bullet: Measuring the Accuracy of Password Strength Meters*](https://www.usenix.org/conference/usenixsecurity23/presentation/wang-ding-silver-bullet) (USENIX Security 2023).

**Scenario:** A realistic sign-up form with first name, last name, email, optional organization and phone details, password and password confirmation, Terms agreement, and a live password strength indicator. The meter displays zxcvbn-derived feedback; valid submission shows an **“Account created”** alert (simulation only).

### PSM mutation table

| ID | Category | Operator | Operator name | Target | Change | WCAG 2.2 SC | Level | Failure | Type |
|---|---|---|---|---|---|---|---|---|---|
| NS01 | Non-security | CFC | Change Foreground Color | `.intro-lead` | Change introductory paragraph text to `#bdc8d0` on `#f5f8fa`, producing insufficient contrast. | 1.4.3 | AA | N/A — direct contrast violation | Syntactic |
| NS02 | Non-security | RIN | Remove Input Names | `#organization` | Replace the associated input label with a visible `span` and remove the placeholder fallback. | 4.1.2 | A | F68 | Syntactic |
| NS03 | Non-security | RAS | Replace Anchor Text with Span | `.nav-pseudo-link` | Replace the “Why Northstar” anchor with a mouse-clickable `span` lacking normal keyboard activation. | 2.1.1 | A | F42 | Syntactic |
| NS04 | Non-security | CTO | Change Tab Index Order | `#phone` | Add `tabindex="1"`, moving the optional phone field ahead of the preceding form fields in focus order. | 2.4.3 | A | F44 | Both |
| NS05 | Non-security | CPT | Change Page Title | `<title>` | Replace the descriptive sign-up page title with “Untitled page.” | 2.4.2 | A | F25 | Semantic |
| SEC01 | Security-related (PSM) | CFC | Change Foreground Color | `#strength-status` | Change strength feedback text to `#bdc8d0` on `#fbfcfd`, producing insufficient contrast. | 1.4.3 | AA | N/A — direct contrast violation | Syntactic |


The security-related `SEC01` and ordinary `NS01` both introduce insufficient text contrast via CFC, allowing comparison of how the tools report the same class of issue in different content contexts. The measured contrasts are approximately **1.66:1** (meter feedback) and **1.60:1** (ordinary paragraph), below **4.5:1** for normal-sized text under SC 1.4.3.

## Mechanism 2 — Password Change with Success Feedback (PWC feedback)


**Literature inspiration:** Krause et al., [*An Analysis of the Security, Usability, and Automation Capabilities of Password Update Processes on Top-Ranked Websites*](https://www.usenix.org/conference/soups2026/presentation/krause) (SOUPS 2026).


**Scenario:** An account-settings page with Current Password (any non-empty synthetic string accepted), New Password (at least eight characters), and confirmation (must match). Valid submission displays a **green success popup with a checkmark and a “Done” button**. This demonstration does not change or store a real password. The code discourages browser autofill, although Chrome or a password manager may override it.

### Password-change mutation table

| ID | Category | Operator | Operator name | Target | Change | WCAG 2.2 SC | Level | Failure | Type |
|---|---|---|---|---|---|---|---|---|---|
| PU-NS01 | Non-security | RHP | Replace Header with Paragraph | `#preferences-heading` | Replace the Preferences `<h2>` with a visually similar `<p>`, removing heading semantics. | 1.3.1 | A | F2 | Both |
| PU-NS02 | Non-security | ROA | Remove Outline from Anchor Text | Footer Support link | Remove its keyboard focus outline without an alternative visible indicator. | 2.4.7 | AA | F78 | Syntactic |
| PU-NS03 | Non-security | MTB | Make Text Blink | `.page-intro .eyebrow` | Apply a continuous CSS blinking animation with no user stop control. | 2.2.2 | A | F112 | Syntactic |
| PU-NS04 | Non-security | ASB | Add Space Between Characters | `.sidebar-tip strong` | Insert literal spaces within “little” in the sidebar tip. | 1.3.2 | A | F32 | Semantic |
| PU-NS05 | Non-security | CPF | Change Paragraph Font Size | Introductory paragraph | Set `font-size: 1.1vw`, interfering with text enlargement. | 1.4.4 | AA | F94 | Syntactic |
| PU-SEC01 | Security-related (popup) | CBL | Change Button Label | `#success-done` | Keep the visible button label “Done” but set its accessible name to “Open billing settings.” | 2.5.3 | A | F96 | Semantic |

**Password-update evaluation requires two rendered states per tool** because the confirmation uses a modal `<dialog>` and can make background page content inaccessible to testing tools:

1. **Before submission:** Scan the normal mutated account-settings page for `PU-NS01`–`PU-NS05`.
2. **After valid submission:** Keep the **green success popup open** and scan it for `PU-SEC01`. Do not dismiss it before running the tool.

Verify the blinking-animation behavior, visible keyboard focus, and 200% text resizing separately as needed. The security mutation affects the **accessible name of the popup dismissal button**, not the confirmation message itself.

## Mechanism 3 — Privacy Notice

**Literature inspiration:** Schnell and Roy (2021),[**Website Privacy Notification for the Visually Impaired**](https://ieeexplore.ieee.org/document/9659986) (IEEE SSCI)

**Scenario:** A realistic landing page with navigation, feature cards, a comparison table, a sample early-access form, and a text link named **“Privacy”** in the footer. The link leads to `privacy.html`. Its **label and footer location are realistic design characteristics, not mutations**. The security/privacy mutation deliberately lowers the link's contrast.

### Privacy-notice mutation table

| ID | Category | Operator | Operator name | Target | Change | WCAG 2.2 SC | Level | Failure | Type |
|---|---|---|---|---|---|---|---|---|---|
| PN-NS01 | Non-security | RIA | Remove Image Alt Text | `img.workflow-image` | Remove the informative `alt` attribute from the project-board image. | 1.1.1 | A | F65 | Syntactic |
| PN-NS02 | Non-security | RHD | Replace Table Headers with Table Data | `table.comparison-table` | Replace seven `<th>` elements with `<td>`, removing table-header semantics. | 1.3.1 | A | F91 | Syntactic |
| PN-NS03 | Non-security | CIF | Change Input Font Size | `#email-address` | Set Work Email input text to `font-size: 1.1vw`, interfering with resizing. | 1.4.4 | AA | F80 | Syntactic |
| PN-NS04 | Non-security | CDP | Change Device-Specific Pointer | `#request-access-button` | Replace standard button submission with a mouse `mousedown` handler; normal keyboard activation fails. | 2.1.1 | A | F54 | Syntactic |
| PN-NS05 | Non-security | CCS | Change Context on Selection | `#team-size` | Unexpectedly open `team-size-info.html` in a new browser tab on selection, without warning; the original form remains filled. | 3.2.2 | A | F37 | Both |
| PN-SEC01 | Security-related (Privacy) | CFC | Change Foreground Color | Footer `Privacy` link | Set link text to `#3d6070` on footer `#112e40` (approximately 2.09:1 contrast). | 1.4.3 | AA | N/A — direct contrast violation | Syntactic |

The separate `team-size-info.html` page exists **only in the mutated version**, to make the intentional new-tab behavior distinct from reloading the signup form.

## Notes

- **Ma11y operator IDs** (e.g., CFC) are different from **W3C failure technique codes** (e.g., F68). Failure techniques provide documented examples; they are not an exhaustive definition of conformance.
- The CFC mutations `NS01`, `SEC01`, and `PN-SEC01` are **direct measured failures of WCAG 2.2 SC 1.4.3**; they do **not** reproduce W3C **F24** literally. Consequently, their Failure cells are listed as **N/A — direct contrast violation** instead of claiming F24.
- The CSS-blinking mutation `PU-NS03` uses **F112** for WCAG 2.2. The F4 technique associated with Ma11y's original MTB implementation is obsolete in current browsers.
- Some criteria require **manual or contextual validation**, particularly focus order (NS04), page-title meaning (NS05), resizing (PU-NS05 / PN-NS03), dynamic context changes (PN-NS05), or keyboard operability (NS03 / PN-NS04). A particular CSS unit or DOM change alone does not automatically establish every claimed violation. These changes were verifeid by the author manually.
- An automated tool **not detecting** a confirmed mutation is a valid experimental result.
- The original implementations contain **no intentionally injected defects**, but have **not** been established as fully WCAG 2.2 conformant by an independent audit. Baseline checks are useful to separate pre-existing findings from introduced mutations.


## WCAG Standards and References

The accessibility mutations are evaluated against WCAG 2.2.
The following official W3C resources are used to identify
accessibility requirements, techniques, and failures.

1. [WCAG 2.2 Guidelines](https://www.w3.org/TR/WCAG22/) — Official accessibility standard, including success criteria and conformance levels.

2. [How to Meet WCAG 2.2 (Quick Reference)](https://www.w3.org/WAI/WCAG22/quickref/) — Searchable reference for success criteria, techniques, and failures.

3. [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) — Detailed explanations, examples, and interpretations of individual success criteria.

4. [WCAG 2.2 Techniques](https://www.w3.org/WAI/WCAG22/Techniques/) — Official collection of implementation techniques and documented accessibility failures.

5. [WCAG Failure Techniques](https://www.w3.org/WAI/WCAG22/Techniques/#failures) — Documented failure techniques identified by codes such as F24, F68, and F96.

6. [Understanding WCAG Techniques](https://www.w3.org/WAI/WCAG22/Understanding/understanding-techniques) — Explains sufficient techniques, advisory techniques, and common failures.

7. [Accessibility Conformance Testing (ACT) Rules](https://www.w3.org/WAI/standards-guidelines/act/rules/) — Standardized testing rules for assessing accessibility requirements.

