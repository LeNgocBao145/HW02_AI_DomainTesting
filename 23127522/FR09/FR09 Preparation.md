# FR09 - Discount Coupons - Preparation

## 1. Goal

FR09 allows a logged-in user to enter a discount coupon during Checkout. The system should apply a coupon only when all business conditions are satisfied, then return the correct `discount_amount` and `final_amount`.

## 2. Test Setup

| Item | Value |
| --- | --- |
| Backend | `http://localhost:3000` |
| Frontend Web | `http://localhost:5173` or the URL provided by `npm run dev` |
| UI page | `frontend-web/src/pages/Checkout.jsx`, expected route `/checkout` |
| API endpoints | `POST /api/apply-coupon`, `POST /api/coupon-usage`, `POST /api/checkout` |
| Seed data | `SAVE10`, `BIGBUY`, `VIP100`, `EXPIRED` in `backend/database.js` |
| Test account | Logged-in normal user |

## 3. Scope

In scope:

- Entering and applying coupon codes in Checkout UI.
- Verifying coupon application rules: existing/active coupon, not expired, meets minimum order, authenticated user, usage limit not exceeded.
- Verifying discount formulas for `percent` and `fixed` coupons.
- Applying Boundary Value Analysis around `min_order_amount` and `max_uses_per_user`.
- Testing backend/API bypass risks: no token, spoofed `user_id`, wrong data type, and invalid totals.

Out of scope:

- Admin coupon CRUD, which belongs to FR17.
- Full order flow outside coupon behavior, except where needed to record coupon usage.
- Real payment gateway integration.

## 4. Business Rules

| ID | Rule | Expected behavior |
| --- | --- | --- |
| BR1 | Coupon must exist and be active | `code` must exist in DB and `is_active = 1`. |
| BR2 | Coupon must not be expired | Current date must be before `expired_at`; on 2026-07-07, `EXPIRED` is invalid because `expired_at=2020-01-01`. |
| BR3 | Order total must meet threshold | `total_amount >= min_order_amount`. |
| BR4 | User must be logged in | User must have a valid JWT token to apply a coupon. |
| BR5 | Usage limit must not be exceeded | User usage count must be `< max_uses_per_user`. |
| BR6 | Percent discount formula | `discount_amount = total_amount * discount_value / 100`. |
| BR7 | Fixed discount formula | `discount_amount = discount_value`. |
| BR8 | Final amount formula | `final_amount = total_amount - discount_amount` and must not be negative. |
| BR9 | Coupon usage bound to authenticated user | Server must not trust client-supplied `user_id` when a token is available. |

## 5. Seed Coupon Data

| Code | Type | Value | Min order | Expired at | Max uses/user | Expected valid state on 2026-07-07 |
| --- | --- | --- | --- | --- | --- | --- |
| `SAVE10` | percent | 10% | 300000 | 2099-12-31 | 1 | Valid if unused and total >= 300000 |
| `BIGBUY` | fixed | 50000 | 500000 | 2099-12-31 | 1 | Valid if unused and total >= 500000 |
| `VIP100` | fixed | 100000 | 300000 | 2099-12-31 | 2 | Valid if used fewer than 2 times and total >= 300000 |
| `EXPIRED` | percent | 20% | 100000 | 2020-01-01 | 1 | Invalid because expired |

## 6. Domain Variables

| ID | Variable | Valid domain | Invalid domain |
| --- | --- | --- | --- |
| DV1 | Authentication state | Valid JWT token of logged-in user | Missing token, invalid token, client-supplied `user_id` not matching token identity |
| DV2 | Coupon code existence | Existing codes: `SAVE10`, `BIGBUY`, `VIP100`, `EXPIRED` | Non-existent code, empty code, whitespace-only code, wrong data type |
| DV3 | Coupon active state | `is_active = 1` | `is_active = 0` or disabled coupon |
| DV4 | Expiry state | `expired_at` after current date | `expired_at` equal to or before current date |
| DV5 | Order total | Positive number meeting minimum order | Below minimum, exactly at boundary if code incorrectly uses `>`, negative, zero, `null`, wrong type |
| DV6 | Discount type | `percent`, `fixed` | Other type, empty, wrong type if invalid data is created |
| DV7 | Usage count | `usage_count < max_uses_per_user` | `usage_count >= max_uses_per_user` |
| DV8 | Request source | Logged-in Checkout UI or API request with valid token | Direct API request without token or with spoofed `user_id` |

## 7. Domain Partitions

### Coupon code

- C1.1: Existing and active: `SAVE10`, `BIGBUY`, `VIP100`.
- C1.2: Existing but expired: `EXPIRED`.
- C1.3: Non-existent: `NOPE`.
- C1.4: Empty or whitespace-only code.
- C1.5: Lowercase/mixed case: `save10`, `Save10`.

### Expiry

- C2.1: `expired_at=2099-12-31`, not expired.
- C2.2: `expired_at=2020-01-01`, expired.
- C2.3: `expired_at` equal to current test date, rule needs clarification.

### Min order

- C3.1: `total_amount < min_order_amount`.
- C3.2: `total_amount = min_order_amount`.
- C3.3: `total_amount > min_order_amount`.
- C3.4: `total_amount` negative, zero, `null`, or wrong type.

### Login/user identity

- C4.1: Logged-in user with valid token.
- C4.2: Not logged in/no token.
- C4.3: Invalid token.
- C4.4: Request body contains `user_id` different from token identity.
- C4.5: Request body contains `user_id` but no token.

### Usage limit

- C5.1: Coupon never used.
- C5.2: Usage count = `max_uses_per_user - 1`.
- C5.3: Usage count = `max_uses_per_user`.
- C5.4: Usage count > `max_uses_per_user`.

### Discount formula

- F1: Percent coupon `SAVE10`: total 500000 => discount 50000, final 450000.
- F2: Fixed coupon `BIGBUY`: total 500000 => discount 50000, final 450000.
- F3: Fixed coupon `VIP100`: total 300000 => discount 100000, final 200000.

## 8. Boundary Value Candidates

| ID | Variable | Below boundary | At boundary | Above boundary | Expected |
| --- | --- | --- | --- | --- | --- |
| B1 | `SAVE10.min_order_amount=300000` | 299999 | 300000 | 300001 | Invalid, valid, valid |
| B2 | `BIGBUY.min_order_amount=500000` | 499999 | 500000 | 500001 | Invalid, valid, valid |
| B3 | `VIP100.max_uses_per_user=2` | 1 use | 2 uses | 3 uses | Valid, invalid, invalid |
| B4 | `SAVE10.max_uses_per_user=1` | 0 uses | 1 use | 2 uses | Valid, invalid, invalid |
| B5 | Expiry date | 2026-07-08 | 2026-07-07 | 2026-07-06 | Valid, needs confirmation, invalid |
| B6 | Total amount positivity | -1 | 0 | 1 | Invalid, invalid, still below minimum |

## 9. Risks to Verify

| Risk ID | Observation from code | Planned verification |
| --- | --- | --- |
| R1 | `POST /api/apply-coupon` does not use `authenticateToken`; it accepts `user_id` from body. | Test API without token and with spoofed `user_id`. |
| R2 | Backend checks `total_amount > coupon.min_order_amount`, while spec requires `>=`. | Test totals exactly equal to 300000 and 500000. |
| R3 | Backend percent formula appears to use an incorrect calculation. | Test `SAVE10` with total 500000; expected discount 50000 and final 450000. |
| R4 | Checkout UI exposes editable total amount. | Test user changing `editableTotal` before applying coupon. |
| R5 | Usage limit is checked by `user_id` from body and recorded later by `/api/coupon-usage`. | Test usage limit and spoofed user id behavior. |
| R6 | `apply-coupon` may allow unauthenticated coupon calculation. | Test no-token API request. |
| R7 | Frontend should normalize coupon code to uppercase. | Test `save10` in UI. |

## 10. Execution Checklist

- [ ] Start backend with `node server.js`.
- [ ] Start frontend web with `npm run dev`.
- [ ] Seed/reset DB if a clean coupon usage state is needed.
- [ ] Login as normal user and add product(s) to cart.
- [ ] Open Checkout page.
- [ ] Execute frontend/UI tests.
- [ ] Get token from `localStorage.getItem("token")`.
- [ ] Execute backend/API tests with Postman/curl/DevTools.
- [ ] For usage limit tests, create coupon usage records through checkout or direct setup.
- [ ] Record actual result, status, evidence, and bug ID.
- [ ] Update AI gap analysis after execution.
