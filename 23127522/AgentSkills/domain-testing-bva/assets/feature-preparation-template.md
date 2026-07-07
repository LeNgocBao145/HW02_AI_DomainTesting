# <FEATURE_ID> - <Feature Name> - Preparation

## 1. Goal

<Describe the feature goal.>

## 2. Test Setup

| Item | Value |
| --- | --- |
| Backend | `<backend URL>` |
| Frontend | `<frontend URL>` |
| UI page | `<path/component>` |
| API endpoints | `<method URL>` |
| Test account | TBD |

## 3. Scope

In scope:

- <behavior>

Out of scope:

- <behavior>

## 4. Business Rules

| ID | Rule | Expected behavior |
| --- | --- | --- |
| BR1 | <rule> | <expected> |

## 5. Domain Variables

| ID | Variable | Valid domain | Invalid domain |
| --- | --- | --- | --- |
| DV1 | <variable> | <valid> | <invalid> |

## 6. Domain Partitions

### <Partition Group>

- <valid partition>
- <invalid partition>

## 7. Boundary Value Candidates

| ID | Variable | Below boundary | At boundary | Above boundary | Expected |
| --- | --- | --- | --- | --- | --- |
| B1 | <variable> | <below> | <at> | <above> | <expected> |

## 8. Risks to Verify

| Risk ID | Observation | Planned verification |
| --- | --- | --- |
| R1 | <risk> | <test> |

## 9. Execution Checklist

- [ ] Start backend.
- [ ] Start frontend/admin/mobile surface if needed.
- [ ] Prepare user/admin/token state.
- [ ] Execute frontend/UI test cases.
- [ ] Execute backend/API test cases.
- [ ] Verify persistence through read-back API/UI.
- [ ] Record bugs and evidence.
- [ ] Update AI gap analysis.
