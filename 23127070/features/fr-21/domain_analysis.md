# [FR-21]

Source: `features/fr-21/spec.md`

Scope: mobile product detail view only.

Out of scope: product search, login/logout, checkout, coupon behavior, admin product management, desktop web product detail, and general GUI standards outside product detail.

Traceability convention:

- `FR21-RQ-*`: explicit requirement from the approved specification.
- `FR21-ASM-*`: assumption from the approved specification.
- `FR21-BR-*`: cross-input business rule.

No boundary values and no test cases are generated in this document.

---

## Input: Product Detail Target

### Valid Domains

| ID | Description |
|---|---|
| FR21-PRODUCT-V01 | Existing product is selected from the mobile product list and opens product detail. Trace: `FR21-RQ-OPEN-DETAIL`; `FR21-RQ-MOBILE-FEATURE`. |
| FR21-PRODUCT-V02 | `GET /api/products/:id` receives an existing product ID and returns product detail data. Trace: `FR21-RQ-DETAIL-API`. |
| FR21-PRODUCT-V03 | Existing product with numeric API price is displayed in product detail. Trace: `FR21-RQ-PRICE`; `FR21-RQ-CURRENCY`. |
| FR21-PRODUCT-V04 | Existing product with numeric-string API price is displayed as money. Trace: `FR21-RQ-PRICE`; `FR21-RQ-CURRENCY`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR21-PRODUCT-I01 | Product ID is missing or omitted from an API detail request. Trace: `FR21-RQ-DETAIL-API`; `FR21-ASM-GRACEFUL-NOT-FOUND`. |
| FR21-PRODUCT-I02 | Product ID is empty or `null` equivalent. Trace: `FR21-RQ-DETAIL-API`; `FR21-ASM-GRACEFUL-NOT-FOUND`. |
| FR21-PRODUCT-I03 | Product ID does not reference an existing product. Trace: `FR21-RQ-DETAIL-API`; `FR21-ASM-GRACEFUL-NOT-FOUND`. |
| FR21-PRODUCT-I04 | Product ID has malformed format, such as `abc`. Trace: `FR21-RQ-DETAIL-API`; `FR21-ASM-GRACEFUL-NOT-FOUND`. |
| FR21-PRODUCT-I05 | Product ID has an unexpected type, such as boolean, array, or object passed through a request editor. Trace: `FR21-RQ-DETAIL-API`; ASSUMPTION for API robustness. |
| FR21-PRODUCT-I06 | Product detail fetch fails or returns non-product data, and mobile app shows a broken detail state. Trace: `FR21-ASM-GRACEFUL-NOT-FOUND`. |

### Rationale

- Product detail is selected by product identity.
- Existing products are valid targets; missing, empty, nonexistent, malformed, and unexpected-type IDs are invalid targets.
- Numeric and numeric-string prices are separate valid domains because the visible backend can return even product prices as strings.
- Not-found behavior is included as an assumption because the API spec does not define the exact error response.

---

## Input: Product Detail Data and Display

### Valid Domains

| ID | Description |
|---|---|
| FR21-DISPLAY-V01 | Large product image is visible. Trace: `FR21-RQ-LARGE-IMAGE`. |
| FR21-DISPLAY-V02 | Product name is visible. Trace: `FR21-RQ-NAME`. |
| FR21-DISPLAY-V03 | Product price is visible. Trace: `FR21-RQ-PRICE`. |
| FR21-DISPLAY-V04 | Product description is visible. Trace: `FR21-RQ-DESCRIPTION`. |
| FR21-DISPLAY-V05 | Product category is visible. Trace: `FR21-RQ-CATEGORY`. |
| FR21-DISPLAY-V06 | Price is displayed with `₫` and thousands separators. Trace: `FR21-RQ-CURRENCY`. |
| FR21-DISPLAY-V07 | Product detail labels and actions use Vietnamese text. Trace: `FR21-RQ-VIETNAMESE`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR21-DISPLAY-I01 | Large product image is missing, broken, too small to be considered the detail image, or not visible. Trace: `FR21-RQ-LARGE-IMAGE`. |
| FR21-DISPLAY-I02 | Product name is missing or not visible. Trace: `FR21-RQ-NAME`. |
| FR21-DISPLAY-I03 | Product price is missing or not visible. Trace: `FR21-RQ-PRICE`. |
| FR21-DISPLAY-I04 | Product description is missing or not visible. Trace: `FR21-RQ-DESCRIPTION`. |
| FR21-DISPLAY-I05 | Product category is missing or not visible. Trace: `FR21-RQ-CATEGORY`. |
| FR21-DISPLAY-I06 | Price is displayed without `₫`, without thousands separators, or with inconsistent money formatting. Trace: `FR21-RQ-CURRENCY`. |
| FR21-DISPLAY-I07 | Product detail UI uses non-Vietnamese labels where Vietnamese is required. Trace: `FR21-RQ-VIETNAMESE`. |
| FR21-DISPLAY-I08 | Missing product data is displayed as an empty valid detail page instead of a clear not-found/error state. Trace: `FR21-ASM-GRACEFUL-NOT-FOUND`. |

### Rationale

- SUT FR-06 explicitly names all product detail display fields.
- Category is separated because it is required by FR-06 but is not visible in the supplied screenshot.
- Currency and language are relevant common GUI requirements for the product detail screen.
- Missing fields must be tested independently because a screen can satisfy some visible fields while omitting another.

---

## Input: Quantity

### Valid Domains

| ID | Description |
|---|---|
| FR21-QTY-V01 | Default quantity is `1`. Trace: `FR21-RQ-QUANTITY-INPUT`; `FR21-RQ-QUANTITY-MIN-ONE`. |
| FR21-QTY-V02 | Quantity value is positive integer `1`. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`; `FR21-RQ-QUANTITY-MIN-ONE`. |
| FR21-QTY-V03 | Quantity value is positive integer greater than `1`, such as `2`. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`. |
| FR21-QTY-V04 | Quantity value is a very large positive integer. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`; no approved maximum exists. |

### Invalid Domains

| ID | Description |
|---|---|
| FR21-QTY-I01 | Quantity is empty. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`; `FR21-RQ-QUANTITY-MIN-ONE`. |
| FR21-QTY-I02 | Quantity is whitespace-only. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`. |
| FR21-QTY-I03 | Quantity is `0`, below the minimum. Trace: `FR21-RQ-QUANTITY-MIN-ONE`. |
| FR21-QTY-I04 | Quantity is negative, such as `-1`. Trace: `FR21-RQ-QUANTITY-MIN-ONE`. |
| FR21-QTY-I05 | Quantity is decimal, such as `1.5`. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`. |
| FR21-QTY-I06 | Quantity is non-numeric text, such as `abc`. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`. |
| FR21-QTY-I07 | Quantity is `null`, omitted, or unavailable through a request editor/state manipulation. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`. |
| FR21-QTY-I08 | Quantity has an unexpected type, such as boolean, array, or object through state/request manipulation. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`. |

### Rationale

- FR-06 explicitly defines positive integer and minimum `1`.
- Empty, whitespace, zero, negative, decimal, non-numeric, null/missing, and unexpected type values can fail differently.
- Very large positive integer is valid by the approved spec because no maximum is defined; it remains a robustness domain, not BVA.

---

## Input: Add-to-Cart Action and Feedback

### Valid Domains

| ID | Description |
|---|---|
| FR21-ADD-V01 | Product detail add-to-cart action is visible. Trace: `FR21-RQ-ADD-TO-CART`. |
| FR21-ADD-V02 | Tapping add-to-cart with valid product and quantity adds the selected product to the cart. Trace: `FR21-RQ-ADD-TO-CART`; `FR21-ASM-CART-EFFECT`. |
| FR21-ADD-V03 | Tapping add-to-cart with quantity greater than `1` adds the selected quantity. Trace: `FR21-RQ-ADD-TO-CART`; `FR21-QTY-V03`. |
| FR21-ADD-V04 | System displays visual feedback after add-to-cart. Trace: `FR21-RQ-ADD-FEEDBACK`; `FR21-ASM-FEEDBACK-TYPE-FLEXIBLE`. |
| FR21-ADD-V05 | Product detail add-to-cart does not navigate away unexpectedly before feedback is visible. Trace: `FR21-RQ-ADD-FEEDBACK`; ASSUMPTION for observable feedback. |

### Invalid Domains

| ID | Description |
|---|---|
| FR21-ADD-I01 | Add-to-cart action is missing or disabled for a valid product. Trace: `FR21-RQ-ADD-TO-CART`. |
| FR21-ADD-I02 | Add-to-cart does not add the selected product to the cart. Trace: `FR21-RQ-ADD-TO-CART`; `FR21-ASM-CART-EFFECT`. |
| FR21-ADD-I03 | Add-to-cart adds the wrong product. Trace: `FR21-RQ-ADD-TO-CART`; `FR21-ASM-CART-EFFECT`. |
| FR21-ADD-I04 | Add-to-cart adds the wrong quantity. Trace: `FR21-RQ-ADD-TO-CART`; `FR21-RQ-QUANTITY-POSITIVE-INTEGER`. |
| FR21-ADD-I05 | Add-to-cart accepts invalid quantity and adds item instead of rejecting/preventing it. Trace: `FR21-RQ-QUANTITY-POSITIVE-INTEGER`; `FR21-RQ-QUANTITY-MIN-ONE`. |
| FR21-ADD-I06 | Add-to-cart succeeds but no visual feedback is displayed. Trace: `FR21-RQ-ADD-FEEDBACK`. |
| FR21-ADD-I07 | Visual feedback is misleading, such as success shown when no item was added. Trace: `FR21-RQ-ADD-FEEDBACK`; `FR21-ASM-CART-EFFECT`. |

### Rationale

- FR-06 requires the add-to-cart button and visual feedback after tapping it.
- Add effect and feedback are separate domains because feedback can appear even if the cart state is wrong.
- Invalid quantity must block the add action, not silently create or normalize an invalid cart item unless the specification explicitly allows normalization.

---

## Input: Cross-Input Business Rules

### Valid Domains

| ID | Description |
|---|---|
| FR21-BR-V01 | Existing product detail plus complete display data shows a valid detail screen. Trace: `FR21-PRODUCT-V01`; `FR21-DISPLAY-V01` to `FR21-DISPLAY-V07`. |
| FR21-BR-V02 | Existing product plus quantity `1` plus add-to-cart creates one cart entry and shows feedback. Trace: `FR21-QTY-V02`; `FR21-ADD-V02`; `FR21-ADD-V04`. |
| FR21-BR-V03 | Existing product plus quantity greater than `1` adds that quantity to cart and shows feedback. Trace: `FR21-QTY-V03`; `FR21-ADD-V03`; `FR21-ADD-V04`. |
| FR21-BR-V04 | Missing or invalid product detail target shows a clear not-found or error state without allowing valid add-to-cart. Trace: `FR21-ASM-GRACEFUL-NOT-FOUND`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR21-BR-I01 | Detail screen omits one required product detail field while other fields render. Trace: `FR21-DISPLAY-I01` to `FR21-DISPLAY-I05`. |
| FR21-BR-I02 | Quantity violates positive-integer/minimum rule and add-to-cart still adds the item. Trace: `FR21-QTY-I01` to `FR21-QTY-I08`; `FR21-ADD-I05`. |
| FR21-BR-I03 | Product detail add-to-cart shows success feedback but cart does not contain the selected product. Trace: `FR21-ADD-I02`; `FR21-ADD-I07`. |
| FR21-BR-I04 | Product detail add-to-cart shows success feedback but cart contains wrong quantity. Trace: `FR21-ADD-I04`; `FR21-ADD-I07`. |
| FR21-BR-I05 | Invalid product detail target still exposes add-to-cart as if the product were valid. Trace: `FR21-ASM-GRACEFUL-NOT-FOUND`; `FR21-ADD-I01`. |

### Rationale

- Product detail correctness depends on product target, returned data, quantity, add action, and feedback working together.
- Invalid quantity and invalid product target are business-rule cases because behavior depends on both input value and workflow state.
- Feedback must be compared with actual cart effect to avoid false-positive success signals.

## Domain Coverage Notes

- Quantity has an explicit lower minimum of `1`, but no approved upper bound.
- Product detail display has required fields but no approved length, image-size, or URL-format limits.
- Add-to-cart feedback type is flexible because the requirement allows toast notification or badge update.
