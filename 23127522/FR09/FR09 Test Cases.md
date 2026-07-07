# FR09 - Discount Coupons - Test Cases

## 1. Test Environment

| Item | Value |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Backend URL | `http://localhost:3000` |
| Frontend Web URL | `http://localhost:5173` hoặc URL do `npm run dev` cung cấp |
| UI under test | Checkout page, route dự kiến `/checkout` |
| API under test | `POST /api/apply-coupon`, `POST /api/coupon-usage`, `POST /api/checkout` |
| Test account | TBD |
| Browser/device | TBD |
| Test date | 2026-07-07 |

## 2. Token Setup for Backend Tests

Sau khi đăng nhập trên Frontend Web, mở DevTools Console và chạy:

```js
localStorage.getItem("token")
```

Dùng token trong API request:

```http
Authorization: Bearer <token>
Content-Type: application/json
```

## 3. Frontend/UI Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR09-FE-001 | Coupon UI is available at checkout | User đã đăng nhập, cart có sản phẩm, mở `/checkout` | N/A | 1. Mở Checkout. 2. Quan sát section Mã Giảm Giá. | UI hiển thị input coupon và nút Áp dụng. | UI có hiển thị input mã giảm giá và nút Áp dụng. | Passed | Manual UI observation | N/A |
| FR09-FE-002 | Empty coupon cannot be submitted | User ở Checkout | `couponCode=""` | 1. Để trống coupon. 2. Quan sát nút Áp dụng. | Nút Áp dụng disabled hoặc không gửi request khi code rỗng. | Nút Áp dụng bị disabled khi coupon rỗng. | Passed | Manual UI observation | N/A |
| FR09-FE-003 | Lowercase code is normalized | User ở Checkout, total >= 300000 | `save10` | 1. Nhập `save10`. 2. Bấm Áp dụng. | UI/API xử lý như `SAVE10`. | Passed vì input luôn hiển thị/được xử lý uppercase. | Passed | Manual UI observation | N/A |
| FR09-FE-004 | Valid percent coupon display | User ở Checkout, total = 500000, SAVE10 chưa dùng | `SAVE10` | 1. Nhập `SAVE10`. 2. Bấm Áp dụng. | UI hiển thị giảm 50000 và thành tiền 450000. | User áp dụng thành công nhưng coupon không giảm đúng; thành tiền vẫn hiển thị khoảng 5000000 thay vì 450000. | Failed | Manual UI observation | BUG-FR09-003 |
| FR09-FE-005 | Valid fixed coupon display | User ở Checkout, total = 500000, BIGBUY chưa dùng | `BIGBUY` | 1. Nhập `BIGBUY`. 2. Bấm Áp dụng. | UI hiển thị giảm 50000 và thành tiền 450000. | UI hiển thị fixed coupon đúng. | Passed | Manual UI observation | N/A |
| FR09-FE-006 | Expired coupon shows error | User ở Checkout, total >= 100000 | `EXPIRED` | 1. Nhập `EXPIRED`. 2. Bấm Áp dụng. | UI hiển thị lỗi mã đã hết hạn; không thay đổi total. | UI hiển thị lỗi mã đã hết hạn. | Passed | Manual UI observation | N/A |
| FR09-FE-007 | Non-existent coupon shows error | User ở Checkout | `NOPE` | 1. Nhập `NOPE`. 2. Bấm Áp dụng. | UI hiển thị lỗi mã không tồn tại hoặc bị vô hiệu hóa. | UI hiển thị lỗi cho mã không tồn tại. | Passed | Manual UI observation | N/A |
| FR09-FE-008 | Min order below threshold rejected | User ở Checkout, editable total = 299999 | `SAVE10` | 1. Set total 299999. 2. Nhập `SAVE10`. 3. Bấm Áp dụng. | UI hiển thị lỗi chưa đủ giá trị tối thiểu 300000. | UI hiển thị lỗi chưa đủ giá trị tối thiểu. | Passed | Manual UI observation | N/A |
| FR09-FE-009 | Min order equal threshold accepted | User ở Checkout, editable total = 300000 | `SAVE10` | 1. Set total 300000. 2. Nhập `SAVE10`. 3. Bấm Áp dụng. | Coupon được áp dụng vì spec yêu cầu `total >= min_order_amount`. | UI/API vẫn báo chưa đủ giá trị tối thiểu khi total đúng bằng 300000. | Failed | Manual UI observation | BUG-FR09-002 |
| FR09-FE-010 | Usage limit error after limit reached | User đã dùng SAVE10 đủ 1 lần | `SAVE10`, total >= 300000 | 1. Dùng hoặc seed usage cho SAVE10. 2. Áp dụng lại SAVE10. | UI hiển thị lỗi đã đạt giới hạn sử dụng. | UI hiển thị lỗi đã đạt giới hạn sử dụng. | Passed | Manual UI observation | N/A |
| FR09-FE-011 | Editable total impacts coupon calculation | User ở Checkout, cart total thật khác editable total | Set editable total = 500000, apply BIGBUY | 1. Thay đổi field Tổng tiền thanh toán. 2. Áp dụng coupon. 3. Xác nhận thanh toán. | UI cho sửa total, áp dụng coupon theo total đã sửa, và mua thành công. | Failed | Manual UI observation | BUG-FR09-005 |
| FR09-FE-012 | Coupon result resets when total changes | Coupon đã áp dụng thành công | Change editable total | 1. Áp dụng coupon. 2. Sửa total. | Coupon result bị clear và user phải apply lại. | Sau khi sửa ô tổng tiền, coupon biến mất và cần bấm Áp dụng lại. | Passed | Manual UI observation | N/A |

## 4. Backend/API Test Cases

| TC ID | Purpose | Preconditions | Request | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR09-BE-001 | Reject missing coupon code | None | `POST /api/apply-coupon` body `{ "code": "", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | Backend returns 400 with clear error. | Backend returned 400 with empty-code error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-002 | Reject non-existent coupon | None | Body `{ "code": "NOPE", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | Backend returns 404; no discount. | Backend returned 404 for unknown coupon. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-003 | Reject expired coupon | None | Body `{ "code": "EXPIRED", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | Backend returns error "Mã giảm giá đã hết hạn". | Backend returned 400 expired-coupon error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-004 | Apply valid percent coupon SAVE10 | SAVE10 unused for user | Body `{ "code": "SAVE10", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | `discount_amount=50000`, `final_amount=450000`. | Backend returned 200 but `discount_amount=-4500000`, `final_amount=5000000`. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-003 |
| FR09-BE-005 | Apply valid fixed coupon BIGBUY | BIGBUY unused for user | Body `{ "code": "BIGBUY", "total_amount": 500000, "user_id": 1 }` | 1. Send request. | `discount_amount=50000`, `final_amount=450000`. | Backend returned 400 minimum-order error at exactly 500000. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-002 |
| FR09-BE-006 | Apply valid fixed coupon VIP100 | VIP100 usage count < 2 | Body `{ "code": "VIP100", "total_amount": 300001, "user_id": 1 }` | 1. Send request. | `discount_amount=100000`, `final_amount=200001`. | Backend returned 200 with `discount_amount=100000`, `final_amount=200001`. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-007 | Reject total below min order | SAVE10 active and unused | Body `{ "code": "SAVE10", "total_amount": 299999, "user_id": 1 }` | 1. Send request. | Backend rejects because total < 300000. | Backend returned 400 minimum-order error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-008 | Accept total equal min order | SAVE10 active and unused | Body `{ "code": "SAVE10", "total_amount": 300000, "user_id": 1 }` | 1. Send request. | Backend accepts because spec says `>= min_order_amount`; discount 30000, final 270000. | Backend returned 400 minimum-order error at exactly 300000. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-002 |
| FR09-BE-009 | Accept total just above min order | SAVE10 active and unused | Body `{ "code": "SAVE10", "total_amount": 300001, "user_id": 1 }` | 1. Send request. | Backend accepts; discount 30000.1 or rounded consistently; final near 270001. | Backend returned 200 but `discount_amount=-2700009`, `final_amount=3000010`. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-003 |
| FR09-BE-010 | Reject missing authentication | No token | `POST /api/apply-coupon` without `Authorization`, body has `code=SAVE10`, `total_amount=500000`, `user_id=1` | 1. Send request without token. | Backend rejects because FR09 requires logged-in user with valid JWT. | Backend returned 200 and applied coupon without token. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-001 |
| FR09-BE-011 | Reject invalid token | Token invalid | Header `Authorization: Bearer invalid-token`, body valid | 1. Send request. | Backend rejects invalid token. | Backend returned 200 and applied coupon despite invalid token. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-001 |
| FR09-BE-012 | Ignore or reject spoofed user_id | Logged in as User A | Body has `user_id` of User B | 1. Send request with User A token and User B id. | Backend must use token identity, not body `user_id`. | Backend returned 200 using spoofed `user_id`; usage-limit identity can be bypassed. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-004 |
| FR09-BE-013 | Enforce SAVE10 usage limit | User already used SAVE10 once | Body `{ "code": "SAVE10", "total_amount": 500000, "user_id": 1 }` | 1. Ensure one usage exists. 2. Send request. | Backend rejects because max uses/user = 1. | Backend returned 400 usage-limit error for SAVE10. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-014 | Enforce VIP100 usage at limit | User already used VIP100 twice | Body `{ "code": "VIP100", "total_amount": 500000, "user_id": 1 }` | 1. Ensure two usages exist. 2. Send request. | Backend rejects because usage count = max 2. | Backend returned 400 usage-limit error for VIP100. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-015 | Accept VIP100 below usage limit | User used VIP100 once | Body `{ "code": "VIP100", "total_amount": 500000, "user_id": 1 }` | 1. Ensure one usage exists. 2. Send request. | Backend accepts because usage count 1 < max 2. | Backend returned 200 and accepted VIP100 because usage count 1 < max 2. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-016 | Reject negative total | None | Body `{ "code": "SAVE10", "total_amount": -1, "user_id": 1 }` | 1. Send request. | Backend rejects invalid total. | Backend returned 400 minimum-order/invalid-total error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-017 | Reject zero total | None | Body `{ "code": "SAVE10", "total_amount": 0, "user_id": 1 }` | 1. Send request. | Backend rejects invalid/insufficient total. | Backend returned 400 insufficient/invalid-total error. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-018 | Reject wrong total type | None | Body `{ "code": "SAVE10", "total_amount": "500000", "user_id": 1 }` | 1. Send request. | Backend should validate numeric type or safely handle conversion. | Backend returned 200 and applied coupon with string `total_amount`. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-006 |
| FR09-BE-019 | Reject null user_id when login required | No user id and no token | Body `{ "code": "SAVE10", "total_amount": 500000, "user_id": null }` | 1. Send request. | Backend rejects because user must be authenticated. | Backend returned 200 and applied coupon without authenticated user identity. | Failed | Automation report: `FR09/fr09-be-automation-report.md` | BUG-FR09-001 |
| FR09-BE-020 | Coupon usage requires auth | No token | `POST /api/coupon-usage` body `{ "coupon_id": 1 }` without token | 1. Send request. | Backend rejects unauthenticated usage record. | Backend returned 401 Unauthorized. | Passed | Automation report: `FR09/fr09-be-automation-report.md` | N/A |
| FR09-BE-021 | Coupon usage with invalid coupon id | Valid token | `POST /api/coupon-usage` body `{ "coupon_id": 99999 }` | 1. Send request with valid Bearer token. | Backend should reject invalid coupon id with 400/404. | Manual retest returned 401 Unauthorized, so the request failed authentication before validating `coupon_id`. This result belongs to auth/precondition behavior, not invalid coupon id validation. | Retest needed | Manual retest; automation expectation corrected | N/A |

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

Các bug đã được xác nhận từ manual testing và backend automation:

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
| Notes | Usage limit can be bypassed by changing `user_id` in the request body. |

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

### BUG-FR09-XXX - <title>

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | TBD |
| Severity | Critical / High / Medium / Low |
| Preconditions | TBD |
| Test data | TBD |
| Expected result | TBD |
| Actual result | TBD |
| Evidence | TBD |
| Notes | TBD |

### BUG-FR09-003 - Percent coupon calculates incorrect discount/final amount

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-FE-004, FR09-BE-004, FR09-BE-009 |
| Severity | High |
| Preconditions | User ở Checkout, total = 500000, coupon `SAVE10` chưa vượt giới hạn sử dụng |
| Test data | `code=SAVE10`, `total_amount=500000` |
| Expected result | Coupon giảm 10%, `discount_amount=50000`, `final_amount=450000`. |
| Actual result | UI báo áp dụng thành công nhưng không giảm đúng; automation backend trả `discount_amount=-4500000`, `final_amount=5000000`. |
| Evidence | Manual UI observation; `FR09/fr09-be-automation-report.md` |
| Notes | Backend percent formula sai, khiến UI hiển thị kết quả sai vì UI dùng trực tiếp response từ API. |

### BUG-FR09-002 - Coupon minimum order boundary rejects equal threshold

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-FE-009, FR09-BE-005, FR09-BE-008 |
| Severity | High |
| Preconditions | User ở Checkout hoặc gọi API apply coupon |
| Test data | `SAVE10` với `total_amount=300000`; `BIGBUY` với `total_amount=500000` |
| Expected result | Coupon được áp dụng khi `total_amount >= min_order_amount`. |
| Actual result | Hệ thống báo chưa đủ giá trị tối thiểu khi total đúng bằng min order. |
| Evidence | Manual UI observation; `FR09/fr09-be-automation-report.md` |
| Notes | Backend có khả năng dùng điều kiện `>` thay vì `>=`, làm sai boundary tại đúng ngưỡng. |

### BUG-FR09-005 - Checkout allows user to edit total amount used for coupon and payment

| Field | Detail |
| --- | --- |
| Feature | FR09 - Discount Coupons |
| Related test case | FR09-FE-011 |
| Severity | Critical |
| Preconditions | User đã đăng nhập, có cart, đang ở Checkout |
| Test data | User sửa field `Tổng tiền thanh toán (VND)` thành `500000`, áp dụng `BIGBUY`, sau đó xác nhận thanh toán |
| Expected result | Tổng tiền thanh toán phải được tính từ cart và không cho user sửa trực tiếp; backend không được tin total client gửi. |
| Actual result | UI cho sửa total, áp dụng coupon theo total đã sửa, và mua thành công. |
| Evidence | Manual UI observation |
| Notes | Đây là lỗi logic nghiệp vụ nghiêm trọng vì user có thể thao túng tổng tiền thanh toán và điều kiện áp dụng coupon. |

## 8. AI Gap Analysis

Điền sau khi test xong.

| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | TBD | Manual review / execution | TBD | TBD | TBD |

Potential AI gaps to check:

- AI may design coupon tests from README only and miss that backend does not authenticate `apply-coupon`.
- AI may miss that frontend sends `user_id` in body instead of relying on token.
- AI may miss the percent formula bug unless it reads `backend/server.js`.
- AI may miss the `>` versus `>=` threshold bug without BVA at exact min order.
- AI may miss editable total on Checkout UI unless it reads `Checkout.jsx`.
