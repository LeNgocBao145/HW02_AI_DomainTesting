# [FR-07] Test Execution Results

Scope: FR-07 shopping cart only.

Task type: test execution. Bug reports are tracked separately in `bugs.md`.

Executed on: 2026-07-07.

Tester: Codex.

## Source Inputs

| Source | Usage |
|---|---|
| `spec.md` | Approved FR-07 requirements, scope, explicit rules, and assumptions. |
| `domain_analysis.md` | Equivalence classes and business-rule domains. |
| `bva_analysis.md` | Boundary analysis result. No approved BVA values apply to FR-07. |
| `test_cases.md` | Existing manual test cases executed or assessed. |
| Running SUT | Backend and user web behavior observed during execution. |

## Execution Environment

| ID | Details |
|---|---|
| ENV-FR07-EXEC-001 | Windows 11 Home; Chrome `150.0.7871.46`; Backend `http://localhost:3000`; User Web `http://localhost:5173`; Node.js backend with SQLite; React/Vite user frontend. |

## Evidence Index

Only bug evidence is retained. Passing test case evidence is not required for this report.

| Evidence | Path |
|---|---|
| BUG-FR07-001 empty cart screenshot | [screenshot](../../bug_screenshots/bug-fr07-001/empty-card-without-illustration.png) |
| BUG-FR07-002 cart header screenshot | [screenshot](../../bug_screenshots/bug-fr07-002/wrong-header-name.png) |
| BUG-FR07-003 total label screenshot | [screenshot](../../bug_screenshots/bug-fr07-003/wrong-total-price-label.png) |
| BUG-FR07-004 duplicate product screenshot | [screenshot](../../bug_screenshots/bug-fr07-004/duplicate.png) |
| BUG-FR07-005 missing quantity controls screenshot | [screenshot](../../bug_screenshots/bug-fr07-005/no-adjustment-controls.png) |
| BUG-FR07-006 remove confirmation screenshot | N/A - screenshot not retained |
| BUG-FR07-007 to BUG-FR07-021 API add-cart evidence | Screenshots are stored under `../../bug_screenshots/bug-fr07-007` to `../../bug_screenshots/bug-fr07-021`. |

## Status Summary

| Status | Count |
|---|---:|
| Pass | 12 |
| Fail | 21 |
| Blocked | 7 |
| Not Applicable | 0 |
| Total | 40 |

## Execution Results

| Test ID | Execution Date | Tester | Environment | Test Data Used | Actual Result | Status | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-FR07-DT-001 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Empty cart state | Empty cart message was displayed. | Pass | N/A | Message text was visible. |
| TC-FR07-DT-002 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Empty cart state | No illustration/image was visible in the empty cart state. | Fail | [screenshot](../../bug_screenshots/bug-fr07-001/empty-card-without-illustration.png) | Failure candidate: empty cart lacks required illustration. |
| TC-FR07-DT-003 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Empty cart; `Tiếp tục mua sắm` | Clicking `Tiếp tục mua sắm` returned to the home page. | Pass | N/A | Link count was `1`. |
| TC-FR07-DT-004 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `<product_a>` in cart | Observed headers: `Sản phẩm`, `Giá`, `Số lượng`, `Thành tiền`, `Thao tác`. Required `Đơn giá` header was missing. | Fail | [screenshot](../../bug_screenshots/bug-fr07-002/wrong-header-name.png) | Failure candidate: required column label mismatch. |
| TC-FR07-DT-005 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `<product_a>` quantity `1` | One row displayed product, unit price, quantity `1`, line total, and total consistently. | Pass | N/A | Numeric values were correct; exact currency separator style is not specified. |
| TC-FR07-DT-006 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `<product_a>` in cart | Observed total label was `Tổng tạm tính: 30,000,000 ₫`. Required label is `Tổng cộng`. | Fail | [screenshot](../../bug_screenshots/bug-fr07-003/wrong-total-price-label.png) | Failure candidate: explicitly rejected label is used. |
| TC-FR07-DT-007 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Filled cart with `<product_a>` | Filled-cart continue-shopping action returned to home and cart item remained after returning to cart. | Pass | N/A | Filled cart action text was `← Mua tiếp`; navigation behavior passed. |
| TC-FR07-DT-008 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `<product_a>` added twice | Two separate rows appeared for `iPhone 15 Pro Max`, each quantity `1`. Quantity did not merge to one row with quantity `2`. | Fail | [screenshot](../../bug_screenshots/bug-fr07-004/duplicate.png) | Failure candidate: same-product merge rule violated. |
| TC-FR07-DT-009 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `<product_a>` and `<product_b>` | Two distinct product rows appeared and numeric total was `58,000,000 ₫`. | Pass | N/A | Total-label defect is already covered by TC-FR07-DT-006. |
| TC-FR07-DT-010 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Filled cart with two rows | No `+` or `-` quantity controls were found. Observed buttons: `Xóa`, `Xóa`, `Tiến hành thanh toán`. | Fail | [screenshot](../../bug_screenshots/bug-fr07-005/no-adjustment-controls.png) | Failure candidate: quantity adjustment controls missing. |
| TC-FR07-DT-011 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `<product_a>` quantity `1` | Blocked because required `+` control was not available in TC-FR07-DT-010. | Blocked | [screenshot](../../bug_screenshots/bug-fr07-005/no-adjustment-controls.png) | Cannot follow written steps without `+` control. |
| TC-FR07-DT-012 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `<product_a>` quantity `2` | Blocked because required `-` control was not available in TC-FR07-DT-010. | Blocked | [screenshot](../../bug_screenshots/bug-fr07-005/no-adjustment-controls.png) | Cannot follow written steps without `-` control. |
| TC-FR07-DT-013 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `<product_a>` quantity `1` | Blocked because required `-` control was not available in TC-FR07-DT-010. | Blocked | [screenshot](../../bug_screenshots/bug-fr07-005/no-adjustment-controls.png) | Cannot validate decrement-at-1 behavior without `-` control. |
| TC-FR07-DT-014 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Filled cart with `<product_a>` | Clicking `Xóa` removed the row immediately. No confirmation dialog appeared. | Fail | N/A - screenshot not retained | Failure candidate: remove confirmation is bypassed. |
| TC-FR07-DT-015 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Remove confirmation cancel | Blocked because required remove confirmation dialog was not available in TC-FR07-DT-014. | Blocked | N/A - screenshot not retained | Cannot cancel a dialog that does not appear. |
| TC-FR07-DT-016 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Remove confirmation confirm | Blocked because required remove confirmation dialog was not available in TC-FR07-DT-014. | Blocked | N/A - screenshot not retained | Cannot confirm a dialog that does not appear. |
| TC-FR07-DT-017 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Multiple rows; selected-row remove | Blocked because required remove confirmation dialog was not available in TC-FR07-DT-014. | Blocked | N/A - screenshot not retained | Cannot verify confirmed row-specific removal without confirmation dialog. |
| TC-FR07-DT-018 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Final item removal | Blocked because the written test requires a valid remove confirmation flow, which is unavailable. | Blocked | N/A - screenshot not retained | Direct immediate deletion was observed, but valid remove flow was blocked. |
| TC-FR07-DT-019 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `GET /api/cart` with valid user token | Request returned HTTP `200` and cart data. | Pass | N/A | Token was redacted in evidence. |
| TC-FR07-DT-020 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `GET /api/cart` without auth | Request returned HTTP `401`. | Pass | N/A | Missing authorization rejected. |
| TC-FR07-DT-021 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `GET /api/cart` with invalid token | Request returned HTTP `403`. | Pass | N/A | Invalid token rejected. |
| TC-FR07-DT-022 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `GET /api/cart` with `Bearer true` | Request returned HTTP `403`. | Pass | N/A | Unexpected token value rejected. |
| TC-FR07-DT-023 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Valid add-cart payload | `POST /api/cart` returned HTTP `200`; subsequent cart retrieval showed the item was added. | Pass | N/A | Valid API add behavior accepted. |
| TC-FR07-DT-024 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Same valid API payload submitted twice | API created two rows for the same product marker, each quantity `1`, instead of one row with quantity `2`. | Fail | [screenshot](../../bug_screenshots/bug-fr07-007/add-to-cart-bug.png) | Failure candidate: API also violates same-product merge rule. |
| TC-FR07-DT-025 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload missing `id` | API returned HTTP `200` and created a cart item from the invalid payload. | Fail | [screenshot](../../bug_screenshots/bug-fr07-008/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-026 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with string/object `id` | API returned HTTP `200` and created a cart item from the invalid payload. | Fail | [screenshot](../../bug_screenshots/bug-fr07-009/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-027 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with unknown product ID | API returned HTTP `200` and created a cart item for a nonexistent product ID. | Fail | [screenshot](../../bug_screenshots/bug-fr07-010/add-to-cart-bug.png) | ASSUMPTION-based product validation failure. |
| TC-FR07-DT-028 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload missing/null `name` | API returned HTTP `200` and created a cart item without a displayable product name. | Fail | [screenshot](../../bug_screenshots/bug-fr07-011/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-029 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with whitespace-only `name` | API returned HTTP `200` and created a cart item with whitespace-only name. | Fail | [screenshot](../../bug_screenshots/bug-fr07-012/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-030 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with non-string `name` | API returned HTTP `200` and created a cart item with non-string name. | Fail | [screenshot](../../bug_screenshots/bug-fr07-013/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-031 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload missing/null `price` | API returned HTTP `200` and created a cart item without valid price. | Fail | [screenshot](../../bug_screenshots/bug-fr07-014/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-032 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with non-numeric `price` | API returned HTTP `200` and created a cart item with non-numeric price. | Fail | [screenshot](../../bug_screenshots/bug-fr07-015/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-033 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with negative `price` | API returned HTTP `200` and created a cart item with negative price. | Fail | [screenshot](../../bug_screenshots/bug-fr07-016/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-034 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload missing/null `quantity` | API returned HTTP `200` and created a cart item without valid quantity. | Fail | [screenshot](../../bug_screenshots/bug-fr07-017/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-035 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with quantity `0` | API returned HTTP `200` and created a cart item with quantity `0`. | Fail | [screenshot](../../bug_screenshots/bug-fr07-018/add-to-cart-bug.png) | ASSUMPTION-based quantity validation failure. |
| TC-FR07-DT-036 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with quantity `-1` | API returned HTTP `200` and created a cart item with negative quantity. | Fail | [screenshot](../../bug_screenshots/bug-fr07-019/add-to-cart-bug.png) | ASSUMPTION-based quantity validation failure. |
| TC-FR07-DT-037 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with decimal quantity `1.5` | API returned HTTP `200` and created a cart item with non-integer quantity. | Fail | [screenshot](../../bug_screenshots/bug-fr07-020/add-to-cart-bug.png) | ASSUMPTION-based quantity validation failure. |
| TC-FR07-DT-038 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | Add-cart payload with non-numeric quantity | API returned HTTP `200` and created a cart item with non-numeric quantity. | Fail | [screenshot](../../bug_screenshots/bug-fr07-021/add-to-cart-bug.png) | ASSUMPTION-based payload validation failure. |
| TC-FR07-DT-039 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `POST /api/cart` without auth | Request returned HTTP `401`. | Pass | N/A | Missing authorization rejected. |
| TC-FR07-DT-040 | 2026-07-07 | Codex | ENV-FR07-EXEC-001 | `POST /api/cart` with invalid token | Request returned HTTP `403`. | Pass | N/A | Invalid token rejected. |

## Failures Linked to Future Bugs

| Test ID | Summary | Evidence | Bug ID |
|---|---|---|---|
| TC-FR07-DT-002 | Empty cart lacks required illustration. | [screenshot](../../bug_screenshots/bug-fr07-001/empty-card-without-illustration.png) | `BUG-FR07-001` |
| TC-FR07-DT-004 | Cart table uses `Giá` instead of required `Đơn giá`. | [screenshot](../../bug_screenshots/bug-fr07-002/wrong-header-name.png) | `BUG-FR07-002` |
| TC-FR07-DT-006 | Cart total label is `Tổng tạm tính` instead of required `Tổng cộng`. | [screenshot](../../bug_screenshots/bug-fr07-003/wrong-total-price-label.png) | `BUG-FR07-003` |
| TC-FR07-DT-008 | Same product appears as duplicate rows instead of one row with increased quantity. | [screenshot](../../bug_screenshots/bug-fr07-004/duplicate.png) | `BUG-FR07-004` |
| TC-FR07-DT-010 | Quantity `+` and `-` controls are missing. | [screenshot](../../bug_screenshots/bug-fr07-005/no-adjustment-controls.png) | `BUG-FR07-005` |
| TC-FR07-DT-014 | Product is removed immediately without confirmation dialog. | N/A - screenshot not retained | `BUG-FR07-006` |
| TC-FR07-DT-024 | API duplicate same-product add creates duplicate rows. | [screenshot](../../bug_screenshots/bug-fr07-007/add-to-cart-bug.png) | `BUG-FR07-007` |
| TC-FR07-DT-025 | API accepts add request missing product ID. | [screenshot](../../bug_screenshots/bug-fr07-008/add-to-cart-bug.png) | `BUG-FR07-008` |
| TC-FR07-DT-026 | API accepts product ID with unexpected type. | [screenshot](../../bug_screenshots/bug-fr07-009/add-to-cart-bug.png) | `BUG-FR07-009` |
| TC-FR07-DT-027 | API accepts nonexistent product ID. | [screenshot](../../bug_screenshots/bug-fr07-010/add-to-cart-bug.png) | `BUG-FR07-010` |
| TC-FR07-DT-028 | API accepts item missing product name. | [screenshot](../../bug_screenshots/bug-fr07-011/add-to-cart-bug.png) | `BUG-FR07-011` |
| TC-FR07-DT-029 | API accepts whitespace-only product name. | [screenshot](../../bug_screenshots/bug-fr07-012/add-to-cart-bug.png) | `BUG-FR07-012` |
| TC-FR07-DT-030 | API accepts non-string product name. | [screenshot](../../bug_screenshots/bug-fr07-013/add-to-cart-bug.png) | `BUG-FR07-013` |
| TC-FR07-DT-031 | API accepts item missing price. | [screenshot](../../bug_screenshots/bug-fr07-014/add-to-cart-bug.png) | `BUG-FR07-014` |
| TC-FR07-DT-032 | API accepts non-numeric price. | [screenshot](../../bug_screenshots/bug-fr07-015/add-to-cart-bug.png) | `BUG-FR07-015` |
| TC-FR07-DT-033 | API accepts negative price. | [screenshot](../../bug_screenshots/bug-fr07-016/add-to-cart-bug.png) | `BUG-FR07-016` |
| TC-FR07-DT-034 | API accepts item missing quantity. | [screenshot](../../bug_screenshots/bug-fr07-017/add-to-cart-bug.png) | `BUG-FR07-017` |
| TC-FR07-DT-035 | API accepts zero quantity. | [screenshot](../../bug_screenshots/bug-fr07-018/add-to-cart-bug.png) | `BUG-FR07-018` |
| TC-FR07-DT-036 | API accepts negative quantity. | [screenshot](../../bug_screenshots/bug-fr07-019/add-to-cart-bug.png) | `BUG-FR07-019` |
| TC-FR07-DT-037 | API accepts decimal quantity. | [screenshot](../../bug_screenshots/bug-fr07-020/add-to-cart-bug.png) | `BUG-FR07-020` |
| TC-FR07-DT-038 | API accepts non-numeric quantity. | [screenshot](../../bug_screenshots/bug-fr07-021/add-to-cart-bug.png) | `BUG-FR07-021` |

## Blocked Cases

| Test ID | Reason |
|---|---|
| TC-FR07-DT-011 | Required `+` quantity control is missing. |
| TC-FR07-DT-012 | Required `-` quantity control is missing. |
| TC-FR07-DT-013 | Required `-` quantity control is missing. |
| TC-FR07-DT-015 | Required remove confirmation dialog is missing. |
| TC-FR07-DT-016 | Required remove confirmation dialog is missing. |
| TC-FR07-DT-017 | Required remove confirmation dialog is missing. |
| TC-FR07-DT-018 | Required valid remove confirmation flow is unavailable. |

## Assumptions

- Direct HTTP requests are valid for test cases that explicitly require `<request_editor>`.
- API bearer tokens are redacted in evidence logs.
- API invalid payload expected results are ASSUMPTION-based because the API specification defines the body shape but not exact validation messages.
- No BVA cases are executed because `bva_analysis.md` identifies no approved ordered boundaries for FR-07.
