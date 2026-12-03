# Analysis of existing points of sale — Delivery 3

> **Tasks:** T-31 (analysis), T-32 (build-or-buy decision), T-38 (analytical comparison, pending) · **Rubric criteria:** 1, 3 · **Status:** **draft, 2026-11-27, updated 2026-12-02** — value added to defend with the client (§5); the decision weights (§5.1) are set by the author; the summary sent to the client on 2026-12-01 is waiting for his comments.
>
> **Why this document exists.** In the [2026-11-27 call](../../00-management/meetings.md#2026-11-27-call--summary) the client said the first step should have been to analyse what existing points of sale already offer, size it to the UADY case, and decide whether designing one adds value or whether the right proposal is which one to buy. Delivery 1 compared four products briefly ([DR-1](desk-research.md#dr-1--existing-solutions)); this document extends that comparison and turns it into a decision.

## 1. Method

1. **Minimum point of sale (§2).** Features that the documentation of the products below presents as part of a point of sale, grouped into a checklist.
2. **UADY needs (§3).** The checklist sized to the boutique, from the client's statements (CR-xx) and the current process; each need is *Must*, *Should* or *Not needed*.
3. **Products (§4).** Products available in Mexico that run on phones or tablets or are already in use at the boutique, with a free tier or a public price, and with documentation that can be checked: Loyverse, Clip, Shopify POS, Odoo Point of Sale and eleventa. Square was excluded in delivery 1 because its card acceptance is not available in Mexico `[R29]`.
4. **Decision (§5).** A weighted matrix whose weights the author sets, comparing the products and the option of a custom design.
5. **Evidence rule.** Every cell cites a source. **Yes / No** only when the source says it; **Not found** when the sources checked do not mention it (it may still exist); **To verify** when the source is unclear or secondary. Prices are copied as published, with the date.

## 2. What a point of sale offers as a minimum

| # | Feature | Seen in |
|---|---|---|
| F1 | Sell from a product catalog (grid or search, barcode scanning), with variants such as size and color | Loyverse `[R45]`, Shopify `[R47]`, Clip `[R49, R50]`, Odoo `[R56]` |
| F2 | Several payment methods, including custom ones for payments processed elsewhere | Loyverse `[R25, R45]`, Shopify `[R27]`, Odoo `[R52]` |
| F3 | Discounts on an item or on the whole sale | Loyverse `[R45]`, Shopify `[R47, R48]`, Odoo `[R52]` |
| F4 | Refunds and returns | Loyverse `[R45]`, Shopify `[R46, R48]` |
| F5 | Printed or electronic receipts | Loyverse `[R45]`, Shopify `[R47]` |
| F6 | Shifts and cash management: opening cash, pay-ins and pay-outs, expected against counted cash at closing (*corte de caja*) | Loyverse `[R44]`, Shopify `[R47]` |
| F7 | Stock tracking, also per store; transfers between stores | Loyverse `[R23, R45]`, Shopify `[R47]` |
| F8 | Employees with access rights; some actions need a manager's approval | Loyverse `[R45]` (paid add-on `[R43]`), Shopify `[R48]` |
| F9 | Sales reports by period, item, employee and store | Loyverse `[R43, R45]`, Shopify `[R47]` |
| F10 | Customers and loyalty programs | Loyverse `[R43, R45]`, Odoo `[R51, R52]` |
| F11 | Selling without internet, synchronized later | Loyverse `[R22]`, Shopify `[R26]`, Odoo `[R52]` |

The client's examples of what points of sale offer (coupons, loyalty points) are F3 and F10.

## 3. The UADY case: what the boutique needs

From the client: three stores, fewer than 50 products in different categories, sold by students; payment in cash or by card on a Clip terminal, plus Interuady; an administrator at CDU who controls a general inventory and one per store; today, paper notes with folio and a notebook ([CR-19…CR-27](../../../client/client-requirements.md#client-statements--2026-11-27-call), [summary](../../00-management/meetings.md#2026-11-27-call--summary)).

| ID | Need | Source | Priority |
|---|---|---|---|
| U1 | Sell from a catalog with photos, size and color | CR-08, CR-10, CR-11 | Must |
| U2 | Record cash and card sales; card charged on the separate Clip terminal | CR-12, Q-06 | Must |
| U3 | Interuady as a payment method | CR-12, CR-24 | Must |
| U4 | For Interuady, capture the paying unit and the requester, and list what each unit owes | CR-13, CR-14, CR-24 | Must (written document); the client called Interuady "one more payment method" |
| U5 | Stock per store and in general; a sale deducts from its store | CR-15, CR-22 | Must |
| U6 | Two roles: store staff sell and see their store; the administrator manages everything | CR-19, CR-21 | Must |
| U7 | Cash-up per store (*corte de caja*) | CR-23 | Must |
| U8 | Administrative and accounting reports | CR-23 | Must |
| U9 | Transfers from CDU to the stores | CR-09, CR-21; Q-07 open | Should |
| U10 | A receipt or folio that replaces the paper sales note | Current process | Should |
| U11 | Runs on phones or tablets the stores can get | PRJ-01 | Should |
| U12 | Sells without internet | PRJ-02; the client said implementation is not of interest (CR-27) | Should |
| — | Loyalty, coupons, online store, kitchen, scales | Not part of the boutique's current operation as the client described it | Not needed |

## 4. Products against the UADY needs

| Need | Loyverse | Clip (app and Catálogo) | Shopify POS | Odoo Point of Sale | eleventa |
|---|---|---|---|---|---|
| U1 Catalog, variants | **Yes** `[R45]` | Catalog **yes**, up to 1,000 products, categories, barcode `[R49, R50]`; variants not found | **Yes** `[R47]` | **Yes** `[R56]` | Catalog of preloaded products `[R62]`; variants not mentioned |
| U2 Cash and card | **Yes**, custom payment types `[R25]` | **Yes**: card on the terminal `[R49]`; cash recorded in the app `[R58]` | **Yes**, custom methods `[R27]` | **Yes** `[R52]` | Card through Mercado Pago `[R63]`; cash not mentioned |
| U3 Interuady as a method | **Yes** (custom type) `[R25]` | Not found | **Yes** (custom method) `[R27]` | **Yes** (add methods) `[R52]` | Not mentioned |
| U4 Interuady data and receivables | **No** mandatory fields per method or receivables found ([DR-1](desk-research.md#dr-1--existing-solutions)) | Not found | **No** (same, DR-1) | **Partly:** the *Customer account* payment method sells on credit to a mandatory customer and settles the debt later `[R67]`; a mandatory requester and the reference to the UADY receipt not found | Not mentioned on the official pages `[R62, R63]`; a secondary source mentions credit `[R55]` |
| U5 Stock per store | **Yes**, free multi-store `[R23, R43]` | Inventory **yes**, updated by card and cash sales `[R59, R60]`; per store not found | **Yes** `[R47]` | Stock moves recorded automatically and data consolidated across all stores `[R66]`; stock per location with the Inventory app `[R56]`; effect on the free plan to verify `[R53]` | Inventory **yes** (eleventa 6) `[R62]`; per store not mentioned |
| U6 Two roles | **Paid:** the free version has one user, the owner `[R75]`; Employee management add-on, with employees limited to their stores `[R43, R75]` | Per-user permissions only in **Clip Empresas**, for medium and large businesses `[R61]` | **Paid:** roles and permissions with POS Pro `[R46, R48]` | **Yes**: the users who can log into each point of sale are selected, and each order records the employee `[R64]`; employees log in with a PIN or badge without being database users, so only backend users are paid `[R78]` | Not mentioned `[R62]` |
| U7 Cash-up | **Yes**, shifts `[R44]` | Not found | **Yes**, cash tracking `[R47]` | **Yes**: opening and closing cash control per session `[R65]` | Cashier and shift control (eleventa 6) `[R62]` |
| U8 Reports | **Yes**; 31 days of history free, more is paid `[R43]` | Reports by branch only in Clip Empresas `[R61]` | **Yes** `[R47]` | Real-time statistics consolidated across stores `[R66]` | Not mentioned |
| U9 Transfers | Listed under inventory; tier to verify `[R45]` | Not found | **Yes** `[R47]` | To verify | To verify |
| U10 Receipt | **Yes**, printed or electronic `[R45]` | Card receipt from the terminal (client) | **Yes** `[R47]` | Not checked | To verify |
| U11 Phones or tablets | **Yes**, iPhone, iPad, Android `[R45]` | **Yes** (app and Clip terminals) `[R49]` | **Yes**, camera scanning on iOS devices `[R47]` | **Yes**, phones to laptops `[R56]` | **Yes** for eleventa 6 (Windows, macOS, Android, iOS); MonoCaja and MultiCaja run on Windows computers `[R62, R63]` |
| U12 Offline | **Partly:** sales yes, stock levels and refunds no `[R22]` | Not found | **Partly:** cash and custom methods `[R26]` | **Yes**, *"con o sin conexión"* `[R52]` | **Yes**, up to 7 days (eleventa 6) `[R63]` |
| **License cost, 3 stores** | Core free; Employee management USD 25/month per store, so **USD 75/month** or USD 750/year; Unlimited sales history USD 70/year per store (USD 50 in the FAQ); prices exclude taxes `[R43]` | App and Catálogo free `[R57]`; **3.6% + IVA** per card payment `[R49]`, which the boutique already pays | Basic from **MXN 399/month** + POS Pro **MXN 1,590/month per store**, billed annually `[R46]`: **MXN 5,169/month** for 3 stores | Point of Sale alone free with unlimited users `[R51, R53]`; with Inventory, Standard plan per user: US$ 31.10 per user per month, US$ 24.90 the first 12 months, plus taxes `[R76]`; only the administrator needs a paid user `[R78]` | eleventa 6: MXN 149/month or MXN 1,548/year, 2 devices included; MonoCaja MXN 1,699 and MultiCaja MXN 3,499, one-time `[R62]` |

**Reading the table.**

- **Loyverse** covers U1–U3, U5, U7, U8 and U10 in its free core; role separation (U6) costs money, and so does sales history beyond 31 days (U8). It shares with every product the gap in U4.
- **Clip** is already at the boutique. Its app records card and cash sales and has a free catalog whose inventory updates with each sale, but it keeps one inventory, not one per store, and no cash-up feature was found; several branches and per-user permissions appear only in Clip Empresas, aimed at medium and large businesses.
- **Shopify POS** covers the needs, but costs about MXN 5,169 a month for three stores.
- **Odoo** is free for one app, but stock per store depends on a second app, which ends the free plan. On the Standard plan only the administrator needs a paid user, because store staff log in to the point of sale with a PIN `[R76, R78]`.
- **eleventa 6** runs on phones and computers, works offline up to 7 days and includes inventory and shift control, but its official pages do not mention stores, roles or credit; MonoCaja and MultiCaja need Windows computers, which the stores do not have.

## 5. Decision: design one or buy one

**Options:** Loyverse · Clip (already in use) · Shopify POS · Odoo · eleventa 6 · custom design (this project).

### 5.1 Weights

Set by the author on 2026-12-01, **before** any option was scored. The AI assistant proposed three distributions of 100 points; the author chose the one that puts cost and risk first and moved part of their weight to fit.

| Criterion | What it measures | Weight |
|---|---|---|
| K1 Coverage | *Must* needs U1, U2 and U5–U8 (Interuady is K5, so it is not counted twice) | 25 |
| K2 Cost | Licence cost for three stores | 25 |
| K3 Fit | Connection with the Clip terminal already in use | 20 |
| K6 Risk | What has to be built, hosted or maintained to adopt it | 15 |
| K5 Interuady | The Interuady features of U3 and U4 | 10 |
| K4 Ease for student staff | Effort for the same sale | 5 |

### 5.2 Scoring rules (0–5)

| Criterion | Rule |
|---|---|
| K1 Coverage | 5 × (needs covered ÷ 6), free or paid, from §4 |
| K2 Cost | Linear normalization of the yearly licence cost in Mexican pesos: 5 − 4 × (cost − lowest) ÷ (highest − lowest). Dollars converted at the Banco de México FIX of 2026-12-01, MXN 19.6533 per dollar `[R77]`. Options whose cost is unknown are shown as a range from 1 to 5 |
| K6 Risk | 5: already in use and nothing to build · 4: ready product, no own development or hosting · 2: own development and hosting on an open base · 1: the same from scratch. Gaps are not counted here: they already lower K1 and K5 |
| K3 Fit | 5: native or API connection with the Clip terminal · 2.5: through a third-party module · 0: none. Where the personal data are stored is **not** scored: hosting by UADY and a cloud provider both bring duties `[R71]`, so neither is clearly better |
| K5 Interuady | 5 × (features ÷ 4); features: own payment method, paying unit mandatory, balance per unit, requester and receipt mandatory |
| K4 Ease | 3 for every option: no comparative data (the products were not tried); to be updated if the usability tests give data |

Each option is scored in the configuration whose cost is used: Odoo as the Standard plan on Odoo Online, where custom modules cannot be installed `[R73]`; Loyverse with Employee management and Unlimited sales history in the three stores.

### 5.3 Scores

| Option | K1 Coverage | K2 Cost | K6 Risk | K3 Fit | K5 Interuady | K4 Ease |
|---|---|---|---|---|---|---|
| Custom design | 5.00 (6 of 6, by design) | unknown (1–5), see §5.5 | 2 (own development and hosting, on an open base such as R74) | 5 (Clip API `[R68, R69]`) | 5.00 (4 of 4) | 3 |
| Odoo (Standard, online) | 5.00 (6 of 6) | 4.71 (MXN 7,335: US$ 31.10 × 1 user × 12 `[R76, R78]`) | 4 | 0 (the Clip module cannot be installed online `[R70, R73]`) | 3.75 (3 of 4: method, mandatory customer and balance `[R67]`; no requester or receipt `[R72]`) | 3 |
| Loyverse | 5.00 (6 of 6; roles and history paid) | 3.93 (MXN 18,867: (USD 250 + USD 70) × 3 stores `[R43]`) | 4 | 0 (no Clip `[R45]`) | 1.25 (custom payment type only `[R25]`) | 3 |
| eleventa 6 | 1.67 (2 of 6: U1 and U7) | 5.00 (MXN 3,096: 2 subscriptions of MXN 1,548 `[R62]`) | 4 | 0 (card through Mercado Pago `[R63]`) | 0 | 3 |
| Shopify POS | 5.00 (6 of 6; roles with POS Pro) | 1.00 (MXN 62,028: MXN 399 × 12 + MXN 1,590 × 3 × 12 `[R46]`) | 4 | 0 | 1.25 (custom method `[R27]`) | 3 |
| Clip (app) | 1.67 (2 of 6: U1 and U2) | unknown (Clip Empresas has no public price) | 4 (its catalog and inventory are not in use today) | 5 (it is the terminal) | 0 | 3 |

### 5.4 Result and break-even

| Weights | Ranking (weighted score, 0–5) |
|---|---|
| **Author's** (K1 25, K2 25, K3 20, K6 15, K5 10, K4 5) | **Odoo 3.55** · Custom design 3.45–4.45 · Loyverse 3.11 · Clip 2.42–3.42 · eleventa 6 2.42 · Shopify POS 2.38 |
| Cost and risk first (K1 25, K2 30, K3 10, K6 20, K5 10, K4 5) | **Odoo 3.99** · Loyverse 3.50 · Custom design 3.10–4.30 · eleventa 6 2.87 · Shopify POS 2.62 · Clip 2.17–3.37 |
| Equal | Custom design 3.50–4.17 · **Odoo 3.41** · Loyverse 2.86 · Clip 2.44–3.11 · Shopify POS 2.38 · eleventa 6 2.28 |

**Odoo is the best commercial product with all three sets of weights**, and Loyverse is second. The custom design's cost is unknown, so the matrix alone cannot say whether it beats Odoo; it can say **how much it may cost and still win**. A custom design is not paid every year like a licence: it is a one-time development cost, then hosting and maintenance. It is therefore compared with the licences over a horizon of years: development + hosting + maintenance over N years against the licences paid during those N years.

| Weights | The custom design wins if its total cost over 3 years is below | Over 5 years |
|---|---|---|
| **Author's** | **MXN 168,400** | MXN 280,700 |
| Cost and risk first | MXN 55,000 | MXN 91,600 |
| Equal | MXN 210,000 | MXN 349,900 |

### 5.5 Estimated cost of the custom design

The break-even needs an estimate to compare with. It is sized with **Use Case Points** (UCP), a method based on Karner's work `[R81]`: each use case is weighted by its transactions (5 for up to 3, 10 for 4 to 7, 15 for more than 7), each actor by its type (1 for a system reached by API, 3 for a person using a screen), and the total is adjusted by technical and environmental factors and multiplied by hours per point.

| Use case | Transactions | Weight |
|---|---|---|
| Log in and open the shift | 3 | 5 |
| Cash sale | 6 | 10 |
| Card sale sent to the Clip terminal | 5 | 10 |
| Interuady sale | 6 | 10 |
| Product out of stock | 3 | 5 |
| Check stock | 2 | 5 |
| Register a product with variants | 5 | 10 |
| Stock entry or adjustment | 4 | 10 |
| Cash-up | 5 | 10 |
| Interuady receivables | 4 | 10 |
| Reports | 3 | 5 |
| Users, roles and stores | 3 | 5 |
| **Use case weight** | | **95** |

- **Actors:** store attendant 3, administrator 3, Clip API 1, so 7. Unadjusted points: 102.
- **Adjustment:** technical factor 1.02 and environmental factor 0.995 (factors rated close to average), so **103.5 UCP**.
- **Effort:** 20 hours per point, Karner's figure and the lowest the literature proposes (20 to 36) `[R81]`: **about 2,070 hours**.
- **Hourly cost:** MXN 65.09 (average salary of software developers, MXN 11,000 a month for 39 hours a week `[R79]`) to MXN 95.30 (average base salary in job postings, MXN 16,519 a month, assuming 40 hours a week `[R80]`). Development: **MXN 134,760 to 197,313**.
- **Maintenance:** 15% to 25% of the development cost per year `[R82]`, from the second year (the first year is assumed to be covered by a warranty).
- **Hosting:** not included; its cost is unknown.

| Total cost of the custom design | 3 years | 5 years |
|---|---|---|
| Estimate above | MXN 175,200 – 296,000 | MXN 215,600 – 394,600 |
| If every use case were simple (lower bound) | MXN 115,100 – 194,400 | MXN 141,600 – 259,200 |
| Break-even with the author's weights | MXN 168,400 | MXN 280,700 |

**Reading.**

- Over **3 years** the estimate is above the break-even even in its cheapest case, so **Odoo is the better choice**.
- Over **5 years** the cheapest case (lowest salary, 15% maintenance) falls below the break-even and the most expensive does not, so the result depends on the assumptions.
- The estimate leans low: it uses employees' salaries, not what a contracted company would charge, leaves hosting out and uses the lowest hours per point. Each of these raises the real cost of the custom design.

**Development with AI assistants (author's observation, 2026-12-02).** The 20 hours per point come from estimates calibrated before AI coding assistants were common `[R81]`; if they are now a standard tool, the development effort, and the maintenance that is a share of it, may be lower. The evidence on how much is mixed:

| Study | Effect on development time |
|---|---|
| Controlled experiment with GitHub Copilot, one task (an HTTP server in JavaScript) `[R83]` | 55.8% faster |
| Controlled experiment on co-development with AI assistants, phase 1 `[R85]` | 30.7% median reduction |
| Randomized trial with 16 experienced developers on 246 tasks in their own large repositories, early-2025 tools `[R84]` | 19% **slower** |
| Telemetry of more than 100,000 GitHub developers, 2022–2026 `[R86]` | Coding activity rises strongly, but the gains translate only partly into software that is shipped |

| Effect applied to the estimate of §5.5 | 3 years | 5 years |
|---|---|---|
| 19% slower `[R84]` | MXN 208,500 – 352,200 | MXN 256,600 – 469,600 |
| None (estimate above) | MXN 175,200 – 296,000 | MXN 215,600 – 394,600 |
| 30.7% less time `[R85]` | MXN 121,400 – 205,100 | MXN 149,400 – 273,500 |
| 55.8% less time `[R83]` | MXN 77,400 – 130,800 | MXN 95,300 – 174,400 |
| Break-even with the author's weights | MXN 168,400 | MXN 280,700 |

To beat Odoo over 3 years, the cheapest case needs a reduction of about 4% and the most expensive about 43%; over 5 years, the most expensive needs about 29%. With the median reduction of `[R85]`, the custom design wins over 5 years in every case and over 3 years in the cheapest one. The studies measure programming tasks, while the use case point estimate also covers analysis, testing and deployment, so the reduction for the whole project is probably smaller than the task-level figures `[R86]`.

**Conclusion.** At market costs and without AI assistants, buying Odoo is the better decision for three years and an uncertain one for five. If AI assistants reduce development effort by about a third, as one experiment found, the custom design becomes competitive, especially over five years; the evidence is not settled, so this is a sensitivity, not a result. Without that reduction, the custom design is clearly worth it only if UADY develops and maintains it with its own resources (its staff or students), so that the cost it pays in money is mostly hosting. Whether UADY can do that is a question for the client (asked on 2026-12-01, see the [meeting log](../../00-management/meetings.md#communications-with-the-client)).

**Assumptions.** Odoo with one paid user, the administrator; store staff log in to the point of sale with a PIN `[R78]`. Loyverse with Employee management and Unlimited sales history at the higher price of its page `[R43]`. Regular prices, without first-year discounts. Loyverse and Odoo publish prices without taxes; for Shopify and eleventa it is not stated. eleventa with one device per store. The custom design's 5s in K1, K3 and K5 exist by design: the prototype is what demonstrates them, not a working system.

**History of this matrix.** Corrected after objective reviews requested by the author on 2026-12-01 and 2026-12-02: Interuady was counted both in K1 and K5; Odoo was scored with features of a self-hosted installation but the price of the online plan, and with four paid users instead of one; Loyverse lacked the sales-history add-on; eleventa was credited with inventory that its pages do not show per store; where the data are hosted was scored in K3 although both options bring duties; K1, K3 and K5 started at 1 instead of 0, so an option with nothing covered still scored. The break-even first given as MXN 185,700 is now MXN 168,400.

**Value added to defend (author's position, 2026-12-01).** The products checked already handle selling in general. None fits three things that belong to the boutique and to UADY: its Clip terminal, Interuady, and the handling of personal data that the law requires of UADY. The first draft (2026-11-27, written by the AI assistant) concluded that no advantage had been found; the author rejected that conclusion as premature and asked for an effort to find and defend one, which is part of the exercise. Each proposal below was then checked against the products, and the author asked for more than one, so that the case does not rest on Interuady alone.

| Proposal | What the products offer | Still to confirm |
|---|---|---|
| **Connect to the Clip terminal already in use**, so the amount reaches the terminal without typing it twice | Clip offers an API for a point of sale to send the charge to its Total 3, Ultra, Stand 2 and Pin Pad terminals `[R68, R69]`, which removes manual capture and cash-up differences `[R68]`. Loyverse lists other card providers `[R45]`; Shopify and eleventa show no Clip integration; Odoo has it through a paid third-party module `[R70]` | The API works only with those four terminals; the boutique's model is not known |
| **Complete Interuady:** paying unit, requester and receipt mandatory, and what each unit owes | Odoo's *Customer account* sells on credit to a mandatory customer and shows what each one owes `[R67]`, but its sale screen cannot ask for extra fields without programming `[R72]`; Loyverse and Shopify allow only a custom payment type `[R25, R27]`; not found in Clip or eleventa | The requester and accounts receivable come from the client's written document (CR-13, CR-14); how they are recorded in practice has not been confirmed |
| **Personal data** (not scored in the matrix, see K3) | UADY is an obligated subject of the general law on personal data held by obligated subjects: it issues its privacy notices under that law `[R17, R19]`. To use a cloud service it must verify that the provider guarantees protection equivalent to the law, with conditions for services accepted through general terms `[R71]`. Any point of sale with employees stores students' names | Whether the products checked meet those conditions (their terms were not reviewed). A system hosted by UADY has no external provider to verify, but has its own security duties |

**Cost of adapting the strongest competitor.** For Odoo to do the same, the boutique would need a paid plan (point of sale and inventory are two apps; only the administrator pays as a user `[R53, R78]`), a third-party module for Clip `[R70]`, its own programming for Interuady `[R72]`, and its own hosting, because custom modules cannot be installed on Odoo Online `[R73]`. In other words, Odoo also needs its own development and hosting for this case, on top of its licence. A custom design does not have to start from zero either: Odoo Community, with its point of sale, is open source and free, though self-hosted `[R74]`.

**Fallback.** If the client considers the case insufficient, the recommendation is to adopt the commercial product best rated in the matrix, today Odoo. A fourth proposal (reports in the format of UADY accounting) was dropped by the author as overreaching.

**Effect on the project definition.** The differentiators D1–D5 of the [project definition](../../01-definition/project-definition.md) are revised in T-32 once the conclusion is confirmed: D1 (Interuady) does not hold according to the client.

## 6. Design patterns found

Patterns that the products document for staff with little training, compared with prototype v2.

| Pattern | Source | In prototype v2? | For v3 |
|---|---|---|---|
| Product grid or search, with barcode scanning by camera | `[R45, R50]` | Grid and search; scanner simulated | Keep |
| Variant picker (size, color) before adding to the cart | `[R45, R47]` | Yes (SCR-03) | Keep |
| Choose the payment method from a list that includes custom methods | `[R25, R27]` | Three fixed buttons (SCR-04) | Keep; Interuady as one more method |
| Shift with opening cash and closing count; expected against counted cash | `[R44]` | **No** | Add the cash-up (U7) |
| Discounts and refunds allowed, denied or needing approval, per role | `[R48]` | **No** | Consider for the administrator role |
| Sell offline and synchronize later; some functions blocked offline | `[R22, R26]` | Status shown at the top | Keep, simplified (CR-27) |

The analytical comparison of the same sale in two or three apps and in v3 (steps, taps, screens) is added in T-38.

## 7. Limits of this draft

- Several cells come from search-engine extracts or secondary sources; [references.md](../../references.md) says which ones were opened and which must still be opened.
- Updated 2026-12-01: Clip (cash sales, inventory, Clip Empresas) and eleventa (official prices and editions) after the author's review of the summary; R54 is superseded by the official prices in R62.
- No product was installed or tried; the Odoo questions were answered from its documentation instead (T-38).
- Updated 2026-12-02: final matrix (§5.1–5.4) and the cost estimate of the custom design (§5.5).
- Prices change; they are the ones published on 2026-11-27.
