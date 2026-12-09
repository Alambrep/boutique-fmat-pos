# Schedule

> **Tasks:** T-10, T-14, T-29 · **Rubric criteria:** 2 (delivery 1), 5a (delivery 2), 7 (delivery 3) · **Owner of every task:** Alan Pérez (individual project)
>
> Actual dates come from the git history and GitHub issues; see the [task log](task-log.md) and [logbook](logbook/).

**How this schedule was built.** The project was assigned on 2026-08-14 (see the [meeting log](meetings.md)); the work recorded in this repository started on 2026-09-28. Tasks T-01…T-13 were registered as issues on 2026-09-28, after work had begun, so the *Planned* dates in §2 were set on that day and are not evidence of earlier planning. §4 records what actually happened.

**Lesson learned for delivery 2.** Compressing delivery 1 into two days confirmed the time risk identified in the [project definition](../01-definition/project-definition.md#43-project-risks). From delivery 2 on, each task is created as an issue with an estimate **before** work starts, and the schedules in §5 and §6 get real dates as soon as each delivery date is announced.

## 1. Project roadmap

| Delivery | Branch | Focus | Due date | Status |
|---|---|---|---|---|
| 1 | `first-delivery` | Project definition, hypothesis-based user modeling (proto-personas), initial requirements, research plan | 2026-09-30 | Delivered (tag `delivery-1`) |
| 2 | `second-delivery` | Requirements evolution, design guidelines, low-fidelity prototype, interaction design, inspection (optional), usability test protocol (V-07 sketch); field research (V-01…V-06) ready but blocked pending the client's permission | 2026-10-31 | Delivered (tag `delivery-2`) |
| 3 | `third-delivery` | Analysis of existing points of sale and build-or-buy decision, store visits, prototype v3, usability tests, summary of the three deliveries, lessons learned | 2026-12-09 at the latest (target 2026-12-07) | In progress |

## 2. Delivery 1 — activities

| Task | Activity | Artifact | Planned | Actual (commit dates) | Status |
|---|---|---|---|---|---|
| T-01 | Repository structure, README, client requirements | `README.md`, `client/` | 2026-09-28 | 2026-09-28 → 2026-09-30 | Done |
| T-02 | Project definition (relevance, innovation, feasibility) | `docs/01-definition/project-definition.md` | 2026-09-28 | 2026-09-28 → 2026-09-29 | Done |
| T-03 | User hypotheses | `docs/02-research/hypotheses.md` | 2026-09-28 | 2026-09-28 → 2026-09-29 | Done |
| T-04 | Proto-personas | `docs/03-user-modeling/proto-personas.md` | 2026-09-28 | 2026-09-28 → 2026-09-29 | Done |
| T-05 | Scenarios | `docs/03-user-modeling/scenarios.md` | 2026-09-28 | 2026-09-28 → 2026-09-29 | Done |
| T-06 | Functional requirements | `docs/04-requirements/functional-requirements.md` | 2026-09-28 | 2026-09-28 → 2026-09-29 | Done |
| T-07 | Non-functional requirements | `docs/04-requirements/non-functional-requirements.md` | 2026-09-28 | 2026-09-28 → 2026-09-29 | Done |
| T-08 | Traceability matrix | `docs/04-requirements/traceability-matrix.md` | 2026-09-28 | 2026-09-28 → 2026-09-29 | Done |
| T-09 | Research and validation plan + instruments | `docs/02-research/` | 2026-09-28 | 2026-09-29 | Done |
| T-10 | Schedule | `docs/00-management/schedule.md` | 2026-09-29 | 2026-09-29 | Done |
| T-11 | Logbook and task log | `docs/00-management/` | Every session | Every session | Done |
| T-12 | Individual contribution metrics | `docs/00-management/contribution-metrics.md` | 2026-09-29 | 2026-09-29 | Done |
| T-13 | Presentation video | `docs/05-presentation/` | 2026-09-29 | 2026-09-29 → 2026-09-30 | Done |

## 3. Closing steps for delivery 1 (due 2026-09-30)

| # | Step | Task | Status |
|---|---|---|---|
| 1 | Optional: connectivity check at the Matemáticas point (FMAT) with the [checklist](../02-research/instruments/device-connectivity-checklist.md) | T-09 (V-05) | Moved to delivery 2 |
| 2 | Record the video and add its link to `docs/05-presentation/` | T-13 | Done (2026-09-30) |
| 3 | Update logbook and contribution metrics with the final session | T-11, T-12 | Done (2026-09-30) |
| 4 | Merge `first-delivery` into `main` and tag `delivery-1` | T-01 | Done (2026-09-30) |
| 5 | Submit the repository link | — | Author |

## 4. Timeline

Delivery 1 was executed in work sessions (see the [logbook](logbook/)). The time spent recording the video was not logged and is not shown. The chart shows **sessions**, not task durations: several tasks were worked on in the same session, and commit times only mark when work was saved.

```mermaid
gantt
  title Delivery 1 — work by day (actual)
  dateFormat YYYY-MM-DD
  axisFormat %d %b
  section 2026-09-28
  Repository, client requirements, definition, hypotheses, personas, scenarios, FR, NFR, sources (T-01 … T-08, T-11) :done, 2026-09-28, 1d
  section 2026-09-29
  POS comparison, research plan, schedule, metrics; two reviews and fixes (T-01 … T-12) :done, 2026-09-29, 1d
  section 2026-09-30
  Author's name, video link, closing (T-01, T-11 … T-13) :done, 2026-09-30, 1d
```

## 5. Delivery 2 — plan (due 2026-10-31)

**How this plan was built.** The author provided the delivery 2 rubric ([transcription](../../client/rubric-delivery-2.md)), the due date (2026-10-31) and the video limit (5 minutes) on 2026-10-27. Tasks T-14…T-28 were created as issues with estimated hours on 2026-10-27, **before** work on them started (lesson learned from delivery 1). Estimates are the author's planned working-session hours; actual hours are recorded in each issue and in the [task log](task-log.md) when it closes.

**Change from the delivery 1 plan.** The previous version of this section put field research (V-01…V-06) in weeks 1–2. It is blocked: permission to observe and interview at the boutique was requested from the client on 2026-09-30 and 2026-10-19 and has not been answered ([communications](meetings.md#communications-with-the-client)). The plan therefore starts with the work that does not depend on the client, and leaves fieldwork ready to run (T-15).

| Day | Tasks | Est. (h) |
|---|---|---|
| Tue 2026-10-27 | Issues and milestone; T-14 setup; T-15 starts | 1.0 |
| Wed 2026-10-28 | T-15 field research ready (blocked); T-16 requirements revision; T-17 FR ↔ NFR map; T-19 design guidelines | 6.0 |
| Thu 2026-10-29 | T-20 prototype v1; T-21 interaction design; T-18 requirements → design traceability | 6.0 |
| Fri 2026-10-30 | T-22 inspection *(conditional)*; T-23 prototype v2; T-24 usability test protocol; T-27 contribution metric; T-25 pilot *(conditional)* | 8.5 |
| Sat 2026-10-31 | T-28 video (≤ 5 min) and closing: PR to `main`, tag `delivery-2` | 2.5 |
| Every session | T-26 logbook and task tracking | 1.0 |

Total estimated: **25.0 h**; without the conditional tasks (T-22, T-25): **21.0 h**.

**Checkpoints and cut order.** The author asked for a cut proposal in case the estimates do not fit the date.

| Checkpoint | Condition to go ahead | If not met |
|---|---|---|
| A — Thu 2026-10-29, end of day | Prototype v1 (T-20) reviewed by the author | Cut **T-22**; T-23 iterates v1 on the author's review |
| B — Fri 2026-10-30, 14:00 | Protocol (T-24) and prototype v2 (T-23) finished, and the 2 proxy participants available | Cut **T-25**; the protocol stays ready for a pilot in delivery 3 |
| C — any time | Mandatory tasks at risk | Reduce T-15 to the Spanish versions of V-01 and V-02 only; the rest are prepared when permission arrives |

Cut order: **T-25 → T-22 → T-15 (reduced)**. A cut task is closed as *Cancelled* in the task log, with the reason.

**Progress against this plan**

| Date | Planned | Actual |
|---|---|---|
| Tue 2026-10-27 | Issues, T-14, T-15 | Done as planned; T-15 waits for the author's review of the Spanish versions ([logbook](logbook/2026-10-27.md)) |
| Wed 2026-10-28 | T-15, T-16, T-17, T-19 | Moved to Thursday and Friday |
| Thu 2026-10-29 | T-18, T-20, T-21 | T-19 (moved from Wednesday), T-20 (v1, author's review pending), T-18 and T-21 done ([logbook](logbook/2026-10-29.md)). T-16 and T-17 move to Friday |
| Fri 2026-10-30 | T-22, T-23, T-24, T-25, T-27 | Now also T-16 and T-17. Checkpoint A was met (v1 reviewed on 2026-10-29), but the author **cancelled T-22** to make room for T-16 and T-17 |
| Fri 2026-10-30 (checkpoint B) | — | Checkpoint B not met: protocol and v2 not finished in time, so **T-25 is cancelled**. Done: T-20 phone test (author), T-16, T-17, T-24 (except the Spanish SUS text) ([logbook](logbook/2026-10-30.md)) |
| Sat 2026-10-31 | T-28 video and closing | Done: Spanish SUS added (T-24), prototype v2 (T-23), author's reviews applied (T-15), video recorded by the author, closing ([logbook](logbook/2026-10-31.md)) |

## 6. Delivery 3 — plan (due 2026-12-09)

**How this plan was built.** In the call of 2026-11-27 the client set the last day of the semester, **2026-12-09**, as the latest due date, and said the work should have started with an analysis of existing points of sale and a build-or-buy decision ([summary](meetings.md#2026-11-27-call--summary)). The plan was rebuilt the same day around that analysis, and tasks T-29…T-45 were created as issues with estimated hours, **before** work on them started ([milestone "Delivery 3"](https://github.com/Alambrep/boutique-fmat-pos/milestone/3)). Target: close on 2026-12-07 and keep 2026-12-08 and 2026-12-09 as a buffer for the client's review.

**Change from the previous version of this section.** It planned field research (V-01…V-06), test rounds including a two-week memorability task, and technical tests on a phone (V-08). After the call, interviews and technical tests were cancelled and observation was replaced by store visits ([validation plan §8](../02-research/validation-plan.md#8-delivery-3-status-of-the-activities)); the two-week memorability task does not fit the remaining time.

| Day | Tasks | What only the author can do | Est. (h) |
|---|---|---|---|
| Fri 2026-11-27 | Issues and milestone; T-29 setup; T-30 call record | Send the invitations to the test participants | 2.0 |
| Sat 2026-11-28 – Sun 2026-11-29 | T-31 analysis of existing points of sale; T-32 draft decision and one-page summary for the client | Product list and prices of the client's catalog (T-35); weights of the decision matrix (T-32) | 5.5 |
| Mon 2026-11-30 | T-32 review and summary sent to the client with a meeting request; T-33 store visits; T-34 requirements and user model; T-35 catalog; T-36 v3 starts; T-38 starts | Review and send the summary; visit the stores; same sale task in the commercial apps (T-38) | 6.5 |
| Tue 2026-12-01 | T-36 v3 finished; T-37 protocol update and pilot; T-38 | Pilot; meeting with the client if he gives a time | 6.5 |
| Wed 2026-12-02 – Thu 2026-12-03 | T-39 test sessions | Run the sessions | 3.0 |
| Fri 2026-12-04 | T-40 analysis and results; T-41 v3.1 *(conditional)* | Review the results | 4.5 |
| Sat 2026-12-05 | T-42 summary of the three deliveries and product by phase; T-43 lessons learned | Write the lessons learned | 3.5 |
| Sun 2026-12-06 – Mon 2026-12-07 | T-45 slides, video, rubric map, PR and tag | Record the video; approve the PR; tell the client | 3.0 |
| Every session | T-44 logbook, task tracking, contribution metric | — | 1.0 |

Total estimated: **35.5 h**; without the conditional task (T-41): **34.0 h**. T-36 and T-38 are split between Monday and Tuesday; their hours are counted on the day they finish.

**Checkpoints and cut order.**

| Checkpoint | Condition to go ahead | If not met |
|---|---|---|
| A — Mon 2026-11-30, morning | Analysis (T-31) and draft decision (T-32) reviewed by the author | Send the summary to the client marked as preliminary; do not delay the meeting request |
| B — Mon 2026-11-30, end of day | At least three student participants confirmed for 2026-12-02 or 2026-12-03 | Run the sessions with the participants available and report the number as it is |
| C — Fri 2026-12-04, end of day | Test results (T-40) complete | Cut **T-41**; the changes go to the results as recommendations |

Cut order: **T-41 → T-38 (reduced to one commercial app) → T-33 (one store)**. A cut task is closed as *Cancelled* in the task log, with the reason.

### Re-plan (2026-12-03)

**Deviation.** The work planned for 2026-11-28 to 2026-12-01 was done from 2026-12-01 to 2026-12-03, so the plan above moved about two days. Checkpoint A was met on 2026-12-01 (summary sent to the client as preliminary). Checkpoint B was met on 2026-12-03 (three participants of group A confirmed), with the sessions moved to 2026-12-04 and 2026-12-05. T-33 (store visits) was cancelled; T-38 (hands-on trial of a commercial app) was replaced by the documentation review in the [market analysis](../02-research/results/market-analysis.md). The deadline (2026-12-09) does not change; the margin day is used up.

| Day | Tasks | What only the author can do |
|---|---|---|
| Thu 2026-12-03 | T-36 v3 and its visual redesign *(done)*; T-37 protocol *(done)* | Try the test link *(done)* |
| Fri 2026-12-04 | T-37 pilot; T-39 two sessions of group A | Pilot session; run the sessions |
| Sat 2026-12-05 | T-39 one session of group A and the two of group A2 | Run the sessions |
| Sun 2026-12-06 | T-40 analysis and results; T-41 v3.1 *(conditional)* | Review the results |
| Mon 2026-12-07 | T-42 summary of the three deliveries; T-43 lessons learned; T-45 slides | Write the lessons learned |
| Tue 2026-12-08 | T-45 video, rubric map, PR and tag | Record the video; approve the PR |
| Wed 2026-12-09 | Due date; margin only if something is late | — |

| Checkpoint | Condition to go ahead | If not met |
|---|---|---|
| C — Sun 2026-12-06, end of day | Test results (T-40) complete | Cut **T-41**; the changes go to the results as recommendations |
| D — Tue 2026-12-08, end of day | Video recorded and PR ready | Use 2026-12-09 to finish |
