# Coverage Report

Scope: FR-07 shopping cart only.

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
| Generated test cases reviewed | Covered | 41 FR-07 test cases reviewed: TC-FR07-DT-001 to TC-FR07-DT-041. |
| Valid equivalence classes | Covered | 28 of 28 valid EC/business-rule domains are referenced by at least one test case. |
| Invalid equivalence classes | Covered | 42 of 42 invalid EC/business-rule domains are referenced by at least one test case. |
| Applicable boundary values | Covered / N/A | No approved ordered lower and upper boundary exists in `bva_analysis.md`; all BVA values are N/A. |
| Empty input/state cases | Covered | Empty cart state, missing payload fields, and missing authorization cases are covered. |
| Null cases | Covered with missing/null payload classes | Product name, price, and quantity missing/null domains are covered in API cases. |
| Whitespace cases | Covered | Whitespace-only product name is covered by TC-FR07-DT-029. |
| Invalid formats | Covered where applicable | Invalid/missing product identifiers, product names, prices, quantities, and auth tokens are covered. |
| Invalid data types | Covered | Unexpected product ID, name, price, quantity, and token values are covered. |
| Duplicate test cases | Covered | No duplicate test IDs were found. |
| Missing scenarios | Covered for approved scope | Approved cart display, add, merge, remove, continue-shopping, total label, API auth, and API payload scenarios are covered. |
| Bug traceability | Covered | 22 failed cases are linked to `BUG-FR07-001` through `BUG-FR07-022`. |

### Domain Coverage Totals

| Domain Group | Valid Covered | Invalid Covered | Status |
|---|---:|---:|---|
| Cart state | 5/5 | 6/6 | Covered |
| Product added to cart | 4/4 | 6/6 | Covered |
| Unit price | 3/3 | 5/5 | Covered |
| Quantity | 5/5 | 7/7 | Covered |
| Remove confirmation choice | 3/3 | 5/5 | Covered |
| Continue-shopping action | 3/3 | 4/4 | Covered |
| Auth token | 1/1 | 3/3 | Covered |
| Cross-input business rules | 4/4 | 4/4 | Covered |
| Total | 30/30 | 42/42 | Covered |

### Specific Checklist Coverage

| Checklist Item | Status | Covered By |
|---|---|---|
| Empty cart state | Covered | TC-FR07-DT-001, TC-FR07-DT-002 |
| Non-empty cart state | Covered | TC-FR07-DT-004, TC-FR07-DT-005 |
| Required cart columns | Covered | TC-FR07-DT-004 |
| Total label | Covered | TC-FR07-DT-006 |
| Same-product add behavior | Covered | TC-FR07-DT-008, TC-FR07-DT-024 |
| Product detail add-to-cart | Covered | TC-FR07-DT-041 |
| Different-product add behavior | Covered | TC-FR07-DT-009 |
| Quantity controls | Covered | TC-FR07-DT-010 to TC-FR07-DT-013 |
| Remove confirmation | Covered | TC-FR07-DT-014 to TC-FR07-DT-018 |
| Continue-shopping action | Covered | TC-FR07-DT-003, TC-FR07-DT-007 |
| Missing authorization | Covered | TC-FR07-DT-020, TC-FR07-DT-039 |
| Invalid authorization | Covered | TC-FR07-DT-021, TC-FR07-DT-022, TC-FR07-DT-040 |
| Missing product ID | Covered | TC-FR07-DT-025 |
| Invalid product ID type | Covered | TC-FR07-DT-026 |
| Unknown product ID | Covered | TC-FR07-DT-027 |
| Missing/null product name | Covered | TC-FR07-DT-028 |
| Whitespace-only product name | Covered | TC-FR07-DT-029 |
| Invalid product name type | Covered | TC-FR07-DT-030 |
| Missing/null price | Covered | TC-FR07-DT-031 |
| Invalid price type | Covered | TC-FR07-DT-032 |
| Negative price | Covered | TC-FR07-DT-033 |
| Missing/null quantity | Covered | TC-FR07-DT-034 |
| Zero quantity | Covered | TC-FR07-DT-035 |
| Negative quantity | Covered | TC-FR07-DT-036 |
| Decimal quantity | Covered | TC-FR07-DT-037 |
| Invalid quantity type | Covered | TC-FR07-DT-038 |
| Extremely long inputs | Missing as explicit robustness cases | No approved length limit or long-input EC exists. See recommendations. |

## Missing

No approved FR-07 equivalence class is missing from the generated test cases.

No applicable approved boundary value is missing because FR-07 has no approved lower and upper boundary for:

- Quantity.
- Product price.
- Cart item count.
- Product name length.
- Token length.
- Total amount.

Remaining gaps are outside the approved FR-07 domains:

| Gap | Reason | Impact |
|---|---|---|
| Extremely long product name is not tested. | No product-name length limit is specified. | Robustness gap only; no requirement-based defect can be claimed without a length rule. |
| Extremely large price is not tested. | No price range or maximum is specified. | Robustness gap only; not BVA because no max boundary exists. |
| Extremely large quantity is not tested. | No quantity maximum or stock limit is specified. | Robustness gap only; not BVA because no max boundary exists. |
| Exact cart-item count limit is not tested. | No maximum cart row count is specified. | Robustness gap only; current tests cover empty, one item, multiple distinct items, and duplicate item behavior. |
| Separate explicit `null` vs omitted cases are combined for some API payload fields. | Domain analysis groups missing/null together for the same expected behavior. | Acceptable for EC coverage; separate tests may improve API diagnostics. |

## Recommended Additional Test Cases

Add the following only if robustness testing beyond the approved FR-07 equivalence classes is allowed. Treat expected results as ASSUMPTION because no explicit length or maximum limits are specified.

| Proposed Test ID | Purpose | Test Data | Expected Result | Traceability |
|---|---|---|---|---|
| TC-FR07-DT-042 | Verify API safely handles extremely long product name. | `POST /api/cart` with `name` length 4096 characters and otherwise valid fields. | ASSUMPTION: Request is rejected or safely handled without creating unusable cart display. | New robustness domain: extremely long product name. |
| TC-FR07-DT-043 | Verify API safely handles extremely large price. | `POST /api/cart` with very large numeric `price` and otherwise valid fields. | ASSUMPTION: Request is rejected or safely handled without overflow/invalid total. | New robustness domain: extremely large price. |
| TC-FR07-DT-044 | Verify API safely handles extremely large quantity. | `POST /api/cart` with very large numeric `quantity` and otherwise valid fields. | ASSUMPTION: Request is rejected or safely handled without overflow/invalid total. | New robustness domain: extremely large quantity. |
| TC-FR07-DT-045 | Split explicit null product ID from omitted product ID. | Payload includes `"id": null` with otherwise valid fields. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Refinement of `FR07-PRODUCT-I02`. |
| TC-FR07-DT-046 | Split explicit null product name from omitted product name. | Payload includes `"name": null` with otherwise valid fields. | ASSUMPTION: Request is rejected or does not create a displayable cart item. | Refinement of `FR07-PRODUCT-I05`. |
| TC-FR07-DT-047 | Split explicit null price from omitted price. | Payload includes `"price": null` with otherwise valid fields. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Refinement of `FR07-PRICE-I01`. |
| TC-FR07-DT-048 | Split explicit null quantity from omitted quantity. | Payload includes `"quantity": null` with otherwise valid fields. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Refinement of `FR07-QTY-I02`. |

## Review Notes

- Test design coverage is complete for the approved domains.
- Execution found 22 failures and 7 blocked cases.
- Blocked cases are caused by missing required controls/dialogs, not by missing test design.
- All failed cases are linked to bug IDs in `bugs.md`.
- BVA remains N/A until approved FR-07 boundaries are added.
