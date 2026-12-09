# Usability test protocol (V-07)

> **Tasks:** T-24 (delivery 2), T-37 (delivery 3) · **Rubric criteria:** 4a–4d (delivery 2); 2, 3 (delivery 3) · **Status:** revised for delivery 3 (2026-12-03): remote sessions of about 20 minutes, three tasks, prototype v3. Run between 2026-12-04 and 2026-12-07; [results](results/README.md). The delivery 2 version (40-minute sessions, seven tasks, prototype v2) is kept at tag [`delivery-2`](https://github.com/Alambrep/boutique-fmat-pos/blob/delivery-2/docs/06-evaluation/usability-test/protocol.md).
>
> Facilitator and author: Alan Pérez. Participant-facing materials are in Spanish in [`es/`](es/README.md); this document is the English reference. Prototype under test: [v3](../../../design/prototype/v3/), opened with the participants' link `index.html#prueba` (§6).

## 1. Purpose and limits

**Purpose.** Check whether people who match the store attendant persona (P-01) can complete the [key interactions](../../../design/interaction-design.md) of the point of sale with prototype v3; measure the result against the targets of the selected usability NFRs; and find the problems to fix.

**What this test cannot show.**

- With **proxy participants**, it produces no findings about the boutique, its staff or the current process, and it does not change the status of any hypothesis `H-xx`.
- **Prototype:** v3 is high fidelity, so participants may criticize it less than a sketch `[R39]`; product photos are drawings, so recognition by photo is not tested (G-18); times are indicative and not comparable with real sales.
- **Sample:** 3 participants in the primary group and 2 in the secondary group, fewer than 5 per group `[R31]`; results are reported as counts and the NFRs as *inconclusive* where the levels cannot be applied (§7).

## 2. Selected usability NFRs

Criteria applied to every NFR of the [usability specification](../../04-requirements/non-functional-requirements.md#0-usability-specification): **C1** the attribute is a priority for the system; **C2** it can be measured objectively in a short task-based test with the prototype; **C3** at least one key interaction exercises it.

| NFR | Attribute | Target | Key interaction | Selected |
|---|---|---|---|---|
| NFR-01 | Learnability | ≥ 80% complete a cash sale without help, first attempt, after a ≤ 2 min demonstration | IX-01 | **Yes** (TA-1) |
| NFR-25 | Learnability | No mandatory tutorial; hint once | IX-01 | **Yes** (help requests) |
| NFR-06 | Errors — prevention | ≥ 80% complete an Interuady sale without a validation error; 100% identify the missing field | IX-02 | **Yes** (TA-2) |
| NFR-28 | Errors — frequency | ≤ 1 error per task on average; 0 unrecoverable | IX-01, IX-02, IX-03 | **Yes** |
| NFR-03 | Efficiency | ≤ 5 taps for a one-item cash sale | IX-01 | **Yes** (TA-1) |
| NFR-08 | Satisfaction | SUS ≥ 68 | All | **Yes** |
| NFR-26, NFR-27 | Efficiency of the administrator | — | IX-06, IX-07 | No: the administrator's tasks are not tested this round (product registration is not prototyped, CR-26) |
| NFR-05 | Memorability | Second session two weeks later | IX-01 | No: no time before the deadline |
| NFR-04 | Efficiency vs today | Needs a field baseline | IX-01 | No |
| Others | Checked by inspection or need a working app | — | — | No; observed qualitatively |

## 3. Participants

| Group | Represents | Criteria | Participants | Mode |
|---|---|---|---|---|
| **A** (primary) | P-01, store attendant | University students of programs that are not about computing; use the phone daily; have not used a point-of-sale app | **3**: students of accounting (UADY) and law (two, at other universities) | Remote |
| **A2** (secondary, reported separately) | P-01 with less familiarity with digital technology, which the brief asks the design to consider `[PRJ-03]` | Adults who are not students and use the phone mainly for calls and messaging | **2**: relatives of the author | In person |
| Pilot | — | Group A criteria | **1**: a relative of the author who studies visual arts at UADY. **Not counted** in the results | Remote or in person |

- Adults only (18 or older); participation is voluntary. The [pre-test questionnaire](es/cuestionario-previo.md) records the criteria; a participant who does not meet one is still tested if already scheduled, and the deviation is reported with the results.
- Participants are identified only by a code: `PRX-01`…`PRX-03` (group A), `PRX-04`, `PRX-05` (group A2), `PIL-01` (pilot). Program and university are recorded; names are not.
- Relatives in group A2 may be reluctant to criticize the author's work; the facilitator insists that the app, not the participant, is evaluated, and the bias is stated in the results.

## 4. Tasks

Each task is read from a [task card](es/tareas.md) (Spanish) written as a scenario, with its context, without naming buttons. Data are fictional. The participant signs in once, at the start, as `luis` (store attendant, Campus de Ciencias Sociales).

| Task | Key interaction | Scenario (summary) | Success criterion | Optimal path | Stop at | NFRs |
|---|---|---|---|---|---|---|
| **TA-1** | IX-01 | A student buys one *Pin UADY* and pays with a $200 bill. | Sale saved: 1 × Pin UADY, cash; change $100 seen | 5 taps: product, *Cobrar*, *Efectivo*, *$200*, *Confirmar venta* | 3 min | NFR-01, NFR-03, NFR-25, NFR-28 |
| **TA-2** | IX-02 | Someone from the Facultad de Ingeniería takes 3 *Playera Jaguar Azul*, size M, and pays with Interuady; the card gives the requester. | Sale saved with Interuady, unit and requester correct, note created | Product → *M* → *Cobrar* → + twice → *Interuady* → 2 fields → *Confirmar venta* | 4 min | NFR-06, NFR-28 |
| **TA-3** | IX-01 (correction), IX-03 | A customer wants a *Short Jaguar Negro*, size L, and a *Mochila Jaguar*; before paying, drops the backpack and pays by card; the terminal rejects the first attempt and the customer tries again. | Sale saved: only the short, card approved by the terminal | Add both → *Cobrar* → *Quitar* backpack → *Quitar* → *Tarjeta* → *Intentar de nuevo* | 4 min | NFR-28 |

The paths and success criteria are checked automatically on the participants' link with [`tools/prototype/tasks-v3.js`](../../../tools/prototype/tasks-v3.js) (7 of 7 checks pass, 2026-12-03).

## 5. Time per session

Estimates by the author; the pilot replaces them.

| Step | Time |
|---|---|
| Welcome, consent, start of recording | 2 min |
| Pre-test questionnaire | 2 min |
| Think-aloud explanation and demonstration | 2 min |
| Tasks (usually less than the sum of the stop times, 11 min) | 8 min |
| SUS questionnaire | 3 min |
| Closing interview | 3 min |
| **Total** | **about 20 min** |

## 6. Procedure (facilitator script)

1. **Before the session.** Remote (group A): a call on Discord or Microsoft Teams; the participant uses their own phone, camera off. Send the participants' link (`index.html#prueba`) only when the session starts. In person (group A2): the participant's phone if possible, otherwise the author's. Record the phone model.
2. **Consent** ([`es/consentimiento.md`](es/consentimiento.md)), read aloud. Remote: before recording, ask whether the session's **audio and the shared phone screen** may be recorded; the answer is recorded at the start of the recording. In person: **audio**, and with consent **the phone's screen during the tasks**, using the phone's own screen recorder with the microphone on so the participant's thinking aloud is captured, and with notifications silenced. Separately and optionally, ask whether the audio may be shared with the professor only, if he requests evidence for grading. If the participant does not agree to recording, notes only.
3. **Pre-test questionnaire** ([`es/cuestionario-previo.md`](es/cuestionario-previo.md)).
4. **Remote only:** the participant opens the link, shares the phone screen, and silences notifications.
5. **Explanation and demonstration (≤ 2 min):** ask them to think aloud. The participant signs in as `luis` with password `1234`; show the sales screen, the search field, the product types and the status at the top; add one product, open *Cobrar*, and go back and remove it. Do not show any payment method.
6. **Tasks:** read each card. Time from the first touch after the card is read until the success criterion is met or the participant says they finished. Do not help; if asked, answer *"¿Qué harías si yo no estuviera?"*. Help only when they ask twice or the stop time is reached, and mark the task as *assisted*.
7. **SUS** ([`es/sus.md`](es/sus.md)) right after the last task, read aloud; the facilitator writes down each answer.
8. **Closing interview** ([`es/cierre.md`](es/cierre.md)), stop the recording, thank the participant.

## 7. Metrics and levels

### Quantitative

The **acceptable** level is the NFR's target; **unacceptable** and **excellent** are the author's choice except where a source is cited. Values are measured, never estimated: if a value could not be measured, the cell says so.

| Metric | Definition and how it is measured | Unacceptable | Acceptable | Excellent | NFR |
|---|---|---|---|---|---|
| **Task success** | Meets the success criterion: *yes* / *assisted* / *no* (observation sheet) | < 60% | ≥ 80% | 100% | NFR-01 (TA-1) |
| **Interuady data without validation error** | Confirms TA-2 without the missing-data message; if it appears, finds the missing field without help | < 60%, or anyone fails to find the field | ≥ 80%, and 100% find the field | 100% without the message | NFR-06 |
| **Errors per task** | Actions that move away from the goal (wrong product, size, method or field); *unrecoverable* = cannot undo without help | Mean > 1, or any unrecoverable | Mean ≤ 1, none unrecoverable | 0 | NFR-28 |
| **Errors resolved without help** | Errors the participant undoes alone ÷ errors | < 50% | ≥ 80% | 100% | NFR-28 (diagnostic) |
| **Error recovery time** | From the error to the moment the participant is back on the task's path, measured on the screen recording (sessions with a screen recording only) | > 60 s | ≤ 30 s | ≤ 10 s | — (diagnostic) |
| **Extra taps** | TA-1 taps beyond the 5-tap path, from the screen recording or observation | > 4 | ≤ 2 | 0 | NFR-03 |
| **Help requests** | Times the participant asks for help or looks for instructions, per session | > 1 in any task | ≤ 1 per session | 0 | NFR-25, NFR-01 |
| **Time on task** | Stopwatch or screen recording; compared with the author's own time on the optimal path, measured in the pilot | > 4 × or the stop time | ≤ 4 × | ≤ 2 × | — (diagnostic) |
| **SUS score** | Spanish SUS `[R42]`, answered by the participant, scored as in `[R5]`: odd items − 1, 5 − even items, sum × 2.5 | < 68 `[R5]` | ≥ 68 | > 80.3 `[R5]` | NFR-08 |

The levels of *errors resolved without help* and *error recovery time* are the author's choice; the two metrics were added after reviewing the usability test of a previous course project, which measured them.

**Small samples.** With fewer than 5 participants per group `[R31]`, results are reported as counts ("2 of 3"), the levels are applied only as an indication, and the NFR is recorded as *inconclusive* unless every participant is on the same side of the target.

### Qualitative

| Measure | How it is collected |
|---|---|
| Comments while thinking aloud | Quotes on the observation sheet, anonymized |
| Hesitations and misunderstandings, in particular of *Interuady*, *Cuentas por cobrar* and the card being sent to the terminal | Observation; closing interview question 3 |
| Problems found | Observation sheet, with severity **S1** prevents completing the task · **S2** causes an error or a long delay · **S3** minor or cosmetic (author's scale) |

### Observation sheet (one per participant)

| Task | Success (yes / assisted / no) | Time | Errors (unrecoverable?) | Resolved alone | Recovery time | Extra taps (TA-1) | Help requests | Notes and quotes |
|---|---|---|---|---|---|---|---|---|
| TA-1 | | | | | | | | |
| TA-2 (missing-data message? field found?) | | | | | | — | | |
| TA-3 | | | | | | — | | |

SUS answers 1–10: ___ · Score: ___ · Problems (screen, severity): ___

## 8. Analysis and reporting

- **Summary table, participant × metric**, with ✅ (acceptable or better) / ❌ (unacceptable) / — (not measured), the number of levels met per participant and per metric, and a chart; groups A and A2 in separate tables.
- One table per task with the measured values, and the SUS score per participant and the mean per group.
- Each selected NFR recorded as **met**, **not met** or **inconclusive**, citing the metric.
- Problems grouped by affinity `[R32]`, each linked to a screen `SCR-xx` and to a change for the next version, recorded in the [prototype evolution](../../../design/prototype-evolution.md).
- Results in `results/` next to this protocol; no recording, transcript or name is added to the repository.

## 9. Pilot

Run with `PIL-01` before the first test session, with the same procedure.

| Check | Action if it fails |
|---|---|
| Task cards are understood without explanation | Reword the card |
| The session fits in about 20 minutes | Adjust §5; drop the closing interview's question 4 first |
| Opening the link, sharing the screen and recording work on the call platform | Change platform or record audio only |
| The facilitator can fill in the observation sheet in real time | Simplify the sheet |
| The prototype has no bugs in the task paths | Fix before the first session; checked automatically with `tasks-v3.js` |

Changes made after the pilot, listed before the first session:

| Date | Change to the protocol | Reason |
|---|---|---|
| 2026-12-04 | None | Pilot `PIL-01`: 21 min 37 s; cards understood; no technical failure; all tasks completed. Minor improvement areas were left unchanged so that every session used the same version |

## 10. Ethics and data

Informed consent before starting, voluntary participation, codes instead of names, no recording without explicit consent. Recordings (audio, and the phone's screen when the participant agreed) are kept in the facilitator's private files, never published, and deleted once the course grade is out. The audio of a session is shared with the professor only if he requests evidence for grading and the participant agreed to it separately; it is shared privately, never through a public link. Notes and transcripts use the participant's code only; no recording, transcript or link to one is added to the repository. Participants enter only the fictional data on the task cards.
