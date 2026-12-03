# Screen catalogue

> **Tasks:** T-18 (delivery 2), T-36 (delivery 3) · **Rubric criteria:** 1d (delivery 2); 2, 3 (delivery 3) · **Prototype version:** [v3](prototype/v3/) (current). In v1 and v2 the screens were the same as below except SCR-06, SCR-07, SCR-15 and SCR-16 (changed in v3), SCR-13 and SCR-14 (removed in v3) and SCR-17 (new in v3); see the [prototype evolution](prototype-evolution.md).
>
> Every screen of the prototype has an identifier `SCR-xx` and cites the requirements it implements. This table is the **source** of the requirements → design traceability: [`tools/trace.py`](../tools/trace.py) reads it, checks that the prototype's screens declare exactly the same requirements (`data-reqs` attribute of each screen in `index.html`), checks that every *Must* functional requirement has a screen, and generates the view [requirements → screens → interactions](../docs/04-requirements/traceability-matrix.md#5-requirements--design-screens-and-interactions). Key interactions (`IX-xx`) are in [`interaction-design.md`](interaction-design.md).

## Screens

| ID | Screen (UI title) | Profiles | Functional requirements | Non-functional requirements | Scenarios | Primary action | Pending |
|---|---|---|---|---|---|---|---|
| SCR-01 | Iniciar sesión | All | FR-01, FR-02, FR-30 | NFR-12 | S-08 | *Entrar* | Q-11 |
| SCR-02 | Vender | P-01 (start) | FR-03, FR-13, FR-14, FR-15, FR-27, FR-28, FR-29, FR-31 | NFR-02, NFR-03, NFR-09, NFR-11, NFR-25 | S-01, S-03, S-08 | *Cobrar* | — |
| SCR-03 | Elegir talla *(sheet)* | P-01 | FR-13, FR-31 | NFR-09 | S-07 | One option per size | — |
| SCR-04 | Resumen de la venta | P-01 | FR-16, FR-17, FR-33 | NFR-03, NFR-11, NFR-28 | S-01, S-03, S-07 | Choose how the customer pays (three buttons, fixed at the bottom) | — |
| SCR-05 | Pago en efectivo | P-01 | FR-18, FR-22 | NFR-03, NFR-04 | S-01 | *Confirmar venta* | — |
| SCR-06 | Pago con tarjeta *(amount sent to the Clip terminal)* | P-01 | FR-19, FR-22, FR-40 | NFR-21 | S-03 | None while waiting; *Intentar de nuevo* if rejected or no answer | Terminal model |
| SCR-07 | Pago con Interuady | P-01 | FR-20, FR-21, FR-39 | NFR-06, NFR-07, NFR-22 | S-02 | *Confirmar venta* | — |
| SCR-08 | Producto agotado *(dialog)* | P-01 | FR-12, FR-32 | NFR-07 | S-05 | *Agregar de todos modos* | — |
| SCR-09 | Venta guardada | P-01 | FR-22, FR-23, FR-24, FR-29 | NFR-02, NFR-17 | S-01, S-02 | *Nueva venta* | — |
| SCR-10 | Ticket | P-01 | FR-23, FR-38 | — | S-01 | *Listo* | Q-05 |
| SCR-11 | Teléfono bloqueado | All | FR-30, FR-35 | NFR-19 | S-08 | *Desbloquear* | Q-11 |
| SCR-12 | Inventario *(general and per branch)* | P-02 (start) | FR-09, FR-10, FR-11, FR-12 | — | S-05, S-06 | — (query; product registration not prototyped) | — |
| SCR-15 | Cuentas por cobrar | P-01, P-02 | FR-25 | NFR-27 | S-06 | Open a note (list) | — |
| SCR-16 | Detalle de la nota | P-01; personal details and *Marcar como pagada* only for P-02 | FR-24, FR-26, FR-41 | NFR-20 | S-06 | *Marcar como pagada* (P-02) | Q-09 |
| SCR-17 | Corte de caja | P-01 | FR-42 | — | S-08 | *Cerrar turno* | — |

Usability NFRs that apply to **every** screen (NFR-09 touch targets, NFR-10 contrast, NFR-12 Spanish, NFR-02 plain language on sales screens) are applied through the [design guidelines](guidelines.md) and checked on all screens (see the prototype checks of [v1](prototype/v1/README.md#checks), [v2](prototype/v2/README.md#checks-2026-10-31) and [v3](prototype/v3/README.md#checks)); the table lists them only where a screen is designed specifically around them.

## Requirements not in prototype v3

| Requirement | Priority | Reason |
|---|---|---|
| FR-04 | Must | Product registration is not required by the client in this scope (CR-26); it was prototyped in v1 and v2 (SCR-13). |
| FR-05 | Must | Same as FR-04 (photo of each variant, SCR-13 in v1 and v2). |
| FR-06 | Must | Same as FR-04 (automatic code and barcode, SCR-13 and SCR-14 in v1 and v2). |
| FR-07 | Should | Same as FR-04 (printing labels, SCR-14 in v1 and v2). |
| FR-08 | Must | Same as FR-04 (initial stock per branch, SCR-13 in v1 and v2); v3 uses simulated stock. |
| FR-34 | Should | Same as FR-04. |
| FR-36 | Should | Same as FR-04. |
| FR-37 | Could | Desktop layout of the query views; the inventory table scrolls sideways on a phone. |
| FR-43 | Should | Reports of the administrative part; the client's scope centers on the point of sale (CR-26). |
| FR-D1…FR-D3 | Deferred | Depend on open questions (Q-05, Q-07, Q-10). |

Partially covered: **FR-09** — the administrator is the only role that sees the inventory, but creating and editing products is not prototyped in v3.
