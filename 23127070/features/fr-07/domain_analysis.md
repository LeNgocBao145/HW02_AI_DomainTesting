# [FR-07]

Source: `features/fr-07/spec.md`

Scope: shopping cart only.

Out of scope: checkout form, order placement, coupons, payment, product detail behavior except adding products to cart, and mobile cart behavior.

Traceability convention:

- `FR07-RQ-*`: explicit requirement from the approved specification.
- `FR07-ASM-*`: assumption from the approved specification, not an explicit validation rule.
- `FR07-BR-*`: cross-input business rule.

No boundary values and no test cases are generated in this document.

---

## Input: Cart State

### Valid Domains

| ID | Description |
|---|---|
| FR07-CARTSTATE-V01 | Empty cart state is detected and displayed. Trace: `FR07-RQ-EMPTY-CART`. |
| FR07-CARTSTATE-V02 | Non-empty cart state is detected and displayed as a cart table. Trace: `FR07-RQ-CART-LIST`. |
| FR07-CARTSTATE-V03 | Cart state with multiple distinct products displays one row per distinct product. Trace: `FR07-RQ-CART-LIST`. |
| FR07-CARTSTATE-V04 | Cart state after confirmed removal updates rows and total. Trace: `FR07-RQ-REMOVE-CONFIRM`; `FR07-ASM-TOTAL-CALCULATION`. |
| FR07-CARTSTATE-V05 | Cart state after canceled removal remains unchanged. Trace: `FR07-RQ-REMOVE-CONFIRM`; `FR07-ASM-CANCEL-KEEPS-CART`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR07-CARTSTATE-I01 | Empty cart state does not show a clear empty-cart message. Trace: `FR07-RQ-EMPTY-CART`. |
| FR07-CARTSTATE-I02 | Empty cart state does not show an illustration. Trace: `FR07-RQ-EMPTY-CART`. |
| FR07-CARTSTATE-I03 | Non-empty cart does not display a cart table or product rows. Trace: `FR07-RQ-CART-LIST`. |
| FR07-CARTSTATE-I04 | Cart table is missing one or more required columns: `Sản phẩm`, `Đơn giá`, `Số lượng`, `Thành tiền`, `Thao tác`. Trace: `FR07-RQ-CART-LIST`. |
| FR07-CARTSTATE-I05 | Cart total label is not exactly `Tổng cộng`. Trace: `FR07-RQ-TOTAL-LABEL`. |
| FR07-CARTSTATE-I06 | Continue-shopping action is missing from the cart page. Trace: `FR07-RQ-CONTINUE-SHOPPING`. |

### Rationale

- The approved spec defines two cart display states: empty and non-empty.
- Empty-cart message and illustration are separate domains because a UI can satisfy one while missing the other.
- Required cart columns are a display domain because FR-07 explicitly names each required column.
- Total label is a separate domain because the approved spec explicitly rejects `Tổng tạm tính`.
- Cart state after removal matters because remove confirmation affects whether the state changes.

---

## Input: Product Added to Cart

### Valid Domains

| ID | Description |
|---|---|
| FR07-PRODUCT-V01 | Existing product is added to an empty cart and creates one cart row. Trace: `FR07-RQ-API-ADD-CART`; `FR07-RQ-CART-LIST`. |
| FR07-PRODUCT-V02 | Existing product different from current cart products is added and creates a new distinct product row. Trace: `FR07-RQ-CART-LIST`. |
| FR07-PRODUCT-V03 | Existing product already in the cart is added again and increases the existing row quantity. Trace: `FR07-RQ-MERGE-SAME-PRODUCT`. |
| FR07-PRODUCT-V04 | Product display data includes name and unit price for the cart row. Trace: `FR07-RQ-CART-LIST`; `FR07-RQ-API-ADD-CART`. |
| FR07-PRODUCT-V05 | Existing product is added from the product detail page and appears in the cart. Trace: `FR07-RQ-DETAIL-ADD-CART`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR07-PRODUCT-I01 | Same product added again creates a duplicate row instead of increasing the existing row quantity. Trace: `FR07-RQ-MERGE-SAME-PRODUCT`. |
| FR07-PRODUCT-I02 | Product identifier is missing, null, or omitted in an API add-cart request. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION for invalid payload behavior. |
| FR07-PRODUCT-I03 | Product identifier has an unexpected type, such as string where numeric ID is expected, boolean, array, or object. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION because the API example uses numeric `id`. |
| FR07-PRODUCT-I04 | Product identifier does not reference a valid product. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION because product existence validation is not explicitly specified. |
| FR07-PRODUCT-I05 | Product name is missing, null, empty, or whitespace-only in an API add-cart request. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION because the cart row needs a displayable product name. |
| FR07-PRODUCT-I06 | Product name has an unexpected non-string type. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION because product name is display text. |
| FR07-PRODUCT-I07 | Product detail add-to-cart action does not add the selected product to the cart. Trace: `FR07-RQ-DETAIL-ADD-CART`. |

### Rationale

- FR-07 explicitly states that adding the same product must increase quantity and not create a new row.
- Product detail add-to-cart is included because FR-07 owns cart entry behavior when a selected product is added.
- Distinct products and repeated products are separate valid domains because they have different expected cart-row behavior.
- API payload domains are included because the approved spec references `POST /api/cart` with product fields.
- Missing, null, empty, whitespace, and unexpected-type values are robustness domains for non-UI submissions.

---

## Input: Unit Price

### Valid Domains

| ID | Description |
|---|---|
| FR07-PRICE-V01 | Unit price is numeric and displayed in the cart row. Trace: `FR07-RQ-CART-LIST`; `FR07-RQ-API-ADD-CART`. |
| FR07-PRICE-V02 | Unit price participates in line-total calculation. Trace: `FR07-ASM-LINE-TOTAL-CALCULATION`. |
| FR07-PRICE-V03 | Unit price participates in cart-total calculation. Trace: `FR07-ASM-TOTAL-CALCULATION`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR07-PRICE-I01 | Unit price is missing, null, or omitted in an API add-cart request. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION for invalid payload behavior. |
| FR07-PRICE-I02 | Unit price is non-numeric or has an unexpected type, such as string text, boolean, array, or object. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION because the API example uses numeric `price`. |
| FR07-PRICE-I03 | Unit price is negative. Trace: `FR07-ASM-TOTAL-CALCULATION`; ASSUMPTION because negative prices would produce invalid totals. |
| FR07-PRICE-I04 | Displayed line total does not equal unit price multiplied by quantity. Trace: `FR07-ASM-LINE-TOTAL-CALCULATION`. |
| FR07-PRICE-I05 | Displayed cart total does not equal the sum of line totals. Trace: `FR07-ASM-TOTAL-CALCULATION`. |

### Rationale

- FR-07 requires a unit price column and a line total column.
- Calculation behavior is an assumption because the requirement names totals but does not spell out the formula.
- Numeric type and negative price are included as API robustness classes.
- No explicit price minimum, maximum, decimal precision, or currency formatting rule is approved.

---

## Input: Quantity

### Valid Domains

| ID | Description |
|---|---|
| FR07-QTY-V01 | Quantity is displayed for each cart row. Trace: `FR07-RQ-CART-LIST`. |
| FR07-QTY-V02 | Quantity is a positive integer while an item remains in the cart. Trace: `FR07-ASM-QTY-POSITIVE`. |
| FR07-QTY-V03 | `+` control increases item quantity and updates line/cart totals. Trace: `FR07-RQ-QUANTITY-ADJUST`; `FR07-ASM-TOTAL-CALCULATION`. |
| FR07-QTY-V04 | `-` control decreases item quantity and updates line/cart totals without creating invalid quantity. Trace: `FR07-RQ-QUANTITY-ADJUST`; `FR07-ASM-QTY-POSITIVE`. |
| FR07-QTY-V05 | Adding the same product increases the existing row quantity. Trace: `FR07-RQ-MERGE-SAME-PRODUCT`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR07-QTY-I01 | Quantity controls `+` and `-` are missing from the `Số lượng` column. Trace: `FR07-RQ-QUANTITY-ADJUST`. |
| FR07-QTY-I02 | Quantity is missing, null, or omitted in an API add-cart request. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION for invalid payload behavior. |
| FR07-QTY-I03 | Quantity is zero or negative while an item remains in the cart. Trace: `FR07-ASM-QTY-POSITIVE`. |
| FR07-QTY-I04 | Quantity is non-integer, such as decimal. Trace: `FR07-ASM-QTY-POSITIVE`; ASSUMPTION because quantity is a count. |
| FR07-QTY-I05 | Quantity is non-numeric or has an unexpected type, such as text, boolean, array, or object. Trace: `FR07-RQ-API-ADD-CART`; ASSUMPTION because the API example uses numeric `quantity`. |
| FR07-QTY-I06 | `+` control does not increase quantity or totals. Trace: `FR07-RQ-QUANTITY-ADJUST`. |
| FR07-QTY-I07 | `-` control creates invalid quantity or incorrect totals. Trace: `FR07-RQ-QUANTITY-ADJUST`; `FR07-ASM-QTY-POSITIVE`. |

### Rationale

- Quantity is an ordered count-like input, but the approved spec does not define exact minimum, maximum, or stock limits.
- The `+` and `-` controls are explicit FR-07 requirements.
- Same-product add behavior is tied to quantity because the expected result is an increased quantity on the existing row.
- Zero, negative, decimal, and unexpected types are assumptions for API or manipulated cart state.
- No approved maximum quantity or stock boundary exists.

---

## Input: Remove Confirmation Choice

### Valid Domains

| ID | Description |
|---|---|
| FR07-REMOVE-V01 | User selects remove and system shows confirmation dialog before deletion. Trace: `FR07-RQ-REMOVE-CONFIRM`. |
| FR07-REMOVE-V02 | User confirms removal and the selected item is removed. Trace: `FR07-RQ-REMOVE-CONFIRM`. |
| FR07-REMOVE-V03 | User cancels removal and the selected item remains unchanged. Trace: `FR07-RQ-REMOVE-CONFIRM`; `FR07-ASM-CANCEL-KEEPS-CART`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR07-REMOVE-I01 | Product is removed immediately without confirmation dialog. Trace: `FR07-RQ-REMOVE-CONFIRM`. |
| FR07-REMOVE-I02 | Canceled removal still removes or changes the selected item. Trace: `FR07-RQ-REMOVE-CONFIRM`; `FR07-ASM-CANCEL-KEEPS-CART`. |
| FR07-REMOVE-I03 | Confirmed removal does not remove the selected item. Trace: `FR07-RQ-REMOVE-CONFIRM`. |
| FR07-REMOVE-I04 | Remove action affects a different cart row than the selected row. Trace: `FR07-RQ-REMOVE-CONFIRM`; ASSUMPTION because item-specific action should apply to its own row. |
| FR07-REMOVE-I05 | Remove action is available when no cart item exists. Trace: `FR07-RQ-CART-LIST`; ASSUMPTION because empty cart has no removable rows. |

### Rationale

- Confirmation is an explicit requirement, so dialog presence, confirm behavior, and cancel behavior are separate domains.
- Removing the wrong row is separated because repeated or multiple cart rows can expose index or identity mistakes.
- Empty cart remove action is a state/domain consistency class.

---

## Input: Continue-Shopping Action

### Valid Domains

| ID | Description |
|---|---|
| FR07-CONTINUE-V01 | Empty cart shows `Tiếp tục mua sắm` action. Trace: `FR07-RQ-CONTINUE-SHOPPING`. |
| FR07-CONTINUE-V02 | Filled cart shows continue-shopping action. Trace: `FR07-RQ-CONTINUE-SHOPPING`. |
| FR07-CONTINUE-V03 | Continue-shopping action returns the user to the home page. Trace: `FR07-RQ-CONTINUE-SHOPPING`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR07-CONTINUE-I01 | Continue-shopping action is missing from empty cart. Trace: `FR07-RQ-CONTINUE-SHOPPING`. |
| FR07-CONTINUE-I02 | Continue-shopping action is missing from filled cart. Trace: `FR07-RQ-CONTINUE-SHOPPING`. |
| FR07-CONTINUE-I03 | Continue-shopping action does not return the user to the home page. Trace: `FR07-RQ-CONTINUE-SHOPPING`. |
| FR07-CONTINUE-I04 | Continue-shopping action changes cart contents unexpectedly. Trace: `FR07-RQ-CONTINUE-SHOPPING`; ASSUMPTION because navigation should not mutate cart state. |

### Rationale

- Continue-shopping is explicitly required.
- Empty and filled cart states are separated because the UI can implement the action in one state but not the other.
- Navigation and state preservation are separated because a correct link target and stable cart state are different outcomes.

---

## Input: Auth Token

### Valid Domains

| ID | Description |
|---|---|
| FR07-AUTH-V01 | API request contains a valid `Authorization: Bearer <token>` header. Trace: `FR07-RQ-API-GET-CART`; `FR07-RQ-API-ADD-CART`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR07-AUTH-I01 | API request omits the authorization header. Trace: `FR07-RQ-API-GET-CART`; `FR07-RQ-API-ADD-CART`. |
| FR07-AUTH-I02 | API request uses a malformed, tampered, or invalid bearer token. Trace: `FR07-RQ-API-GET-CART`; `FR07-RQ-API-ADD-CART`. |
| FR07-AUTH-I03 | API request uses an unexpected non-token value. Trace: `FR07-RQ-API-GET-CART`; `FR07-RQ-API-ADD-CART`; ASSUMPTION because token representation is not fully specified. |

### Rationale

- The API specification explicitly requires `Authorization: Bearer <token>` for cart and order endpoints.
- Missing and invalid token values can be handled differently, so they are separate domains.
- Token expiration behavior is not specified and is not separated from invalid token behavior.

---

## Cross-Input Business-Rule Domains

| ID | Description |
|---|---|
| FR07-BR-V01 | For each cart row, `Thành tiền` equals unit price multiplied by quantity. ASSUMPTION from cart total display requirements. |
| FR07-BR-V02 | Cart total equals the sum of all row totals. ASSUMPTION from cart total display requirements. |
| FR07-BR-V03 | Adding an existing cart product updates quantity on the existing row, not row count. Trace: `FR07-RQ-MERGE-SAME-PRODUCT`. |
| FR07-BR-V04 | Confirmed remove updates row count and total consistently. Trace: `FR07-RQ-REMOVE-CONFIRM`. |
| FR07-BR-V05 | Product detail add-to-cart creates a cart row for the selected product. Trace: `FR07-RQ-DETAIL-ADD-CART`; `FR07-RQ-CART-LIST`. |
| FR07-BR-I01 | Same product creates duplicate rows. Trace: `FR07-RQ-MERGE-SAME-PRODUCT`. |
| FR07-BR-I02 | Row total or cart total is inconsistent with item price and quantity. Trace: `FR07-ASM-TOTAL-CALCULATION`. |
| FR07-BR-I03 | Remove confirmation is bypassed. Trace: `FR07-RQ-REMOVE-CONFIRM`. |
| FR07-BR-I04 | Cart API accepts invalid or unauthenticated cart request as valid. Trace: `FR07-RQ-API-GET-CART`; `FR07-RQ-API-ADD-CART`. |
| FR07-BR-I05 | Product detail add-to-cart leaves the cart unchanged. Trace: `FR07-RQ-DETAIL-ADD-CART`. |

## Domain Coverage Notes

- Explicit FR-07 UI requirements are covered: cart table, required columns, quantity adjustment controls, same-product merge, remove confirmation, continue-shopping, total label, and empty-cart state.
- Hidden/API cart payload fields are included because the approved spec references `GET /api/cart` and `POST /api/cart`.
- Empty, null, whitespace-only, and unexpected-type domains are applicable to API or manipulated state, not necessarily reachable through the visible cart UI.
- Quantity has count-like behavior, but no approved maximum, stock limit, or exact lower-bound behavior is defined.
- Checkout is excluded even though the filled-cart screenshot shows a checkout button.
