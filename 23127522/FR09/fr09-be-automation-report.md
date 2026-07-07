# FR09 Backend Automation Report

- Backend URL: `http://localhost:3000`
- Test user: `test@eshop.com`
- User id: `2`
- Generated at: 2026-07-07T10:30:59.948Z
- Total: 23
- Passed: 13
- Failed: 9
- Retest needed: 1

> Note: usage-limit tests mutate `coupon_usage`. For repeatable results, reset/seed the database before running again.

| TC ID | Result | HTTP Status | Expected | Response | Notes |
| --- | --- | --- | --- | --- | --- |
| FR09-BE-001 | Passed | 400 | 400 error for empty coupon code | `{"error":"Vui lòng nhập mã giảm giá"}` |  |
| FR09-BE-002 | Passed | 404 | 404 error for unknown coupon code | `{"error":"Mã giảm giá không tồn tại hoặc đã bị vô hiệu hóa"}` |  |
| FR09-BE-003 | Passed | 400 | 400 error for expired coupon | `{"error":"Mã giảm giá đã hết hạn"}` |  |
| FR09-BE-004 | Failed | 200 | discount_amount=50000, final_amount=450000 | `{"success":true,"coupon_id":1,"discount_amount":-4500000,"final_amount":5000000,"message":"Áp dụng thành công! Giảm 10%"}` | Detects percent formula defects. |
| FR09-BE-005 | Failed | 400 | discount_amount=50000, final_amount=450000 | `{"error":"Đơn hàng chưa đủ giá trị tối thiểu 500.000 ₫ để áp dụng mã này"}` | Also detects >= min-order boundary defects. |
| FR09-BE-006 | Passed | 200 | discount_amount=100000, final_amount=200001 | `{"success":true,"coupon_id":3,"discount_amount":100000,"final_amount":200001,"message":"Áp dụng thành công! Giảm 100.000 ₫"}` |  |
| FR09-BE-007 | Passed | 400 | 400 error because 299999 < 300000 | `{"error":"Đơn hàng chưa đủ giá trị tối thiểu 300.000 ₫ để áp dụng mã này"}` |  |
| FR09-BE-008 | Failed | 400 | SAVE10 accepted at 300000; discount=30000, final=270000 | `{"error":"Đơn hàng chưa đủ giá trị tối thiểu 300.000 ₫ để áp dụng mã này"}` | Spec says total >= min_order_amount. |
| FR09-BE-009 | Failed | 200 | SAVE10 accepted at 300001 with approximately 10% discount | `{"success":true,"coupon_id":1,"discount_amount":-2700009,"final_amount":3000010,"message":"Áp dụng thành công! Giảm 10%"}` | Expected rounds/floors 10% discount to 30000. |
| FR09-BE-010 | Failed | 200 | 401/403 because logged-in user is required | `{"success":true,"coupon_id":1,"discount_amount":-4500000,"final_amount":5000000,"message":"Áp dụng thành công! Giảm 10%"}` | Detects whether apply-coupon is missing authenticateToken. |
| FR09-BE-011 | Failed | 200 | 401/403 because token is invalid | `{"success":true,"coupon_id":1,"discount_amount":-4500000,"final_amount":5000000,"message":"Áp dụng thành công! Giảm 10%"}` |  |
| FR09-BE-016 | Passed | 400 | 400 error because total is invalid | `{"error":"Đơn hàng chưa đủ giá trị tối thiểu 300.000 ₫ để áp dụng mã này"}` |  |
| FR09-BE-017 | Passed | 400 | 400 error because total is insufficient/invalid | `{"error":"Đơn hàng chưa đủ giá trị tối thiểu 300.000 ₫ để áp dụng mã này"}` |  |
| FR09-BE-018 | Failed | 200 | 400 error or strict validation failure for string total_amount | `{"success":true,"coupon_id":1,"discount_amount":-4500000,"final_amount":5000000,"message":"Áp dụng thành công! Giảm 10%"}` | If backend coerces string and succeeds, record as validation weakness. |
| FR09-BE-019 | Failed | 200 | 401/403 or validation error because user identity is required | `{"success":true,"coupon_id":1,"discount_amount":-4500000,"final_amount":5000000,"message":"Áp dụng thành công! Giảm 10%"}` |  |
| FR09-BE-020 | Passed | 401 | 401/403 without token | `{"error":"Unauthorized"}` |  |
| FR09-BE-021 | Retest needed | 401 | 400/404 for invalid coupon_id with valid Bearer token | `{"error":"Unauthorized"}` | Manual retest returned 401, so the request failed authentication before coupon_id validation. This does not confirm an invalid coupon_id bug. |
| FR09-BE-022 | Passed | 400 | 400 error because 499999 < 500000 | `{"error":"Đơn hàng chưa đủ giá trị tối thiểu 500.000 ₫ để áp dụng mã này"}` |  |
| FR09-BE-023 | Passed | 200 | discount_amount=50000, final_amount=450001 | `{"success":true,"coupon_id":2,"discount_amount":50000,"final_amount":450001,"message":"Áp dụng thành công! Giảm 50.000 ₫"}` |  |
| FR09-BE-015 | Passed | 200 | Accepted because usage count 1 < max 2 | `{"success":true,"coupon_id":3,"discount_amount":100000,"final_amount":400000,"message":"Áp dụng thành công! Giảm 100.000 ₫"}` |  |
| FR09-BE-014 | Passed | 400 | 400 error because usage count = max 2 | `{"error":"Bạn đã sử dụng mã này 2 lần (đã đạt giới hạn)"}` |  |
| FR09-BE-013 | Passed | 400 | 400 error because SAVE10 max uses/user = 1 | `{"error":"Bạn đã sử dụng mã này 1 lần (đã đạt giới hạn)"}` |  |
| FR09-BE-012 | Failed | 200 | Backend uses authenticated user id, not body user_id | `{"success":true,"coupon_id":1,"discount_amount":-4500000,"final_amount":5000000,"message":"Áp dụng thành công! Giảm 10%"}` | This runs after creating SAVE10 usage for the authenticated user. If it succeeds with other user_id, backend trusts body user_id. |

## Suggested Bug Mapping

- Percent formula failures: `BUG-FR09-003`.
- Min-order equality failures: `BUG-FR09-002`.
- Missing/invalid auth accepted by `POST /api/apply-coupon`: `BUG-FR09-001`.
- Spoofed `user_id` accepted: `BUG-FR09-004`.
- `FR09-BE-021` needs rerun with a valid Bearer token. A 401 response belongs to authentication/precondition behavior, not invalid `coupon_id` validation.
