# Clickable prototype — version 3 (current)

> **Task:** T-36 · **Rubric criteria (delivery 3):** 2, 3 · **Built:** 2026-12-03 (visual redesign the same day) · **Online:** https://alambrep.github.io/boutique-fmat-pos/design/prototype/v3/
>
> Version 2 adapted to the client's answers of the [2026-11-27 call](../../../docs/00-management/meetings.md#2026-11-27-call--summary), with the real catalog of Boutique Jaguares and the card charge sent to the Clip terminal. What changed and why: [prototype evolution](../../prototype-evolution.md#changes-v2--v3).

## How to open it

Open [`index.html`](index.html) in a browser; it works offline and on a phone. Add `?f` to the address for the facilitator panel (profile, terminal answer, internet, printer, sample states) and `?f&notas` for the annotations.

| Sign in as | Role | Starts on |
|---|---|---|
| `luis` (any password) | Store attendant, Campus de Ciencias Sociales | *Vender* |
| `daniela` (any password) | Administrator (CDU) | *Inventario* |
| any other name | The profile chosen in the facilitator panel (default: store attendant, Ciencias Sociales) | |

## Data

Products, sizes and prices come from the public catalog of Boutique Jaguares, June 2026 ([transcription](../../../client/catalog-boutique-jaguares.md)). **Simulated:** product codes (their format depends on Q-08), stock per branch, the Interuady notes, the sales of the shift before the session and the Clip terminal's answer.

## Screens

Captured at 360 × 640 CSS px in their sample states.

| | | | |
|---|---|---|---|
| **SCR-01**<br>![SCR-01](screens/SCR-01.png) | **SCR-02**<br>![SCR-02](screens/SCR-02.png) | **SCR-03**<br>![SCR-03](screens/SCR-03.png) | **SCR-04**<br>![SCR-04](screens/SCR-04.png) |
| **SCR-05**<br>![SCR-05](screens/SCR-05.png) | **SCR-06** — changed<br>![SCR-06](screens/SCR-06.png) | **SCR-07** — changed<br>![SCR-07](screens/SCR-07.png) | **SCR-08**<br>![SCR-08](screens/SCR-08.png) |
| **SCR-09**<br>![SCR-09](screens/SCR-09.png) | **SCR-10**<br>![SCR-10](screens/SCR-10.png) | **SCR-11**<br>![SCR-11](screens/SCR-11.png) | **SCR-12** — changed<br>![SCR-12](screens/SCR-12.png) |
| **SCR-15** — changed<br>![SCR-15](screens/SCR-15.png) | **SCR-16** — changed<br>![SCR-16](screens/SCR-16.png) | **SCR-17** — new<br>![SCR-17](screens/SCR-17.png) | |

## Checks

| Check | Result (2026-12-03) |
|---|---|
| Key flows ([`flows-v3.js`](../../../tools/prototype/flows-v3.js)): cash sale, sizes, out of stock, Interuady, card rejected then approved, accounts receivable by role, cash-up, administrator | 34 of 34 assertions pass, no console errors |
| One-item cash sale | 5 taps (NFR-03: ≤ 5) |
| Touch targets ([`shots-v3.js`](../../../tools/prototype/shots-v3.js)) | 0 controls below 48 px on the 15 screens |
| Requirements per screen | Match [`screens.md`](../../screens.md); `tools/trace.py --check` checks v3 |

## Visual design

High fidelity (author's decision, 2026-12-03; conventions G-17…G-19 of the [design guidelines](../../guidelines.md#4-visual-conventions)). Light by default; the facilitator panel can switch to the phone's setting or to dark.

## Contrast

Computed with the WCAG formula from the CSS colors (G-22: at least 4.5:1).

| Text / background | Light | Dark |
|---|---|---|
| Secondary text on white surface | 6.33 | 6.94 |
| Secondary text on gray surface | 5.67 | 5.69 |
| Secondary text on darker gray (segmented control) | 5.14 | 4.63 |
| White on navy (primary button) | 11.17 | 6.00 |
| Navy on light background (links, secondary buttons) | 10.00 | 9.11 |
| Navy on gold (cart counter) | 7.03 | 7.99 |
| Error text on background | 5.16 | 7.53 |
