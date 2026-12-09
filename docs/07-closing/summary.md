# Summary of the three deliveries

> **Task:** T-42 (delivery 3) · **Rubric criteria:** 1, 2, 3 (delivery 3) · **Status:** complete (2026-12-09)
>
> Each delivery is kept in its own tag: [`delivery-1`](https://github.com/Alambrep/boutique-fmat-pos/tree/delivery-1), [`delivery-2`](https://github.com/Alambrep/boutique-fmat-pos/tree/delivery-2) and `delivery-3`.

## 1. Progress and readjustments

| | Delivery 1 | Delivery 2 | Delivery 3 |
|---|---|---|---|
| **Focus** | Understand the problem from the client's document | Turn the requirements into a first design | Readjust with the client, decide build or buy, test with users |
| **Main work** | Desk research (DR-1…DR-5), hypotheses H-01…H-17, proto-personas P-01…P-03, scenarios S-01…S-08, 39 FR + 6 deferred, 28 NFR | Requirements reworded (13 FR, 6 NFR), usability specification, design guidelines, key interactions, prototypes v1 and v2 (low fidelity), usability test protocol | Call with the client, analysis of existing points of sale and decision matrix, requirements v3 (43 FR + 3 deferred), prototype v3 (high fidelity), usability test with a pilot and 5 participants, results |
| **Most significant change** | — | Requirements became verifiable and were linked to screens | The client's answers replaced most hypotheses: two roles instead of four profiles, three branches, card charge sent to the Clip terminal, no postal code in Interuady sales |
| **Readjustment** | Field research moved to delivery 2 (time, individual work) | Store visits and field interviews could not be done; the inspection (T-22) was cancelled | The client said the work should have started with the analysis of existing points of sale, which was added first; store visits (T-33), the analytical comparison (T-38) and prototype v3.1 (T-41) were cancelled |

Sources: [requirements change log](../04-requirements/changes.md) · [meetings](../00-management/meetings.md) · [schedule](../00-management/schedule.md) · [task log](../00-management/task-log.md).

## 2. Product by user-centred design activity

The project follows the four activities of ISO 9241-210 `[R34]`, one cycle per delivery ([development process](../../README.md#development-process)).

| Activity | Delivery 1 | Delivery 2 | Delivery 3 |
|---|---|---|---|
| **Understand and specify the context of use** | [Desk research](../02-research/results/desk-research.md), [hypotheses](../02-research/hypotheses.md), [validation plan](../02-research/validation-plan.md) | Validation plan updated; field activities not possible | [Call with the client](../00-management/meetings.md#2026-11-27-call--summary), [public catalog](../../client/catalog-boutique-jaguares.md), [market analysis and decision](../02-research/results/market-analysis.md) |
| **Specify user requirements** | [Proto-personas](../03-user-modeling/proto-personas.md), [scenarios](../03-user-modeling/scenarios.md), [FR](../04-requirements/functional-requirements.md) and [NFR](../04-requirements/non-functional-requirements.md) | [Requirements revised](../04-requirements/changes.md#1-summary--delivery-1--delivery-2), [usability specification](../04-requirements/non-functional-requirements.md#0-usability-specification), [traceability](../04-requirements/traceability-matrix.md) | [Requirements v3](../04-requirements/changes.md#8-delivery-2--delivery-3); proto-personas reduced to the client's two roles |
| **Produce design solutions** | — | [Guidelines](../../design/guidelines.md), [interaction design](../../design/interaction-design.md), [screens](../../design/screens.md), prototypes [v1](../../design/prototype/v1/) and [v2](../../design/prototype/v2/) | Prototype [v3](../../design/prototype/v3/), high fidelity |
| **Evaluate the design** | — | [Test protocol](https://github.com/Alambrep/boutique-fmat-pos/blob/delivery-2/docs/06-evaluation/usability-test/protocol.md) (not run) | [Protocol for remote sessions](../06-evaluation/usability-test/protocol.md), pilot and 5 sessions, [results](../06-evaluation/usability-test/results/README.md) |

## 3. Transitions between stages and prototypes

1. **Client's document → requirements (delivery 1).** Without access to users, every statement that did not come from the client was written as a hypothesis, to be validated later.
2. **Requirements → v1 → v2 (delivery 2).** Building v1 made behaviours explicit that the requirements left open; issues found while building and testing it on a phone (B-1…B-3) led to v2 ([prototype evolution](../../design/prototype-evolution.md)).
3. **v2 → client's answers → v3 (delivery 3).** The client's answers (CR-19…CR-27) changed the roles, branches and payment methods, and the public catalog gave the real products and prices; v3 was rebuilt from v2 with them and redesigned in high fidelity.
4. **v3 → usability test → planned changes.** The test is the first source of changes that comes from users: problems UP-01…UP-07, each linked to a screen and to a change for the next version ([planned changes](../../design/prototype-evolution.md#changes-planned-after-the-usability-test)).
