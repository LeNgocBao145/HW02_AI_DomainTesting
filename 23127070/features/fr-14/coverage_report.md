# Coverage Report

Scope: FR-14 category management only.

Review inputs:

- `spec.md`
- `domain_analysis.md`
- `bva_analysis.md`
- `test_cases.md`
- `execution_results.md`
- `bugs.md`

Review date: 2026-07-07.

## Covered

### Summary

| Coverage Item | Result | Notes |
|---|---|---|
| Generated test cases reviewed | Covered | 45 FR-14 test cases reviewed: TC-FR14-DT-001 to TC-FR14-DT-045. |
| Valid equivalence classes | Covered | 28 of 28 valid EC/business-rule domains are referenced by at least one test case. |
| Invalid equivalence classes | Covered | 39 of 39 invalid EC/business-rule domains are referenced by at least one test case. |
| Applicable boundary values | Covered / N/A | No approved ordered lower and upper boundary exists in `bva_analysis.md`; all BVA values are N/A. |
| Empty input cases | Covered | Empty UI input and empty API name are covered by TC-FR14-DT-010 and TC-FR14-DT-022. |
| Null cases | Covered | Null category name is covered by TC-FR14-DT-021; omitted/missing name is covered by TC-FR14-DT-020 and TC-FR14-DT-030. |
| Whitespace cases | Covered | Whitespace-only UI/API category names are covered by TC-FR14-DT-011, TC-FR14-DT-023, and TC-FR14-DT-029; leading/trailing whitespace trimming is covered by TC-FR14-DT-043. |
| Extremely long inputs | Covered | Very long non-empty category name is covered by TC-FR14-DT-009. |
| Invalid formats | Covered | Malformed category IDs are covered by TC-FR14-DT-032 and TC-FR14-DT-039. |
| Invalid data types | Covered | Object category name is covered by TC-FR14-DT-024; unexpected authorization value is covered by TC-FR14-DT-019. |
| Authorization and role rules | Covered | Missing, invalid, unexpected, admin, and non-admin auth cases are covered across create, update, and delete. |
| Duplicate test cases | Covered | No duplicate test IDs were found. Some tests share expected root causes but target distinct endpoints or domains. |
| Missing scenarios | Covered for approved scope | Admin UI view/create/update/delete, delete confirmation, API list/create/update/delete, required name validation, trimming, ID validity, and authorization are covered. |
| Bug traceability | Covered | 22 failed cases are linked to `BUG-FR14-001` through `BUG-FR14-022`. |

### Domain Coverage Totals

| Domain Group | Valid Covered | Invalid Covered | Status |
|---|---:|---:|---|
| Admin session and auth token | 3/3 | 5/5 | Covered |
| Category name | 5/5 | 6/6 | Covered |
| Category ID | 3/3 | 5/5 | Covered |
| Category list state | 5/5 | 6/6 | Covered |
| Category action | 6/6 | 7/7 | Covered |
| Cross-input business rules | 6/6 | 7/7 | Covered |
| Total | 28/28 | 39/39 | Covered |

### Specific Checklist Coverage

| Checklist Item | Status | Covered By |
|---|---|---|
| Admin-only UI access | Covered | TC-FR14-DT-001 to TC-FR14-DT-003 |
| Category page structure | Covered | TC-FR14-DT-001, TC-FR14-DT-004, TC-FR14-DT-005 |
| Category create with valid name | Covered | TC-FR14-DT-006 to TC-FR14-DT-009, TC-FR14-DT-014, TC-FR14-DT-015 |
| Category delete selected row | Covered | TC-FR14-DT-012, TC-FR14-DT-034 |
| Category UI update action | Covered | TC-FR14-DT-045 |
| Category API update | Covered | TC-FR14-DT-025 to TC-FR14-DT-033 |
| Public category list | Covered | TC-FR14-DT-013 |
| Missing authorization | Covered | TC-FR14-DT-016, TC-FR14-DT-026, TC-FR14-DT-035 |
| Invalid authorization | Covered | TC-FR14-DT-017, TC-FR14-DT-019, TC-FR14-DT-036 |
| Non-admin authorization | Covered | TC-FR14-DT-003, TC-FR14-DT-018, TC-FR14-DT-027, TC-FR14-DT-037 |
| Empty category name | Covered | TC-FR14-DT-010, TC-FR14-DT-022, TC-FR14-DT-028 |
| Whitespace-only category name | Covered | TC-FR14-DT-011, TC-FR14-DT-023, TC-FR14-DT-029 |
| Leading/trailing whitespace trim | Covered | TC-FR14-DT-043 |
| Null category name | Covered | TC-FR14-DT-021 |
| Omitted category name | Covered | TC-FR14-DT-020, TC-FR14-DT-030 |
| Unexpected name type | Covered | TC-FR14-DT-024 |
| Existing category ID | Covered | TC-FR14-DT-012, TC-FR14-DT-025, TC-FR14-DT-034 |
| Delete confirmation | Covered | TC-FR14-DT-044 |
| Missing category ID path | Covered | TC-FR14-DT-041, TC-FR14-DT-042 |
| Nonexistent category ID | Covered | TC-FR14-DT-031, TC-FR14-DT-038 |
| Malformed category ID | Covered | TC-FR14-DT-032, TC-FR14-DT-039 |
| Zero/nonpositive category ID | Covered | TC-FR14-DT-033, TC-FR14-DT-040 |
| BVA applicability | Covered / N/A | `bva_analysis.md` |

## Missing

No approved FR-14 equivalence class is missing from the generated test cases.

No applicable approved boundary value is missing because FR-14 has no approved lower and upper boundary for:

- Category name length.
- Category ID range.
- Category count.
- Token length or expiration.
- Request size.

Remaining gaps are outside the approved FR-14 domains:

| Gap | Reason | Impact |
|---|---|---|
| Duplicate category names are not tested as invalid. | No uniqueness requirement exists. | Robustness/business-policy gap only; cannot be called a requirement defect. |
| Deleting category used by existing products is not tested. | No referential-integrity rule exists in FR-14. | Robustness/data-integrity gap only. |
| Maximum category name length BVA is not tested. | No maximum length exists in approved sources. | BVA cannot be generated without an approved max. |
| Category sorting/order is not tested. | No sort order requirement exists. | Display-policy gap only. |

## Recommended Additional Test Cases

These are not required for approved FR-14 coverage unless the specification is expanded:

| Recommendation | Reason | Suggested Test ID |
|---|---|---|
| Define and test duplicate-name policy. | Prevent ambiguous category lists if business requires uniqueness. | Future `TC-FR14-DT-046` |
| Define and test category-name maximum length. | Enables true BVA for name length. | Future `TC-FR14-BVA-001` after max is approved |
| Define and test delete behavior for category linked to products. | Clarifies whether delete should be blocked, cascade, or leave products orphaned. | Future `TC-FR14-DT-047` |
| Define and test category list sort order. | Makes list display deterministic for manual review. | Future `TC-FR14-DT-048` |
