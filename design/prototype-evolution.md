# Prototype evolution

> **Tasks:** T-23 (delivery 2), T-36 (delivery 3) · **Rubric criteria:** 2c (delivery 2); 2, 3 (delivery 3) · **Versions:** [v1](prototype/v1/) (2026-10-29) → [v2](prototype/v2/) (2026-10-31) → [v3](prototype/v3/) (2026-12-03, current)
>
> How the interface design changed between versions, why, and what was decided not to change. Every version is kept in its own folder, so both can be opened and compared. Delivery 3 adds the versions that come out of the usability tests.

## Timeline

| Version | Date | Built from | Reviewed by | What it was checked with |
|---|---|---|---|---|
| **v1** | 2026-10-29 | Proto-personas P-01…P-03, scenarios S-01…S-08, requirements, [design guidelines](guidelines.md) | The author on a computer (2026-10-29) and on an iPhone 14 Pro Max (2026-10-30) | Automated flows (39 assertions), touch targets, contrast, screenshots at 360 × 640 |
| **v2** | 2026-10-31 | v1 + the issues noticed while building and testing it (B-1…B-3) | The author decided which issues to fix | The same checks, plus the paths of the seven test tasks (11 checks) |
| **v3** | 2026-12-03 | v2 + the client's answers of the [2026-11-27 call](../docs/00-management/meetings.md#2026-11-27-call--summary) (CR-19…CR-27), the public catalog of Boutique Jaguares and the [value proposal](../docs/02-research/results/market-analysis.md#5-decision-design-one-or-buy-one) | The author | New automated flows (34 assertions, [`flows-v3.js`](../tools/prototype/flows-v3.js)), touch targets, screenshots at 360 × 640 |

No usability test with participants has been run yet, so **no change comes from users**; the inspection (T-22) was cancelled. The changes come from the AI assistant's review of the v1 screenshots and from the author's test on a real phone.

## Changes v1 → v2

| Issue | Found by | Screen | Problem in v1 | Decision | Change in v2 | Guideline |
|---|---|---|---|---|---|---|
| **B-1** | AI assistant, v1 screenshots at 360 × 640 (2026-10-29) | SCR-04 *Resumen de la venta* | With two products in the sale, *Interuady* — the third payment method — is below the visible area of a small phone; the seller has to scroll to find it and may not know it exists. It did not appear on the author's larger iPhone screen. | **Changed** (author, 2026-10-31) | The total and the three payment methods move to the action area at the bottom, side by side, always visible; the list of products scrolls above them | G-06, G-07 |
| **B-2** | AI assistant, v1 screenshots (2026-10-29) | Top bar of SCR-02, SCR-09, SCR-11, SCR-15 | *Sin internet · 2 ventas por enviar* is long, so the point and user wrap to two lines | **Not changed** (author, 2026-10-31): the full wording is clearer for new users who are not familiar with the app; the extra line is acceptable | — | G-04, G-09 |
| **B-3** | Author, iPhone test (2026-10-30) | SCR-05, SCR-07, SCR-13 | The keyboard covers the primary button while typing | **Not changed** (author, 2026-10-30): the page can be scrolled or the keyboard closed | — | G-07 |
| — | Question from the assistant (2026-10-29) | SCR-15 start screen | Central Administration starts on *Por cobrar* (H-11) | No change requested by the author | — | G-01 |

![SCR-04 in v1 and v2](prototype/v1-v2-SCR-04.png)

## Changes v2 → v3

In v3 the changes come **from the client**, not yet from users: the usability tests of delivery 3 run on v3.

| Change | Source | Screens | Requirements |
|---|---|---|---|
| Four profiles → two roles: the store attendant sells at one branch; the administrator sees the general inventory and the inventory of each branch, and the accounts receivable | Client: CR-19…CR-21 | SCR-01, SCR-02, SCR-12, nav | FR-01, FR-02, FR-09, FR-10 |
| Real catalog: 33 products with their sizes and prices (June 2026); a row of product types above the grid, because 33 products do not fit on one screen | Client: [catalog](../client/catalog-boutique-jaguares.md); CR-10 | SCR-02, SCR-03 | FR-13 |
| Size choice instead of color and size (the catalog has no color variants) | Catalog | SCR-03, SCR-04 | FR-13 |
| Three branches with their official names; stock per branch simulated | Client: CR-20, CR-22, CR-26 | SCR-02, SCR-08, SCR-10, SCR-12 | FR-10, FR-22 |
| Inventory: **General** view (one column per branch and total) and a search by product | Client: CR-22 | SCR-12 | FR-10 |
| Card: the amount is sent to the Clip terminal and the sale is saved only when the terminal approves; if it rejects or does not answer, the sale stays open with *Intentar de nuevo* and *Cambiar forma de pago* | Value proposal; Q-06 | SCR-06 | FR-40 |
| Interuady: two data instead of three (*C.P.* removed) | Client: CR-25 | SCR-07 | FR-20 |
| Accounts receivable: filter by status; the administrator records the UADY receipt number and marks the note as paid | Client: CR-24 (partly Q-09) | SCR-15, SCR-16 | FR-25, FR-41 |
| Cash-up at the end of the shift: totals by payment method, cash counted and difference | Client: CR-23 | SCR-17 (new) | FR-42 |
| Product registration removed | Client: CR-26 | SCR-13, SCR-14 (removed) | FR-04…FR-08, FR-34, FR-36 |
| **Visual redesign: low → high fidelity**: light surfaces, navy accent and gold highlights, larger titles, translucent bars and sheets, line icons, short transitions, dark mode (forced to light in the tests) | Author, 2026-12-03 | All | NFR-09, NFR-10 (kept: 48 px targets, contrast ≥ 4.5:1, state not by color only) |
| Sign-in note reworded: *La primera vez se requiere conexión a internet. Después, la aplicación funciona sin conexión.* | Author, review of the redesign | SCR-01 | FR-30 |
| Status chip on its own line in the top bar; the product type bar fades at the right edge and keeps its position when a type is chosen | Author's review of the redesign on his phone and the AI assistant's review at 360 px | SCR-02 and every screen with a top bar | FR-29 |

**Not changed:** the sale flow of v2 (catalog → summary → payment → saved), the offline behavior, the out-of-stock dialog and the lock screen. The product pictures are still drawings, not photos.

## What stays open for the next versions

- Recognition by real product photos (CR-10): v1, v2 and v3 use drawings `[R39]`; v3 uses the real product names and prices.
- The client's term *Interuady*: the author, a UADY student, did not know it (2026-10-29). In the usability test, 1 of 5 participants did not know it (UP-08); everyone entered the Interuady data correctly. *C.P.* was dropped in v3 (CR-25).
- Everything that depends on open questions Q-01…Q-17 ([design guidelines §6](guidelines.md#6-decisions-left-open)).

## Changes planned after the usability test

The [usability test of v3](../docs/06-evaluation/usability-test/results/README.md) (5 participants, 2026-12-04 to 2026-12-07) is the first source of changes that comes from users. Each change below is linked to a problem found; none is implemented in delivery 3, which is due two days after the last session, so the next version starts from this list (T-41).

| Problem | Severity | Screens | Change |
|---|---|---|---|
| UP-01 The keyboard covers the field or the confirm button | S2 | SCR-07, SCR-05, SCR-01 | Scroll the focused field into view; keep the confirm button above the keyboard; the keyboard's key moves to the next field or closes it |
| UP-02 Participants tap the item count on the *Cobrar* bar to remove or change items | S2 | SCR-02, SCR-04 | The item count opens the sale summary with *Quitar* and − / + |
| UP-03 *Por cobrar* is mistaken for checkout | S2 | Tab bar, SCR-15 | Rename the tab, for example *Notas*, with a distinct icon |
| UP-04 Quantity is set by tapping + several times | S2 | SCR-04 | Allow typing the quantity |
| UP-05 The way back from the Interuady screen is not found | S2 | SCR-07 | Back button in the top bar of every payment screen |
| UP-06 A swipe reloads the page and loses the sale | S2 | All | Disable pull-to-refresh; keep the current sale after a reload |
| UP-07 Search limited to the selected product type | S3 | SCR-02 | Show results from every type when the selected one has none |

