# FR17 - Coupon Management CRUD - Preparation

## 1. Goal

Prepare Domain Testing and Boundary Value Analysis for FR17 - Coupon Management CRUD.

The feature lets an admin manage discount coupons from Web Admin:

- View coupon list.
- Create a new coupon.
- Delete an existing coupon.

Important scope note: the homework/task name says "CRUD", but the official FR17 requirement and API specification only describe Add/View/Delete. No coupon update endpoint or edit UI was found. Treat missing Update as a spec/API gap to verify and report if the homework expects full CRUD.

## 2. Test Setup

| Item | Value |
| --- | --- |
| Backend | `http://localhost:3000` |
| Web Admin | `http://localhost:5174` |
| Admin UI page | Login to Web Admin, open tab `Ma Giam Gia` / Coupons |
| API endpoints | `GET /api/coupons`, `POST /api/admin/coupons`, `DELETE /api/admin/coupons/:id` |
| Admin account | `admin@eshop.com` / `Admin123!` |
| Normal user account | `test@eshop.com` / `Test1234!` |
| Token header | `Authorization: Bearer <token>` |

## 3. Source Context Read

| Source | Relevant findings |
| --- | --- |
| `eshop-sut/README.md` | FR17 requires admin Add/View/Delete coupon. Required fields: `code` unique, `type` percent/fixed, `discount_value` positive, `expired_at`, `min_order_amount >= 0`, `max_uses_per_user >= 1`. FR12 requires admin APIs to require valid JWT and `role = admin`. |
| `eshop-sut/api_specification.md` | Coupon management APIs: `GET /api/coupons`, `POST /api/admin/coupons`, `DELETE /api/admin/coupons/:id`. |
| `eshop-sut/backend/server.js` | Coupon create/delete routes use `authenticateToken`; no explicit admin role check is visible in the route. Create inserts fields directly. Delete deletes by id. |
| `eshop-sut/backend/database.js` | `coupons.code` is `UNIQUE`; default `is_active = 1`; seed coupons include `SAVE10`, `BIGBUY`, `VIP100`, `EXPIRED`. |
| `eshop-sut/frontend-admin/src/App.jsx` | Coupon tab provides fields for code, type, discount value, min order amount, expiry date, max uses per user, create button, coupon table, and delete button. Code is uppercased in UI. |

## 4. Scope

In scope:

- Admin access to coupon management UI.
- Coupon listing through UI and API.
- Coupon creation with valid and invalid domains.
- Coupon deletion by valid and invalid id.
- Authorization boundaries: no token, invalid token, user token, admin token.
- Input validation and persistence verification through `GET /api/coupons`.
- Hidden/API bypass cases not possible from UI.

Out of scope:

- Applying coupons during checkout; this is FR09.
- Recording coupon usage; this belongs to FR09 checkout flow.
- Product/order/user management.
- Coupon update/edit unless the homework expects full CRUD; current SUT does not expose an update endpoint.

## 5. Business Rules

| ID | Rule | Expected behavior |
| --- | --- | --- |
| BR1 | Only admin can manage coupons | `GET /api/coupons`, `POST /api/admin/coupons`, and `DELETE /api/admin/coupons/:id` must require a valid admin JWT. |
| BR2 | Coupon code is required | Empty, whitespace-only, or missing code must be rejected. |
| BR3 | Coupon code is unique | Creating a duplicate code must be rejected without changing the existing coupon. |
| BR4 | Coupon type is required and enumerated | Only `percent` and `fixed` are valid. Other values, empty values, `null`, or wrong types must be rejected. |
| BR5 | Discount value is required and positive | `discount_value` must be numeric and greater than 0. |
| BR6 | Minimum order amount must be non-negative | `min_order_amount` must be numeric and `>= 0`. |
| BR7 | Expiration date is required | Missing, empty, invalid, or malformed `expired_at` must be rejected. |
| BR8 | Max uses per user must be at least 1 | `max_uses_per_user` must be numeric and `>= 1`. |
| BR9 | Create persists all valid fields | After successful create, `GET /api/coupons` must show the exact coupon data. |
| BR10 | Delete removes only the target coupon | Deleting a coupon by id removes that coupon and must not affect other coupons. |
| BR11 | Delete non-existing id should be rejected or report not found | API should not return misleading success when no row is deleted. |
| BR12 | Update support is unclear | If full CRUD is required, an edit/update endpoint and UI should exist; otherwise record as spec gap. |

## 6. Domain Variables

| ID | Variable | Valid domain | Invalid domain |
| --- | --- | --- | --- |
| DV1 | Auth state | Valid admin token | No token, invalid token, normal user token |
| DV2 | UI role | Admin logged into Web Admin | Anonymous or normal user trying to access Admin UI |
| DV3 | `code` | New unique non-empty code, e.g. `FR17A01` | Empty, whitespace-only, duplicate `SAVE10`, missing, `null`, wrong type |
| DV4 | `type` | `percent`, `fixed` | `percentage`, `money`, empty, missing, `null`, wrong type |
| DV5 | `discount_value` | Numeric positive value, e.g. `1`, `10`, `50000` | `0`, negative, empty, missing, string text, `null`, boolean |
| DV6 | `min_order_amount` | Numeric value `>= 0` | Negative, empty if required, string text, `null`, wrong type |
| DV7 | `expired_at` | Valid date string, e.g. `2099-12-31` | Empty, missing, invalid date, malformed date |
| DV8 | `max_uses_per_user` | Integer `>= 1` | `0`, negative, decimal if integer is required, empty, `null`, wrong type |
| DV9 | Delete id | Existing coupon id | Non-existing id, non-numeric id, negative id, already deleted id |
| DV10 | Extra/protected fields | No unexpected fields | Injecting `id`, `is_active`, `created_at`, or irrelevant fields through API |

## 7. Domain Partitions

### Authorization

- Valid admin token: create/list/delete allowed.
- Missing token: request rejected.
- Invalid token: request rejected.
- Valid normal user token: request rejected because role is not admin.

### Coupon Code

- Valid new uppercase code.
- Valid lowercase input in UI should be converted to uppercase.
- Duplicate code.
- Empty code.
- Whitespace-only code.
- Missing code.
- Code with special characters or HTML payload: should be stored safely or rejected according to final spec; verify display safety.

### Coupon Type

- `percent`.
- `fixed`.
- Invalid enum value.
- Empty/missing/null/wrong type.

### Numeric Fields

- `discount_value`: positive boundary around 0.
- `min_order_amount`: boundary around 0.
- `max_uses_per_user`: boundary around 1.
- Wrong JSON types and decimal values where integer values are expected.

### Date Field

- Future valid date.
- Current date.
- Past date.
- Empty/missing/malformed date.

### Delete Behavior

- Existing coupon id.
- Non-existing coupon id.
- Already deleted coupon id.
- Invalid id format.

## 8. Boundary Value Candidates

| ID | Variable | Below boundary | At boundary | Above boundary | Expected |
| --- | --- | --- | --- | --- | --- |
| B1 | `discount_value > 0` | `0` | `1` | `2` | Below rejected; at/above accepted if other fields valid. |
| B2 | `min_order_amount >= 0` | `-1` | `0` | `1` | Below rejected; at/above accepted. |
| B3 | `max_uses_per_user >= 1` | `0` | `1` | `2` | Below rejected; at/above accepted. |
| B4 | `code` uniqueness | Existing `SAVE10` | New `FR17A01` | Another new code | Duplicate rejected; new codes accepted. |
| B5 | Delete id | Non-existing id | Existing id | Same id after deletion | Existing deleted once; non-existing/already deleted should not report false success. |
| B6 | `type` enum | Invalid `percentage` | `percent` | `fixed` | Only valid enum values accepted. |
| B7 | Expiry date | Past date `2020-01-01` | Today during execution | Future `2099-12-31` | FR17 only requires `expired_at`; whether past dates are allowed for admin-created expired coupons is a spec gap. |

## 9. Risks to Verify

| Risk ID | Observation | Planned verification |
| --- | --- | --- |
| R1 | Admin routes appear to use only `authenticateToken`, not role check. | BE auth tests with normal user token for list/create/delete. |
| R2 | Backend insert does not visibly validate required fields or numeric boundaries. | BE validation tests for empty/missing/null/wrong values. |
| R3 | UI has HTML `required`/`type=number` for some fields but backend may be bypassed. | Compare FE validation with direct API tests. |
| R4 | API spec lacks coupon update endpoint although task says CRUD. | Add Update support check and mark as spec/API gap if no endpoint exists. |
| R5 | `DELETE` may return success even when no row is deleted. | Delete non-existing/already deleted id and verify list. |
| R6 | Extra fields such as `is_active` or `id` may be accepted or ignored unexpectedly. | API injection tests. |
| R7 | UI may not show required field `*` markers required by FR22. | FE form-requirement check. |

## 10. Execution Checklist

- [ ] Reset/seed database if needed.
- [ ] Start backend: `cd eshop-sut/backend && node server.js`.
- [ ] Start Web Admin: `cd eshop-sut/frontend-admin && npm run dev`.
- [ ] Login as admin and get admin token.
- [ ] Login as normal user and get user token for authorization bypass tests.
- [ ] Execute frontend/UI test cases.
- [ ] Execute backend/API test cases.
- [ ] For create/delete, verify persistence with `GET /api/coupons`.
- [ ] Record actual results, evidence, status, and bug IDs.
- [ ] Update AI gap analysis after execution.

