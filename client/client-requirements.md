# Client requirements

Primary source: the document "Proceso de inventario y venta — Boutique" (*Boutique inventory and sales process*), provided by the professor (client). The Spanish original is kept in [`originals/`](originals/).

This file only **transcribes, translates and numbers** what the client wrote. It adds no interpretation: wherever the text is ambiguous, an open question `Q-xx` is recorded.

From delivery 3 it also numbers what the client **stated in the 2026-11-27 call** (CR-19…CR-27, [summary](../docs/00-management/meetings.md#2026-11-27-call--summary)), with the same rule.

## Client requirements (CR) — written document

### Profiles and permissions

| ID | Requirement | Source section |
|---|---|---|
| CR-01 | **CDU** profile: modify, query and charge. | Inventory — sessions |
| CR-02 | **Central Administration** (*Administración Central*) profile: query and charge. | Inventory — sessions |
| CR-03 | **Social Sciences Campus** (*Campus Sociales*) profile: charge only. | Inventory — sessions |
| CR-04 | **Exact Sciences Campus** (*Campus Ciencias Exactas*) profile: charge only. | Inventory — sessions |

### Inventory

| ID | Requirement | Source section |
|---|---|---|
| CR-05 | When a product is registered, its data is entered manually. | Inventory |
| CR-06 | When a product is registered, a photo is attached. | Inventory |
| CR-07 | The system generates barcodes for the products. | Inventory |
| CR-08 | An inventory table is generated **per warehouse** (CDU, Sociales, Matemáticas) with the fields: Code, Product, Type, Color, Size, Stock, Net cost, Sale price, Supplier, Warehouse. | Inventory — table |
| CR-09 | Products for each store are registered **from CDU**, which is the main warehouse. | Inventory |

Example record provided by the client (data kept in Spanish):

| Code | Product | Type | Color | Size | Stock | Net cost | Sale price | Supplier | Warehouse |
|---|---|---|---|---|---|---|---|---|---|
| P010203 | Playera Jaguar Azul | Playera o Polo | Azul | Mediana o N/A | 100 | $100.00 | $200.00 | Spiro | CDU |

### Sales

| ID | Requirement | Source section |
|---|---|---|
| CR-10 | The sales screen shows the product image and preloaded data: image, code, product and sale price. | Sales |
| CR-11 | The quantity of products can be changed at the time of sale. | Sales |
| CR-12 | Payment methods: cash, card and Interuady. | Sales — 1 |
| CR-13 | When paying with Interuady, 3 **mandatory** fields are displayed: department or unit (*departamento o dependencia*); C.P. responsible for the payment (*C.P. responsable del pago*); requester or authorizer (*solicitante o quien autoriza*). | Sales — 1.a |
| CR-14 | Notes paid with Interuady go to an **accounts receivable** section, available for consultation by **all** users. | Sales — 1.b |
| CR-15 | Sales are automatically deducted from the inventory of the warehouse or boutique where they took place. | Sales |
| CR-16 | Use of a **barcode scanner** to make sales easier. _(The client frames it as something that "would make the process easier"; priority to be confirmed.)_ | Sales |
| CR-17 | Use of a **thermal receipt printer** to reduce costs. _(Same nuance as CR-16.)_ | Sales |
| CR-18 | Confirm with accounting whether the receipt must break down subtotal and VAT (*IVA*), and clarify the invoicing process. _(Pending on the client's side; see Q-05.)_ | Sales — question |

## Client statements — 2026-11-27 call

**Source:** Microsoft Teams call with the client on 2026-11-27 (part of V-04); see the [summary](../docs/00-management/meetings.md#2026-11-27-call--summary). Where a statement changes a requirement of the written document, the column *Relation* says which one; the written requirement is kept as it was written.

| ID | Statement | Relation |
|---|---|---|
| CR-19 | There are two types of user: the person in charge of a store, who uses the **point of sale** (operational part), and the person who **administers the inventory** (administrative part). | Replaces the four profiles of CR-01…CR-04 as user types |
| CR-20 | There are three stores, **CDU, Matemáticas and Sociales**, and the point of sale is used in each. CDU (*Centro Deportivo Universitario*, next to Prepa Uno) has a physical store. CDU, Sociales and Matemáticas are branches, not user profiles. | CR-01…CR-04, CR-08; answers Q-01, Q-03, Q-13 |
| CR-21 | The inventory is controlled by the **administrator at CDU**; the staff of each store do not keep an inventory of their own. | CR-09 |
| CR-22 | There is a **general inventory** and an **inventory per store**; a sale updates the inventory of the store where it is made. | CR-08, CR-15; answers Q-14 |
| CR-23 | The administrative part covers inventory control, cash-ups (*cortes de caja*), catalog administration, and administrative and accounting reports. | New |
| CR-24 | **Interuady** is one more payment method, similar to credit: a receipt is issued from the UADY financial system and the transfer between UADY entities is made later. | CR-12…CR-14; partly answers Q-09 |
| CR-25 | The client does not know the meaning of *C.P.* (CR-13); it is possibly not relevant, and if it is not known it is not included. | CR-13; closes Q-04 |
| CR-26 | The project may focus on the point of sale; in that case it must **simulate an inventory**. A screen to register products is not required. | Scope of CR-05…CR-07 |
| CR-27 | The specific implementation is not of interest to the client. Working offline would mean building an app and maintaining different devices, with pros and cons. | PRJ-02; Q-12, Q-15 |

## Project requirements (PRJ) — professor's project brief

These do not appear in the written document. **Source:** stated by the professor (client) in person, in a conversation at his office at FMAT on 2026-08-14 (see the [meeting log](../docs/00-management/meetings.md)). No written copy is available.

| ID | Requirement |
|---|---|
| PRJ-01 | Runs on low-end mobile devices. |
| PRJ-02 | Works offline. |
| PRJ-03 | Is simple enough for a person with limited technology skills (client's example: a hot dog vendor). |

## Open questions for the client

**Status:** Q-01…Q-17 were sent to the client in writing on 2026-09-30 (Microsoft Teams), with a reminder on 2026-10-19. The client answered most of them in the **2026-11-27 call** ([summary](../docs/00-management/meetings.md#2026-11-27-call--summary)); the column *Status* gives each answer. Details, the exact messages and how the message's numbering maps to these identifiers are in the [meeting log](../docs/00-management/meetings.md#communications-with-the-client).

| ID | Question | Affects | Status |
|---|---|---|---|
| Q-01 | What does **CDU** stand for, and where is it physically located? | CR-01, CR-08, CR-09 | **Answered** (2026-11-27): Centro Deportivo Universitario, next to Prepa Uno; it has a store and the inventory administrator (CR-20, CR-21) |
| Q-02 | There are 4 profiles but 3 warehouses: which warehouse's stock does **Central Administration** sell from? | CR-02, CR-15 | **Answered — premise does not apply** (2026-11-27): the client describes two user types, store staff and inventory administrator, not a Central Administration that sells (CR-19) |
| Q-03 | Does the **Exact Sciences Campus** profile correspond to the **Matemáticas** warehouse? | CR-04, CR-08 | **Answered** (2026-11-27): Matemáticas is one of the three stores; the campus profiles are branches (CR-20) |
| Q-04 | In Interuady payments, what does **"C.P."** mean in "C.P. responsible for the payment"? | CR-13 | **Closed** (2026-11-27): the client does not know; if it is not known, it is not included (CR-25) |
| Q-05 | Must the receipt break down subtotal and VAT? How is an invoice requested and issued? | CR-17, CR-18 | Open (not discussed). Current process: paper sales note with folio; the Clip terminal prints a receipt for card payments |
| Q-06 | For **card** payments, does the system only record the payment method (charged on a separate terminal), or must it integrate with the terminal? | CR-12 | **Answered for the current process** (2026-11-27): card payments are charged on a separate Clip terminal with a thermal printer; integration was not discussed |
| Q-07 | How is stock moved from CDU to the other warehouses (transfers)? Who records them? | CR-08, CR-09, CR-15 | Open (not discussed); the administrator at CDU controls the inventory (CR-21) |
| Q-08 | Is there a rule for building the product code (e.g. P010203), or is it sequential? | CR-07, CR-08 | Open (not discussed) |
| Q-09 | How is an Interuady note settled in accounts receivable, and who marks it as paid? | CR-14 | **Partly answered** (2026-11-27): a receipt is issued from the UADY financial system and the transfer is made administratively; who marks it as paid was not discussed (CR-24) |
| Q-10 | Are cancellations, returns or size exchanges required? | CR-15 | Open (not discussed) |
| Q-11 | Does each point of sale use its own device or a shared one? Who creates user accounts? | CR-01…CR-04 | **Partly answered** (2026-11-27): two user types (CR-19); devices and who creates accounts were not discussed |
| Q-12 | Which specific devices will be used (model, operating system), and is there budget for a scanner and a printer? | PRJ-01, CR-16, CR-17 | **Deferred** (2026-11-27): the client said the specific implementation is not of interest (CR-27) |
| Q-13 | The document uses *almacén*, *bodega*, *tienda* and *boutique*. Is each warehouse (CDU, Sociales, Matemáticas) also a point of sale, or are there points of sale separate from the warehouses? | CR-08, CR-09, CR-15 | **Answered** (2026-11-27): three stores, CDU, Matemáticas and Sociales, each with its point of sale (CR-20) |
| Q-14 | May charge-only profiles see on the sales screen whether a product is available at their point, or does that count as "query" (*consulta*)? | CR-03, CR-04, FR-31 | **Answered** (2026-11-27): today staff only see what is physically in the store; with a system each store's stock should be known and a sale updates it (CR-22) |
| Q-15 | Where will the synchronization server be hosted (UADY infrastructure, a cloud service, none), and who maintains it? | PRJ-02, CR-08, CR-14 | **Deferred** (2026-11-27): the client said the specific implementation is not of interest (CR-27) |
| Q-16 | Do other UADY units already use a point-of-sale or inventory system that this project should align with or learn from? | CR-01…CR-18 | Open (not discussed); the boutique itself has no system |
| Q-17 | At CDU, is the person who serves customers the same person who registers the products? _(Added on 2026-10-27: asked as question 5 of the 2026-09-30 message, where it was worded from hypothesis H-17.)_ | CR-01, CR-09, H-17 | **Partly answered** (2026-11-27): the administrator is at CDU and CDU has a store; whether the same person sells there was not discussed (CR-20, CR-21) |
