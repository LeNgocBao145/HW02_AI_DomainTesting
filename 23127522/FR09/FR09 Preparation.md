# FR09 - Discount Coupons - Preparation

## 1. Goal

FR09 cho phép người dùng nhập mã giảm giá tại bước Checkout. Hệ thống chỉ được áp dụng coupon khi tất cả điều kiện nghiệp vụ đều thỏa mãn, sau đó trả về `discount_amount` và `final_amount` đúng công thức.

## 2. Test Setup

| Item | Value |
| --- | --- |
| Backend | `http://localhost:3000` |
| Frontend Web | `http://localhost:5173` hoặc URL do `npm run dev` cung cấp |
| UI page | `frontend-web/src/pages/Checkout.jsx`, route dự kiến `/checkout` |
| API endpoints | `POST /api/apply-coupon`, `POST /api/coupon-usage`, `POST /api/checkout` |
| Seed data | `SAVE10`, `BIGBUY`, `VIP100`, `EXPIRED` trong `backend/database.js` |
| Test account | User thường đã đăng nhập |

## 3. Scope

In scope:

- Nhập và áp dụng coupon ở Checkout UI.
- Kiểm tra 5 điều kiện áp dụng coupon: tồn tại/active, còn hạn, đủ min order, đã đăng nhập, chưa dùng hết lượt.
- Kiểm tra công thức giảm giá cho `percent` và `fixed`.
- Kiểm tra BVA quanh `min_order_amount` và `max_uses_per_user`.
- Kiểm tra backend/API bypass: không token, giả mạo `user_id`, sai kiểu dữ liệu, giá trị âm.

Out of scope:

- CRUD coupon của admin, thuộc FR17.
- Toàn bộ quy trình đặt hàng ngoài phần coupon, trừ khi cần để ghi nhận coupon usage.
- Payment gateway thật.

## 4. Business Rules

| ID | Rule | Expected behavior |
| --- | --- | --- |
| BR1 | Coupon must exist and be active | `code` phải tồn tại trong DB và `is_active = 1`. |
| BR2 | Coupon must not be expired | Ngày hiện tại phải trước `expired_at`. Với ngày test hiện tại 2026-07-07, `EXPIRED` hết hạn vì `expired_at=2020-01-01`. |
| BR3 | Order total must meet threshold | `total_amount >= min_order_amount`. |
| BR4 | User must be logged in | User phải có JWT token hợp lệ để áp dụng coupon. |
| BR5 | Usage limit must not be exceeded | Số lần user đã dùng coupon phải `< max_uses_per_user`. |
| BR6 | Percent discount formula | `discount_amount = total_amount * discount_value / 100`. |
| BR7 | Fixed discount formula | `discount_amount = discount_value`. |
| BR8 | Final amount formula | `final_amount = total_amount - discount_amount` và không được âm. |
| BR9 | Coupon usage must be bound to authenticated user | Server không được tin `user_id` do client gửi trực tiếp nếu đã có token. |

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
| DV1 | Authentication state | JWT token hợp lệ của user đang đăng nhập | Không token, token sai, user_id tự gửi không khớp token |
| DV2 | Coupon code existence | `SAVE10`, `BIGBUY`, `VIP100`, `EXPIRED` có trong DB | Code không tồn tại, rỗng, chỉ khoảng trắng, sai kiểu dữ liệu |
| DV3 | Coupon active state | `is_active = 1` | `is_active = 0` hoặc coupon bị vô hiệu hóa |
| DV4 | Expiry state | `expired_at` sau ngày hiện tại | `expired_at` bằng/trước ngày hiện tại |
| DV5 | Order total | Số dương, đủ min order | Nhỏ hơn min, bằng biên nếu code dùng sai `>`, số âm, 0, `null`, sai kiểu |
| DV6 | Discount type | `percent`, `fixed` | Type khác, rỗng, sai kiểu nếu dữ liệu bị tạo sai |
| DV7 | Usage count | `usage_count < max_uses_per_user` | `usage_count >= max_uses_per_user` |
| DV8 | Request source | Checkout UI đã đăng nhập, API có token hợp lệ | API trực tiếp không token hoặc giả mạo `user_id` |

## 7. Domain Partitions

### Coupon code

- C1.1: Code tồn tại và active: `SAVE10`, `BIGBUY`, `VIP100`.
- C1.2: Code tồn tại nhưng hết hạn: `EXPIRED`.
- C1.3: Code không tồn tại: `NOPE`.
- C1.4: Code rỗng hoặc chỉ khoảng trắng.
- C1.5: Code lowercase/mixed case: `save10`, `Save10`.

### Expiry

- C2.1: `expired_at=2099-12-31`, còn hạn.
- C2.2: `expired_at=2020-01-01`, đã hết hạn.
- C2.3: `expired_at` đúng ngày hiện tại 2026-07-07, cần xác nhận rule "trước expired_at" có loại ngày bằng hay không.

### Min order

- C3.1: `total_amount < min_order_amount`.
- C3.2: `total_amount = min_order_amount`.
- C3.3: `total_amount > min_order_amount`.
- C3.4: `total_amount` âm, 0, `null`, sai kiểu.

### Login/user identity

- C4.1: User đăng nhập, token hợp lệ.
- C4.2: Không đăng nhập/không token.
- C4.3: Token sai.
- C4.4: Body có `user_id` khác với user đăng nhập.
- C4.5: Body có `user_id` nhưng không có token.

### Usage limit

- C5.1: Coupon chưa từng dùng.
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
| B1 | `SAVE10.min_order_amount=300000` | 299999 | 300000 | 300001 | Invalid, Valid, Valid |
| B2 | `BIGBUY.min_order_amount=500000` | 499999 | 500000 | 500001 | Invalid, Valid, Valid |
| B3 | `VIP100.max_uses_per_user=2` | 1 use | 2 uses | 3 uses | Valid, Invalid, Invalid |
| B4 | `SAVE10.max_uses_per_user=1` | 0 uses | 1 use | 2 uses | Valid, Invalid, Invalid |
| B5 | Expiry date | 2026-07-08 | 2026-07-07 | 2026-07-06 | Valid, needs confirmation, Invalid |
| B6 | Total amount positivity | -1 | 0 | 1 | Invalid, Invalid, still below min |

## 9. Risks to Verify

| Risk ID | Observation from code | Planned verification |
| --- | --- | --- |
| R1 | `POST /api/apply-coupon` does not use `authenticateToken`; it accepts `user_id` from body. | Test API without token and with spoofed `user_id`. |
| R2 | Backend checks `total_amount > coupon.min_order_amount`, while spec requires `>=`. | Test totals exactly equal to 300000 and 500000. |
| R3 | Percent formula in backend appears to use `total_amount * (1 - coupon.discount_value)` instead of `total_amount * discount_value / 100`. | Test `SAVE10` with total 500000; expected discount 50000 and final 450000. |
| R4 | Checkout UI exposes editable total amount. | Test user lowering/raising `editableTotal` before applying coupon. |
| R5 | Usage limit is checked by `user_id` from body and recorded later by `/api/coupon-usage`. | Test max usage and spoofed user_id behavior. |
| R6 | `apply-coupon` may allow unauthenticated coupon calculation. | Test no-token API request. |
| R7 | Need to verify whether frontend correctly uppercases coupon code. | Test `save10` in UI. |

## 10. Execution Checklist

- [ ] Start backend with `node server.js`.
- [ ] Start frontend web with `npm run dev`.
- [ ] Seed/reset DB if a clean coupon usage state is needed.
- [ ] Login as normal user and add product(s) to cart.
- [ ] Open checkout page.
- [ ] Execute frontend/UI tests.
- [ ] Get token from `localStorage.getItem("token")`.
- [ ] Execute backend/API tests with Postman/curl/DevTools.
- [ ] For usage limit tests, create coupon usage records through checkout or direct setup.
- [ ] Record actual result, status, evidence, and bug ID.
- [ ] Update AI gap analysis after execution.
