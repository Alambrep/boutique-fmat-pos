# Functional requirements

> **Tasks:** T-06 (delivery 1), T-16 (delivery 2), T-34 (delivery 3) · **Rubric criteria:** 4 (delivery 1); 1a (delivery 2); 2, 3 (delivery 3) · **Status:** revised in delivery 3 after the [2026-11-27 call](../00-management/meetings.md#2026-11-27-call--summary) — every change, with its reason, is in the [change log](changes.md). Delivery 1 version: [tag `delivery-1`](https://github.com/Alambrep/boutique-fmat-pos/blob/delivery-1/docs/04-requirements/functional-requirements.md).
>
> Each requirement cites its origin: client requirement (`CR`), project requirement (`PRJ`), hypothesis (`H`), open question (`Q`) and the design implication (`DI`) from the [scenarios](../03-user-modeling/scenarios.md) where it appeared. Requirements marked **(H)** depend on an unvalidated hypothesis for their content and may change after validation.
>
> Numbering: FR-30…FR-39 were added on 2026-09-29 after an internal review, and FR-40…FR-43 in delivery 3; IDs are not renumbered so existing references stay valid.
>
> **Delivery 3.** The client described **two roles**, a store attendant who sells and an administrator at CDU who controls the inventory (CR-19…CR-21), instead of the four profiles of his written document (CR-01…CR-04). The requirements use the client's names for the three branches (CDU, Sociales, Matemáticas, CR-20); the prototype shows their official names ([catalog](../../client/catalog-boutique-jaguares.md#branches)).
>
> **Scope of prototype v3.** The client allowed the project to focus on the point of sale with a simulated inventory, without a product registration screen (CR-26). Prototype v3 therefore covers sections 1, 3 and 4 and the inventory queries; product registration (FR-04…FR-07, FR-34, FR-36) stays a requirement of the system but is not prototyped, and the inventory is sample data.
>
> **Writing rules (from delivery 2):** each requirement says *the system shall* + one observable behavior, so it can be checked by inspection, demonstration or test; words that cannot be verified (*quickly*, *usable*, *easy*, *etc.*) are avoided `[R41]`; UI labels are quoted in Spanish, in italics, exactly as they appear in the prototype.
>
> **Priority (MoSCoW `[R11]`, see [`references.md`](../references.md)):** **Must** = stated by the client or project brief, or required to meet a Must requirement or a legal obligation (the origin column says which) · **Should** = strongly supported by scenarios · **Could** = useful, low cost · **Deferred** = *Won't have this time*: depends on an open question.

## 1. Access and profiles

| ID | The system shall… | Priority | Origin | Scenario |
|---|---|---|---|---|
| FR-01 | Provide two roles: **store attendant** (*encargado de tienda*), who charges at the branch assigned to the account; and **administrator**, who controls the general inventory and the inventory of each branch, the catalog, the cash-ups and the reports. | Must | CR-19 (replaces the four profiles of CR-01…CR-04), CR-20, CR-21, CR-23 | All |
| FR-02 | Require the user to sign in, before using the system, with an account that has one of the two roles and, for a store attendant, one branch. | Must | CR-19, CR-20, Q-11 (personal or shared accounts and who creates them were not discussed) | S-01 |
| FR-35 | Let a user lock the app with one action from any screen, and let another user sign in on the same device. Sales not yet sent keep the identity of the user who made them. | Should | CR-19, PRJ-02, H-12, Q-11, DI-25 | S-08 |
| FR-30 | Keep the session usable without connectivity after the first successful sign-in on the device. | Must | PRJ-02 | S-01 |
| FR-03 | After sign-in, show the sales screen as the first screen to store attendants. **(H)** | Should | H-01, DI-01 | S-01 |

## 2. Catalog and inventory

| ID | The system shall… | Priority | Origin | Scenario |
|---|---|---|---|---|
| FR-04 | Let the administrator register a product by manually entering: product name, type, color, size, net cost, sale price and supplier. | Must | CR-05, CR-08, CR-26, DI-12 | S-04 |
| FR-05 | Let the administrator attach a product photo from the camera or the gallery. | Must | CR-06, DI-12 | S-04 |
| FR-06 | When a product is saved, generate a unique code and its barcode for every product record (one record per color and size, FR-36). The code format depends on Q-08. | Must | CR-07, Q-08, DI-12 | S-04 |
| FR-07 | Let the administrator print or export barcode labels. | Should | CR-07, DI-15 | S-04 |
| FR-08 | Let the administrator assign initial stock per branch (CDU, Sociales, Matemáticas) when registering a product. | Must | CR-08, CR-09, CR-20, DI-13 | S-04 |
| FR-09 | Allow only the administrator to create or edit products, prices and stock. | Must | CR-09, CR-21, H-17 | S-04 |
| FR-10 | Show the administrator the **general inventory** (all branches together) and the inventory of each branch, with the fields: Code, Product, Type, Color, Size, Stock, Net cost, Sale price, Supplier, Branch; with filters by branch and product. | Must | CR-08, CR-21, CR-22, CR-23, DI-16, DI-20 | S-05, S-06 |
| FR-11 | Show, in the inventory view, when the data of each branch was last received (e.g. *actualizado hace 2 h*). | Should | PRJ-02, H-03, DI-17 | S-05 |
| FR-12 | Mark for the administrator's review, and list in the inventory view, every product whose stock at a branch is negative or that was sold after the out-of-stock warning of FR-32. The system does not correct these values automatically. | Should | PRJ-02, CR-15, DI-18 | S-05 |
| FR-36 | Let the administrator register a product with several colors or sizes by entering the shared data once; the system creates one record per variant, each with its own code, photo and stock per branch. The code format depends on Q-08. | Should | CR-05…CR-08, CR-26, Q-08, DI-30 | S-04 |
| FR-37 | Make the query views (inventory and accounts receivable) work in a desktop web browser for the administrator, with a layout that shows the whole inventory table without horizontal scrolling. **(H)** — favors an installable web app over a native-only app (see the [project definition](../01-definition/project-definition.md), challenge 2). | Could | CR-14, CR-21, H-16, DI-31 | S-06 |

## 3. Sales

| ID | The system shall… | Priority | Origin | Scenario |
|---|---|---|---|---|
| FR-13 | Show, on the sales screen, every product of the user's branch with its image, code, name and sale price already loaded, so the seller does not type them. A product with several colors or sizes is shown once, and the user chooses the color or size before adding it. | Must | CR-10, CR-20, H-15, DI-01, DI-21 | S-01 |
| FR-14 | Let the user find a product by browsing photos and by typing part of its name or code in a search field. | Should | CR-10, H-01, DI-10 | S-01, S-03 |
| FR-15 | Let the user add a product by scanning its barcode with an external keyboard-wedge scanner; when no scanner is connected, offer the phone camera as an alternative. | Should | CR-16, DI-10 | S-03 |
| FR-16 | Let the user change the quantity of each product before confirming the sale, with + and − controls. Lowering the quantity below 1 asks for confirmation before removing the product (FR-33). | Must | CR-11, DI-02 | S-01, S-02 |
| FR-17 | Offer three payment methods in one list: cash, card and Interuady. | Must | CR-12, CR-24 | S-01, S-02, S-03 |
| FR-18 | For cash payments, show the change as soon as the amount received is entered, offer the exact amount as a single option, and not allow confirming the sale while the amount received is lower than the total. **(H)** | Could | H-05, DI-03 | S-01 |
| FR-19 | Record card payments by payment method only, without capturing any card data. **(H)** | Must | CR-12, H-10, Q-06, DI-11; legal obligation: PCI DSS scope `[R16]` | S-03 |
| FR-20 | When Interuady is selected, display two mandatory fields — department or unit (*departamento o dependencia*) and requester or authorizer (*solicitante o quien autoriza*) — and prevent confirming the sale until both are filled. If the user tries to confirm with a field empty, highlight each empty field with a message next to it. | Must | CR-13, CR-25, DI-06, DI-07 | S-02 |
| FR-39 | When Interuady is selected, give access to the privacy notice that applies to the personal data being captured, so the seller can show it to the person providing the data; the notice text is provided by UADY. | Should | CR-13, CR-25; legal obligation `[R17, R18]` | S-02 |
| FR-21 | Offer a selectable list of UADY units for the unit field. **(H)** | Could | H-08, DI-08 | S-02 |
| FR-22 | Deduct the sold quantities automatically from the stock of the branch where the sale took place, only when the sale is confirmed; the general inventory reflects the change. | Must | CR-15, CR-22, H-15, DI-05, DI-24 | S-01, S-07 |
| FR-38 | Record, for every confirmed sale, the date and time, the point of sale, the payment method and the signed-in account that made it; store attendants cannot edit this record. **(H)** | Should | CR-15, CR-19, H-12, Q-11 | S-01, S-02, S-03 |
| FR-23 | Issue a receipt for every confirmed sale: printed when a thermal printer is connected, and shown on screen otherwise. Printing never blocks or undoes a saved sale. The receipt content (VAT breakdown) depends on Q-05. | Should | CR-17, CR-18, Q-05, DI-28 | S-01 |
| FR-31 | Show on each product card of the sales screen whether the product is available at the user's branch — *Hay* (in stock), *Quedan pocos* (at or below a threshold set by the administrator) or *Agotado* (out of stock) — without showing the inventory table. | Should | CR-15, CR-22, H-04, H-15, DI-32, Q-14 | S-01 |
| FR-32 | When the recorded stock of a product at the user's branch is 0 or less, allow the sale only after the user confirms a warning, and flag it for the administrator's review (FR-12). **(H)** | Should | CR-15, PRJ-02, H-04, DI-18, DI-29 | S-05 |
| FR-40 | When card is selected, send the sale amount to the boutique's Clip terminal, and record the sale as paid by card only when the terminal approves the charge; if the terminal does not answer or rejects the charge, keep the sale open and let the user retry or choose another payment method. The terminal model must support the Clip point-of-sale API `[R69]`. | Should | CR-12, Q-06 | S-03 |
| FR-33 | Before a sale is confirmed, show a summary (products, quantities, total, payment method) where the user can remove a product, change its quantity or change the payment method. | Must | CR-11, CR-12, DI-22, DI-23 | S-03, S-07 |

## 4. Accounts receivable

| ID | The system shall… | Priority | Origin | Scenario |
|---|---|---|---|---|
| FR-24 | Create an accounts receivable note for every sale paid with Interuady, containing: note number, date, branch, department or unit, amount, products and quantities, and the Interuady fields of FR-20. | Must | CR-13, CR-14, CR-24, DI-09 | S-02 |
| FR-25 | Show the accounts receivable section to **both** roles, with filters by unit, date and status (pending / paid, FR-41). | Must | CR-14, DI-19 | S-06 |
| FR-41 | Let the administrator record on each Interuady note the number of the receipt issued from the UADY financial system, and mark the note as paid when the transfer is received; the note keeps the date and the account that marked it. Who marks notes as paid is an assumption (Q-09). **(H)** | Should | CR-14, CR-24, Q-09 | S-06 |
| FR-26 | Show the personal details of each note (requester or authorizer) only to the administrator. **Proposal pending client approval.** | Should | CR-13, CR-14, CR-21 | S-06 |

## 5. Cash-up and reports (administrative part)

| ID | The system shall… | Priority | Origin | Scenario |
|---|---|---|---|---|
| FR-42 | At the end of a shift, show the store attendant the totals of the shift by payment method (cash, card, Interuady), let them enter the cash counted, and record the difference for the administrator. | Should | CR-23 | S-08 |
| FR-43 | Show the administrator the sales of a chosen period per branch and per payment method, and the pending Interuady balance per unit. | Should | CR-14, CR-23, CR-24 | S-06 |

## 6. Offline operation and synchronization

| ID | The system shall… | Priority | Origin | Scenario |
|---|---|---|---|---|
| FR-27 | Allow every sales function (FR-13…FR-24, FR-31…FR-33) to work without connectivity, storing sales locally in a queue. The card charge of FR-40 needs the terminal's own connection. | Must | PRJ-02, CR-27, DI-04 | S-01 |
| FR-28 | Synchronize automatically when connectivity returns: send queued sales and receive catalog, price and stock updates published by the administrator. | Must | PRJ-02, CR-09, CR-15, Q-15 | S-01, S-04, S-05 |
| FR-29 | Show the synchronization status in plain language (e.g. "Saved on this phone — it will be sent when there is internet"), without blocking any sale. | Must | PRJ-02, PRJ-03, H-01, DI-04 | S-01 |
| FR-34 | Allow the administrator to register and edit products without connectivity; changes are published to the other branches at the next synchronization. | Should | PRJ-02, CR-09, CR-21 | S-04 |

## 7. Deferred (depend on client answers)

| ID | Candidate requirement | Blocked by |
|---|---|---|
| FR-D1 | Invoicing and VAT breakdown on receipts | CR-18, Q-05 |
| FR-D2 | Stock transfers between branches | Q-07 |
| FR-D3 | Sale cancellations, returns and size exchanges (would use the sale record of FR-38) | Q-10 |

FR-D4 (card terminal integration) became FR-40 and FR-D5 (settlement of Interuady notes) became FR-41 in delivery 3. FR-D6 (which warehouse Central Administration sells from) was removed: its premise does not apply, since the client describes no Central Administration that sells (Q-02, CR-19).
