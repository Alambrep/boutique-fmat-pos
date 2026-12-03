# Meeting log

> **Rubric criteria:** 6 (delivery 1), 5a (delivery 2), 1 and 7 (delivery 3) · **Tasks:** T-30 (delivery 3) · Meetings with the client and other stakeholders. Only meetings that actually happened are recorded here; details not remembered are marked as *not recorded* instead of being reconstructed.

| Date | Participants | Place / channel | Topics | Outcome | Artifacts affected |
|---|---|---|---|---|---|
| 2026-08-14 | Professor (client), Alan Pérez | In person, professor's office at FMAT | Project brief for the individual course (*acompañamiento*, individually supervised course project): POS and inventory for the FMAT-UADY Boutique | The system must run on low-end mobile devices, work offline and be usable by a person with limited technology skills (example given: a hot dog vendor) | [PRJ-01…PRJ-03](../../client/client-requirements.md#project-requirements-prj--professors-project-brief) |
| 2026-11-27 12:49 (39 min) | Professor (client), Alan Pérez | Microsoft Teams call, transcribed by Teams | Permission for field research, the current process, user types, inventory, Interuady, C.P., scope, what the client expected, due date | Answers to most open questions; field interviews not needed; the client expected an analysis of existing points of sale and a build-or-buy decision; final delivery due 2026-12-09 at the latest. See the [summary](#2026-11-27-call--summary) | [CR-19…CR-27](../../client/client-requirements.md#client-statements--2026-11-27-call), [Q-xx](../../client/client-requirements.md#open-questions-for-the-client), [hypotheses](../02-research/hypotheses.md#6-evidence-log) |

**Not recorded:** the date on which the written client document ("Proceso de inventario y venta — Boutique") was received.

## Communications with the client

Written messages sent to the client and their outcome. The messages are quoted verbatim in Spanish, the language in which they were sent (see [README §11](../../README.md#11-language)).

| Date and time | Channel | Sent by | Content | Answer |
|---|---|---|---|---|
| 2026-09-30 15:50 | Microsoft Teams, direct message | Alan Pérez | Link to the repository (delivery 1); 17 open questions grouped by topic; request for permission to observe sales at the boutique and interview the staff, and for a contact to coordinate it | None as of 2026-10-27 |
| 2026-10-19 15:29 | Microsoft Teams, direct message | Alan Pérez | Reminder: asks whether the 2026-09-30 message arrived; the permission for observation and interviews is the most urgent point; offers a 15-minute meeting (office or Teams call) to go over the questions | None as of 2026-10-27 |
| 2026-10-26, about 19:00 | In person, professor's cubicle | Alan Pérez | Attempt to talk with the client | No conversation took place |
| 2026-10-31 21:43 | Email | Alan Pérez | Request for permission to observe sales, interview the staff and run usability tests at the boutique | None |
| 2026-11-25 | In person | Alan Pérez | Alan Pérez spoke with the client | The client asked him to write to agree on a meeting; Alan Pérez wrote that night (channel and time *not recorded*) |
| 2026-11-26 | *Not recorded* | Client | Answer to the 2026-11-25 message | The client had talked with CDU, asked what kind of prototype it is and proposed a call |
| 2026-11-27 12:49 | Microsoft Teams call | — | See the [summary](#2026-11-27-call--summary) | — |
| 2026-12-01, evening (time *not recorded*) | Microsoft Teams, direct message (federated external chat) | Alan Pérez | Sends the one-page summary of the analysis of existing points of sale (PDF shared as a OneDrive link) and asks for a few minutes in his cubicle or on a call to review it, or written comments if a meeting is not possible | None as of 2026-12-02 20:00 |

The texts of the 2026-10-31 email and of the 2026-11-25 and 2026-11-26 messages are not in the repository; the rows above summarize them.

<details>
<summary>Message of 2026-12-01 (verbatim, Spanish)</summary>

> Buenas noches, maestro, le escribo para comentarle que ya tengo el análisis de puntos de venta que me pidió en la llamada, con una comparación de varios productos y una propuesta de valor, del cual le adjunto un resumen. Me gustaría saber si me podría dar unos minutos en su cubículo o en una llamada cuando tenga oportunidad, para revisarlo juntos y escuchar sus comentarios antes de seguir con el prototipo, o si no es posible, un mensaje con sus observaciones también me ayudaría bastante. Muchas gracias.

</details>

**Effect on the project (deliveries 1 and 2).** Field research (V-01…V-06) could not start without the client's permission, and the open questions remained open until the 2026-11-27 call. The [validation plan](../02-research/validation-plan.md#7-delivery-2-status-of-the-activities) records what is blocked and what the project does meanwhile; the [schedule](schedule.md#5-delivery-2--plan-due-2026-10-31) was replanned accordingly.

### Numbering of the questions in the 2026-09-30 message

The message regrouped and renumbered the questions, so its numbers do not match the `Q-xx` identifiers. Question 5 of the message had no `Q-xx` and was registered as **Q-17**, linked to hypothesis H-17.

| Message | Q-xx | | Message | Q-xx | | Message | Q-xx |
|---|---|---|---|---|---|---|---|
| 1 | Q-01 | | 7 | Q-07 | | 13 | Q-05 (asks for the accounting contact, as planned in V-04) |
| 2 | Q-13 | | 8 | Q-08 | | 14 | Q-10 |
| 3 | Q-03 | | 9 | Q-14 | | 15 | Q-12 |
| 4 | Q-02 | | 10 | Q-04 | | 16 | Q-15 |
| 5 | **Q-17** (new) | | 11 | Q-06 | | 17 | Q-16 |
| 6 | Q-11 | | 12 | Q-09 | | | |

<details>
<summary>Message of 2026-09-30 (verbatim, Spanish) — <a href="communications/2026-09-30-teams-message.png">screenshot</a></summary>

> Buenas tardes, maestro. Ya quedó la primera entrega del proyecto de la Boutique: https://github.com/Alambrep/boutique-fmat-pos
>
> Al analizar el documento de requerimientos, me surgieron algunas dudas. Las agrupé por tema para que sea más fácil responderlas cuando tenga oportunidad:
>
> Perfiles y bodegas
> 1. ¿Qué significa CDU y dónde está físicamente?
> 2. ¿Cada bodega (CDU, Sociales, Matemáticas) es también punto de venta, o hay puntos de venta aparte?
> 3. ¿El perfil Campus Ciencias Exactas corresponde a la bodega Matemáticas?
> 4. Administración Central puede cobrar, pero no tiene bodega: ¿de qué inventario se descuentan sus ventas?
> 5. En CDU, ¿quien atiende a los clientes es la misma persona que da de alta los productos?
> 6. ¿Cada punto usa un celular propio o compartido? ¿Las cuentas serían personales o una por punto, y quién las crearía?
>
> Inventario
> 7. ¿Cómo se pasan productos de CDU a las otras bodegas y quién lo registra?
> 8. ¿El código de producto (por ejemplo P010203) sigue alguna regla o es consecutivo?
> 9. ¿Los perfiles que solo cobran pueden ver si hay existencias de un producto al vender, o eso ya cuenta como "consulta"?
>
> Pagos e Interuady
> 10. ¿Qué significa "C.P." en "C.P. responsable del pago"?
> 11. Con tarjeta, ¿el sistema solo registra la forma de pago (se cobra en una terminal aparte) o debe conectarse con la terminal?
> 12. ¿Cómo se liquida una nota Interuady en cuentas por cobrar y quién la marca como pagada?
> 13. Sobre el IVA en el ticket y la facturación, ¿me podría indicar con quién de contabilidad puedo consultarlo?
>
> Operación
> 14. ¿Se necesitan cancelaciones, devoluciones o cambios de talla?
> 15. ¿Qué celulares se usarían (modelo y sistema) y hay presupuesto para lector de código e impresora de tickets?
> 16. ¿Dónde se alojaría el servidor para sincronizar las bodegas y quién lo mantendría?
> 17. ¿Alguna otra dependencia de la UADY ya usa un sistema de punto de venta o inventario?
>
> Por último, para la segunda entrega me gustaría observar cómo se vende en la boutique y hacer entrevistas breves a quienes atienden. ¿Me autoriza a hacerlo y me podría indicar con quién coordinarlo? ¡Gracias!

</details>

<details>
<summary>Reminder of 2026-10-19 (verbatim, Spanish) — <a href="communications/2026-10-19-teams-reminder.png">screenshot</a></summary>

> Buenas tardes, maestro. Le escribo para confirmar si le llegó mi mensaje del 30 de septiembre con el enlace del repositorio de la primera entrega: https://github.com/Alambrep/boutique-fmat-pos
>
> Para avanzar con la segunda entrega, lo más urgente para mí es saber si me autoriza a observar cómo se vende en la boutique y hacer entrevistas breves a quienes atienden, y con quién podría coordinarlo.
>
> También me ayudaría mucho resolver algunas dudas del proyecto, que le incluí por escrito en ese mismo mensaje del 30 de septiembre. Si le resulta más fácil, podríamos verlas en una reunión de 15 minutos esta semana, en su oficina o por llamada de Teams, lo que le sea más cómodo. Me adapto a su horario. Muchas gracias

</details>

The quoted text of both messages matches the screenshots; Teams also showed a link preview of the repository below the reminder.

## 2026-11-27 call — summary

Microsoft Teams call of 39 minutes between the client and Alan Pérez, transcribed automatically by Teams. It counts as the client part of **V-04** ([validation plan](../02-research/validation-plan.md)). The transcript stays in the author's private files, as the [ethics rules](../02-research/validation-plan.md#4-ethics-and-personal-data) set for interviews; this summary is what goes into the repository. Short quotes are verbatim, in Spanish.

### Facts given by the client

| Topic | What the client said | Effect |
|---|---|---|
| Current process | There is **no system**; everything is on paper. A customer arrives, the staff know the prices (or there is a catalog, for example a PDF), the customer pays **in cash or by card on a Clip terminal**, whose thermal printer gives a receipt; a **paper sales note with a folio** and a description is filled in (for card payments the receipt is stapled to it), and the sale is **written in a notebook**. | H-04, H-10; [CR-19…CR-27](../../client/client-requirements.md#client-statements--2026-11-27-call) |
| Stores | Three physical stores: **CDU, Matemáticas and Sociales**. Sociales has the most sales; Matemáticas is very small and has few. CDU, Sociales and Matemáticas are branches, not user profiles: *"Esas son sucursales."* | Q-03, Q-13, H-15, CR-20 |
| CDU | **Centro Deportivo Universitario**, next to Prepa Uno; it has a physical store and the administrator is there. | Q-01, CR-20, CR-21 |
| Inventory | Fewer than 50 products (T-shirts and similar), in different categories. The **administrator at CDU** controls it; store staff have no inventory of their own and only see what is physically in the store. With a system there would be a general inventory and one per store, and a sale updates the inventory of that store. | Q-14, Q-17, H-07, CR-21, CR-22 |
| User types | Two: the person in charge of a store who uses the point of sale (operational part), and whoever administers the inventory (administrative part). | Q-02, Q-11, H-11, H-16, CR-19 |
| Administrative part | Inventory control, cash-ups (*cortes de caja*), catalog administration, administrative and accounting reports; it has an accounting side and an operational side. | CR-23 |
| Interuady | A payment method between UADY entities, like credit: a receipt is issued from the UADY financial system and the transfer between accounts is made later. *"Es una forma de pago"*, one more type of payment. | Q-09 (partly), H-14, CR-24 |
| C.P. | The client does not know what it means; *"posiblemente no es relevante por ahora"*; if it is not known, it is not included. | Q-04, CR-25 |
| Staff | The people who serve are **students**; at Matemáticas, a Mathematics student who knows technology. | H-01, H-12 |
| Catalog | The products and prices can be taken from the Facebook page **Boutique Jaguares**, to simulate the inventory. | T-35 |
| Scope | The project may focus on the point of sale, but then it must simulate an inventory; the product registration screen is not needed. | CR-26 |
| Implementation | *"La implementación específica no es de interés."* Working offline would mean building an app and maintaining different devices, with pros and cons. | CR-27, PRJ-02, Q-12, Q-15 |
| Field research | Interviewing is not needed: the client already went to the boutique and the process is very simple. He said the author should have visited the Matemáticas and Sociales stores to size the operation: *"por ahí debiste haber empezado"*. | V-01…V-03 replaced by store visits (T-33) |
| Due date | The last day of the semester, 2026-12-09: *"Pues ese es el máximo que tendrías."* The author tells the client when there is something to review in his office; at the end of the semester the client is busier. | [Schedule](schedule.md#6-delivery-3--plan-due-2026-12-09) |

### What the client expected, and his assessment

- The first step should have been to **analyse the points of sale that already exist**: what a point of sale offers as a minimum (payment methods, coupons, loyalty points and more), sized to the UADY case. What a point of sale does *"ya se sabe y ya está hecho millones de veces"*.
- From that analysis, define the **competitive advantage or value added** of designing one. *"Si no hay ninguna ventaja competitiva, pues mejor la solución sería compra uno que ya existe"*, and the proposal becomes which one to buy.
- Adding Interuady is not a differentiator: it is one more payment method in a catalog of payment methods. Being easy for people without experience is not one either, because commercial points of sale already solve it (example given: the Oxxo point of sale); their design patterns should be studied.
- The approach should be *"un poco más de ingenieril"*.
- This was the expected result of the first delivery: *"El primer paso debió haber sido eso, no el siguiente"*. It now has to be done in the remaining days.

### Effect on the project

The open questions and hypotheses were updated ([Q-xx](../../client/client-requirements.md#open-questions-for-the-client), [evidence log](../02-research/hypotheses.md#6-evidence-log)), the client's statements were numbered CR-19…CR-27, and the delivery 3 plan was rebuilt around the analysis of existing points of sale and the build-or-buy decision ([schedule §6](schedule.md#6-delivery-3--plan-due-2026-12-09), tasks T-29…T-45).

## Planned

| Planned for | With | Purpose | Instrument |
|---|---|---|---|
| 2026-12-03 | Professor (client) | Follow-up of the 2026-12-01 message: a visit to his cubicle or, if that is not possible, a short message in the same Teams thread. If there is no answer by 2026-12-04, work continues with the plan and the lack of answer is recorded here | One-page summary of the analysis (T-32) |
