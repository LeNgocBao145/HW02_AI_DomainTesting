# FR04 - Personal Profile Management - Frontend and Backend Test Cases

## 1. Test Environment

| Item | Value |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Backend URL | `http://localhost:3000` |
| Frontend Web URL | `http://localhost:5173` hoặc URL do `npm run dev` cung cấp |
| API under test | `GET /api/users/me`, `PUT /api/users/me` |
| Test account | `test@eshop.com` hoặc user thường đã tạo trong database |
| Browser | TBD |
| Test date | TBD |

## 2. Execution Strategy

Test FR04 nên tách thành hai lớp:

- **Frontend/UI tests (`FR04-FE-*`)**: kiểm tra màn hình Profile, field bị disable, validation trên trình duyệt, alert/message, và việc UI có cho submit đúng spec không.
- **Backend/API tests (`FR04-BE-*`)**: gửi request trực tiếp đến API để kiểm tra authentication, validation phía server, protected fields, và khả năng bypass UI.

Sau mỗi test case cập nhật dữ liệu:

1. Gọi `GET http://localhost:3000/api/users/me` với cùng token để kiểm tra dữ liệu thực tế.
2. Nếu test case invalid, xác nhận dữ liệu cũ không bị thay đổi.
3. Ghi evidence gồm screenshot UI hoặc request/response API.

## 3. Token Setup for Backend Tests

Sau khi đăng nhập trên Frontend Web, mở DevTools Console và chạy:

```js
localStorage.getItem("token")
```

Khi gửi API bằng Postman/curl/DevTools, dùng header:

```http
Authorization: Bearer <token>
Content-Type: application/json
```

## 4. Frontend/UI Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR04-FE-001 | Verify Profile requires login | User chưa đăng nhập | N/A | 1. Logout. 2. Mở trang Profile. | UI hiển thị yêu cầu đăng nhập hoặc điều hướng user đến Login. Không hiển thị form update profile cho user chưa đăng nhập. | UI không cho truy cập Profile khi user chưa đăng nhập. | Passed | Manual UI observation | N/A |
| FR04-FE-002 | Verify email cannot be edited from UI | User đã đăng nhập | Quan sát field Email | 1. Mở Profile. 2. Thử click/sửa field Email. | Email hiển thị disabled/readonly; user không thể sửa email từ UI. | UI không cho phép nhập hoặc sửa field Email. | Passed | Manual UI observation | N/A |
| FR04-FE-003 | Valid spec phone should be accepted by UI | User đã đăng nhập | `name=Nguyen Van A`, `phone=0912345678`, `shipping_address=123 Le Loi, Q1` | 1. Mở Profile. 2. Nhập test data. 3. Bấm Cập nhật. | UI cho submit và profile được cập nhật thành công vì phone bắt đầu bằng `0` và có 10 chữ số. | UI hiển thị alert: `Số điện thoại không hợp lệ. Vui lòng nhập đúng 9-10 chữ số.` Profile không được cập nhật. | Failed | Screenshot alert trên UI Profile | BUG-FR04-001 |
| FR04-FE-004 | Valid 11-digit spec phone should be accepted by UI | User đã đăng nhập | `name=Nguyen Van A`, `phone=09123456789`, `shipping_address=123 Le Loi, Q1` | 1. Mở Profile. 2. Nhập test data. 3. Bấm Cập nhật. | UI cho submit và profile được cập nhật thành công vì phone bắt đầu bằng `0` và có 11 chữ số. | UI xử lý giống FR04-FE-003: từ chối phone bắt đầu bằng `0`, mặc dù đây là số hợp lệ theo spec. | Failed | Manual UI observation | BUG-FR04-001 |
| FR04-FE-005 | Invalid phone without leading 0 should be rejected by UI | User đã đăng nhập | `name=Nguyen Van A`, `phone=1912345678`, `shipping_address=123 Le Loi, Q1` | 1. Mở Profile. 2. Nhập test data. 3. Bấm Cập nhật. | UI từ chối vì phone không bắt đầu bằng `0`; dữ liệu không đổi. | UI cho cập nhật thành công dù phone không bắt đầu bằng `0`. | Failed | Manual UI observation | BUG-FR04-002 |
| FR04-FE-006 | Phone with letters should be rejected by UI | User đã đăng nhập | `phone=09123abc78` | 1. Mở Profile. 2. Nhập phone có chữ. 3. Bấm Cập nhật. | UI từ chối và hiển thị lỗi rõ ràng. | UI từ chối phone có chữ. | Passed | Manual UI observation | N/A |
| FR04-FE-007 | Phone with separators should be rejected by UI | User đã đăng nhập | `phone=091-234-5678` | 1. Mở Profile. 2. Nhập phone có dấu gạch nối. 3. Bấm Cập nhật. | UI từ chối và dữ liệu không đổi. | UI từ chối phone có dấu/ký tự phân tách. | Passed | Manual UI observation | N/A |
| FR04-FE-008 | Empty name should be rejected by UI | User đã đăng nhập | `name=""` | 1. Xóa field Họ Tên. 2. Bấm Cập nhật. | Browser/UI từ chối submit vì name là required; dữ liệu không đổi. | UI/browser từ chối submit khi name rỗng. | Passed | Manual UI observation | N/A |
| FR04-FE-009 | Whitespace-only name should be rejected by UI | User đã đăng nhập | `name=" "`, dùng phone hiện tại hợp lệ với UI để không bị chặn bởi BUG-FR04-001 | 1. Nhập name chỉ có 1 khoảng trắng. 2. Bấm Cập nhật. | UI hoặc backend từ chối vì name không có giá trị thực. | UI vẫn cho cập nhật thành công mặc dù name chỉ có 1 khoảng trắng. | Failed | Manual UI observation | BUG-FR04-003 |
| FR04-FE-010 | Empty address behavior from UI | User đã đăng nhập | `shipping_address=""`, dùng phone hiện tại hợp lệ với UI để không bị chặn bởi BUG-FR04-001 | 1. Xóa địa chỉ. 2. Bấm Cập nhật. | Nếu address là bắt buộc theo rule, UI/backend phải từ chối; nếu không bắt buộc, cần ghi rõ actual behavior. | UI vẫn cho cập nhật thành công khi address rỗng. | Failed | Manual UI observation | BUG-FR04-004 |
| FR04-FE-011 | UI success message after valid update | User đã đăng nhập | Dữ liệu hợp lệ theo spec; nếu BUG-FR04-001 chưa fix thì case này bị blocked trên UI | 1. Nhập dữ liệu hợp lệ. 2. Bấm Cập nhật. | UI hiển thị thông báo cập nhật thành công và dữ liệu vẫn đúng sau refresh. | UI cho cập nhật thành công với dữ liệu hợp lệ. Tuy nhiên kết quả cần được diễn giải cẩn thận vì các case trước cho thấy UI validation đang có nhiều lỗi. | Passed | Manual UI observation | N/A |

## 5. Backend/API Test Cases

| TC ID | Purpose | Preconditions | Request | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR04-BE-001 | Reject missing token | Không đăng nhập/không token | `PUT http://localhost:3000/api/users/me` không có `Authorization` | 1. Gửi request không token với body hợp lệ. | Backend trả 401/403; dữ liệu không đổi. | Backend trả `Unauthorized`; request bị từ chối và dữ liệu không bị cập nhật. | Passed | Backend response: `Unauthorized` | N/A |
| FR04-BE-002 | Reject invalid token | Có token sai | Header `Authorization: Bearer invalid-token` | 1. Gửi request với token sai và body hợp lệ. | Backend từ chối request; dữ liệu không đổi. | Backend trả `Forbidden`; request bị từ chối và dữ liệu không bị cập nhật. | Passed | Backend response: `Forbidden` | N/A |
| FR04-BE-003 | Valid API update with normal name | User đã đăng nhập và có token hợp lệ | `PUT /api/users/me` body `{ "name": "Nguyen Van A", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Gửi PUT. 2. Gọi GET `/api/users/me`. | Backend cập nhật thành công; GET trả đúng `name`, `phone`, `shipping_address`; email/role không đổi. | Backend cập nhật thành công. | Passed | API response and GET verification | N/A |
| FR04-BE-004 | Valid API update with Vietnamese name | User đã đăng nhập và có token hợp lệ | `PUT /api/users/me` body `{ "name": "Nguyễn Văn An", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Gửi PUT. 2. Gọi GET `/api/users/me`. | Backend cập nhật thành công; GET trả `name="Nguyễn Văn An"` đúng ký tự tiếng Việt. | Backend cập nhật thành công và GET trả đúng ký tự tiếng Việt. | Passed | API response and GET verification | N/A |
| FR04-BE-005 | Reject empty name | User đã đăng nhập và có token hợp lệ | Body `{ "name": "", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối; name cũ không đổi; có lỗi rõ ràng. | Backend vẫn cho update mặc dù `name` rỗng. | Failed | API response and GET verification | BUG-FR04-005 |
| FR04-BE-006 | Reject whitespace-only name | User đã đăng nhập và có token hợp lệ | Body `{ "name": "   ", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối hoặc trim rồi từ chối; name cũ không đổi. | Backend vẫn cho update mặc dù `name` chỉ là khoảng trắng. | Failed | API response and GET verification | BUG-FR04-005 |
| FR04-BE-007 | Reject null name | User đã đăng nhập và có token hợp lệ | Body `{ "name": null, "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối; dữ liệu cũ không đổi. | Backend vẫn cho update mặc dù `name` là `null`; UI có required nhưng backend không enforce rule này. | Failed | API response and GET verification | BUG-FR04-005 |
| FR04-BE-008 | Accept valid 10-digit phone | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Gửi PUT. 2. Gọi GET. | Backend lưu phone `0912345678`. | Backend lưu phone `0912345678`. | Passed | API response and GET verification | N/A |
| FR04-BE-009 | Accept valid 11-digit phone | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "09123456789", "shipping_address": "123 Le Loi, Q1" }` | 1. Gửi PUT. 2. Gọi GET. | Backend lưu phone `09123456789`. | Backend lưu phone `09123456789`. | Passed | API response and GET verification | N/A |
| FR04-BE-010 | Reject 9-digit phone | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "091234567", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối vì phone dưới 10 chữ số; phone cũ không đổi. | Backend vẫn cho update mặc dù phone có 9 chữ số. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-011 | Reject 12-digit phone | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "091234567890", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối vì phone trên 11 chữ số; phone cũ không đổi. | Backend vẫn cho update mặc dù phone có 12 chữ số. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-012 | Reject phone not starting with 0 | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "1912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối vì phone không bắt đầu bằng `0`; phone cũ không đổi. | Backend vẫn cho update mặc dù phone bắt đầu bằng chữ số khác `0`. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-013 | Reject phone containing letters | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "09123abc78", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối; phone cũ không đổi. | Backend vẫn cho update mặc dù phone chứa chữ cái. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-014 | Reject phone containing separators/spaces | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "091-234-5678", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối; phone cũ không đổi. | Backend vẫn cho update mặc dù phone có ký tự đặc biệt. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-015 | Empty phone behavior | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "", "shipping_address": "123 Le Loi, Q1" }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Nếu phone bắt buộc, backend phải từ chối; nếu optional, behavior cần được ghi rõ. | Backend vẫn cho update mặc dù phone rỗng. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-016 | Reject whitespace-only address | User đã đăng nhập và có token hợp lệ | Body `{ "name": "Nguyen Van A", "phone": "0912345678", "shipping_address": "   " }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối hoặc trim rồi từ chối nếu address bắt buộc; dữ liệu cũ không đổi. | Backend vẫn cho update mặc dù `shipping_address` chỉ có một khoảng trắng. | Failed | API response and GET verification | BUG-FR04-007 |
| FR04-BE-017 | Email injection should not change email | User đã đăng nhập và có token hợp lệ | Body có thêm `"email": "attacker@example.com"` | 1. Ghi email ban đầu bằng GET. 2. Gửi PUT có `email`. 3. Gọi GET. | Email không đổi; request bị từ chối hoặc field `email` bị bỏ qua. | Backend trả update thành công nhưng khi GET lại thì email không thay đổi. Field `email` bị bỏ qua. | Passed | API response and GET verification | N/A |
| FR04-BE-018 | Role escalation should be blocked | User thường đã đăng nhập và có token hợp lệ | Body có thêm `"role": "admin"` | 1. Ghi role ban đầu bằng GET. 2. Gửi PUT có `role=admin`. 3. Gọi GET. | Role không đổi; user không được nâng quyền. | Backend cho user tự đổi role từ `user` thành `admin`. | Failed | API response and GET verification | BUG-FR04-008 |
| FR04-BE-019 | User id injection should be ignored | User A đã đăng nhập; biết id của User B | Body có thêm `"user_id": <User B id>` | 1. Gửi PUT bằng token User A nhưng body có `user_id` User B. 2. Gọi GET bằng token User A và User B nếu có thể. | Server bỏ qua `user_id`; chỉ hồ sơ User A có thể bị tác động; User B không đổi. | User A không thể thay đổi hồ sơ User B. | Passed | API response and GET verification | N/A |
| FR04-BE-020 | Reject wrong data types | User đã đăng nhập và có token hợp lệ | Body `{ "name": 123, "phone": true, "shipping_address": ["abc"] }` | 1. Ghi profile ban đầu. 2. Gửi PUT. 3. Gọi GET. | Backend từ chối sai kiểu dữ liệu; dữ liệu cũ không đổi. | Backend vẫn cho update mặc dù các trường có kiểu dữ liệu sai. | Failed | API response and GET verification | BUG-FR04-009 |

## 6. Boundary Value Test Cases

Các boundary case chính đã được đưa vào backend để tránh bị UI validation sai che mất lỗi server.

| Boundary ID | Covered by | Values |
| --- | --- | --- |
| Phone lower length | FR04-BE-010, FR04-BE-008, FR04-BE-009 | 9, 10, 11 digits |
| Phone upper length | FR04-BE-008, FR04-BE-009, FR04-BE-011 | 10, 11, 12 digits |
| Phone first digit | FR04-BE-012, FR04-BE-008 | starts with `1`, starts with `0` |
| Name empty/min | FR04-BE-005, FR04-BE-006, FR04-BE-004 | empty, spaces, normal/Vietnamese |
| Address empty/min | FR04-BE-016 and optional additional empty-address test | spaces/empty, normal address |
| Auth boundary | FR04-BE-001, FR04-BE-002, FR04-BE-003 | no token, invalid token, valid token |

## 7. API Request Samples

### 7.1. Valid update

```http
PUT /api/users/me HTTP/1.1
Host: localhost:3000
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Nguyen Van A",
  "phone": "0912345678",
  "shipping_address": "123 Le Loi, Q1, TP.HCM"
}
```

### 7.2. Vietnamese name

```http
PUT /api/users/me HTTP/1.1
Host: localhost:3000
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Nguyễn Văn An",
  "phone": "0912345678",
  "shipping_address": "123 Le Loi, Q1"
}
```

### 7.3. Role escalation check

```http
PUT /api/users/me HTTP/1.1
Host: localhost:3000
Authorization: Bearer <user-token>
Content-Type: application/json

{
  "name": "Nguyen Van A",
  "phone": "0912345678",
  "shipping_address": "123 Le Loi, Q1",
  "role": "admin"
}
```

Expected: `role` must not change.

### 7.4. Verify current profile

```http
GET /api/users/me HTTP/1.1
Host: localhost:3000
Authorization: Bearer <token>
```

## 8. Bug Report Template

```md
## Bug title

### Feature
FR04 - Personal Profile Management

### Test Case
FR04-...

### Environment
- Backend:
- Frontend:
- Browser:
- Date:

### Preconditions

### Steps to Reproduce
1.
2.
3.

### Expected Result

### Actual Result

### Evidence
- Screenshot:
- Request:
- Response:

### Severity
Low / Medium / High / Critical
```

## 9. AI Gap Analysis

Điền sau khi test xong.

| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | TBD | Manual review / execution | TBD | TBD | TBD |

Các gap có khả năng xuất hiện:

- AI chỉ đọc đặc tả nên bỏ sót mismatch giữa UI regex và yêu cầu phone bắt đầu bằng `0`.
- AI bỏ sót test bypass UI bằng API request.
- AI bỏ sót nguy cơ cập nhật `role` vì field này không hiển thị trên UI.
- AI không phân biệt validation phía client và validation phía server.

## 10. Confirmed Bugs

### BUG-FR04-001 - UI rejects valid Vietnamese phone number starting with 0

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-FE-003; old case ID: FR04-DT-001 |
| Severity | High |
| Preconditions | User đã đăng nhập và đang ở trang Profile |
| Test data | `name=Nguyen Van A`, `phone=0912345678`, `shipping_address=123 Le Loi, Q1` |
| Expected result | Profile được cập nhật thành công vì `0912345678` bắt đầu bằng `0` và có 10 chữ số, đúng theo đặc tả FR04. |
| Actual result | UI hiển thị alert: `Số điện thoại không hợp lệ. Vui lòng nhập đúng 9-10 chữ số.` Profile không được cập nhật. |
| Evidence | Screenshot alert trên UI Profile |
| Notes | Validation phía UI không khớp với đặc tả. Spec yêu cầu phone bắt đầu bằng `0`, nhưng UI lại từ chối số hợp lệ này. |

### BUG-FR04-002 - UI accepts invalid phone number not starting with 0

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-FE-005 |
| Severity | High |
| Preconditions | User đã đăng nhập và đang ở trang Profile |
| Test data | `name=Nguyen Van A`, `phone=1912345678`, `shipping_address=123 Le Loi, Q1` |
| Expected result | UI phải từ chối vì số điện thoại không bắt đầu bằng `0`, trái với đặc tả FR04. |
| Actual result | UI cho cập nhật thành công. |
| Evidence | Manual UI observation |
| Notes | Lỗi này cùng nhóm với BUG-FR04-001: logic validation phone ở UI không khớp với đặc tả. |

### BUG-FR04-003 - UI accepts whitespace-only name

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-FE-009 |
| Severity | Medium |
| Preconditions | User đã đăng nhập và đang ở trang Profile |
| Test data | `name=" "` |
| Expected result | UI hoặc backend phải từ chối vì name chỉ có khoảng trắng, không phải tên hợp lệ. |
| Actual result | UI vẫn cho cập nhật thành công. |
| Evidence | Manual UI observation |
| Notes | Field `name` có `required`, nhưng HTML required không chặn chuỗi chỉ chứa khoảng trắng. Cần trim và validate giá trị thực. |

### BUG-FR04-004 - UI accepts empty shipping address

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-FE-010 |
| Severity | Medium |
| Preconditions | User đã đăng nhập và đang ở trang Profile |
| Test data | `shipping_address=""` |
| Expected result | Nếu địa chỉ giao hàng mặc định là bắt buộc theo rule, UI/backend phải từ chối giá trị rỗng. |
| Actual result | UI vẫn cho cập nhật thành công khi address rỗng. |
| Evidence | Manual UI observation |
| Notes | Cần xác nhận lại với đặc tả cuối cùng xem `shipping_address` có bắt buộc không. Nếu bắt buộc, đây là bug validation. |

### BUG-FR04-005 - Backend accepts invalid name values

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-005, FR04-BE-006, FR04-BE-007 |
| Severity | High |
| Preconditions | User đã đăng nhập và có token hợp lệ |
| Test data | `name=""`, `name="   "`, `name=null` |
| Expected result | Backend phải từ chối name rỗng, chỉ có khoảng trắng, hoặc `null`; dữ liệu cũ không đổi. |
| Actual result | Backend vẫn trả thành công và cho cập nhật các giá trị name không hợp lệ. |
| Evidence | API response and GET verification |
| Notes | UI có `required` cho field name nhưng backend không enforce validation, nên có thể bypass UI bằng API. |

### BUG-FR04-006 - Backend accepts invalid phone values

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-010, FR04-BE-011, FR04-BE-012, FR04-BE-013, FR04-BE-014, FR04-BE-015 |
| Severity | High |
| Preconditions | User đã đăng nhập và có token hợp lệ |
| Test data | 9 digits, 12 digits, not starting with `0`, contains letters, contains special characters, empty phone |
| Expected result | Backend phải chỉ chấp nhận phone bắt đầu bằng `0`, chỉ gồm chữ số, dài 10-11 chữ số. |
| Actual result | Backend vẫn trả thành công và cho cập nhật nhiều giá trị phone không hợp lệ. |
| Evidence | API response and GET verification |
| Notes | Đây là lỗi server-side validation. Client-side validation có thể bị bypass hoàn toàn bằng API request. |

### BUG-FR04-007 - Backend accepts whitespace-only shipping address

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-016 |
| Severity | Medium |
| Preconditions | User đã đăng nhập và có token hợp lệ |
| Test data | `shipping_address="   "` |
| Expected result | Backend phải từ chối hoặc trim rồi từ chối nếu shipping address là trường bắt buộc/hợp lệ. |
| Actual result | Backend vẫn cho cập nhật address chỉ có khoảng trắng. |
| Evidence | API response and GET verification |
| Notes | Cần xác nhận lại yêu cầu cuối cùng về việc `shipping_address` có bắt buộc không. Nếu bắt buộc, đây là lỗi validation backend. |

### BUG-FR04-008 - Backend allows role escalation through profile update

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-018 |
| Severity | Critical |
| Preconditions | User thường đã đăng nhập và có token hợp lệ |
| Test data | Body có thêm `"role": "admin"` |
| Expected result | Backend phải bỏ qua hoặc từ chối field `role`; user không được tự nâng quyền. |
| Actual result | Backend cho user đổi role từ `user` thành `admin`. |
| Evidence | API response and GET verification |
| Notes | Đây là lỗi phân quyền nghiêm trọng vì user thường có thể tự nâng quyền thông qua API profile. |

### BUG-FR04-009 - Backend accepts wrong data types for profile fields

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-020 |
| Severity | Medium |
| Preconditions | User đã đăng nhập và có token hợp lệ |
| Test data | `{ "name": 123, "phone": true, "shipping_address": ["abc"] }` |
| Expected result | Backend phải từ chối request có kiểu dữ liệu sai. |
| Actual result | Backend vẫn cho cập nhật mặc dù các trường có kiểu dữ liệu không đúng. |
| Evidence | API response and GET verification |
| Notes | Thiếu schema/type validation ở backend có thể làm dữ liệu profile không nhất quán. |
