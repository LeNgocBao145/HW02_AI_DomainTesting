# FR-21: Product Detail View - Mobile

## Feature Overview

FR-21 covers the mobile product detail screen in the EShop React Native / Expo app.

Primary requirement source:

- `../../../eshop-sut/README.md`, section `FR-06: Xem chi tiết sản phẩm`.

Supporting sources:

- `feature-ui/ui-mobile-product-details.png`
- `../../../eshop-sut/README.md`, mobile app baseline requirements
- `../../../eshop-sut/README.md`, section `FR-21: Tiêu chuẩn Giao diện Chung`
- `../../../eshop-sut/README.md`, section `FR-24: Feedback & State Requirements`
- `../../../eshop-sut/api_specification.md`, section `3.2 Xem chi tiết một sản phẩm`
- `../../../eshop-sut/frontend-mobile/App.js`

Requirement mapping note:

- The deliverable folder is `features/fr-21`.
- The SUT functional requirement for product detail is `FR-06`.
- This artifact keeps the deliverable feature ID as `FR-21` and traces functional rules to SUT `FR-06`.

## Scope

Included:

- Mobile product detail screen.
- Opening a product detail screen from a product item.
- Loading product detail by product ID.
- Displaying product image, name, price, description, and category.
- Displaying price with `₫` and thousands separators.
- Quantity input on product detail.
- Quantity validation as positive integer with minimum `1`.
- Add-to-cart action from product detail.
- Visual feedback after add-to-cart, such as toast, alert, button state, or cart badge update.
- Not-found behavior for missing or invalid product detail data, where observable.

Excluded:

- Product list search behavior, except as navigation into product detail.
- Login, logout, registration, profile, checkout, and order history.
- Full cart page behavior after item already appears in the cart; this belongs to cart testing.
- Coupon behavior.
- Admin product management.
- Desktop web product detail behavior.
- General GUI standards outside the product detail screen.
- Accessibility/alt implementation details for React Native images unless directly observable in the mobile app.

## Requirement IDs

| ID | Requirement |
|---|---|
| FR21-RQ-MOBILE-FEATURE | Mobile app supports product viewing behavior. |
| FR21-RQ-DETAIL-API | API supports `GET /api/products/:id` for one product detail. |
| FR21-RQ-OPEN-DETAIL | User can open product detail from a product item. |
| FR21-RQ-LARGE-IMAGE | Product detail displays a large product image. |
| FR21-RQ-NAME | Product detail displays product name. |
| FR21-RQ-PRICE | Product detail displays product price. |
| FR21-RQ-DESCRIPTION | Product detail displays product description. |
| FR21-RQ-CATEGORY | Product detail displays product category. |
| FR21-RQ-CURRENCY | Money uses `₫` with thousands separators. |
| FR21-RQ-QUANTITY-INPUT | Product detail includes a `Số lượng` input. |
| FR21-RQ-QUANTITY-POSITIVE-INTEGER | Quantity accepts positive integers only. |
| FR21-RQ-QUANTITY-MIN-ONE | Minimum accepted quantity is `1`. |
| FR21-RQ-ADD-TO-CART | Product detail includes `Thêm vào giỏ hàng` action. |
| FR21-RQ-ADD-FEEDBACK | After add-to-cart, system displays visual feedback such as toast notification or badge update. |
| FR21-RQ-VIETNAMESE | Product detail UI uses Vietnamese text, except standard technical terms. |

## User Workflow

### Product Detail View

1. User opens the mobile app.
2. System loads product list.
3. User selects `Xem chi tiết` for a product.
4. System requests product detail for the selected product ID.
5. System displays the product detail screen.
6. System displays a large image, name, price, description, and category.
7. System displays quantity input with default quantity `1`.
8. User changes quantity if needed.
9. System accepts only positive integer quantity values with minimum `1`.
10. User taps `Thêm vào giỏ hàng`.
11. System adds the selected product and quantity to the cart.
12. System displays visual feedback that the action succeeded.

### Invalid Product Detail

1. User or system requests product detail for a missing or invalid product ID.
2. System handles the missing product gracefully.
3. System does not display an empty or broken detail page as if it were a valid product.

## Inputs

| Input | Type | Required | Validation Rule | Source |
|---|---|---|---|---|
| Product ID | Hidden/system/API value | Required | Must identify an existing product for a valid detail view. Exact numeric range is not specified. | `api_specification.md`, `App.js` |
| Product detail data | API/system data | Required | Must provide image, name, price, description, and category for display. | `README.md` FR-06 |
| Product image URL | System data | Required | Used to render large image. Exact URL format validation is not specified. | `README.md` FR-06, screenshot |
| Product name | System data | Required | Displayed as product detail title. No length or character rule is specified. | `README.md` FR-06, screenshot |
| Product price | Numeric/system value | Required | Displayed with `₫` and thousands separators. | `README.md` FR-06, FR-21 GUI |
| Product description | System data | Required | Displayed on product detail page. No length rule is specified. | `README.md` FR-06, screenshot |
| Product category | System data | Required | Displayed on product detail page. Exact category-name format is not specified. | `README.md` FR-06 |
| Quantity | Text/numeric input | Required | Must be a positive integer; minimum value is `1`. No maximum value is specified. | `README.md` FR-06, screenshot |
| Add-to-cart action | Button/tap action | Required | Adds selected product with selected quantity and shows visual feedback. | `README.md` FR-06, FR-24, screenshot |

## Actions

| Action | Actor | Source | Scope |
|---|---|---|---|
| Open mobile app | User | `README.md` mobile app baseline requirements | Included as precondition |
| Select `Xem chi tiết` | User | `App.js`, product list UI | Included |
| Request `GET /api/products/:id` | Mobile app/API client | `api_specification.md` | Included |
| View product detail data | User/system | `README.md` FR-06 | Included |
| Edit quantity | User | `README.md` FR-06, screenshot | Included |
| Tap `Thêm vào giỏ hàng` | User | `README.md` FR-06, screenshot | Included |
| Observe add feedback | User/system | `README.md` FR-06, FR-24 | Included |
| Open cart after add | User | `App.js` | Included only to verify product detail add effect |

## Outputs

| Output | Source |
|---|---|
| Mobile product detail screen is displayed. | `ui-mobile-product-details.png` |
| Large product image is visible. | `README.md` FR-06, screenshot |
| Product name is visible. | `README.md` FR-06, screenshot |
| Product price is visible with `₫`. | `README.md` FR-06, FR-21 GUI, screenshot |
| Product description is visible. | `README.md` FR-06, screenshot |
| Product category is visible. | `README.md` FR-06 |
| Quantity input is visible and defaults to `1`. | `README.md` FR-06, screenshot |
| Invalid quantity is rejected or prevented. | `README.md` FR-06 |
| Add-to-cart action is visible. | `README.md` FR-06, screenshot |
| Visual feedback is shown after add-to-cart. | `README.md` FR-06, FR-24 |
| Cart receives the selected product and quantity. | ASSUMPTION from add-to-cart purpose |
| Missing product detail is handled gracefully. | ASSUMPTION from valid-detail workflow |

## Validation Rules

Explicit validation rules:

- Product detail must show image, name, price, description, and category.
- Quantity input must accept positive integers only.
- Quantity minimum is `1`.
- Add-to-cart must show visual feedback after the user taps it.
- Money display must use `₫` with thousands separators.
- UI language must be Vietnamese for product detail labels and actions.

Rules not specified:

- Quantity maximum value.
- Quantity decimal precision behavior beyond positive integer rejection.
- Quantity error message text.
- Product ID numeric range.
- Product image URL format validation.
- Product name, description, or category length limits.
- Behavior for duplicate add-to-cart from product detail beyond the cart receiving the product.
- Exact feedback type after add-to-cart.

## Explicit Requirements

- SUT FR-06: Product detail displays image, name, price, description, and category.
- SUT FR-06: Product detail has `Số lượng` input.
- SUT FR-06: Quantity accepts positive integers only.
- SUT FR-06: Minimum quantity is `1`.
- SUT FR-06: Product detail has `Thêm vào giỏ hàng`.
- SUT FR-06 and FR-24: Add-to-cart shows visual feedback, such as toast notification or badge update.
- SUT FR-21 GUI: Money uses `₫` with thousands separators.
- SUT FR-21 GUI: UI language is Vietnamese.
- API specification: `GET /api/products/:id` returns product detail.

## Assumptions

| ID | Assumption |
|---|---|
| FR21-ASM-FEATURE-MAPPING | Deliverable FR-21 maps to SUT FR-06 product detail because the supplied FR-21 screenshot is a mobile product detail screen. |
| FR21-ASM-CART-EFFECT | Add-to-cart from product detail should add the selected product and selected quantity to the cart. |
| FR21-ASM-GRACEFUL-NOT-FOUND | Missing or invalid product detail should show a clear not-found or error state instead of a broken/blank detail view. |
| FR21-ASM-FEEDBACK-TYPE-FLEXIBLE | Any observable visual feedback is acceptable when the spec does not require a specific toast, alert, or badge. |
| FR21-ASM-MOBILE-RUNTIME | Manual UI execution requires a working Expo mobile runtime, emulator, or equivalent mobile preview. |
