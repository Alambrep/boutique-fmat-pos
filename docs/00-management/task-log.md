# Task log

> **Tasks:** T-11 (delivery 1), T-26 (delivery 2), T-44 (delivery 3) · **Rubric criteria:** 2, 6 (delivery 1); 5a (delivery 2); 7 (delivery 3) · **Source of truth:** [GitHub issues](https://github.com/Alambrep/boutique-fmat-pos/issues) and git history. Times are local (UTC−6).
>
> **Hours:** time was tracked per work session, not per task (see the [logbook](logbook/)). Per-task hours are not reported to avoid inventing figures; from delivery 2 on, each issue will record estimated and actual hours.

## Delivery 1

| Task | Title | Owner | Rubric | Opened | Closed | Commits |
|---|---|---|---|---|---|---|
| T-01 | Repository structure, README and client requirements | Alan Pérez | 2 | 2026-09-28 23:26 | 2026-09-28 23:27 | `3ce3b2b`, `dcf8e4f`, `85e0a2e`, `8fc266e`, `303289b`, `7035e40`, `afd0a70`, `8fc5db1`, `3c14244`, `9ed14cd`, `83aaaa1` |
| T-02 | Project definition | Alan Pérez | 1 | 2026-09-28 23:26 | 2026-09-28 23:27 | `e7cd403`, `79955c9`, `fb4bda1`, `c3cd9e7`, `46917a4`, `9ef744a`, `1f745ae`, `3fb214c` |
| T-03 | User hypotheses | Alan Pérez | 2, 3 | 2026-09-28 23:26 | 2026-09-28 23:33 | `810beec`, `0968c85`, `fb4bda1`, `10c0fb4`, `c65d0a8`, `c4543d5`, `e4679d5` |
| T-04 | Proto-personas | Alan Pérez | 3 | 2026-09-28 23:26 | 2026-09-28 23:33 | `90d8911`, `fb4bda1`, `e6f499b`, `20875a6`, `b0abb19`, `f1d62fb` |
| T-05 | Scenarios | Alan Pérez | 3 | 2026-09-28 23:26 | 2026-09-28 23:33 | `e54bcc8`, `c7e7257`, `396f080`, `f1d62fb` |
| T-06 | Functional requirements | Alan Pérez | 4 | 2026-09-28 23:26 | 2026-09-28 23:43 | `afaef18`, `fb4bda1`, `2f45365`, `4b4d932`, `e29ca1e`, `e19838e` |
| T-07 | Non-functional requirements | Alan Pérez | 4 | 2026-09-28 23:26 | 2026-09-28 23:43 | `9d9a13b`, `fb4bda1`, `d76fe16`, `4b4d932`, `a9aa89d`, `e19838e` |
| T-08 | Traceability matrix | Alan Pérez | 3, 4 | 2026-09-28 23:26 | 2026-09-28 23:43 | `30f6d14`, `296ccab`, `7b5f0b8`, `2f2377e`, `e416831`, `ac12d66` |
| T-09 | Research and validation plan | Alan Pérez | 2 | 2026-09-28 23:26 | 2026-09-29 00:03 | `235f411`, `a54e4bb`, `82631dd`, `820a747`, `241add4`, `1391836`, `79f538e` |
| T-10 | Schedule | Alan Pérez | 2 | 2026-09-28 23:26 | 2026-09-29 00:12 | `23f6d0b`, `db8ffdf`, `0b824fd` |
| T-11 | Logbook and task log | Alan Pérez | 2, 6 | 2026-09-28 23:26 | 2026-09-30 15:20 | `c5cb7cc`, `11ae78e`, `36a53c3`, `6d13437`, `54a5d60`, `9f06b0c`, `e6a80da` |
| T-12 | Individual contribution metrics | Alan Pérez | 6 | 2026-09-28 23:26 | 2026-09-29 00:12 | `9c05c7c`, `d01a8a3`, `557ee76`, `0a5d42f`, `64f7b7b`, `9f06b0c` |
| T-13 | Presentation video | Alan Pérez | 5 | 2026-09-28 23:26 | 2026-09-30 15:20 | `5949b16`, `a87da8e` |

**Notes**

- The **Commits** column lists every commit whose message references the task, generated from the git history; it is regenerated at the close of the delivery.
- Issues were created at 23:26, after the work had started at 19:35; the tasks worked on earlier (T-01, T-02) were closed right after being registered.
- The **Closed** column records when each issue was closed, not the last related commit: several tasks received further commits on 2026-09-29 after an internal review (see the [logbook](logbook/2026-09-29.md)).
- On 2026-09-28 the initial history was rewritten once to translate the repository to English (see the [logbook](logbook/2026-09-28.md)); the commits listed here are the rewritten ones.

## Delivery 2

Owner of every task: **Alan Pérez** (individual project). Status values: **Completed**, **In progress**, **Planned**, **Cancelled** (with the reason). A task is *Completed* when every item of its **definition of done** is checked in its issue; the column below summarizes it. **Estimated** hours were set when the issues were created (2026-10-27 22:19), before work started. **Actual** hours come from the session times in the [logbook](logbook/); when a session covers several tasks, the split is approximate and stated in the logbook.

| Task | Title | Owner | Rubric | Status | Est. h | Actual h | Definition of done (summary) | Issue |
|---|---|---|---|---|---|---|---|---|
| T-14 | Delivery 2 setup | Alan Pérez | All | Completed | 1.0 | ≈ 0.4 | Rubric transcribed with original; rubric map for delivery 2; schedule replanned; `trace.py --check` passes | [#16](https://github.com/Alambrep/boutique-fmat-pos/issues/16) |
| T-15 | Field research ready, blocked | Alan Pérez | Plan | Completed (fieldwork itself waits for permission, delivery 3) | 1.5 | ≈ 0.3 | Communications recorded; Q-17 traced to H-17; blocked status stated; Spanish field versions **reviewed by the author** | [#17](https://github.com/Alambrep/boutique-fmat-pos/issues/17) |
| T-16 | Requirements revision and change log | Alan Pérez | 1a, 1c | Completed | 2.0 | ≈ 0.3 | Change log with reason per change; usability attributes at system and requirement level; no ID renumbered | [#18](https://github.com/Alambrep/boutique-fmat-pos/issues/18) |
| T-17 | FR ↔ NFR mapping | Alan Pérez | 1b | Completed | 1.0 | ≈ 0.1 | Every usability NFR mapped to FRs or gap stated; generated by `trace.py` | [#19](https://github.com/Alambrep/boutique-fmat-pos/issues/19) |
| T-18 | Requirements → design traceability | Alan Pérez | 1d | Completed | 1.5 | ≈ 0.1 | Every in-scope Must FR mapped to a screen; generated views; `--check` passes | [#20](https://github.com/Alambrep/boutique-fmat-pos/issues/20) |
| T-19 | Design guidelines | Alan Pérez | 2b | Completed | 1.5 | ≈ 0.2 | Interface organization and information architecture; every rule cites an NFR, CR/PRJ or source | [#21](https://github.com/Alambrep/boutique-fmat-pos/issues/21) |
| T-20 | Low-fidelity prototype v1 | Alan Pérez | 2a | Completed | 3.0 | ≈ 0.9 | Key flows of P-01, P-02, P-03; SCR-xx IDs citing FR/NFR; runs on a phone; author's review logged | [#22](https://github.com/Alambrep/boutique-fmat-pos/issues/22) |
| T-21 | Interaction design | Alan Pérez | 2d | Completed | 1.5 | ≈ 0.1 | IX-xx flows with errors and recovery, linked to FR/NFR | [#23](https://github.com/Alambrep/boutique-fmat-pos/issues/23) |
| T-22 | Heuristic evaluation *(conditional)* | Alan Pérez | 3a, 3b | **Cancelled** (author, 2026-10-29: optional in the rubric; time needed for mandatory tasks) | 2.0 | 0 | Protocol and form; findings per evaluator, consolidated with severity; each linked to its effect | [#24](https://github.com/Alambrep/boutique-fmat-pos/issues/24) |
| T-23 | Prototype v2 and evolution log | Alan Pérez | 2c | Completed | 1.0 | ≈ 0.3 | v1 and v2 available; change, reason and source per change | [#25](https://github.com/Alambrep/boutique-fmat-pos/issues/25) |
| T-24 | Usability test protocol | Alan Pérez | 4a–4d | Completed | 2.5 | ≈ 0.2 | NFRs selected with reason; participants, tasks, times, instruments; metrics with three levels; pilot-ready | [#26](https://github.com/Alambrep/boutique-fmat-pos/issues/26) |
| T-25 | Pilot with 2 proxies *(conditional)* | Alan Pérez | 4d | **Cancelled** (checkpoint B, 2026-10-30 14:00: protocol and v2 not ready) | 2.0 | 0 | Consent; anonymized; reported as a pilot; protocol adjustments recorded | [#27](https://github.com/Alambrep/boutique-fmat-pos/issues/27) |
| T-26 | Logbook and task tracking | Alan Pérez | 5a | Completed | 1.0 | ≈ 0.4 | This table current; one logbook entry per session | [#28](https://github.com/Alambrep/boutique-fmat-pos/issues/28) |
| T-27 | Contribution metric | Alan Pérez | 5b | Completed | 1.0 | ≈ 0.1 | Metric and parameters described; % per delivery; recomputed at close | [#29](https://github.com/Alambrep/boutique-fmat-pos/issues/29) |
| T-28 | Video and closing | Alan Pérez | 6a–6c | Completed | 2.5 | ≈ 0.6 (slides and closing; recording time not logged) | Video ≤ 5 min; rubric map complete; PR with merge commit; tag `delivery-2` | [#30](https://github.com/Alambrep/boutique-fmat-pos/issues/30) |

Commits per task are listed in each issue's *Evidence* section and regenerated here at the close of the delivery.

**Why actual hours are far below the estimates.** Estimates were set assuming the author drafts each artifact. Drafting, coding and checking were done by the AI assistant during sessions directed by the author (see [README §12](../../README.md#12-ai-assistance-statement)); actual hours are the session time, which is what the logbook can support.


## Delivery 3

Owner of every task: **Alan Pérez** (individual project). Same status values and definition of done as delivery 2. **Estimated** hours were set when the issues were created (2026-11-27), before work on them started; **actual** hours come from the [logbook](logbook/) and are filled in when each task closes.

| Task | Title | Owner | Rubric | Status | Est. h | Actual h | Definition of done (summary) | Issue |
|---|---|---|---|---|---|---|---|---|
| T-29 | Delivery 3 setup | Alan Pérez | All, 7 | In progress | 1.0 | | Rubric 3 transcribed; rubric map; schedule replanned; `trace.py --check` passes | [#33](https://github.com/Alambrep/boutique-fmat-pos/issues/33) |
| T-30 | Communications, call, Q-xx and H-xx | Alan Pérez | 1, 3 | In progress | 1.0 | | Communications recorded; call summary; Q-xx and H-xx updated; no verbatim transcript | [#34](https://github.com/Alambrep/boutique-fmat-pos/issues/34) |
| T-31 | Analysis of existing points of sale | Alan Pérez | 3 | In progress (draft) | 4.0 | | Feature checklist; 5–7 products with sources; patterns; sources checked | [#35](https://github.com/Alambrep/boutique-fmat-pos/issues/35) |
| T-32 | Build-or-buy decision | Alan Pérez | 1, 3 | In progress (draft) | 1.5 | | UADY needs; weighted matrix with the author's weights; conclusion; D1–D5 revised; summary sent | [#36](https://github.com/Alambrep/boutique-fmat-pos/issues/36) |
| T-33 | Store visits | Alan Pérez | 3 | Cancelled (2026-12-02: the client described the stores in the call) | 3.0 | | Both stores visited; notes with the guide; implications | [#37](https://github.com/Alambrep/boutique-fmat-pos/issues/37) |
| T-34 | Requirements and user model revision | Alan Pérez | 1, 3 | Completed | 2.0 | | Change log; personas and scenarios revised; no ID renumbered | [#38](https://github.com/Alambrep/boutique-fmat-pos/issues/38) |
| T-35 | Simulated catalog and inventory | Alan Pérez | 3 | In progress (catalog transcribed) | 1.5 | | Real names and prices with source; stock labeled as simulated | [#39](https://github.com/Alambrep/boutique-fmat-pos/issues/39) |
| T-36 | Prototype v3 and evolution log | Alan Pérez | 3 | Planned | 3.0 | | v3 on a phone; evolution v2 → v3; traceability; author's review | [#40](https://github.com/Alambrep/boutique-fmat-pos/issues/40) |
| T-37 | Protocol update and pilot | Alan Pérez | 4 | Planned | 2.0 | | Remote 20-minute protocol; groups; pilot and adjustments | [#41](https://github.com/Alambrep/boutique-fmat-pos/issues/41) |
| T-38 | Analytical comparison of the sale task | Alan Pérez | 3, 4 | Planned | 1.5 | | Same task in every app; steps, taps, screens | [#42](https://github.com/Alambrep/boutique-fmat-pos/issues/42) |
| T-39 | Usability test sessions | Alan Pérez | 4 | Planned | 3.0 | | Consent; sheets and SUS anonymized; participants per group | [#43](https://github.com/Alambrep/boutique-fmat-pos/issues/43) |
| T-40 | Test analysis and results | Alan Pérez | 4 | Planned | 3.0 | | Metrics against levels per group; problems with severity; H-xx updated | [#44](https://github.com/Alambrep/boutique-fmat-pos/issues/44) |
| T-41 | Prototype v3.1 *(conditional)* | Alan Pérez | 3 | Planned | 1.5 | | Each change linked to a finding | [#45](https://github.com/Alambrep/boutique-fmat-pos/issues/45) |
| T-42 | Summary of the three deliveries and product by phase | Alan Pérez | 1, 2, 3 | Planned | 2.0 | | Changes per delivery; product by phase; transitions | [#46](https://github.com/Alambrep/boutique-fmat-pos/issues/46) |
| T-43 | Lessons learned | Alan Pérez | 5 | Planned | 1.5 | | Each lesson with evidence; mistakes; course objective | [#47](https://github.com/Alambrep/boutique-fmat-pos/issues/47) |
| T-44 | Logbook, tracking and contribution metric | Alan Pérez | 7 | In progress | 1.0 | | Task log current; logbook per session; metric recomputed | [#48](https://github.com/Alambrep/boutique-fmat-pos/issues/48) |
| T-45 | Video and closing | Alan Pérez | 6 | Planned | 3.0 | | Video ≤ 5 min; rubric map with self-assessment; PR and tag | [#49](https://github.com/Alambrep/boutique-fmat-pos/issues/49) |
