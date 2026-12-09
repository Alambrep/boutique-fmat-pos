# Lessons learned

> **Task:** T-43 (delivery 3) · **Rubric criterion:** 5 (delivery 3) · **Status:** complete (2026-12-09)
>
> Author: Alan Pérez.

## 1. Theory compared with practice

### L-01 · Iteration changes the design for the better

Iteration changes the design for the better (ISO 9241-210, Lean UX): each delivery was a cycle, and each one uncovered new things to add or correct (such as reducing the profiles, removing the C.P. and adding the Clip terminal, or the changes UP-01 to UP-07 after the usability tests) to reach a design that meets expectations.

Evidence: [requirements change log, delivery 2 → 3](../04-requirements/changes.md#8-delivery-2--delivery-3) · [prototype evolution](../../design/prototype-evolution.md) · [test results §6](../06-evaluation/usability-test/results/README.md#6-problems-found).

### L-02 · Liking the app does not mean using it correctly

That the app was liked in the tests does not directly mean that it was used correctly: although the SUS questionnaire gave a very good score, some metric targets were not met, so the usability tests do not represent a complete success.

Evidence: [test results §3–§5](../06-evaluation/usability-test/results/README.md#3-summary-table-participant--metric).

## 2. Mistakes

### L-03 · Participants chosen by closeness

The test participants were chosen by closeness: some are friends of mine who study social sciences, and the others are relatives. I tried to come close to the profile of the person who usually serves at the boutique, and also to test with an adult profile, no longer studying, less familiar with technology. It is also worth mentioning that one participant had already used a card terminal, and the two participants with an adult profile used the phone for more things than expected. The ideal would have been to test it directly with the boutique's staff, but given the circumstances, that was not the case.

Evidence: [test results §2 and §7](../06-evaluation/usability-test/results/README.md#2-participants).

### L-04 · A pilot cannot cover every case

The pilot of the usability tests did not detect problems and errors that did appear during the tests, which shows that a pilot cannot cover every case.

Evidence: [protocol §9](../06-evaluation/usability-test/protocol.md#9-pilot) · [test results §6](../06-evaluation/usability-test/results/README.md#6-problems-found).

## 3. Improvements for future implementations

### L-05 · What I would do differently

I would test with the boutique's staff in the store, on simple Android phones, and include the administrator's tasks; contact the client earlier; and apply the planned changes UP-01 to UP-07 in a new version before testing again.

Evidence: [planned changes](../../design/prototype-evolution.md#changes-planned-after-the-usability-test) · [test results §7](../06-evaluation/usability-test/results/README.md#7-limits-of-these-results).

## 4. Significant learnings

### L-06 · Considering whether to build at all

Before designing further, I analysed what the points of sale on the market offer, which gave me good ideas for my own design and also made me think twice about whether it was viable to develop one or more convenient to buy one. After comparing several criteria, such as requirement coverage and costs, I realised that the results were very close (Odoo scored 3.55 and a custom development 3.45 to 4.45 depending on its cost). Focusing on the user must also consider whether something already solves the problem, and that a product, however good, does not help if it is too expensive or cannot be maintained.

Evidence: [market analysis §5](../02-research/results/market-analysis.md#5-decision-design-one-or-buy-one).

### L-07 · Asking only for what is needed

In the usability tests I decided to ask only for the information needed, leaving out identities and personal data, to protect privacy and the data collected. It is not my intention to expose anyone, and that is why I made this decision; if needed, the evidence is stored, but it is not reachable from the public repository.

Evidence: [consent form](../06-evaluation/usability-test/es/consentimiento.md) · [protocol §10](../06-evaluation/usability-test/protocol.md#10-ethics-and-data).

## 5. Additional skills

### L-08 · New tools and methods

For the first time I published a prototype from GitHub Pages, and I configured it so that the test participants could open it on their phone without installing anything. I also used the SUS questionnaire to learn more closely how the experience with the app was. Finally, I used AI as a declared tool to be more efficient: it helped me to document, program and analyse in more depth, but the decisions were mine, and I declare it in the repository.

## 6. The course objective

The course competence is to develop software systems that provide adequate interactions for the user, considering methodologies and basic principles of interface design for interactive systems (*Desarrolla sistemas de software que proporcionen interacciones adecuadas para el usuario, considerando metodologías y principios básicos de diseño de interfaces en sistemas interactivos*; course plan, LIS, UADY, 2021). Each unit's competence and where this project shows it:

| Unit and competence (course plan) | What the project did | Evidence |
|---|---|---|
| **I. Principles of HCI:** uses HCI concepts to design interactive systems according to the discipline's frameworks | Followed the HCI life cycle of the course plan (requirements, design and modelling, prototypes, usability evaluation) in three iterations, organised by the activities of ISO 9241-210 | [development process](../../README.md#development-process) · [summary of the three deliveries](summary.md) |
| **II. User-centred design:** implements interactive products based on user-centred design | Research plan with hypotheses, requirements elicited from the client (interview on 2026-11-27), proto-personas and scenarios | [validation plan](../02-research/validation-plan.md) · [hypotheses](../02-research/hypotheses.md) · [meetings](../00-management/meetings.md) · [proto-personas](../03-user-modeling/proto-personas.md) · [scenarios](../03-user-modeling/scenarios.md) |
| **III. Interface analysis and design:** builds user interfaces following basic design guidelines, effectively and efficiently | Design guidelines, key interactions and three prototype versions, the last one high fidelity, checked for touch target size and contrast | [guidelines](../../design/guidelines.md) · [interaction design](../../design/interaction-design.md) · [screens](../../design/screens.md) · [prototype v3](../../design/prototype/v3/) |
| **IV. Usability:** evaluates interfaces against the system's non-functional requirements to ensure usability | Usability NFRs with measurable targets, a test protocol with acceptable and excellent levels, sessions with 5 participants and the SUS, and results per NFR | [non-functional requirements](../04-requirements/non-functional-requirements.md) · [protocol](../06-evaluation/usability-test/protocol.md) · [results](../06-evaluation/usability-test/results/README.md) |
