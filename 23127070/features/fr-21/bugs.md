# FR-21 Bug Reports

Source: `execution_results.md`

Scope: FR-21 mobile product detail only.

Generated on: 2026-07-07.

Tester: Codex.

Evidence policy: no external screenshot or evidence artifact is retained for FR-21.

## Bug Summary

| Bug ID | Related Test Case | Title | Severity | Priority | Evidence | Status |
|---|---|---|---|---|---|---|
| N/A | N/A | No confirmed FR-21 bug in this execution pass | N/A | N/A | N/A - no evidence retained | No confirmed bug |

## Execution Summary

| Metric | Count |
|---|---:|
| Failed test cases | 0 |
| Confirmed bugs generated | 0 |
| Blocked test cases | 34 |

No confirmed FR-21 bug report is generated in this pass because no executed test case failed. Blocked mobile UI cases remain execution limitations, not defects.

## Failed Test Cases

| Test Case | Status | Bug ID | Notes |
|---|---|---|---|
| N/A | N/A | N/A | No FR-21 failure was confirmed during execution. |

## Blocked Test Cases

Blocked test cases are not converted into bug reports.

| Reason | Test IDs |
|---|---|
| Interactive mobile runtime unavailable | `TC-FR21-DT-001`, `TC-FR21-DT-002`, `TC-FR21-DT-004` to `TC-FR21-DT-026`, `TC-FR21-DT-028` to `TC-FR21-DT-030`, `TC-FR21-DT-036` |
| Controlled response/proxy/state editor unavailable | `TC-FR21-DT-014`, `TC-FR21-DT-016`, `TC-FR21-DT-018` to `TC-FR21-DT-020`, `TC-FR21-DT-031` to `TC-FR21-DT-035` |

## Traceability

| Requirement | Domain | Boundary | Test Case | Bug |
|---|---|---|---|---|
| FR-21 approved specification | All FR-21 domain classes | N/A | `TC-FR21-DT-001` to `TC-FR21-DT-036` | No confirmed bug |

## Assumptions

- A blocked test case does not prove a defect.
- Future bug reports should be generated only after the blocked mobile UI cases are executed against an interactive Expo Go, Android emulator, iOS simulator, or equivalent mobile runtime.
