# PostaMatrix — Installation & Usage Guide

> Created by **Lucas Brito Maia & Lukie Labs** ([lukie.com.br](https://lukie.com.br))

## Prerequisites

- Any modern evergreen browser (Chromium, Firefox, Safari) for the web studio.
- **Node.js 22+** to run the automated test suite (`npm test`).


## Step-by-Step Workflow

1. Launch `index.html` and add/edit Hero, OTP, Receipt Table, CTA Button, and Footer blocks.
2. Test responsive rendering across Desktop (640px), Mobile (375px), and Simulated Dark-Mode Inversion while watching the 102.4 KB byte gauge.
3. Copy or download the compiled inline-CSS `.html` template.

## Keyboard & Accessibility Notes

- Every interactive button, selector, and form control is reachable via `Tab` / `Shift+Tab` with a high-visibility cyan `:focus-visible` ring.
- Status readouts use `JetBrains Mono` tabular numerals to prevent layout jitter during live updates.

## Troubleshooting

- **Clipboard / Media Permissions:** Browser APIs such as `navigator.clipboard` or `getDisplayMedia` require either `http://localhost` or `https://` (`lukie.com.br`). Running `npm start` serves the workspace over `localhost` automatically.
- **Running Tests Before Modifying Core Logic:** Always execute `npm test` after updating `app.js` or `styles.css` to ensure zero regressions.
