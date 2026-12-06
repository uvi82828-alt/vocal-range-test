# Stitch Design Handoff — Vocal Range Test

Source: Google Stitch API project `11420593533112726024`

- Desktop screen: `1513c7eda40e41fe9916218c385e9491`
- Mobile screen: `2fe5116b4dd54258b462e7d5faf16377`
- Stitch project: `Vocal Range Test UI Redesign`

## Direction

Editorial Sound-Studio: warm paper surfaces, deep ink typography, seafoam acoustic analyzer stage, raspberry live/action accent, crisp hairline borders, and waveform/acoustic-grid motifs. The live analyzer remains the first meaningful interaction above the fold.

## Tokens

```css
--surface: #FAF8F5;
--surface-panel: #FFFFFF;
--surface-analyzer: #DCECE6;
--surface-analyzer-deep: #CBE2DA;
--ink: #0F1B2D;
--ink-muted: #5A6663;
--accent: #D62858;
--accent-deep: #B20041;
--line: #D8D3C8;
--line-soft: rgba(28, 43, 62, 0.10);
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 16px;
--radius-xl: 24px;
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 40px;
```

## Typography

- Display and body: DM Sans (fallback to system sans).
- Technical note/frequency readouts: JetBrains Mono (fallback to monospace).
- Display title: 48px / 56px desktop, 32px / 40px mobile, weight 700.
- Body large: 18px / 28px.
- Technical labels: 11–14px monospace, uppercase tracking.
- Live numeric values use tabular numerals to prevent jitter.

## Desktop composition

1. Minimal sticky header: brand, How it works, FAQ, Pricing.
2. Centered hero eyebrow, headline, and one-sentence promise.
3. Live analyzer panel directly below the hero copy: mic status, recording selector, primary action, waveform, current note, and result summary.
4. Three-step workflow cards.
5. Result interpretation with lowest/highest note explanation and voice-type spectrum.
6. FAQ accordion.
7. Seafoam final CTA band and compact footer.

## Mobile composition

1. Compact header with brand and menu control.
2. Centered eyebrow/headline and short copy.
3. Full-width analyzer controls and Start test button.
4. Stacked live note and result cards with touch-sized actions.
5. Stacked workflow cards, interpretation spectrum, FAQ, CTA, footer.
6. No horizontal overflow; minimum touch target is 44px.

## Implementation notes

- Preserve the existing pitch detection, recording, upload, copy, and download logic.
- Apply the visual system to the owning components rather than replacing tool behavior.
- Keep the tool-first structure and content parity between desktop and mobile.
- Validate at 1440px and 390px, including no horizontal overflow and visible focus states.
