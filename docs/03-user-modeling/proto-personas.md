# Proto-personas

> **Tasks:** T-04 (delivery 1), T-34 (delivery 3) · **Rubric criterion:** 3 · **Status:** delivery 1, revised in delivery 3 after the [2026-11-27 call](../00-management/meetings.md#2026-11-27-call--summary): each persona starts with a *Delivery 3* note, and §6 maps the client's two roles to the personas
>
> ⚠️ **These are proto-personas, not research-based personas.** They are built from the client's requirements (`CR`, `PRJ`) and the author's unvalidated [hypotheses](../02-research/hypotheses.md) (`H`). Names, genders and personal details are **fictional**, assigned without relation to skill level, and exist only to make the profiles easier to reason about. Every attribute is traced to its origin. They will be revised or replaced after the validation in delivery 2.

## 0. How the inputs were used

The rubric asks how the collected data was used to build these artifacts. In delivery 1 the inputs are the client's document, the professor's brief and the author's explicit hypotheses; no field data exists yet. The chain is:

| Step | Input | Output | Where |
|---|---|---|---|
| 1 | Client document and brief | Numbered requirements `CR-01…CR-18`, `PRJ-01…PRJ-03` | [`client-requirements.md`](../../client/client-requirements.md) |
| 2 | Gaps in the requirements (who, where, which device, under what conditions) | Testable hypotheses `H-01…H-17`, rated by confidence and risk | [`hypotheses.md`](../02-research/hypotheses.md) |
| 3 | Permissions `CR-01…CR-04` + hypotheses | Three user classes and their profiles (§1) | This file |
| 4 | Profiles | Proto-personas P-01…P-03; every attribute cites its origin | This file |
| 5 | Proto-personas + client tasks | Scenarios S-01…S-08 and design implications DI-xx | [`scenarios.md`](scenarios.md) |
| 6 | Design implications | Functional and non-functional requirements | [`04-requirements/`](../04-requirements/) |

The only piece of evidence beyond the client's documents is informal (H-03, see the [evidence log](../02-research/hypotheses.md#6-evidence-log)). In delivery 2, step 2 is replaced by field findings (V-01…V-06) and these proto-personas become research-based personas.

## 1. User classes

Classification follows Cooper, as reported by Pruitt and Adlin: a **primary** persona needs an interface of its own, while a **secondary** persona uses the product less often or uses an interface as a peripheral part of their job `[R10]`. Proto-personas are assumption-based and must be validated with research `[R6, R7]`. Sources: [`references.md`](../references.md).

| Class | Proto-persona | Role in the system | Why this class |
|---|---|---|---|
| **Primary** | **P-01 — Satellite seller** | Uses the sales screen every day; charge-only permissions | Most frequent user, lowest digital skills, strictest constraints (device, connectivity). If the design works for P-01, it works for everyone who sells. `[CR-03, CR-04, PRJ-01…PRJ-03]` |
| **Primary** | **P-02 — CDU inventory manager** | Registers products, manages stock for all warehouses, sells | Only user who creates and edits the catalog; the whole system depends on their data. Needs a different interface from P-01. `[CR-01, CR-05…CR-09]` |
| **Secondary** | **P-03 — Central Administration officer** | Queries stock and accounts receivable; charges occasionally | Uses a subset of the functions; their needs are mostly covered by the P-01 and P-02 designs plus the accounts receivable view. `[CR-02, CR-14]` |

**Indirect stakeholders** (affected by the system but not modeled as personas in delivery 1):

- **Walk-in buyer:** receives the receipt; benefits from a faster sale. `[CR-17, H-09]`
- **Interuady requester and the C.P. responsible for the payment:** their personal data is recorded. `[CR-13, H-14]`
- **Accounting:** defines the receipt and invoicing rules. `[CR-18, Q-05]`

### User profiles

Profile of each user class, before turning them into proto-personas. Everything not marked `CR` is an unvalidated hypothesis.

| Attribute | Satellite seller → P-01 | CDU staff → P-02 | Central Administration → P-03 |
|---|---|---|---|
| Client profile and permissions | Social Sciences / Exact Sciences Campus: charge only `[CR-03, CR-04]` | CDU: modify, query, charge `[CR-01]` | Query and charge `[CR-02]` |
| Main tasks | Sell, choose payment method, record Interuady data `[CR-10…CR-13]` | Register products, photos, barcodes, stock per warehouse `[CR-05…CR-09]` | Query stock and accounts receivable; occasional sales `[CR-02, CR-14]` |
| Frequency of use | Daily, in bursts `[H-05]` | Daily, longer sessions `[H-07]` | Mostly queries; charges occasionally `[H-11]` |
| Digital skills | Basic or low `[H-01]` | Medium `[H-07]` | Medium `[H-16]` |
| Device | Low/mid-range Android, possibly personal `[H-02]` | Phone; a computer may be available `[Q-12]` | Office computer `[H-16]` |
| Connectivity | Intermittent (challenged at FMAT) `[H-03]` | No hypothesis yet | No hypothesis yet |
| Work environment | Queues, interruptions, one free hand `[H-05, H-06]` | Warehouse, data entry; may also sell at the CDU counter `[H-07, H-17]` | Office `[H-16]` |
| Training | Informal, rotating staff `[H-12]` | No hypothesis yet | No hypothesis yet |

## 2. P-01 — Satellite seller (primary)

> **Delivery 3 — store attendant.** The client describes one role that sells, the store attendant, at any of the three branches, CDU included `[CR-19, CR-20]`. The staff are students; at Matemáticas, a student who knows technology, so H-01 is refuted there and H-12 is partially validated (see the [hypotheses](../02-research/hypotheses.md)). Low digital skills stay a design condition because the brief asks for it `[PRJ-03]`, and the usability tests include, reported separately, people with less familiarity with digital technology.

**Fictional name:** Luis · **Point of sale:** Sociales or Matemáticas warehouse, assumed to be points of sale `[H-15]`; Exact Sciences Campus assumed to correspond to Matemáticas `[Q-03]` · **Profile:** Social Sciences Campus or Exact Sciences Campus `[CR-03, CR-04]`

| Attribute | Description | Origin |
|---|---|---|
| Role | Charges sales at a satellite point. Cannot modify products or prices. | CR-03, CR-04 |
| Digital skills | Basic: uses the phone for calls and messaging, but is uneasy with unfamiliar apps and technical terms. | H-01, PRJ-03 |
| Continuity | May cover the point in shifts with other people; learned the job by watching someone else. | H-12 |
| Device | Low- or mid-range Android phone, possibly his own; limited storage. | H-02, PRJ-01 |
| Connectivity | Unreliable signal or Wi-Fi at the point of sale (challenged for the Matemáticas point (FMAT), assumed to correspond to the Exact Sciences Campus profile, Q-03; see the hypotheses evidence log). | H-03, PRJ-02 |
| Work conditions | Busy periods with a queue; often holding a product or cash while charging. | H-05, H-06 |
| Typical sale | One to three items to students or staff, paid in cash or card; occasionally an Interuady purchase. | H-09, H-14, CR-12 |
| Hardware | May use an external barcode scanner and a thermal receipt printer if the point has them; neither is required to sell. | CR-16, CR-17, Q-12 |
| Scenarios | S-01, S-02, S-03, S-07, S-08 | — |

**Goals**
- Complete each sale quickly, without mistakes, and get to the next customer. `[H-05]`
- Know that each sale was "saved", even without internet. `[PRJ-02, H-03]`
- Record Interuady purchases correctly, without having to remember which fields are needed. `[CR-13]`

**Hypothesized frustrations**
- Screens full of fields and words he does not understand. `[H-01, CR-08]`
- Apps that stop working or lose data when the signal drops. `[H-03]`
- Not knowing whether a product has stock at his point. `[CR-15, H-04]`

**Design needs**
- Choose the product by its **photo**, adjust the quantity and pick the payment method. Nothing more. `[CR-10, CR-11, CR-12]`
- Large buttons, operable with one hand, everyday language. `[H-06, PRJ-03]`
- Clear feedback that the sale was saved, online or offline. `[PRJ-02]`
- The three Interuady fields appear only when needed, and a sale cannot be completed without them. `[CR-13]`

## 3. P-02 — CDU inventory manager (primary)

> **Delivery 3 — administrator.** The client's second role: controls the general inventory and the inventory of each branch, the catalog, the cash-ups and the administrative and accounting reports, and is at CDU `[CR-19, CR-20, CR-21, CR-23]`. Whether the administrator also sells at the CDU store was not discussed `[Q-17]`. P-02 takes over the accounts receivable tasks of P-03 (S-06).

**Fictional name:** Daniela · **Location:** CDU (main warehouse) · **Profile:** CDU `[CR-01, CR-09]`

| Attribute | Description | Origin |
|---|---|---|
| Role | Registers products for every store, manages stock, queries and sells. | CR-01, CR-09 |
| Digital skills | Medium: comfortable with spreadsheets and forms. | H-07 |
| Main tasks | Enter product data, take photos, generate and print barcodes. | CR-05, CR-06, CR-07 |
| Responsibility | Keeps the inventory table of the three warehouses. | CR-08 |
| Current process | Uses notebooks or spreadsheets; recorded stock does not always match physical stock. | H-04 |
| Device | Phone at the warehouse; a computer may be available (not confirmed, Q-12). | PRJ-01, Q-12 |
| Follow-up | May be responsible for following up on Interuady accounts receivable. | H-13, Q-09 |
| CDU counter | Assumed to also attend customers at the CDU point. | H-17, Q-11, Q-17 |
| Scenarios | S-04, S-05 | — |

**Goals**
- Register a new product once and have it available at the right warehouses. `[CR-09]`
- See real stock per warehouse without calling each point. `[CR-08, CR-15]`
- Print barcode labels for new stock. `[CR-07]`

**Hypothesized frustrations**
- Typing the same data many times (each size or color as a different product). `[CR-08, Q-08]`
- Stock that does not match because sales at the points were not recorded. `[H-04]`

**Design needs**
- A registration form with all the required fields `[CR-08]`, photo capture `[CR-06]` and automatic barcode generation `[CR-07]`.
- A per-warehouse inventory view that reflects synchronized sales and shows when data is pending sync. `[CR-08, CR-15, PRJ-02]`

## 4. P-03 — Central Administration officer (secondary)

> **Delivery 3 — retired as a user type.** The client describes no Central Administration user: there are two roles, store attendant and administrator `[CR-19]`, and the premise of Q-02 does not apply. P-03 is kept for the record of deliveries 1 and 2; its tasks pass to P-02.

**Fictional name:** Martha · **Location:** Central Administration · **Profile:** Central Administration `[CR-02]`

| Attribute | Description | Origin |
|---|---|---|
| Role | Queries stock and accounts receivable; charges occasionally. | CR-02, H-11 |
| Main interest | Knowing which Interuady notes are pending and from which unit. | CR-14, H-08 |
| Stock source | It is unknown which warehouse's stock she sells from. | Q-02 |
| Digital skills | Medium: comfortable with office forms and spreadsheets. | H-16 |
| Device | Office computer; possibly a phone for occasional sales. | H-16, Q-12 |
| Follow-up | May be responsible for collecting Interuady notes. | H-13, Q-09 |
| Scenarios | S-06 | — |

**Goals**
- See pending Interuady notes by unit, with amount and date. `[CR-14]`
- Check stock before promising products to another unit. `[CR-02, CR-08]`

**Hypothesized frustrations**
- Chasing other units for Interuady notes with missing or unclear data. `[H-08]`
- Not knowing current stock without calling CDU. `[CR-08, H-04]`

**Design needs**
- An accounts receivable view with filters (unit, status, date). `[CR-14]`
- A read-only inventory query. `[CR-02]`
- The same simple sales flow as P-01 when she needs to charge. `[CR-02, CR-10…CR-13]`

## 5. Coverage check

| Client profile | Proto-persona |
|---|---|
| CDU `[CR-01]` | P-02 |
| Central Administration `[CR-02]` | P-03 |
| Social Sciences Campus `[CR-03]` | P-01 |
| Exact Sciences Campus `[CR-04]` | P-01 |

The CDU profile maps only to P-02 on the assumption that the person who manages inventory also sells at CDU `[H-17]`. If CDU has a separate front-desk seller, that person matches P-01 but would receive modify permissions through the CDU profile `[CR-01]`; this would require either a fifth profile or restricting the CDU sales screen, to be discussed with the client (Q-11, Q-17).

All four client profiles are covered. P-01 represents both satellite profiles because they have identical permissions `[CR-03, CR-04]`; this will be revisited if validation shows different contexts at each point.

## 6. Delivery 3: roles described by the client

| Client role `[CR-19]` | Where | Proto-persona | Change from delivery 1 |
|---|---|---|---|
| Store attendant (point of sale, operational part) | CDU, Sociales, Matemáticas `[CR-20]` | P-01 | Now also at CDU; staff are students `[H-01, H-12]` |
| Administrator (inventory, catalog, cash-ups, reports) | CDU `[CR-21, CR-23]` | P-02 | Also reviews accounts receivable, formerly P-03 |
| — | — | P-03 | Retired: no Central Administration user |

The four client profiles of §5 (CR-01…CR-04) are replaced by these two roles. The requirements follow the same change ([functional requirements](../04-requirements/functional-requirements.md), [change log](../04-requirements/changes.md)).
