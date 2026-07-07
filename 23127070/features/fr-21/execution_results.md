# [FR-21] Test Execution Results

Feature: FR-21 Product Detail View - Mobile.

Execution date: 2026-07-07.

Tester: AI Agent (Codex).

Environment: Windows 11 Home; backend `http://localhost:3000`; Expo Metro `http://localhost:8081`; mobile runtime not interactively available.

Evidence policy: no separate screenshot or evidence artifact is retained for FR-21.

## Reporting Policy

- API-only cases were executed against the running backend.
- Mobile UI cases that require emulator/Expo Go interaction were marked `Blocked`.
- Controlled-state cases that require a React Native debugger, proxy, or controlled test build were marked `Blocked`.
- No bug reports are generated from blocked cases.

## Status Summary

| Status | Count |
|---|---:|
| Pass | 2 |
| Fail | 0 |
| Blocked | 34 |
| Not Applicable | 0 |
| Total | 36 |

## Execution Results

| Test ID | Execution Date | Tester | Environment | Test Data Used | Actual Result | Status | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-FR21-DT-001 | 2026-07-07 | Codex | Mobile runtime required | `<product_airpods>` | Not executed. Interactive Expo Go/emulator session was not available from this environment. | Blocked | N/A - no evidence retained | Requires mobile UI interaction. |
| TC-FR21-DT-002 | 2026-07-07 | Codex | Mobile runtime required | `<product_airpods>` | Not executed. Product detail display fields could not be verified against a live mobile UI. | Blocked | N/A - no evidence retained | Supplied screenshot/source suggest fields, but live execution was unavailable. |
| TC-FR21-DT-003 | 2026-07-07 | Codex | Backend API | `GET /api/products/1` | API returned HTTP `200` with product detail: `iPhone 15 Pro Max`, price `30000000`, description, image URL, and `category_id`. | Pass | N/A - no evidence retained | API-only case executed through terminal. |
| TC-FR21-DT-004 | 2026-07-07 | Codex | Backend API + mobile runtime required | `GET /api/products/2` | API returned HTTP `200` with product detail and price as string `"28000000"`. Mobile money display could not be verified without UI runtime. | Blocked | N/A - no evidence retained | API precondition observed; UI display blocked. |
| TC-FR21-DT-005 | 2026-07-07 | Codex | Backend API + mobile runtime required | `GET /api/products/99999999` | API returned HTTP `200` with `{}`. Mobile not-found state could not be verified without UI runtime. | Blocked | N/A - no evidence retained | Final expected result depends on mobile UI state. |
| TC-FR21-DT-006 | 2026-07-07 | Codex | Backend API + mobile runtime required | `GET /api/products/abc` | API returned HTTP `200` with `{}`. Mobile malformed-ID handling could not be verified without UI runtime. | Blocked | N/A - no evidence retained | Final expected result depends on mobile UI state. |
| TC-FR21-DT-007 | 2026-07-07 | Codex | Mobile runtime required | `<product_airpods>` price | Not executed. Live mobile price formatting could not be observed. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-008 | 2026-07-07 | Codex | Mobile runtime required | Product detail labels | Not executed. Live mobile labels could not be observed. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-009 | 2026-07-07 | Codex | Mobile runtime required | Default quantity | Not executed. Quantity input default could not be observed in live mobile runtime. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-010 | 2026-07-07 | Codex | Mobile runtime required | Quantity `1` | Not executed. Add-to-cart from mobile detail could not be performed. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-011 | 2026-07-07 | Codex | Mobile runtime required | Quantity `2` | Not executed. Cart effect for quantity `2` could not be verified. | Blocked | N/A - no evidence retained | Requires mobile UI and cart inspection. |
| TC-FR21-DT-012 | 2026-07-07 | Codex | Mobile runtime required | Quantity `999999` | Not executed. Very large quantity behavior could not be verified in mobile runtime. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-013 | 2026-07-07 | Codex | Mobile runtime required | Empty quantity | Not executed. Empty quantity validation could not be triggered in mobile runtime. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-014 | 2026-07-07 | Codex | Mobile runtime/state editor required | Whitespace quantity | Not executed. Whitespace entry requires mobile UI or state editor. | Blocked | N/A - no evidence retained | Requires state manipulation if keyboard prevents spaces. |
| TC-FR21-DT-015 | 2026-07-07 | Codex | Mobile runtime required | Quantity `0` | Not executed. Quantity `0` validation could not be triggered in mobile runtime. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-016 | 2026-07-07 | Codex | Mobile runtime/state editor required | Quantity `-1` | Not executed. Negative quantity entry requires mobile UI or state editor. | Blocked | N/A - no evidence retained | Requires state manipulation if keyboard prevents minus. |
| TC-FR21-DT-017 | 2026-07-07 | Codex | Mobile runtime required | Quantity `1.5` | Not executed. Decimal quantity validation could not be triggered in mobile runtime. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-018 | 2026-07-07 | Codex | Mobile runtime/state editor required | Quantity `abc` | Not executed. Non-numeric entry requires mobile UI or state editor. | Blocked | N/A - no evidence retained | Requires state manipulation if numeric keyboard prevents text. |
| TC-FR21-DT-019 | 2026-07-07 | Codex | State editor required | Quantity `null` or missing | Not executed. Null/missing quantity state requires controlled state manipulation. | Blocked | N/A - no evidence retained | No state editor available. |
| TC-FR21-DT-020 | 2026-07-07 | Codex | State editor required | Boolean/object/array quantity | Not executed. Unexpected quantity type requires controlled state manipulation. | Blocked | N/A - no evidence retained | No state editor available. |
| TC-FR21-DT-021 | 2026-07-07 | Codex | Mobile runtime required | `<product_airpods>` | Not executed. Add-to-cart button visibility could not be verified in live mobile runtime. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-022 | 2026-07-07 | Codex | Mobile runtime required | `<product_airpods>`, quantity `1` | Not executed. Cart effect could not be verified without mobile UI/cart interaction. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-023 | 2026-07-07 | Codex | Mobile runtime required | `<product_airpods>`, quantity `2` | Not executed. Cart quantity effect could not be verified without mobile UI/cart interaction. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-024 | 2026-07-07 | Codex | Mobile runtime required | Valid product, quantity `1` | Not executed. Visual feedback could not be observed in mobile runtime. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-025 | 2026-07-07 | Codex | Mobile runtime required | Valid product, quantity `1` | Not executed. Feedback-vs-cart consistency could not be verified. | Blocked | N/A - no evidence retained | Requires mobile UI and cart inspection. |
| TC-FR21-DT-026 | 2026-07-07 | Codex | Mobile runtime required | `<product_airpods>` | Not executed. Wrong-product cart effect could not be checked without mobile UI/cart inspection. | Blocked | N/A - no evidence retained | Requires mobile UI. |
| TC-FR21-DT-027 | 2026-07-07 | Codex | Backend API | `GET /api/products/` | API route returned product list, not one valid product detail object. Missing detail target was not treated as one product detail. | Pass | N/A - no evidence retained | API-only case executed through terminal. |
| TC-FR21-DT-028 | 2026-07-07 | Codex | Backend API + mobile runtime required | `GET /api/products/null` | API returned HTTP `200` with `{}`. Mobile empty/null-ID handling could not be verified without UI runtime. | Blocked | N/A - no evidence retained | Final expected result depends on mobile UI state. |
| TC-FR21-DT-029 | 2026-07-07 | Codex | Backend API + mobile runtime required | `GET /api/products/%5Bobject%20Object%5D` | API returned HTTP `200` with `{}`. Mobile unexpected-ID handling could not be verified without UI runtime. | Blocked | N/A - no evidence retained | Final expected result depends on mobile UI state. |
| TC-FR21-DT-030 | 2026-07-07 | Codex | Mobile runtime/network control required | Backend unavailable/fetch failure | Not executed. Network failure simulation requires mobile runtime/network control. | Blocked | N/A - no evidence retained | No controlled mobile runtime available. |
| TC-FR21-DT-031 | 2026-07-07 | Codex | Request editor/proxy + mobile runtime required | Product detail without image URL | Not executed. Controlled product response and mobile UI were not available. | Blocked | N/A - no evidence retained | Would require proxy or controlled test data. |
| TC-FR21-DT-032 | 2026-07-07 | Codex | Request editor/proxy + mobile runtime required | Product detail without name | Not executed. Controlled product response and mobile UI were not available. | Blocked | N/A - no evidence retained | Would require proxy or controlled test data. |
| TC-FR21-DT-033 | 2026-07-07 | Codex | Request editor/proxy + mobile runtime required | Product detail without price | Not executed. Controlled product response and mobile UI were not available. | Blocked | N/A - no evidence retained | Would require proxy or controlled test data. |
| TC-FR21-DT-034 | 2026-07-07 | Codex | Request editor/proxy + mobile runtime required | Product detail without description | Not executed. Controlled product response and mobile UI were not available. | Blocked | N/A - no evidence retained | Would require proxy or controlled test data. |
| TC-FR21-DT-035 | 2026-07-07 | Codex | Request editor/proxy + mobile runtime required | Product detail without category | Not executed. Controlled product response and mobile UI were not available. | Blocked | N/A - no evidence retained | Would require proxy or controlled test data. |
| TC-FR21-DT-036 | 2026-07-07 | Codex | Mobile runtime required | Invalid product target | Not executed. Add-to-cart availability on invalid product target could not be checked without mobile UI. | Blocked | N/A - no evidence retained | Requires mobile UI. |

## Failures Linked to Bugs

No failed FR-21 test case was confirmed during this execution pass.

## Blocked Cases

| Reason | Test IDs |
|---|---|
| Interactive mobile runtime unavailable | TC-FR21-DT-001, TC-FR21-DT-002, TC-FR21-DT-004 to TC-FR21-DT-026, TC-FR21-DT-028 to TC-FR21-DT-030, TC-FR21-DT-036 |
| Controlled response/proxy/state editor unavailable | TC-FR21-DT-014, TC-FR21-DT-016, TC-FR21-DT-018 to TC-FR21-DT-020, TC-FR21-DT-031 to TC-FR21-DT-035 |

## Assumptions

- API observations are recorded textually in this file because no separate FR-21 evidence artifact is retained.
- Blocked UI cases should be executed later on Expo Go or an Android emulator where `10.0.2.2:3000` reaches the backend.
