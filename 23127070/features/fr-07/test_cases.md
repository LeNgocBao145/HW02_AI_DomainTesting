# [FR-07] Test Cases

Scope: shopping cart only.

Task type: test case design. No test cases are executed in this document.

Template note: the repository provides `skills/templates/Test Cases Template.xls` for spreadsheet matrices. This Markdown artifact follows the existing feature-folder convention and does not modify the template file.

## Source Inputs

| Source | Path |
|---|---|
| Approved Specification | `features/fr-07/spec.md` |
| Domain Analysis | `features/fr-07/domain_analysis.md` |
| Boundary Value Analysis | `features/fr-07/bva_analysis.md` |

## Test Data Placeholders

| Placeholder | Description |
|---|---|
| `<valid_user_email>` | Existing user account that can access the user web cart. |
| `<valid_user_password>` | Password paired with `<valid_user_email>`. |
| `<product_a>` | Existing product, e.g. `iPhone 15 Pro Max`, price `30.000.000`. |
| `<product_b>` | Existing product different from `<product_a>`, e.g. `Samsung Galaxy S24 Ultra`, price `28.000.000`. |
| `<product_c>` | Existing product different from `<product_a>` and `<product_b>`, e.g. `MacBook Pro M3`, price `45.000.000`. |
| `<valid_token>` | Bearer token for an authenticated user. |
| `<invalid_token>` | Malformed or tampered bearer token. |
| `<request_editor>` | Browser developer tools, API client, proxy, or equivalent request editor. |

## BVA Applicability

| Feature ID | Testing Technique | Boundary Coverage |
|---|---|---|
| FR-07 | BVA | No BVA test cases are generated because `bva_analysis.md` defines no approved ordered lower and upper boundary for FR-07. |

## Cart Display and Navigation Test Cases

| Test ID | Feature ID | Testing Technique (Domain/BVA) | Objective | Preconditions | Test Data / Traceability | Steps | Expected Result | Actual Result | Status | Bug ID |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR07-DT-001 | FR-07 | Domain | Verify empty cart displays a clear empty-cart message. | User web app is available. Cart is empty. | Cart state: empty<br>Domains: `FR07-CARTSTATE-V01`, `FR07-CARTSTATE-I01`<br>Requirement: `FR07-RQ-EMPTY-CART`<br>Boundary: N/A | 1. Open the cart page with no cart items.<br>2. Observe the empty-cart content. | Empty cart message is clearly displayed. | Not Run | Not Run | N/A |
| TC-FR07-DT-002 | FR-07 | Domain | Verify empty cart displays an illustration. | User web app is available. Cart is empty. | Cart state: empty<br>Domains: `FR07-CARTSTATE-V01`, `FR07-CARTSTATE-I02`<br>Requirement: `FR07-RQ-EMPTY-CART`<br>Boundary: N/A | 1. Open the cart page with no cart items.<br>2. Observe whether an empty-cart illustration is shown. | Empty cart illustration is displayed with the empty-cart state. | Not Run | Not Run | N/A |
| TC-FR07-DT-003 | FR-07 | Domain | Verify continue-shopping from empty cart returns to the home page. | User web app is available. Cart is empty. | Action: `Tiếp tục mua sắm`<br>Domains: `FR07-CONTINUE-V01`, `FR07-CONTINUE-V03`, `FR07-CONTINUE-I01`, `FR07-CONTINUE-I03`<br>Requirement: `FR07-RQ-CONTINUE-SHOPPING`<br>Boundary: N/A | 1. Open the empty cart page.<br>2. Click `Tiếp tục mua sắm`.<br>3. Observe the destination page. | User is returned to the home page. Cart contents remain empty. | Not Run | Not Run | N/A |
| TC-FR07-DT-004 | FR-07 | Domain | Verify filled cart displays required product table columns. | At least one product is in the cart. | Cart state: non-empty<br>Domains: `FR07-CARTSTATE-V02`, `FR07-CARTSTATE-I03`, `FR07-CARTSTATE-I04`<br>Requirement: `FR07-RQ-CART-LIST`<br>Boundary: N/A | 1. Add `<product_a>` to the cart.<br>2. Open the cart page.<br>3. Inspect the table headers. | Cart table is displayed with exact required columns: `Sản phẩm`, `Đơn giá`, `Số lượng`, `Thành tiền`, `Thao tác`. | Not Run | Not Run | N/A |
| TC-FR07-DT-005 | FR-07 | Domain | Verify one cart row displays correct unit price, quantity, line total, and cart total. | Cart contains only `<product_a>` with quantity `1`. | Product: `<product_a>`<br>Domains: `FR07-PRODUCT-V01`, `FR07-PRODUCT-V04`, `FR07-PRICE-V01`, `FR07-PRICE-V02`, `FR07-PRICE-V03`, `FR07-QTY-V01`, `FR07-QTY-V02`, `FR07-BR-V01`, `FR07-BR-V02`, `FR07-PRICE-I04`, `FR07-PRICE-I05`, `FR07-BR-I02`<br>Boundary: N/A | 1. Add `<product_a>` to an empty cart.<br>2. Open the cart page.<br>3. Compare displayed unit price, quantity, line total, and cart total. | Quantity is `1`. Line total equals product price multiplied by `1`. Cart total equals the row total. | Not Run | Not Run | N/A |
| TC-FR07-DT-006 | FR-07 | Domain | Verify cart total label is exactly `Tổng cộng`. | Cart contains at least one item. | Label: cart total<br>Domains: `FR07-CARTSTATE-I05`<br>Requirement: `FR07-RQ-TOTAL-LABEL`<br>Boundary: N/A | 1. Add `<product_a>` to the cart.<br>2. Open the cart page.<br>3. Inspect the total label. | Total label is exactly `Tổng cộng`. Label `Tổng tạm tính` is not used. | Not Run | Not Run | N/A |
| TC-FR07-DT-007 | FR-07 | Domain | Verify continue-shopping from filled cart returns to home without changing cart contents. | Cart contains at least one item. | Action: continue shopping<br>Domains: `FR07-CONTINUE-V02`, `FR07-CONTINUE-V03`, `FR07-CONTINUE-I02`, `FR07-CONTINUE-I03`, `FR07-CONTINUE-I04`<br>Requirement: `FR07-RQ-CONTINUE-SHOPPING`<br>Boundary: N/A | 1. Add `<product_a>` to the cart.<br>2. Open the cart page.<br>3. Click the continue-shopping action.<br>4. Return to the cart page. | User is returned to the home page. Existing cart item remains in the cart after navigation. | Not Run | Not Run | N/A |

## Add and Quantity Test Cases

| Test ID | Feature ID | Testing Technique (Domain/BVA) | Objective | Preconditions | Test Data / Traceability | Steps | Expected Result | Actual Result | Status | Bug ID |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR07-DT-008 | FR-07 | Domain | Verify adding the same product twice increases quantity instead of creating a duplicate row. | User web app is available. Cart is empty. | Product: `<product_a>` added twice<br>Domains: `FR07-PRODUCT-V03`, `FR07-PRODUCT-I01`, `FR07-QTY-V05`, `FR07-BR-V03`, `FR07-BR-I01`<br>Requirement: `FR07-RQ-MERGE-SAME-PRODUCT`<br>Boundary: N/A | 1. Add `<product_a>` to the cart.<br>2. Add `<product_a>` to the cart again.<br>3. Open the cart page.<br>4. Count rows for `<product_a>` and inspect quantity. | One row exists for `<product_a>`. Quantity is increased to `2`. No duplicate row is created. | Not Run | Not Run | N/A |
| TC-FR07-DT-009 | FR-07 | Domain | Verify adding different products creates distinct rows and a correct total. | User web app is available. Cart is empty. | Products: `<product_a>`, `<product_b>`<br>Domains: `FR07-CARTSTATE-V03`, `FR07-PRODUCT-V02`, `FR07-BR-V02`<br>Boundary: N/A | 1. Add `<product_a>` to the cart.<br>2. Add `<product_b>` to the cart.<br>3. Open the cart page.<br>4. Inspect cart rows and total. | Cart displays two distinct product rows. Cart total equals the sum of both row totals. | Not Run | Not Run | N/A |
| TC-FR07-DT-010 | FR-07 | Domain | Verify quantity column provides `+` and `-` controls. | Cart contains at least one item. | Product: `<product_a>`<br>Domains: `FR07-QTY-V03`, `FR07-QTY-V04`, `FR07-QTY-I01`<br>Requirement: `FR07-RQ-QUANTITY-ADJUST`<br>Boundary: N/A | 1. Add `<product_a>` to the cart.<br>2. Open the cart page.<br>3. Inspect the `Số lượng` column for `+` and `-` controls. | Each cart item row provides visible `+` and `-` controls to adjust quantity. | Not Run | Not Run | N/A |
| TC-FR07-DT-011 | FR-07 | Domain | Verify `+` quantity control increases quantity and totals. | Cart contains `<product_a>` with quantity `1`; `+` control is available. | Product: `<product_a>`<br>Domains: `FR07-QTY-V03`, `FR07-QTY-I06`, `FR07-BR-V01`, `FR07-BR-V02`<br>Boundary: N/A | 1. Open the cart page with `<product_a>` quantity `1`.<br>2. Click `+` for `<product_a>`.<br>3. Observe quantity, line total, and cart total. | Quantity increases by `1`. Line total and cart total update consistently. | Not Run | Not Run | N/A |
| TC-FR07-DT-012 | FR-07 | Domain | Verify `-` quantity control decreases quantity and totals. | Cart contains `<product_a>` with quantity `2`; `-` control is available. | Product: `<product_a>` quantity `2`<br>Domains: `FR07-QTY-V04`, `FR07-QTY-I07`, `FR07-BR-V01`, `FR07-BR-V02`<br>Boundary: N/A | 1. Open the cart page with `<product_a>` quantity `2`.<br>2. Click `-` for `<product_a>`.<br>3. Observe quantity, line total, and cart total. | Quantity decreases by `1`. Quantity remains valid. Line total and cart total update consistently. | Not Run | Not Run | N/A |
| TC-FR07-DT-013 | FR-07 | Domain | Verify decreasing quantity from `1` does not create invalid quantity. | Cart contains `<product_a>` with quantity `1`; `-` control is available. | Product: `<product_a>` quantity `1`<br>Domains: `FR07-QTY-I03`, `FR07-QTY-I07`, `FR07-ASM-QTY-POSITIVE`<br>Boundary: N/A | 1. Open the cart page with `<product_a>` quantity `1`.<br>2. Click `-` for `<product_a>`.<br>3. Observe cart row and quantity. | System does not display a cart row with quantity `0` or negative quantity. Exact behavior is unspecified; acceptable behavior is blocking decrement or removing item through a valid remove flow. | Not Run | Not Run | N/A |

## Remove Item Test Cases

| Test ID | Feature ID | Testing Technique (Domain/BVA) | Objective | Preconditions | Test Data / Traceability | Steps | Expected Result | Actual Result | Status | Bug ID |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR07-DT-014 | FR-07 | Domain | Verify remove action shows confirmation before deletion. | Cart contains `<product_a>`. | Action: remove product<br>Domains: `FR07-REMOVE-V01`, `FR07-REMOVE-I01`, `FR07-BR-I03`<br>Requirement: `FR07-RQ-REMOVE-CONFIRM`<br>Boundary: N/A | 1. Add `<product_a>` to the cart.<br>2. Open the cart page.<br>3. Click the remove action for `<product_a>`.<br>4. Observe whether confirmation appears before deletion. | Confirmation dialog appears before the item is removed. | Not Run | Not Run | N/A |
| TC-FR07-DT-015 | FR-07 | Domain | Verify canceling remove keeps item and total unchanged. | Cart contains `<product_a>` and remove confirmation dialog is available. | Confirmation choice: cancel<br>Domains: `FR07-CARTSTATE-V05`, `FR07-REMOVE-V03`, `FR07-REMOVE-I02`<br>Requirement: `FR07-RQ-REMOVE-CONFIRM`<br>Boundary: N/A | 1. Open the cart page with `<product_a>`.<br>2. Click remove for `<product_a>`.<br>3. Cancel the confirmation dialog.<br>4. Observe the cart row and total. | `<product_a>` remains in the cart. Row count and total remain unchanged. | Not Run | Not Run | N/A |
| TC-FR07-DT-016 | FR-07 | Domain | Verify confirming remove deletes selected item and updates total. | Cart contains `<product_a>` and remove confirmation dialog is available. | Confirmation choice: confirm<br>Domains: `FR07-CARTSTATE-V04`, `FR07-REMOVE-V02`, `FR07-REMOVE-I03`, `FR07-BR-V04`<br>Requirement: `FR07-RQ-REMOVE-CONFIRM`<br>Boundary: N/A | 1. Open the cart page with `<product_a>`.<br>2. Click remove for `<product_a>`.<br>3. Confirm deletion.<br>4. Observe cart rows and total. | Selected item is removed. Cart rows and total update consistently. | Not Run | Not Run | N/A |
| TC-FR07-DT-017 | FR-07 | Domain | Verify remove action affects only the selected row. | Cart contains `<product_a>` and `<product_b>`. | Selected row: `<product_b>`<br>Domains: `FR07-REMOVE-I04`, `FR07-BR-V04`<br>Requirement: `FR07-RQ-REMOVE-CONFIRM`<br>Boundary: N/A | 1. Add `<product_a>` and `<product_b>` to the cart.<br>2. Click remove for `<product_b>`.<br>3. Confirm deletion.<br>4. Observe remaining rows. | Only `<product_b>` is removed. `<product_a>` remains unchanged. | Not Run | Not Run | N/A |
| TC-FR07-DT-018 | FR-07 | Domain | Verify empty cart has no remove action after all items are removed. | Cart contains one item and item can be removed. | Cart after final item removal<br>Domains: `FR07-CARTSTATE-V01`, `FR07-REMOVE-I05`<br>Boundary: N/A | 1. Add `<product_a>` to the cart.<br>2. Remove `<product_a>` using the valid remove flow.<br>3. Observe the resulting empty cart state. | Empty cart state is shown and no product remove action is available. | Not Run | Not Run | N/A |

## Cart API Test Cases

| Test ID | Feature ID | Testing Technique (Domain/BVA) | Objective | Preconditions | Test Data / Traceability | Steps | Expected Result | Actual Result | Status | Bug ID |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR07-DT-019 | FR-07 | Domain | Verify authenticated cart API request can retrieve cart. | Backend is running. `<valid_token>` exists. | Header: `Authorization: Bearer <valid_token>`<br>Domains: `FR07-AUTH-V01`<br>Requirement: `FR07-RQ-API-GET-CART`<br>Boundary: N/A | 1. Send `GET /api/cart` with `<valid_token>`.<br>2. Observe response. | Request is authorized and returns the user's cart data. | Not Run | Not Run | N/A |
| TC-FR07-DT-020 | FR-07 | Domain | Verify cart API rejects missing authorization. | Backend is running. | Header: omitted<br>Domains: `FR07-AUTH-I01`, `FR07-BR-I04`<br>Requirement: `FR07-RQ-API-GET-CART`<br>Boundary: N/A | 1. Send `GET /api/cart` without authorization header.<br>2. Observe response. | Request is rejected. Cart data is not returned as an authenticated cart. | Not Run | Not Run | N/A |
| TC-FR07-DT-021 | FR-07 | Domain | Verify cart API rejects invalid bearer token. | Backend is running. | Header: `Authorization: Bearer <invalid_token>`<br>Domains: `FR07-AUTH-I02`, `FR07-BR-I04`<br>Requirement: `FR07-RQ-API-GET-CART`<br>Boundary: N/A | 1. Send `GET /api/cart` with `<invalid_token>`.<br>2. Observe response. | Request is rejected. Cart data is not returned as an authenticated cart. | Not Run | Not Run | N/A |
| TC-FR07-DT-022 | FR-07 | Domain | Verify cart API rejects unexpected non-token value. | Backend is running. | Header: `Authorization: Bearer true`<br>Domains: `FR07-AUTH-I03`, `FR07-BR-I04`<br>Boundary: N/A | 1. Send `GET /api/cart` with an unexpected non-token value.<br>2. Observe response. | Request is rejected. Cart data is not returned as an authenticated cart. | Not Run | Not Run | N/A |
| TC-FR07-DT-023 | FR-07 | Domain | Verify valid API add-cart payload is accepted. | Backend is running. `<valid_token>` exists. | Payload: `{ "id": 1, "name": "<product_a>", "price": 30000000, "quantity": 1 }`<br>Domains: `FR07-PRODUCT-V01`, `FR07-PRODUCT-V04`, `FR07-PRICE-V01`, `FR07-QTY-V02`, `FR07-AUTH-V01`<br>Requirement: `FR07-RQ-API-ADD-CART`<br>Boundary: N/A | 1. Send `POST /api/cart` with valid bearer token and valid payload.<br>2. Send `GET /api/cart` with the same token.<br>3. Observe response. | Product is added to the authenticated user's cart with the submitted product data. | Not Run | Not Run | N/A |
| TC-FR07-DT-024 | FR-07 | Domain | Verify API adding the same product twice increases quantity instead of duplicate row. | Backend is running. `<valid_token>` exists. User API cart is in a known clean state or row count can be observed. | Same product payload submitted twice<br>Domains: `FR07-PRODUCT-V03`, `FR07-PRODUCT-I01`, `FR07-QTY-V05`, `FR07-BR-V03`, `FR07-BR-I01`<br>Requirement: `FR07-RQ-MERGE-SAME-PRODUCT`<br>Boundary: N/A | 1. Send `POST /api/cart` with `<product_a>` quantity `1`.<br>2. Send the same request again.<br>3. Send `GET /api/cart`.<br>4. Inspect rows for `<product_a>`. | One cart row exists for `<product_a>` and quantity is increased to `2`. | Not Run | Not Run | N/A |
| TC-FR07-DT-025 | FR-07 | Domain | Verify API rejects add-cart payload with missing product ID. | Backend is running. `<valid_token>` exists. | Payload omits `id`<br>Domains: `FR07-PRODUCT-I02`<br>Boundary: N/A | 1. Send `POST /api/cart` with valid token and payload missing `id`.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-026 | FR-07 | Domain | Verify API rejects add-cart payload with unexpected product ID type. | Backend is running. `<valid_token>` exists. | Payload `id`: `"abc"` or object<br>Domains: `FR07-PRODUCT-I03`<br>Boundary: N/A | 1. Send `POST /api/cart` with unexpected `id` type.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-027 | FR-07 | Domain | Verify API rejects add-cart payload for unknown product ID. | Backend is running. `<valid_token>` exists. | Payload `id`: `999999`<br>Domains: `FR07-PRODUCT-I04`<br>Boundary: N/A | 1. Send `POST /api/cart` with unknown product ID and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a valid cart item for a nonexistent product. | Not Run | Not Run | N/A |
| TC-FR07-DT-028 | FR-07 | Domain | Verify API rejects add-cart payload with missing or null product name. | Backend is running. `<valid_token>` exists. | Payload name: omitted or `null`<br>Domains: `FR07-PRODUCT-I05`<br>Boundary: N/A | 1. Send `POST /api/cart` with missing or null `name` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a displayable cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-029 | FR-07 | Domain | Verify API rejects add-cart payload with empty or whitespace-only product name. | Backend is running. `<valid_token>` exists. | Payload name: empty or `"   "`<br>Domains: `FR07-PRODUCT-I05`<br>Boundary: N/A | 1. Send `POST /api/cart` with empty or whitespace-only `name` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a displayable cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-030 | FR-07 | Domain | Verify API rejects add-cart payload with unexpected product name type. | Backend is running. `<valid_token>` exists. | Payload name: `12345`, boolean, array, or object<br>Domains: `FR07-PRODUCT-I06`<br>Boundary: N/A | 1. Send `POST /api/cart` with unexpected `name` type and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a displayable cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-031 | FR-07 | Domain | Verify API rejects add-cart payload with missing or null price. | Backend is running. `<valid_token>` exists. | Payload price: omitted or `null`<br>Domains: `FR07-PRICE-I01`<br>Boundary: N/A | 1. Send `POST /api/cart` with missing or null `price` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-032 | FR-07 | Domain | Verify API rejects add-cart payload with non-numeric price. | Backend is running. `<valid_token>` exists. | Payload price: `"abc"` or object<br>Domains: `FR07-PRICE-I02`<br>Boundary: N/A | 1. Send `POST /api/cart` with non-numeric `price` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-033 | FR-07 | Domain | Verify API rejects add-cart payload with negative price. | Backend is running. `<valid_token>` exists. | Payload price: `-1`<br>Domains: `FR07-PRICE-I03`<br>Boundary: N/A | 1. Send `POST /api/cart` with negative `price` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a valid cart item with negative price. | Not Run | Not Run | N/A |
| TC-FR07-DT-034 | FR-07 | Domain | Verify API rejects add-cart payload with missing or null quantity. | Backend is running. `<valid_token>` exists. | Payload quantity: omitted or `null`<br>Domains: `FR07-QTY-I02`<br>Boundary: N/A | 1. Send `POST /api/cart` with missing or null `quantity` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-035 | FR-07 | Domain | Verify API rejects add-cart payload with zero quantity. | Backend is running. `<valid_token>` exists. | Payload quantity: `0`<br>Domains: `FR07-QTY-I03`<br>Boundary: N/A | 1. Send `POST /api/cart` with quantity `0` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a cart item with quantity `0`. | Not Run | Not Run | N/A |
| TC-FR07-DT-036 | FR-07 | Domain | Verify API rejects add-cart payload with negative quantity. | Backend is running. `<valid_token>` exists. | Payload quantity: `-1`<br>Domains: `FR07-QTY-I03`<br>Boundary: N/A | 1. Send `POST /api/cart` with quantity `-1` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a cart item with negative quantity. | Not Run | Not Run | N/A |
| TC-FR07-DT-037 | FR-07 | Domain | Verify API rejects add-cart payload with decimal quantity. | Backend is running. `<valid_token>` exists. | Payload quantity: `1.5`<br>Domains: `FR07-QTY-I04`<br>Boundary: N/A | 1. Send `POST /api/cart` with quantity `1.5` and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a cart item with non-integer quantity. | Not Run | Not Run | N/A |
| TC-FR07-DT-038 | FR-07 | Domain | Verify API rejects add-cart payload with unexpected quantity type. | Backend is running. `<valid_token>` exists. | Payload quantity: `"abc"`, boolean, array, or object<br>Domains: `FR07-QTY-I05`<br>Boundary: N/A | 1. Send `POST /api/cart` with unexpected `quantity` type and otherwise valid fields.<br>2. Send `GET /api/cart`.<br>3. Observe whether a valid cart item was created. | ASSUMPTION: Request is rejected or does not create a valid cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-039 | FR-07 | Domain | Verify add-cart API rejects missing authorization. | Backend is running. | Header: omitted<br>Payload: valid cart item<br>Domains: `FR07-AUTH-I01`, `FR07-BR-I04`<br>Requirement: `FR07-RQ-API-ADD-CART`<br>Boundary: N/A | 1. Send `POST /api/cart` with valid payload and no authorization header.<br>2. Observe response. | Request is rejected. Cart item is not added as an authenticated user's cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-040 | FR-07 | Domain | Verify add-cart API rejects invalid authorization token. | Backend is running. | Header: `Authorization: Bearer <invalid_token>`<br>Payload: valid cart item<br>Domains: `FR07-AUTH-I02`, `FR07-BR-I04`<br>Requirement: `FR07-RQ-API-ADD-CART`<br>Boundary: N/A | 1. Send `POST /api/cart` with valid payload and invalid token.<br>2. Observe response. | Request is rejected. Cart item is not added as an authenticated user's cart item. | Not Run | Not Run | N/A |
| TC-FR07-DT-041 | FR-07 | Domain | Verify add-to-cart from product detail page adds the selected product to cart. | User web is running. Product detail page `/product/1` is reachable. Cart is empty or current row count is known. | Product detail URL: `http://localhost:5173/product/1`<br>Domains: `FR07-PRODUCT-V05`, `FR07-PRODUCT-I07`, `FR07-BR-V05`, `FR07-BR-I05`<br>Requirement: `FR07-RQ-DETAIL-ADD-CART`<br>Boundary: N/A | 1. Open `http://localhost:5173/product/1`.<br>2. Click the add-to-cart action on the product detail page.<br>3. Open the cart page.<br>4. Observe whether product 1 was added. | Product 1 appears in the cart as a newly added row with correct product data. | Not Run | Not Run | N/A |

## Coverage Matrix

| Domain or Boundary Item | Covered By |
|---|---|
| `FR07-RQ-CART-LIST` | TC-FR07-DT-004, TC-FR07-DT-005, TC-FR07-DT-009 |
| `FR07-RQ-QUANTITY-ADJUST` | TC-FR07-DT-010 to TC-FR07-DT-013 |
| `FR07-RQ-MERGE-SAME-PRODUCT` | TC-FR07-DT-008, TC-FR07-DT-024 |
| `FR07-RQ-REMOVE-CONFIRM` | TC-FR07-DT-014 to TC-FR07-DT-017 |
| `FR07-RQ-CONTINUE-SHOPPING` | TC-FR07-DT-003, TC-FR07-DT-007 |
| `FR07-RQ-TOTAL-LABEL` | TC-FR07-DT-006 |
| `FR07-RQ-EMPTY-CART` | TC-FR07-DT-001, TC-FR07-DT-002, TC-FR07-DT-018 |
| `FR07-RQ-API-GET-CART` | TC-FR07-DT-019 to TC-FR07-DT-022 |
| `FR07-RQ-API-ADD-CART` | TC-FR07-DT-023 to TC-FR07-DT-040 |
| `FR07-RQ-DETAIL-ADD-CART` | TC-FR07-DT-041 |
| `FR07-CARTSTATE-V01` | TC-FR07-DT-001, TC-FR07-DT-002, TC-FR07-DT-018 |
| `FR07-CARTSTATE-V02` | TC-FR07-DT-004 |
| `FR07-CARTSTATE-V03` | TC-FR07-DT-009 |
| `FR07-CARTSTATE-V04` | TC-FR07-DT-016 |
| `FR07-CARTSTATE-V05` | TC-FR07-DT-015 |
| `FR07-CARTSTATE-I01` | TC-FR07-DT-001 |
| `FR07-CARTSTATE-I02` | TC-FR07-DT-002 |
| `FR07-CARTSTATE-I03`, `FR07-CARTSTATE-I04` | TC-FR07-DT-004 |
| `FR07-CARTSTATE-I05` | TC-FR07-DT-006 |
| `FR07-CARTSTATE-I06` | TC-FR07-DT-003, TC-FR07-DT-007 |
| `FR07-PRODUCT-V01`, `FR07-PRODUCT-V04` | TC-FR07-DT-005, TC-FR07-DT-023 |
| `FR07-PRODUCT-V02` | TC-FR07-DT-009 |
| `FR07-PRODUCT-V03`, `FR07-PRODUCT-I01` | TC-FR07-DT-008, TC-FR07-DT-024 |
| `FR07-PRODUCT-V05`, `FR07-PRODUCT-I07` | TC-FR07-DT-041 |
| `FR07-PRODUCT-I02` | TC-FR07-DT-025 |
| `FR07-PRODUCT-I03` | TC-FR07-DT-026 |
| `FR07-PRODUCT-I04` | TC-FR07-DT-027 |
| `FR07-PRODUCT-I05` | TC-FR07-DT-028, TC-FR07-DT-029 |
| `FR07-PRODUCT-I06` | TC-FR07-DT-030 |
| `FR07-PRICE-V01`, `FR07-PRICE-V02`, `FR07-PRICE-V03` | TC-FR07-DT-005, TC-FR07-DT-023 |
| `FR07-PRICE-I01` | TC-FR07-DT-031 |
| `FR07-PRICE-I02` | TC-FR07-DT-032 |
| `FR07-PRICE-I03` | TC-FR07-DT-033 |
| `FR07-PRICE-I04`, `FR07-PRICE-I05` | TC-FR07-DT-005 |
| `FR07-QTY-V01`, `FR07-QTY-V02` | TC-FR07-DT-005, TC-FR07-DT-023 |
| `FR07-QTY-V03`, `FR07-QTY-I06` | TC-FR07-DT-011 |
| `FR07-QTY-V04`, `FR07-QTY-I07` | TC-FR07-DT-012, TC-FR07-DT-013 |
| `FR07-QTY-V05` | TC-FR07-DT-008, TC-FR07-DT-024 |
| `FR07-QTY-I01` | TC-FR07-DT-010 |
| `FR07-QTY-I02` | TC-FR07-DT-034 |
| `FR07-QTY-I03` | TC-FR07-DT-013, TC-FR07-DT-035, TC-FR07-DT-036 |
| `FR07-QTY-I04` | TC-FR07-DT-037 |
| `FR07-QTY-I05` | TC-FR07-DT-038 |
| `FR07-REMOVE-V01`, `FR07-REMOVE-I01` | TC-FR07-DT-014 |
| `FR07-REMOVE-V02`, `FR07-REMOVE-I03` | TC-FR07-DT-016 |
| `FR07-REMOVE-V03`, `FR07-REMOVE-I02` | TC-FR07-DT-015 |
| `FR07-REMOVE-I04` | TC-FR07-DT-017 |
| `FR07-REMOVE-I05` | TC-FR07-DT-018 |
| `FR07-CONTINUE-V01`, `FR07-CONTINUE-I01` | TC-FR07-DT-003 |
| `FR07-CONTINUE-V02`, `FR07-CONTINUE-I02` | TC-FR07-DT-007 |
| `FR07-CONTINUE-V03`, `FR07-CONTINUE-I03` | TC-FR07-DT-003, TC-FR07-DT-007 |
| `FR07-CONTINUE-I04` | TC-FR07-DT-007 |
| `FR07-AUTH-V01` | TC-FR07-DT-019, TC-FR07-DT-023 |
| `FR07-AUTH-I01` | TC-FR07-DT-020, TC-FR07-DT-039 |
| `FR07-AUTH-I02` | TC-FR07-DT-021, TC-FR07-DT-040 |
| `FR07-AUTH-I03` | TC-FR07-DT-022 |
| `FR07-BR-V01`, `FR07-BR-V02` | TC-FR07-DT-005, TC-FR07-DT-009 |
| `FR07-BR-V03`, `FR07-BR-I01` | TC-FR07-DT-008, TC-FR07-DT-024 |
| `FR07-BR-V04`, `FR07-BR-I03` | TC-FR07-DT-014, TC-FR07-DT-016 |
| `FR07-BR-I02` | TC-FR07-DT-005 |
| `FR07-BR-I04` | TC-FR07-DT-020 to TC-FR07-DT-022, TC-FR07-DT-039, TC-FR07-DT-040 |
| `FR07-BR-V05`, `FR07-BR-I05` | TC-FR07-DT-041 |
| BVA ordered boundaries | N/A. No approved FR-07 ordered minimum and maximum boundary exists. |

## Design Notes

| Note | Detail |
|---|---|
| Execution state | These test cases are not executed. No actual results are recorded. |
| Bug trace | Bug ID is `N/A` for every test case because no execution has occurred. |
| Template preservation | `skills/templates/Test Cases Template.xls` is referenced but not modified. |
| API robustness assumptions | Invalid API payload cases use ASSUMPTION expected results because the API specification gives the expected body shape but does not define exact validation messages. |
| BVA | No BVA test cases are generated because no approved boundary values exist for FR-07. |
