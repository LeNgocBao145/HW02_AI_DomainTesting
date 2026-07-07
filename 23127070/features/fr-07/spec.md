# FR-07: Shopping Cart

## Feature Overview

FR-07 covers the shopping cart page and cart item behavior for the EShop user web interface.

Primary requirement source:

- `../../../eshop-sut/README.md`, section `FR-07: Giỏ hàng (Shopping Cart)`.

Supporting sources:

- `feature-ui/ui-empty-cart.png`
- `feature-ui/ui-filled-cart.png`
- `../../../eshop-sut/api_specification.md`, section `4. Giỏ hàng & Đơn hàng (Cart & Orders)`

## Scope

Included:

- Displaying an empty cart.
- Displaying a cart with product rows.
- Product row columns required by FR-07.
- Cart item quantity display and quantity adjustment controls.
- Adding a product from the product detail page into the cart.
- Adding the same product to the cart.
- Removing a product from the cart.
- Remove confirmation before deletion.
- Continue-shopping action back to the home page.
- Cart total label and total amount display.

Excluded:

- Checkout form and order placement; this belongs to FR-08.
- Coupon behavior.
- Payment behavior.
- Product detail content except where it is needed to add products to the cart.
- Login/logout behavior except where an authenticated user state is needed to access the same UI state shown in screenshots.
- Mobile cart behavior unless explicitly tested separately.

## Requirement IDs

| ID | Requirement |
|---|---|
| FR07-RQ-CART-LIST | Cart with items displays product rows with columns `Sản phẩm`, `Đơn giá`, `Số lượng`, `Thành tiền`, and `Thao tác`. |
| FR07-RQ-QUANTITY-ADJUST | The `Số lượng` column provides `+` and `-` controls to adjust quantity. |
| FR07-RQ-MERGE-SAME-PRODUCT | Adding the same product to the cart increases the existing row quantity instead of creating a new row. |
| FR07-RQ-DETAIL-ADD-CART | Adding a product from its product detail page adds that selected product to the cart. |
| FR07-RQ-REMOVE-CONFIRM | Removing a product requires a confirmation dialog before deletion. |
| FR07-RQ-CONTINUE-SHOPPING | Cart provides a `Tiếp tục mua sắm` action that returns the user to the home page. |
| FR07-RQ-TOTAL-LABEL | Cart total displays the exact label `Tổng cộng`, not `Tổng tạm tính`. |
| FR07-RQ-EMPTY-CART | Empty cart displays an illustration and a clear empty-cart message. |
| FR07-RQ-API-GET-CART | Cart API supports `GET /api/cart` with `Authorization: Bearer <token>`. |
| FR07-RQ-API-ADD-CART | Cart API supports `POST /api/cart` with product `id`, `name`, `price`, and `quantity`. |

## User Workflow

### Empty Cart

1. User opens the cart page.
2. System detects no cart items.
3. System displays an empty-cart state.
4. System displays a clear empty-cart message.
5. System displays an empty-cart illustration.
6. User selects `Tiếp tục mua sắm`.
7. System returns the user to the home page.

### Filled Cart

1. User adds a product to the cart.
2. User opens the cart page.
3. System displays product rows in the cart table.
4. System displays each item with product name, unit price, quantity, line total, and action controls.
5. User increases or decreases item quantity with `+` or `-`.
6. System updates quantity, line total, and cart total.
7. User adds the same product again.
8. System increases the existing row quantity instead of adding a duplicate row.
9. User selects the remove action for an item.
10. System displays a confirmation dialog.
11. If the user confirms, the system removes the item and updates totals.
12. If the user cancels, the system keeps the item unchanged.

### Product Detail Add To Cart

1. User opens a product detail page such as `/product/1`.
2. User selects the add-to-cart action.
3. System adds the selected product to the cart.
4. User opens the cart page.
5. System displays the newly added product row.

### API Cart Workflow

1. Authenticated client sends `GET /api/cart` with `Authorization: Bearer <token>`.
2. System returns the authenticated user's cart.
3. Authenticated client sends `POST /api/cart` with product `id`, `name`, `price`, and `quantity`.
4. System adds the product data to the cart according to FR-07 cart rules.

## Inputs

| Input | Type | Required | Validation Rule | Source |
|---|---|---|---|---|
| Cart state | Hidden/system state | Required | Empty cart and non-empty cart states must be handled. | `ui-empty-cart.png`, `ui-filled-cart.png` |
| Product ID | Hidden/system/API value | Required when adding item | Must identify the product being added. Exact format is not specified. | `api_specification.md` |
| Product name | Text/system value | Required for cart row display | Displayed in `Sản phẩm` column. No length or character rule is specified. | `README.md`, `ui-filled-cart.png`, `api_specification.md` |
| Unit price | Numeric/system value | Required for cart row display and total calculation | Displayed in `Đơn giá`; used to calculate `Thành tiền`. Currency formatting rules are not fully specified. | `README.md`, `ui-filled-cart.png`, `api_specification.md` |
| Quantity | Integer/system value | Required for cart row display and total calculation | Displayed in `Số lượng`; adjustable with `+` and `-`. Exact min/max limits are not specified. | `README.md`, `ui-filled-cart.png`, `api_specification.md` |
| Remove confirmation choice | Dialog choice | Required after remove action | User must confirm before deletion. Cancel keeps item unchanged. | `README.md` |
| Auth token | Header/system value | Required for cart API | `Authorization: Bearer <token>` is required for cart API endpoints. | `api_specification.md` |

## Actions

| Action | Actor | Source | Scope |
|---|---|---|---|
| Open cart page | User | `ui-empty-cart.png`, `ui-filled-cart.png` | Included |
| Add product to cart | User/system | `README.md`, `api_specification.md` | Included |
| Add product to cart from product detail page | User | `README.md`; product detail page route observed in SUT | Included |
| Add same product again | User/system | `README.md` | Included |
| Increase quantity with `+` | User | `README.md` | Included |
| Decrease quantity with `-` | User | `README.md` | Included |
| Select remove product action | User | `README.md`, `ui-filled-cart.png` | Included |
| Confirm remove | User | `README.md` | Included |
| Cancel remove | User | `README.md` | Included |
| Select `Tiếp tục mua sắm` | User | `README.md`, `ui-empty-cart.png` | Included |
| Select proceed to checkout | User | `ui-filled-cart.png` | Excluded; checkout belongs to FR-08 |

## Outputs

| Output | Source |
|---|---|
| Empty cart message is displayed. | `README.md`, `ui-empty-cart.png` |
| Empty cart illustration is displayed. | `README.md` |
| Continue-shopping action is displayed. | `README.md`, `ui-empty-cart.png` |
| Filled cart table is displayed. | `README.md`, `ui-filled-cart.png` |
| Required cart columns are displayed: `Sản phẩm`, `Đơn giá`, `Số lượng`, `Thành tiền`, `Thao tác`. | `README.md` |
| Cart item quantity can be adjusted by `+` and `-` controls. | `README.md` |
| Same product appears as one row with increased quantity. | `README.md` |
| Product added from the product detail page appears in the cart. | `README.md`; observed product detail add-cart workflow |
| Remove confirmation dialog appears before deleting item. | `README.md` |
| Confirmed removal updates cart rows and total. | `README.md` |
| Canceled removal keeps cart rows and total unchanged. | `README.md` |
| Cart total is displayed with exact label `Tổng cộng`. | `README.md` |
| Line total equals unit price multiplied by quantity. | ASSUMPTION from `Thành tiền` column requirement. |
| Cart total equals sum of line totals. | ASSUMPTION from total display requirement. |

## Validation Rules

Explicit validation rules:

- Cart with items must show the required columns.
- Quantity must provide `+` and `-` adjustment controls.
- Adding the same product must increase quantity and must not create a duplicate row.
- Adding a product from the product detail page must add the selected product to the cart.
- Removing a product requires confirmation before deletion.
- Continue-shopping action must return to the home page.
- Total label must be exactly `Tổng cộng`.
- Empty cart must show an illustration and clear message.
- Cart API requires `Authorization: Bearer <token>`.
- Cart API add payload contains `id`, `name`, `price`, and `quantity`.

ASSUMPTION:

- Quantity is intended to be a positive integer while an item remains in the cart.
- Decreasing quantity below the minimum item quantity should not create an invalid cart row.
- Line total should equal `unit price * quantity`.
- Cart total should equal the sum of item line totals.
- Remove cancellation keeps the item and totals unchanged.
- Invalid, missing, or unexpected-type API payload values should not create a valid cart item.

## Explicit Requirements

- Display cart item list with columns `Sản phẩm`, `Đơn giá`, `Số lượng`, `Thành tiền`, and `Thao tác`.
- Provide `+` and `-` quantity controls.
- Add same product by increasing quantity instead of adding a new row.
- Add product from the product detail page into the cart.
- Show confirmation dialog before removing a product.
- Provide `Tiếp tục mua sắm` action to return to the home page.
- Display total label exactly as `Tổng cộng`.
- Empty cart shows illustration and clear message.
- Cart API supports `GET /api/cart`.
- Cart API supports `POST /api/cart` with product `id`, `name`, `price`, and `quantity`.
- Cart API requires bearer authentication.

## Assumptions

- ASSUMPTION: FR-07 is tested on the user web interface unless a test case explicitly uses cart API behavior.
- ASSUMPTION: The cart item quantity minimum is `1` while an item is present, but no approved upper limit is specified.
- ASSUMPTION: If quantity is decreased from `1`, acceptable behavior is either blocking the decrement or removing the item after confirmation. The exact behavior is not specified.
- ASSUMPTION: Currency formatting is acceptable if numeric values are correct and visibly currency-like; no exact separator or suffix rule is specified.
- ASSUMPTION: Product stock constraints are out of scope because FR-07 does not specify stock validation.
- ASSUMPTION: Checkout button behavior is out of scope because checkout belongs to FR-08.
