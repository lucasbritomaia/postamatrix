<p align="center">
  <img src="./assets/logo.svg" alt="PostaMatrix Logo — Created by Lucas Brito Maia & Lukie Labs" width="460" />
</p>

<h1 align="center">PostaMatrix</h1>

<p align="center">
  <strong>Responsive Outlook-Safe HTML Email Builder & Dark-Mode/102KB Quirks Simulator</strong><br/>
  Built by <strong>Lucas Brito Maia &amp; Lukie Labs</strong> •
  <a href="https://lukie.com.br">lukie.com.br</a> •
  <a href="https://github.com/lucasbritomaia">GitHub (@lucasbritomaia)</a> •
  <a href="https://www.linkedin.com/in/lucasbritomaia/">LinkedIn</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Lukie_Labs-Project_%23012-14d4f4?style=flat-square&labelColor=090d14" alt="Lukie Labs #012" />
  <img src="https://img.shields.io/badge/License-MIT-16d39a?style=flat-square&labelColor=090d14" alt="MIT License" />
  <img src="https://img.shields.io/badge/Tests-Passing-16d39a?style=flat-square&labelColor=090d14" alt="Tests Passing" />
</p>

---

## What PostaMatrix Is & Why I Built It

**PostaMatrix** is a responsive, Outlook-safe HTML transactional email builder equipped with a live **Gmail `102.4 KB` clipping byte-budget gauge** and a **Forced Dark-Mode inversion simulator**.

Every full-stack developer eventually discovers the hard way that HTML email is stuck in 1999: desktop Microsoft Outlook renders emails using Word's layout engine (ignoring Flexbox and Grid), Gmail ruthlessly clips any message whose raw HTML exceeds `102 KB`, and mobile dark-mode mail clients invert backgrounds in ways that make dark logos and OTP codes unreadable. Meanwhile, commercial drag-and-drop email builders lock raw HTML export behind $15–$30/month subscriptions.

I built PostaMatrix to compile modular email blocks (`Hero`, `OTP Code`, `Receipt Table`, `CTA Button`, `Footer`) into battle-tested `XHTML 1.0 Transitional` nested presentation tables with inline styles and live client-quirk auditing.

---

## Key Advantages of Using PostaMatrix

- **Word-Engine Outlook Compatibility:** Emits clean, table-based `role="presentation"` layouts with explicit inline CSS attributes and solid `bgcolor` fallbacks that render reliably across Outlook, Apple Mail, and Gmail.
- **Live Gmail `102.4 KB` Clipping Gauge:** Tracks exact compiled UTF-8 byte weight in real time so your transactional receipts and newsletters never get truncated behind `[Message clipped] View entire message`.
- **Forced Dark-Mode & Mobile Viewport Simulator:** Preview your template across `640px` desktop, `375px` mobile, and aggressive dark-mode color-inversion rules before sending a single test email.
- **Backend Template Variable Preservation:** Leaves `{{user_name}}`, `{{otp_verification_code}}`, and `{{unsubscribe_url}}` placeholders untouched for seamless drop-in with FastAPI/Jinja2, Node/Handlebars, AWS SES, or SendGrid.
- **Free Raw HTML Export:** Replaces **Stripo ($15/mo)** and **BEE Free Pro ($30/mo)** with instant copy-or-download `.html` output.

---

## Architecture & How It Works Under the Hood

**Core Stack:** `XHTML Transitional Table Compiler` • `Gmail 102.4KB Byte Gauge` • `Dark-Mode Inversion Simulator` • `Vanilla CSS`

- Modular block-tree compiler emitting strict `XHTML 1.0 Transitional` nested `role="presentation"` `<table>` layouts with inline CSS attributes.
- Template variable preservation keeping `{{user_name}}`, `{{otp_verification_code}}`, and `{{unsubscribe_url}}` intact for Jinja2, Handlebars, or SendGrid/SES pipelines.
- Built-in **Gmail 102.4 KB Clipping Byte-Budget Auditor** and **Forced Dark-Mode Color Inversion Simulator** across 640px desktop and 375px mobile viewports.

```mermaid
flowchart LR
    BLK["Modular Blocks (Hero, OTP, Receipt, CTA, Footer)"] --> COMP["XHTML Transitional Nested-Table & Inline-CSS Compiler"]
    COMP --> SIM["640px / 375px + Forced Dark-Mode & 102.4KB Gmail Auditor"]
    SIM --> HTML["SendGrid / SES / Jinja2 Ready .HTML Export"]
```

### Typical Workflow

1. Launch `index.html` and add/edit Hero, OTP, Receipt Table, CTA Button, and Footer blocks.
2. Test responsive rendering across Desktop (640px), Mobile (375px), and Simulated Dark-Mode Inversion while watching the 102.4 KB byte gauge.
3. Copy or download the compiled inline-CSS `.html` template.

---

## Commercial SaaS vs. PostaMatrix

| Dimension | Paid Commercial SaaS (Stripo ($15/mo) & BEE Free Pro ($30/mo)) | PostaMatrix (Lukie Labs) |
| :--- | :--- | :--- |
| **Cost & Quotas** | Recurring monthly per-seat subscriptions & strict usage caps | **100% Free & Open-Source (MIT License)** |
| **Data Custody & Privacy** | Mandatory cloud uploads & third-party vendor data retention | **100% Local-First Client-Side Execution (`0` Server Uploads)** |
| **Onboarding Friction** | Forced account creation, trials, and paywall gates | **Instant Execution — Clone or Open & Run** |
| **Verification & Auditability** | Closed proprietary black box | **Readable Source Code + Automated `npm test` Suite** |

---

## Quickstart & Local Setup

### Option 1 — Instant Local Run
```bash
git clone https://github.com/lucasbritomaia/postamatrix.git
cd postamatrix
npm start
```
Then open `http://localhost:8012` (or open `index.html` directly in any modern Chromium, Firefox, or Safari browser).

---

## Automated Quality Gate (`npm test`)

Every repository I publish at **Lukie Labs** ships with automated structural, SVG asset, DOM accessibility, and core algorithmic unit tests executed via Node's native test runner and enforced on every push through GitHub Actions (`.github/workflows/ci.yml`):

```bash
node --check app.js
npm test
```

---

## Repository Structure

```text
postamatrix/
├── assets/
│   ├── logo.svg            # Bespoke PostaMatrix horizontal brand lockup
│   └── icon.svg            # Geometric emblem & browser favicon
├── docs/
│   ├── ARCHITECTURE.md     # Deep dive into internal algorithms & invariants
│   ├── USAGE_GUIDE.md      # Step-by-step workflow & troubleshooting guide
│   └── GITHUB_PUBLISHING.md# Release metadata & deployment checklist
├── tests/
│   └── test_suite.mjs      # Automated unit, DOM, SVG & guardrail tests
├── .github/workflows/
│   └── ci.yml              # GitHub Actions CI quality gate
├── index.html              # Semantic WCAG 2.1 AA studio interface
├── styles.css              # High-contrast aerospace-instrument design tokens
├── app.js                  # Core domain engine & UI controller
├── repo-manifest.json      # Structured project & portfolio metadata
├── package.json            # Scripts & package configuration
└── LICENSE                 # MIT License — Lucas Brito Maia & Lukie Labs
```

## Documentation

- [**Technical Architecture & Internals**](./docs/ARCHITECTURE.md)
- [**Installation & Complete Usage Guide**](./docs/USAGE_GUIDE.md)
- [**Publishing & Release Runbook**](./docs/GITHUB_PUBLISHING.md)

---

## About Me — Lucas Brito Maia

Hi! I'm **Lucas Brito Maia**, a **QA Automation Engineer (SDET) & Full-Stack Software Engineer** and the founder of [**Lukie Labs**](https://lukie.com.br).

I have **8+ years of hands-on experience** building, testing, and securing production web applications — including nearly **6 years working on-site and hybrid in California** at [**Sauce Labs**](https://saucelabs.com) (San Francisco), [**Checkr**](https://checkr.com) (San Francisco), and **San Diego State University (SDSU)**, before founding **Lukie Labs** in **Curitiba, Paraná, Brazil (`UTC-3`)**, where I build full-stack software, developer tooling, and automated quality/security pipelines in **Python, TypeScript, JavaScript, React/Next.js, FastAPI, PostgreSQL, and Playwright**.

Whenever I build authentication and billing flows for full-stack web apps, transactional emails have to look sharp and pass automated QA checks on every client. PostaMatrix makes authoring those templates painless.

**Connect with me & explore the rest of the Lukie Labs Open-Source Suite (`#001`–`#020`):**
- **Portfolio & Software Lab:** [https://lukie.com.br](https://lukie.com.br)
- **GitHub:** [https://github.com/lucasbritomaia](https://github.com/lucasbritomaia)
- **LinkedIn:** [https://www.linkedin.com/in/lucasbritomaia/](https://www.linkedin.com/in/lucasbritomaia/)

Topics: `#email-builder` `#html-email` `#mjml-alternative` `#outlook-safe` `#transactional-email` `#lukie-labs`
