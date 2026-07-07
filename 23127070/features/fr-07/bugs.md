# FR-07 Bug Reports

Source: `execution_results.md`

Scope: FR-07 shopping cart only.

Generated on: 2026-07-07.

## Bug Summary

| Bug ID | Related Test Case | Title | Severity | Priority | Evidence | Status |
|---|---|---|---|---|---|---|
| BUG-FR07-001 | TC-FR07-DT-002 | Empty cart does not display required illustration | Minor | Medium | [screenshot](../../bug_screenshots/bug-fr07-001/empty-card-without-illustration.png) | Open |
| BUG-FR07-002 | TC-FR07-DT-004 | Cart table uses `Giá` instead of required `Đơn giá` column | Minor | Medium | [screenshot](../../bug_screenshots/bug-fr07-002/wrong-header-name.png) | Open |
| BUG-FR07-003 | TC-FR07-DT-006 | Cart total label uses `Tổng tạm tính` instead of `Tổng cộng` | Minor | Medium | [screenshot](../../bug_screenshots/bug-fr07-003/wrong-total-price-label.png) | Open |
| BUG-FR07-004 | TC-FR07-DT-008 | Adding the same product creates duplicate cart rows | Major | High | [screenshot](../../bug_screenshots/bug-fr07-004/duplicate.png) | Open |
| BUG-FR07-005 | TC-FR07-DT-010 | Quantity adjustment controls are missing from cart rows | Major | High | [screenshot](../../bug_screenshots/bug-fr07-005/no-adjustment-controls.png) | Open |
| BUG-FR07-006 | TC-FR07-DT-014 | Product removal bypasses required confirmation dialog | Major | High | N/A - screenshot not retained | Open |
| BUG-FR07-007 | TC-FR07-DT-024 | Cart API duplicate product add creates duplicate rows | Major | High | [screenshot](../../bug_screenshots/bug-fr07-007/add-to-cart-bug.png) | Open |
| BUG-FR07-008 | TC-FR07-DT-025 | Cart API accepts add request missing product ID | Major | Medium | [screenshot](../../bug_screenshots/bug-fr07-008/add-to-cart-bug.png) | Open |
| BUG-FR07-009 | TC-FR07-DT-026 | Cart API accepts product ID with unexpected type | Major | Medium | [screenshot](../../bug_screenshots/bug-fr07-009/add-to-cart-bug.png) | Open |
| BUG-FR07-010 | TC-FR07-DT-027 | Cart API accepts nonexistent product ID | Major | Medium | [screenshot](../../bug_screenshots/bug-fr07-010/add-to-cart-bug.png) | Open |
| BUG-FR07-011 | TC-FR07-DT-028 | Cart API accepts item missing product name | Major | Medium | [screenshot](../../bug_screenshots/bug-fr07-011/add-to-cart-bug.png) | Open |
| BUG-FR07-012 | TC-FR07-DT-029 | Cart API accepts whitespace-only product name | Major | Medium | [screenshot](../../bug_screenshots/bug-fr07-012/add-to-cart-bug.png) | Open |
| BUG-FR07-013 | TC-FR07-DT-030 | Cart API accepts non-string product name | Major | Medium | [screenshot](../../bug_screenshots/bug-fr07-013/add-to-cart-bug.png) | Open |
| BUG-FR07-014 | TC-FR07-DT-031 | Cart API accepts item missing price | Major | High | [screenshot](../../bug_screenshots/bug-fr07-014/add-to-cart-bug.png) | Open |
| BUG-FR07-015 | TC-FR07-DT-032 | Cart API accepts non-numeric price | Major | High | [screenshot](../../bug_screenshots/bug-fr07-015/add-to-cart-bug.png) | Open |
| BUG-FR07-016 | TC-FR07-DT-033 | Cart API accepts negative price | Major | High | [screenshot](../../bug_screenshots/bug-fr07-016/add-to-cart-bug.png) | Open |
| BUG-FR07-017 | TC-FR07-DT-034 | Cart API accepts item missing quantity | Major | High | [screenshot](../../bug_screenshots/bug-fr07-017/add-to-cart-bug.png) | Open |
| BUG-FR07-018 | TC-FR07-DT-035 | Cart API accepts zero quantity | Major | High | [screenshot](../../bug_screenshots/bug-fr07-018/add-to-cart-bug.png) | Open |
| BUG-FR07-019 | TC-FR07-DT-036 | Cart API accepts negative quantity | Major | High | [screenshot](../../bug_screenshots/bug-fr07-019/add-to-cart-bug.png) | Open |
| BUG-FR07-020 | TC-FR07-DT-037 | Cart API accepts decimal quantity | Major | High | [screenshot](../../bug_screenshots/bug-fr07-020/add-to-cart-bug.png) | Open |
| BUG-FR07-021 | TC-FR07-DT-038 | Cart API accepts non-numeric quantity | Major | High | [screenshot](../../bug_screenshots/bug-fr07-021/add-to-cart-bug.png) | Open |

## BUG-FR07-001: Empty cart does not display required illustration

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-001` |
| Severity | Minor |
| Priority | Medium |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; User Web `http://localhost:5173` |
| Related Requirement | `FR07-RQ-EMPTY-CART` |
| Related Domain | `FR07-CARTSTATE-I02` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-002` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-001/empty-card-without-illustration.png) |
| GitHub Issue | [BUG-FR07-001](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/64) |

### Preconditions

- User web frontend is running.
- Cart is empty.

### Steps to Reproduce

1. Open `http://localhost:5173/cart`.
2. Observe the empty-cart state.

### Expected Result

The empty cart displays a clear message and an illustration.

### Actual Result

The empty cart message is displayed, but no illustration/image is visible.

### Root Cause Hypothesis

ASSUMPTION: The empty-cart component renders text only and does not include an image or illustration element.

---

## BUG-FR07-002: Cart table uses `Giá` instead of required `Đơn giá` column

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-002` |
| Severity | Minor |
| Priority | Medium |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; User Web `http://localhost:5173` |
| Related Requirement | `FR07-RQ-CART-LIST` |
| Related Domain | `FR07-CARTSTATE-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-004` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-002/wrong-header-name.png) |
| GitHub Issue | [BUG-FR07-002](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/65) |

### Preconditions

- User web frontend is running.
- Cart contains at least one product.

### Steps to Reproduce

1. Add `iPhone 15 Pro Max` to the cart.
2. Open the cart page through the `Giỏ hàng` link.
3. Inspect the table headers.

### Expected Result

Cart table displays required columns: `Sản phẩm`, `Đơn giá`, `Số lượng`, `Thành tiền`, and `Thao tác`.

### Actual Result

Cart table displays `Sản phẩm`, `Giá`, `Số lượng`, `Thành tiền`, and `Thao tác`. The required `Đơn giá` column label is missing.

### Root Cause Hypothesis

ASSUMPTION: The cart table header text is outdated or uses an implementation label that does not match the approved FR-07 requirement.

---

## BUG-FR07-003: Cart total label uses `Tổng tạm tính` instead of `Tổng cộng`

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-003` |
| Severity | Minor |
| Priority | Medium |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; User Web `http://localhost:5173` |
| Related Requirement | `FR07-RQ-TOTAL-LABEL` |
| Related Domain | `FR07-CARTSTATE-I05` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-006` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-003/wrong-total-price-label.png) |
| GitHub Issue | [BUG-FR07-003](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/66) |

### Preconditions

- User web frontend is running.
- Cart contains at least one product.

### Steps to Reproduce

1. Add `iPhone 15 Pro Max` to the cart.
2. Open the cart page.
3. Inspect the total label.

### Expected Result

The total label is exactly `Tổng cộng`.

### Actual Result

The total label is `Tổng tạm tính`.

### Root Cause Hypothesis

ASSUMPTION: The cart page uses an older subtotal label instead of the explicit FR-07 total label.

---

## BUG-FR07-004: Adding the same product creates duplicate cart rows

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-004` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; User Web `http://localhost:5173` |
| Related Requirement | `FR07-RQ-MERGE-SAME-PRODUCT` |
| Related Domain | `FR07-PRODUCT-I01`; `FR07-BR-I01` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-008` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-004/duplicate.png) |
| GitHub Issue | [BUG-FR07-004](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/67) |

### Preconditions

- User web frontend is running.
- Cart is empty.
- `iPhone 15 Pro Max` is visible on the product list.

### Steps to Reproduce

1. Open the home page.
2. Click `Thêm vào giỏ` for `iPhone 15 Pro Max`.
3. Click `Thêm vào giỏ` for `iPhone 15 Pro Max` again.
4. Open the cart page.

### Expected Result

The cart shows one row for `iPhone 15 Pro Max` with quantity `2`.

### Actual Result

The cart shows two separate rows for `iPhone 15 Pro Max`, each with quantity `1`.

### Root Cause Hypothesis

ASSUMPTION: The frontend cart add operation appends a new item every time instead of checking whether the product already exists and incrementing quantity.

---

## BUG-FR07-005: Quantity adjustment controls are missing from cart rows

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-005` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; User Web `http://localhost:5173` |
| Related Requirement | `FR07-RQ-QUANTITY-ADJUST` |
| Related Domain | `FR07-QTY-I01` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-010` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-005/no-adjustment-controls.png) |
| GitHub Issue | [BUG-FR07-005](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/68) |

### Preconditions

- User web frontend is running.
- Cart contains at least one product.

### Steps to Reproduce

1. Add two products to the cart.
2. Open the cart page.
3. Inspect the `Số lượng` column for `+` and `-` controls.

### Expected Result

Each cart row provides `+` and `-` controls for quantity adjustment.

### Actual Result

The `Số lượng` column displays only the quantity value. No `+` or `-` controls are visible.

### Root Cause Hypothesis

ASSUMPTION: The cart row component renders quantity as static text and does not implement adjustment controls.

---

## BUG-FR07-006: Product removal bypasses required confirmation dialog

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-006` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; User Web `http://localhost:5173` |
| Related Requirement | `FR07-RQ-REMOVE-CONFIRM` |
| Related Domain | `FR07-REMOVE-I01`; `FR07-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-014` |
| Evidence | N/A - screenshot not retained |
| GitHub Issue | [BUG-FR07-006](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/69) |

### Preconditions

- User web frontend is running.
- Cart contains `iPhone 15 Pro Max`.

### Steps to Reproduce

1. Open the cart page with one product row.
2. Click `Xóa` for the product.
3. Observe whether a confirmation dialog appears before deletion.

### Expected Result

A confirmation dialog appears before the product is removed.

### Actual Result

No confirmation dialog appears. The product row is removed immediately after clicking `Xóa`.

### Root Cause Hypothesis

ASSUMPTION: The remove button directly calls the cart removal function without wrapping it in a confirmation flow.

---

## BUG-FR07-007: Cart API duplicate product add creates duplicate rows

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-007` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-MERGE-SAME-PRODUCT`; `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRODUCT-I01`; `FR07-BR-I01` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-024` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-007/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-007](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/70) |

### Preconditions

- Backend is running.
- Valid user token exists for `test@eshop.com`.
- Request editor or API client is available.

### Steps to Reproduce

1. Send `POST /api/cart` with a valid product payload and valid bearer token.
2. Send the same `POST /api/cart` request again.
3. Send `GET /api/cart` with the same token.

### Expected Result

The cart contains one row for the product with quantity `2`.

### Actual Result

The API cart contains two separate rows for the same product marker, each with quantity `1`.

### Root Cause Hypothesis

ASSUMPTION: The backend add-cart handler appends the request body to the cart array without checking for an existing product and merging quantities.

---

## BUG-FR07-008: Cart API accepts add request missing product ID

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-008` |
| Severity | Major |
| Priority | Medium |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRODUCT-I02` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-025` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-008/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-008](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/71) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload that omits `id` and includes `name`, `price`, and `quantity`.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a valid cart item.

### Actual Result

The API returned HTTP `200` and created a cart item from the payload missing `id`.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not validate required product identifier before appending the request body.

---

## BUG-FR07-009: Cart API accepts product ID with unexpected type

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-009` |
| Severity | Major |
| Priority | Medium |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRODUCT-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-026` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-009/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-009](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/72) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `id` is a string or object instead of the expected numeric product identifier.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a valid cart item.

### Actual Result

The API returned HTTP `200` and created a cart item from the payload with an unexpected `id` type.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not validate the product ID type before accepting cart data.

---

## BUG-FR07-010: Cart API accepts nonexistent product ID

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-010` |
| Severity | Major |
| Priority | Medium |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRODUCT-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-027` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-010/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-010](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/73) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload with an unknown product ID and otherwise valid fields.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a cart item for a nonexistent product.

### Actual Result

The API returned HTTP `200` and created a cart item for an unknown product ID.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not verify that the submitted product ID exists in the product catalog.

---

## BUG-FR07-011: Cart API accepts item missing product name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-011` |
| Severity | Major |
| Priority | Medium |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRODUCT-I05` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-028` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-011/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-011](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/74) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload with missing or null `name`.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a displayable cart item.

### Actual Result

The API returned HTTP `200` and created a cart item without a displayable product name.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not validate required product name before accepting cart data.

---

## BUG-FR07-012: Cart API accepts whitespace-only product name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-012` |
| Severity | Major |
| Priority | Medium |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRODUCT-I05` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-029` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-012/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-012](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/75) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `name` is empty or whitespace-only.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a displayable cart item.

### Actual Result

The API returned HTTP `200` and created a cart item with whitespace-only product name.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not trim or validate product name content.

---

## BUG-FR07-013: Cart API accepts non-string product name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-013` |
| Severity | Major |
| Priority | Medium |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRODUCT-I06` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-030` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-013/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-013](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/76) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `name` is a number, boolean, array, or object.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a displayable cart item.

### Actual Result

The API returned HTTP `200` and created a cart item with non-string product name.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not enforce the expected string type for product name.

---

## BUG-FR07-014: Cart API accepts item missing price

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-014` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRICE-I01` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-031` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-014/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-014](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/77) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload with missing or null `price`.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a valid cart item.

### Actual Result

The API returned HTTP `200` and created a cart item without valid price.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not validate required price before accepting cart data.

---

## BUG-FR07-015: Cart API accepts non-numeric price

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-015` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRICE-I02` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-032` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-015/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-015](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/78) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `price` is non-numeric text or an object.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a valid cart item.

### Actual Result

The API returned HTTP `200` and created a cart item with non-numeric price.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not enforce numeric price type before accepting cart data.

---

## BUG-FR07-016: Cart API accepts negative price

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-016` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-PRICE-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-033` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-016/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-016](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/79) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `price` is `-1`.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a cart item with negative price.

### Actual Result

The API returned HTTP `200` and created a cart item with negative price.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not validate price sign before accepting cart data.

---

## BUG-FR07-017: Cart API accepts item missing quantity

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-017` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-QTY-I02` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-034` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-017/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-017](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/80) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload with missing or null `quantity`.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a valid cart item.

### Actual Result

The API returned HTTP `200` and created a cart item without valid quantity.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not validate required quantity before accepting cart data.

---

## BUG-FR07-018: Cart API accepts zero quantity

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-018` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-QTY-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-035` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-018/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-018](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/81) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `quantity` is `0`.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a cart item with quantity `0`.

### Actual Result

The API returned HTTP `200` and created a cart item with quantity `0`.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not enforce a positive quantity rule.

---

## BUG-FR07-019: Cart API accepts negative quantity

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-019` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-QTY-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-036` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-019/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-019](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/82) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `quantity` is `-1`.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a cart item with negative quantity.

### Actual Result

The API returned HTTP `200` and created a cart item with negative quantity.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not enforce a positive quantity rule.

---

## BUG-FR07-020: Cart API accepts decimal quantity

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-020` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-QTY-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-037` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-020/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-020](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/83) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `quantity` is `1.5`.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a cart item with non-integer quantity.

### Actual Result

The API returned HTTP `200` and created a cart item with decimal quantity.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not enforce integer quantity.

---

## BUG-FR07-021: Cart API accepts non-numeric quantity

| Field | Value |
|---|---|
| Bug ID | `BUG-FR07-021` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Backend `http://localhost:3000`; API client/request editor |
| Related Requirement | `FR07-RQ-API-ADD-CART` |
| Related Domain | `FR07-QTY-I05` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR07-DT-038` |
| Evidence | [screenshot](../../bug_screenshots/bug-fr07-021/add-to-cart-bug.png) |
| GitHub Issue | [BUG-FR07-021](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/84) |

### Preconditions

- Backend is running.
- Valid user token exists.

### Steps to Reproduce

1. Send `POST /api/cart` with valid bearer token.
2. Use a payload where `quantity` is non-numeric text, boolean, array, or object.
3. Send `GET /api/cart`.

### Expected Result

ASSUMPTION: Request is rejected or does not create a valid cart item.

### Actual Result

The API returned HTTP `200` and created a cart item with non-numeric quantity.

### Root Cause Hypothesis

ASSUMPTION: The add-cart API does not enforce numeric quantity type before accepting cart data.
