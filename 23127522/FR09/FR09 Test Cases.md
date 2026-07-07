# FR09 - Discount Coupons - Test Cases

## 1. Test Environment

| Item | Value |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Backend URL | `http://localhost:3000` |
| Frontend Web URL | `http://localhost:5173` or the URL provided by `npm run dev` |
| UI under test | Checkout page, expected route `/checkout` |
| API under test | `POST /api/apply-coupon`, `POST /api/coupon-usage`, `POST /api/checkout` |
| Test account | TBD |
| Browser/device | TBD |
| Test date | 2026-07-07 |

## 2. Token Setup for Backend Tests

After logging in on Frontend Web, open DevTools Console and run:

```js
localStorage.getItem("token")
```

Use the token in API requests:

```http
Authorization: Bearer <token>
Content-Type: application/json
```

## 3. Frontend/UI Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR09-FE-001 | Coupon UI is available at checkout | User is logged in, cart has product, Checkout is open | N/A | 1. Open Checkout. 2. Observe Coupon section. | UI shows coupon input and Apply button. | UI shows coupon input and Apply button. | Passed | Manual UI observation | N/A |
| FR09-FE-002 | Empty coupon cannot be submitted | User is on Checkout | `couponCode=""` | 1. Leave coupon empty. 2. Observe Apply button. | Apply button is disabled or no request is sent when code is empty. | Apply button is disabled when coupon is empty. | Passed | Manual UI observation | N/A |
| FR09-FE-003 | Lowercase code is normalized | User is on Checkout, total >= 300000 | `save10` | 1. Enter `save10`. 2. Click Apply. | UI/API handles it as `SAVE10`. | Passed because input is always shown/processed as uppercase. | Passed | Manual UI observation | N/A |
| FR09-FE-004 | Valid percent coupon display | User is on Checkout, total = 500000, SAVE10 unused | `SAVE10` | 1. Enter `SAVE10`. 2. Click Apply. | UI shows discount 50000 and final amount 450000. | User can apply coupon, but discount is incorrect and final amount remains around 5000000 instead of 450000. | Failed | Manual UI observation | BUG-FR09-003 |
| FR09-FE-005 | Valid fixed coupon display | User is on Checkout, total = 500000, BIGBUY unused | `BIGBUY` | 1. Enter `BIGBUY`. 2. Click Apply. | UI shows discount 50000 and final amount 450000. | UI displays fixed coupon correctly. | Passed | Manual UI observation | N/A |
| FR09-FE-006 | Expired coupon shows error | User is on Checkout, total >= 100000 | `EXPIRED` | 1. Enter `EXPIRED`. 2. Click Apply. | UI shows expired-coupon error and total does not change. | UI shows expired-coupon error. | Passed | Manual UI observation | N/A |
| FR09-FE-007 | Non-existent coupon shows error | User is on Checkout | `NOPE` | 1. Enter `NOPE`. 2. Click Apply. | UI shows code-not-found or inactive-coupon error. | UI shows error for non-existent code. | Passed | Manual UI observation | N/A |
| FR09-FE-008 | Min order below threshold rejected | User is on Checkout, editable total = 299999 | `SAVE10` | 1. Set total 299999. 2. Enter `SAVE10`. 3. Click Apply. | UI shows minimum-order error for 300000. | UI shows minimum-order error. | Passed | Manual UI observation | N/A |
| FR09-FE-009 | Min order equal threshold accepted | User is on Checkout, editable total = 300000 | `SAVE10` | 1. Set total 300000. 2. Enter `SAVE10`. 3. Click Apply. | Coupon is applied because spec requires `total >= min_order_amount`. | UI/API still reports minimum-order error when total equals 300000. | Failed | Manual UI observation | BUG-FR09-002 |
| FR09-FE-010 | Usage limit error after limit reached | User already used SAVE10 once | `SAVE10`, total >= 300000 | 1. Use or seed SAVE10 usage. 2. Apply SAVE10 again. | UI shows usage-limit error. | UI shows usage-limit error. | Passed | Manual UI observation | N/A |
| FR09-FE-011 | Editable total impacts coupon calculation | User is on Checkout, real cart total differs from editable total | Set editable total = 500000, apply BIGBUY | 1. Change payment total field. 2. Apply coupon. 3. Confirm checkout. | User should not be able to manipulate total used for coupon/payment calculation. | UI allows editing total, applies coupon based on edited total, and checkout succeeds. | Failed | Manual UI observation | BUG-FR09-005 |
| FR09-FE-012 | Coupon result resets when total changes | Coupon has been applied successfully | Change editable total | 1. Apply coupon. 2. Edit total. | Coupon result is cleared and user must apply again. | After editing total, coupon result disappears and user must click Apply again. | Passed | Manual UI observation | N/A |

## 4. Backend/API Test Cases

| TC ID | Purpose | Preconditions | Request | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR09-BE-001 | Reject missing coupon code | None | `POST /api/apply-coupon` body `{ "code": "", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | Backend returns 400 with clear error. | Backend returned 400 with empty-code error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-002 | Reject non-existent coupon | None | Body `{ "code": "NOPE", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | Backend returns 404; no discount. | Backend returned 404 for unknown coupon. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-003 | Reject expired coupon | None | Body `{ "code": "EXPIRED", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | Backend returns expired-coupon error. | Backend returned 400 expired-coupon error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-004 | Apply valid percent coupon SAVE10 | SAVE10 unused for user | Body `{ "code": "SAVE10", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | `discount_amount=50000`, `final_amount=450000`. | Backend returned 200 but `discount_amount=-4500000`, `final_amount=5000000`. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-003 |
| FR09-BE-005 | Apply valid fixed coupon BIGBUY | BIGBUY unused for user | Body `{ "code": "BIGBUY", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | `discount_amount=50000`, `final_amount=450000`. | Backend returned 400 minimum-order error at exactly 500000. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-002 |
| FR09-BE-006 | Apply valid fixed coupon VIP100 | VIP100 usage count < 2 | Body `{ "code": "VIP100", "total_amount": 300001, "user_id": 1 }` | 1. Send request. | `discount_amount=100000`, `final_amount=200001`. | Backend returned 200 with expected discount/final values. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-007 | Reject total below min order | SAVE10 active and unused | Body `{ "code": "SAVE10", "total_amount": 299999, "user_id": 1 }` | 1. Send request. | Backend rejects because total < 300000. | Backend returned 400 minimum-order error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-008 | Accept total equal min order | SAVE10 active and unused | Body `{ "code": "SAVE10", "total_amount": 300000, "user_id": 1 }` | 1. Send request. | Backend accepts because spec says `>= min_order_amount`; discount 30000, final 270000. | Backend returned 400 minimum-order error at exactly 300000. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-002 |
| FR09-BE-009 | Accept total just above min order | SAVE10 active and unused | Body `{ "code": "SAVE10", "total_amount": 300001, "user_id": 1 }` | 1. Send request. | Backend accepts; discount is around 30000.1 and final around 270001. | Backend returned 200 but `discount_amount=-2700009`, `final_amount=3000010`. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-003 |
| FR09-BE-010 | Reject missing authentication | No token | `POST /api/apply-coupon` without `Authorization`, body has `code=SAVE10`, `total_amount=500000`, `user_id=1` | 1. Send request without token. | Backend rejects because FR09 requires logged-in user with valid JWT. | Backend returned 200 and applied coupon without token. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-001 |
| FR09-BE-011 | Reject invalid token | Invalid token | Header `Authorization: Bearer invalid-token`, body valid | 1. Send request. | Backend rejects invalid token. | Backend returned 200 and applied coupon despite invalid token. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-001 |
| FR09-BE-012 | Ignore or reject spoofed user_id | Logged in as User A | Body has User B's `user_id` | 1. Send request with User A token and User B id. | Backend must use token identity, not body `user_id`. | Backend returned 200 using spoofed `user_id`; usage-limit identity can be bypassed. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-004 |
| FR09-BE-013 | Enforce SAVE10 usage limit | User already used SAVE10 once | Body `{ "code": "SAVE10", "total_amount": 500000, "user_id": 1 }` | 1. Ensure one usage exists. 2. Send request. | Backend rejects because max uses/user = 1. | Backend returned 400 usage-limit error for SAVE10. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-014 | Enforce VIP100 usage at limit | User already used VIP100 twice | Body `{ "code": "VIP100", "total_amount": 500000, "user_id": 1 }` | 1. Ensure two usages exist. 2. Send request. | Backend rejects because usage count = max 2. | Backend returned 400 usage-limit error for VIP100. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-015 | Accept VIP100 below usage limit | User used VIP100 once | Body `{ "code": "VIP100", "total_amount": 500000, "user_id": 1 }` | 1. Ensure one usage exists. 2. Send request. | Backend accepts because usage count 1 < max 2. | Backend returned 200 and accepted VIP100. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-016 | Reject negative total | None | Body `{ "code": "SAVE10", "total_amount": -1, "user_id": 1 }` | 1. Send request. | Backend rejects invalid total. | Backend returned 400 minimum-order/invalid-total error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-017 | Reject zero total | None | Body `{ "code": "SAVE10", "total_amount": 0, "user_id": 1 }` | 1. Send request. | Backend rejects invalid/insufficient total. | Backend returned 400 insufficient/invalid-total error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-018 | Reject wrong total type | None | Body `{ "code": "SAVE10", "total_amount": "500000", "user_id": 1 }` | 1. Send request. | Backend should validate numeric type or safely handle conversion. | Backend returned 200 and applied coupon with string `total_amount`. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-006 |
| FR09-BE-019 | Reject null user_id when login required | No user id and no token | Body `{ "code": "SAVE10", "total_amount": 500000, "user_id": null }` | 1. Send request. | Backend rejects because user must be authenticated. | Backend returned 200 and applied coupon without authenticated user identity. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-001 |
| FR09-BE-020 | Coupon usage requires auth | No token | `POST /api/coupon-usage` body `{ "coupon_id": 1 }` without token | 1. Send request. | Backend rejects unauthenticated usage record. | Backend returned 401 Unauthorized. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-021 | Coupon usage with invalid coupon id | Valid token | `POST /api/coupon-usage` body `{ "coupon_id": 99999 }` | 1. Send request with valid Bearer token. | Backend should reject invalid coupon id with 400/404. | Manual retest returned 401 Unauthorized, so request failed authentication before validating `coupon_id`; this result belongs to auth/precondition behavior. | Retest needed | Manual retest; automation expectation corrected | N/A |

## 5. Boundary Coverage

| Boundary ID | Covered by | Values |
| --- | --- | --- |
| B1 - SAVE10 min order | FR09-BE-007, FR09-BE-008, FR09-BE-009 | 299999, 300000, 300001 |
| B2 - BIGBUY min order | FR09-BE-022, FR09-BE-005, FR09-BE-023 | 499999, 500000, 500001 |
| B3 - VIP100 usage limit | FR09-BE-015, FR09-BE-014 | 1 use, 2 uses |
| B4 - SAVE10 usage limit | FR09-BE-004, FR09-BE-013 | 0 uses, 1 use |
| B5 - total positivity | FR09-BE-016, FR09-BE-017, FR09-BE-007 | -1, 0, below min |

Additional BVA cases for BIGBUY if time allows:

| TC ID | Purpose | Preconditions | Request | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR09-BE-022 | Reject BIGBUY below min order | BIGBUY active and unused | Body `{ "code": "BIGBUY", "total_amount": 499999, "user_id": 1 }` | 1. Send request. | Backend rejects because total < 500000. | Backend returned 400 minimum-order error for 499999. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-023 | Accept BIGBUY just above min order | BIGBUY active and unused | Body `{ "code": "BIGBUY", "total_amount": 500001, "user_id": 1 }` | 1. Send request. | Backend accepts; discount 50000; final 450001. | Backend returned 200 with `discount_amount=50000`, `final_amount=450001`. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |

## 6. API Request Samples

### 6.1. Apply SAVE10

```http
POST /api/apply-coupon HTTP/1.1
Host: localhost:3000
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "SAVE10",
  "total_amount": 500000,
  "user_id": 1
}
```

Expected: `discount_amount=50000`, `final_amount=450000`.

### 6.2. Apply BIGBUY

```http
POST /api/apply-coupon HTTP/1.1
Host: localhost:3000
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "BIGBUY",
  "total_amount": 500000,
  "user_id": 1
}
```

Expected: `discount_amount=50000`, `final_amount=450000`.

### 6.3. Record coupon usage

```http
POST /api/coupon-usage HTTP/1.1
Host: localhost:3000
Authorization: Bearer <token>
Content-Type: application/json

{
  "coupon_id": 1
}
```

Expected: usage is recorded for authenticated user only.

## 7. Confirmed Bugs

Confirmed by manual testing and backend automation:

- `BUG-FR09-001`: Backend does not require JWT for `POST /api/apply-coupon`.
- `BUG-FR09-002`: Backend uses `>` instead of `>=` for `min_order_amount`.
- `BUG-FR09-003`: Backend percent discount formula is incorrect.
- `BUG-FR09-004`: Backend trusts `user_id` from request body for usage-limit check.
- `BUG-FR09-005`: Checkout UI lets user edit total amount used for coupon calculation.
- `BUG-FR09-006`: Backend accepts invalid `total_amount` data type.

### BUG-FR09-001 - Apply coupon API does not require valid authentication

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-BE-010, FR09-BE-011, FR09-BE-019 |
| Severity | Critical |
| Preconditions | Backend is running; no valid JWT is provided |
| Test data | Missing token, invalid token, or `user_id=null` |
| Expected result | Backend rejects request with 401/403 or validation error because applying coupon requires an authenticated user. |
| Actual result | Backend returned 200 and applied coupon even without a valid authenticated identity. |
| Evidence | `FR09/fr09-be-automation-report.md` |
| Notes | This can allow unauthenticated coupon calculation and weakens usage-limit enforcement. |

### BUG-FR09-002 - Coupon minimum order boundary rejects equal threshold

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-FE-009, FR09-BE-005, FR09-BE-008 |
| Severity | High |
| Preconditions | User is on Checkout or calls apply-coupon API |
| Test data | `SAVE10` with `total_amount=300000`; `BIGBUY` with `total_amount=500000` |
| Expected result | Coupon is applied when `total_amount >= min_order_amount`. |
| Actual result | System reports minimum-order error when total exactly equals min order. |
| Evidence | Manual UI observation; `FR09/fr09-be-automation-report.md` |
| Notes | Backend likely uses `>` instead of `>=`, causing an exact-boundary defect. |

### BUG-FR09-003 - Percent coupon calculates incorrect discount/final amount

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-FE-004, FR09-BE-004, FR09-BE-009 |
| Severity | High |
| Preconditions | User is on Checkout, total = 500000, coupon `SAVE10` has not exceeded usage limit |
| Test data | `code=SAVE10`, `total_amount=500000` |
| Expected result | Coupon gives 10% discount: `discount_amount=50000`, `final_amount=450000`. |
| Actual result | UI says coupon applied but discount/final are wrong; backend automation returned `discount_amount=-4500000`, `final_amount=5000000`. |
| Evidence | Manual UI observation; `FR09/fr09-be-automation-report.md` |
| Notes | Backend percent formula is wrong and UI displays the API response directly. |

### BUG-FR09-004 - Backend trusts spoofed user_id from request body

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-BE-012 |
| Severity | High |
| Preconditions | Authenticated user already reached SAVE10 usage limit |
| Test data | Request body uses another user's `user_id` |
| Expected result | Backend must derive user identity from JWT and ignore/reject body `user_id`. |
| Actual result | Backend returned 200 when body `user_id` was changed, allowing usage-limit bypass. |
| Evidence | `FR09/fr09-be-automation-report.md` |
| Notes | Usage limit can be bypassed by changing `user_id` in request body. |

### BUG-FR09-005 - Checkout allows user to edit total amount used for coupon and payment

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-FE-011 |
| Severity | Critical |
| Preconditions | User is logged in, cart exists, Checkout is open |
| Test data | User edits payment total to `500000`, applies `BIGBUY`, then confirms checkout |
| Expected result | Payment total must be computed from cart and must not be directly editable; backend must not trust client total. |
| Actual result | UI allows editing total, applies coupon using edited total, and checkout succeeds. |
| Evidence | Manual UI observation |
| Notes | This is a serious business-logic issue because user can manipulate payment total and coupon eligibility. |

### BUG-FR09-006 - Backend accepts invalid total_amount data type

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-BE-018 |
| Severity | Medium |
| Preconditions | Backend is running |
| Test data | `total_amount="500000"` as a string |
| Expected result | Backend should reject invalid data type or perform explicit validated conversion. |
| Actual result | Backend returned 200 and applied coupon with string `total_amount`. |
| Evidence | `FR09/fr09-be-automation-report.md` |
| Notes | Missing strict type validation can hide calculation and input-validation defects. |

## 8. AI Gap Analysis

Fill after execution.

| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | TBD | Manual review / execution | TBD | TBD | TBD |

Potential AI gaps:

- AI may design coupon tests from README only and miss that backend does not authenticate `apply-coupon`.
- AI may miss that frontend sends `user_id` in body instead of relying on token.
- AI may miss the percent formula bug unless it reads `backend/server.js`.
- AI may miss the `>` versus `>=` threshold bug without BVA at exact min order.
- AI may miss editable total on Checkout UI unless it reads `Checkout.jsx`.
