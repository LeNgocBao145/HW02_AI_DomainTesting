# FR17 Backend Automation Report

- Backend URL: `http://localhost:3000`
- Admin account: `admin@eshop.com` (id: 1)
- Normal user account: `test@eshop.com` (id: 2)
- Generated at: 2026-07-07T17:43:01.116Z
- Run tag: `FR17AMRAXT3RR`
- Total: 37
- Passed: 18
- Failed: 19

> Note: this script creates temporary coupons whose codes start with the run tag, then attempts best-effort cleanup.

| TC ID | Result | HTTP Status | Expected | Response | Notes |
| --- | --- | --- | --- | --- | --- |
| FR17-BE-001 | Passed | 401 | 401/403 without Authorization | `{"error":"Unauthorized"}` |  |
| FR17-BE-002 | Passed | 403 | 401/403 with invalid token | `{"error":"Forbidden"}` |  |
| FR17-BE-003 | Failed | 200 | 401/403 because coupon management listing should require admin role | `[{"id":1,"code":"SAVE10","type":"percent","discount_value":10,"min_order_amount":300000,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1},{"id":2,"code":"BIGBUY","type":"fixed","discount_value":50000,"min_order_amount":500000,"expired_at":"2099-12...` | If this returns 200, backend authenticates but does not authorize admin role. |
| FR17-BE-004 | Passed | 200 | 200 coupon array with seed coupons | `[{"id":1,"code":"SAVE10","type":"percent","discount_value":10,"min_order_amount":300000,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1},{"id":2,"code":"BIGBUY","type":"fixed","discount_value":50000,"min_order_amount":500000,"expired_at":"2099-12...` |  |
| FR17-BE-005 | Passed | 401 | 401/403 and no coupon is created | `{"error":"Unauthorized"}` |  |
| FR17-BE-006 | Passed | 403 | 401/403 and no coupon is created | `{"error":"Forbidden"}` |  |
| FR17-BE-007 | Failed | 200 | 401/403 because only admin may create coupons | `{"response":{"message":"Coupon created","id":9},"verification":{"listStatus":200,"found":true,"coupon":{"id":9,"code":"FR17AMRAXT3RR007","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}}` | If created, backend checks token only and misses role authorization. |
| FR17-BE-008 | Passed | 200 | 200 success and created coupon has exact percent values | `{"response":{"message":"Coupon created","id":10},"verification":{"listStatus":200,"found":true,"coupon":{"id":10,"code":"FR17AMRAXT3RRP01","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}...` |  |
| FR17-BE-009 | Passed | 200 | 200 success and created coupon has exact fixed values | `{"response":{"message":"Coupon created","id":11},"verification":{"listStatus":200,"found":true,"coupon":{"id":11,"code":"FR17AMRAXT3RRF01","type":"fixed","discount_value":50000,"min_order_amount":100000,"expired_at":"2099-12-31","is_active":1,"max_uses_per_use...` |  |
| FR17-BE-010 | Passed | 500 | Reject duplicate SAVE10 | `{"error":"SQLITE_CONSTRAINT: UNIQUE constraint failed: coupons.code"}` | A 500 SQL UNIQUE error still means duplicate was rejected, but message quality should be reviewed manually. |
| FR17-BE-011 | Failed | 200 | Reject empty code | `{"response":{"message":"Coupon created","id":12},"verification":{"listStatus":200,"found":true,"coupon":{"id":12,"code":"","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}}` |  |
| FR17-BE-012 | Failed | 200 | Reject or trim whitespace-only code | `{"response":{"message":"Coupon created","id":13},"verification":{"listStatus":200,"found":true,"coupon":{"id":13,"code":"   ","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}}` |  |
| FR17-BE-013 | Failed | 200 | Reject missing required code | `{"response":{"message":"Coupon created","id":14},"verification":"code is missing/undefined; verify by response id"}` |  |
| FR17-BE-014 | Failed | 200 | Reject type outside percent/fixed | `{"response":{"message":"Coupon created","id":15},"verification":{"listStatus":200,"found":true,"coupon":{"id":15,"code":"FR17AMRAXT3RR014","type":"percentage","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":...` |  |
| FR17-BE-015 | Failed | 200 | Reject missing required type | `{"response":{"message":"Coupon created","id":16},"verification":{"listStatus":200,"found":true,"coupon":{"id":16,"code":"FR17AMRAXT3RR015","type":null,"discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}}` |  |
| FR17-BE-016 | Failed | 200 | Reject discount_value=0 | `{"response":{"message":"Coupon created","id":17},"verification":{"listStatus":200,"found":true,"coupon":{"id":17,"code":"FR17AMRAXT3RR016","type":"percent","discount_value":0,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}}` |  |
| FR17-BE-017 | Passed | 200 | Accept discount_value=1 | `{"response":{"message":"Coupon created","id":18},"verification":{"listStatus":200,"found":true,"coupon":{"id":18,"code":"FR17AMRAXT3RR017","type":"percent","discount_value":1,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}}` |  |
| FR17-BE-018 | Failed | 200 | Reject discount_value=-1 | `{"response":{"message":"Coupon created","id":19},"verification":{"listStatus":200,"found":true,"coupon":{"id":19,"code":"FR17AMRAXT3RR018","type":"percent","discount_value":-1,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}...` |  |
| FR17-BE-019 | Failed | 200 | Reject discount_value with wrong type | `{"response":{"message":"Coupon created","id":20},"verification":{"listStatus":200,"found":true,"coupon":{"id":20,"code":"FR17AMRAXT3RR019","type":"percent","discount_value":"abc","min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":...` |  |
| FR17-BE-020 | Failed | 200 | Reject min_order_amount=-1 | `{"response":{"message":"Coupon created","id":21},"verification":{"listStatus":200,"found":true,"coupon":{"id":21,"code":"FR17AMRAXT3RR020","type":"percent","discount_value":10,"min_order_amount":-1,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}...` |  |
| FR17-BE-021 | Passed | 200 | Accept min_order_amount=0 | `{"response":{"message":"Coupon created","id":22},"verification":{"listStatus":200,"found":true,"coupon":{"id":22,"code":"FR17AMRAXT3RR021","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}...` |  |
| FR17-BE-022 | Passed | 200 | Accept min_order_amount=1 | `{"response":{"message":"Coupon created","id":23},"verification":{"listStatus":200,"found":true,"coupon":{"id":23,"code":"FR17AMRAXT3RR022","type":"percent","discount_value":10,"min_order_amount":1,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}...` |  |
| FR17-BE-023 | Failed | 200 | Reject missing expired_at | `{"response":{"message":"Coupon created","id":24},"verification":{"listStatus":200,"found":true,"coupon":{"id":24,"code":"FR17AMRAXT3RR023","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":null,"is_active":1,"max_uses_per_user":1}}}` |  |
| FR17-BE-024 | Failed | 200 | Reject expired_at=not-a-date | `{"response":{"message":"Coupon created","id":25},"verification":{"listStatus":200,"found":true,"coupon":{"id":25,"code":"FR17AMRAXT3RR024","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"not-a-date","is_active":1,"max_uses_per_user":1}}...` |  |
| FR17-BE-025 | Passed | 200 | Record whether past expiry date is accepted or rejected | `{"response":{"message":"Coupon created","id":26},"verification":{"listStatus":200,"found":true,"coupon":{"id":26,"code":"FR17AMRAXT3RR025","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2020-01-01","is_active":1,"max_uses_per_user":1}}...` | Spec is unclear; this case records behavior and should be interpreted manually. |
| FR17-BE-026 | Failed | 200 | Reject max_uses_per_user=0 | `{"response":{"message":"Coupon created","id":27},"verification":{"listStatus":200,"found":true,"coupon":{"id":27,"code":"FR17AMRAXT3RR026","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}...` | Backend may coerce 0 to default 1; that still violates explicit boundary validation. |
| FR17-BE-027 | Passed | 200 | Accept max_uses_per_user=1 | `{"response":{"message":"Coupon created","id":28},"verification":{"listStatus":200,"found":true,"coupon":{"id":28,"code":"FR17AMRAXT3RR027","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}...` |  |
| FR17-BE-028 | Passed | 200 | Accept max_uses_per_user=2 | `{"response":{"message":"Coupon created","id":29},"verification":{"listStatus":200,"found":true,"coupon":{"id":29,"code":"FR17AMRAXT3RR028","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":2}}...` |  |
| FR17-BE-029 | Failed | 200 | Reject wrong JSON data types | `{"response":{"message":"Coupon created","id":30},"verification":{"listStatus":200,"found":true,"coupon":{"id":30,"code":"FR17AMRAXT3RR029","type":"1","discount_value":"ten","min_order_amount":"[object Object]","expired_at":"[object Object]","is_active":1,"max_...` |  |
| FR17-BE-030 | Passed | 200 | Reject protected fields or ignore id/is_active override | `{"response":{"message":"Coupon created","id":31},"verification":{"listStatus":200,"found":true,"coupon":{"id":31,"code":"FR17AMRAXT3RR030","type":"percent","discount_value":10,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}}...` | Accepted is OK only if protected fields are ignored. |
| FR17-BE-031 | Passed | 401 | 401/403 and coupon remains | `{"response":{"error":"Unauthorized"},"beforeCount":31,"afterCount":31,"stillExists":true}` |  |
| FR17-BE-032 | Passed | 403 | 401/403 and coupon remains | `{"response":{"error":"Forbidden"},"beforeCount":32,"afterCount":32,"stillExists":true}` |  |
| FR17-BE-033 | Failed | 200 | 401/403 and coupon remains because only admin may delete coupons | `{"response":{"message":"Coupon deleted"},"beforeCount":33,"afterCount":32,"stillExists":false}` | If deleted, backend checks token only and misses role authorization. |
| FR17-BE-034 | Passed | 200 | 200 success and target coupon no longer exists | `{"response":{"message":"Coupon deleted"},"beforeCount":33,"afterCount":32,"stillExists":false}` |  |
| FR17-BE-035 | Failed | 200 | 404 or clear not-found error; list remains unchanged | `{"response":{"message":"Coupon deleted"},"beforeCount":32,"afterCount":32,"stillExists":false}` |  |
| FR17-BE-036 | Failed | 200 | Reject invalid id format | `{"response":{"message":"Coupon deleted"},"beforeCount":32,"afterCount":32,"stillExists":false}` |  |
| FR17-BE-037 | Failed | 404 | PUT /api/admin/coupons/:id supports valid update if full CRUD is required | `{"raw":"<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Error</title>\n</head>\n<body>\n<pre>Cannot PUT /api/admin/coupons/36</pre>\n</body>\n</html>\n"}` | If this returns 404, update/edit is missing for full CRUD interpretation. |

## Suggested Bug Mapping

- Role authorization failures: `BUG-FR17-001`.
- Missing/empty/invalid `code` or `type`: `BUG-FR17-002`.
- Invalid `discount_value`: `BUG-FR17-003`.
- Negative `min_order_amount`: `BUG-FR17-004`.
- Missing/invalid `expired_at`: `BUG-FR17-005`.
- Invalid `max_uses_per_user` or wrong JSON types: `BUG-FR17-006`.
- Invalid/non-existing delete id accepted: `BUG-FR17-007`.
- Missing update endpoint: `BUG-FR17-008`.
