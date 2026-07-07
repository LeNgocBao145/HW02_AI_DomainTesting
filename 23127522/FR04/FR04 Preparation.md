# FR04 - Personal Profile Management - Preparation

## 1. Mục tiêu

Tài liệu này chuẩn bị cho kiểm thử **FR04 - Personal Profile Management** theo mục 6 của HW02:

- Áp dụng Domain Testing để xác định miền dữ liệu và thiết kế test case.
- Áp dụng Boundary Value Analysis để xác định các giá trị biên quan trọng.
- Chuẩn bị cơ sở để thực thi test, ghi nhận bug, và viết AI gap analysis.

## 2. Thông tin chạy hệ thống

Theo `eshop-sut/setup_guide.md`, để test FR04 cần chạy:

- Backend API: `eshop-sut/backend`
  - Cài dependency nếu cần: `npm install`
  - Seed/reset database nếu cần: `node database.js`
  - Chạy server: `node server.js`
  - URL mặc định: `http://localhost:3000`
- Frontend Web: `eshop-sut/frontend-web`
  - Cài dependency nếu cần: `npm install`
  - Chạy app: `npm run dev`
  - URL thường gặp: `http://localhost:5173`

Mục 4 trong `setup_guide.md` là Web Admin, phù hợp hơn với FR17. FR04 là chức năng hồ sơ người dùng trên Frontend Web, nên không bắt buộc chạy Web Admin khi test FR04.

## 3. Phạm vi kiểm thử

FR04 cho phép user đã đăng nhập cập nhật hồ sơ cá nhân:

- `name`: họ tên.
- `phone`: số điện thoại.
- `shipping_address`: địa chỉ giao hàng mặc định.

Các trường không được phép thay đổi qua FR04:

- `email`.
- `role`.
- Hồ sơ của user khác.

Ngoài phạm vi FR04:

- Lịch sử đơn hàng.
- Hủy đơn hàng.
- Các chức năng admin.

## 4. Nguồn tham khảo

- `eshop-sut/README.md`, mục FR-04.
- `eshop-sut/api_specification.md`, mục `GET /api/users/me` và `PUT /api/users/me`.
- `eshop-sut/frontend-web/src/pages/Profile.jsx`.
- `eshop-sut/backend/server.js`.
- `2026.HW02.Domain Testing_vi.md`, mục 6.

## 5. Business Rules

| ID | Rule | Expected behavior |
| --- | --- | --- |
| BR1 | Authentication required | Chỉ user có token hợp lệ mới được xem/cập nhật hồ sơ. |
| BR2 | Self-profile only | User chỉ cập nhật hồ sơ của chính mình; server lấy user id từ JWT token. |
| BR3 | Editable fields | Chỉ `name`, `phone`, `shipping_address` được phép cập nhật. |
| BR4 | Email protection | `email` không được đổi từ UI hoặc API update profile. |
| BR5 | Role protection | `role` không được đổi từ UI hoặc API update profile. |
| BR6 | Phone format | Phone hợp lệ bắt đầu bằng `0`, chỉ gồm chữ số, dài 10-11 chữ số. |
| BR7 | Name validity | `name` không được rỗng hoặc chỉ chứa khoảng trắng. |
| BR8 | Address validity | `shipping_address` không được rỗng hoặc chỉ chứa khoảng trắng nếu được xem là bắt buộc. |

## 6. Domain Variables

| ID | Variable | Valid domain | Invalid domain |
| --- | --- | --- | --- |
| DV1 | Authentication state | Token hợp lệ | Không token, token sai, token hết hạn |
| DV2 | User identity | User id lấy từ token | Client tự gửi `user_id` khác |
| DV3 | `name` | Chuỗi khác rỗng, không chỉ khoảng trắng | Rỗng, chỉ khoảng trắng, `null`, sai kiểu |
| DV4 | `phone` | Chuỗi 10-11 chữ số, bắt đầu bằng `0` | 9 số, 12 số, không bắt đầu bằng `0`, có chữ/ký tự đặc biệt/khoảng trắng, rỗng, `null` |
| DV5 | `shipping_address` | Chuỗi khác rỗng, không chỉ khoảng trắng | Rỗng, chỉ khoảng trắng, `null`, sai kiểu |
| DV6 | Protected fields | Không chứa `email` hoặc `role` | Có `email`, `role`, hoặc cả hai |
| DV7 | Request source | Gửi qua UI hợp lệ | Gửi trực tiếp API để bypass UI validation |

## 7. Domain Partitions

### Authentication

- A1: Có token hợp lệ.
- A2: Không có token.
- A3: Token sai.
- A4: Token hết hạn.

### Name

- N1: Tên thường không dấu.
- N2: Tên có dấu tiếng Việt.
- N3: Tên một ký tự.
- N4: Tên rỗng.
- N5: Tên chỉ chứa khoảng trắng.
- N6: `null` hoặc sai kiểu dữ liệu.

### Phone

- P1: Hợp lệ, bắt đầu bằng `0`, dài 10 chữ số.
- P2: Hợp lệ, bắt đầu bằng `0`, dài 11 chữ số.
- P3: Không hợp lệ, dài 9 chữ số.
- P4: Không hợp lệ, dài 12 chữ số.
- P5: Không hợp lệ, dài 10-11 chữ số nhưng không bắt đầu bằng `0`.
- P6: Không hợp lệ, chứa chữ cái.
- P7: Không hợp lệ, chứa ký tự đặc biệt hoặc khoảng trắng.
- P8: Rỗng hoặc `null`.

### Shipping Address

- S1: Địa chỉ hợp lệ có chữ và số.
- S2: Địa chỉ hợp lệ có dấu phẩy, dấu gạch chéo hoặc dấu gạch nối.
- S3: Địa chỉ một ký tự.
- S4: Địa chỉ rỗng.
- S5: Địa chỉ chỉ chứa khoảng trắng.
- S6: `null` hoặc sai kiểu dữ liệu.

### Protected Fields

- F1: Request chỉ chứa trường được phép.
- F2: Request có thêm `email`.
- F3: Request có thêm `role`.
- F4: Request có thêm cả `email` và `role`.
- F5: Request có thêm `user_id` của user khác.

## 8. Boundary Value Candidates

| ID | Variable | Below boundary | At boundary | Above boundary | Expected |
| --- | --- | --- | --- | --- | --- |
| B1 | Phone lower length | 9 chữ số | 10 chữ số | 11 chữ số | Invalid, Valid, Valid |
| B2 | Phone upper length | 10 chữ số | 11 chữ số | 12 chữ số | Valid, Valid, Invalid |
| B3 | Phone first digit | Bắt đầu bằng `1` | Bắt đầu bằng `0` | Không áp dụng | Invalid, Valid |
| B4 | Name empty/min | Rỗng | 1 ký tự | Nhiều ký tự | Invalid, cần xác nhận, Valid |
| B5 | Address empty/min | Rỗng | 1 ký tự | Địa chỉ đầy đủ | Invalid/cần xác nhận, cần xác nhận, Valid |
| B6 | Authentication | Không token | Token hợp lệ | Token sai/hết hạn | Invalid, Valid, Invalid |
| B7 | Protected fields | Không field cấm | Có `email` hoặc `role` | Có cả hai | Valid, phải bị chặn hoặc bỏ qua, phải bị chặn hoặc bỏ qua |

## 9. Rủi ro cần ưu tiên kiểm chứng

| Risk ID | Observation | Planned verification |
| --- | --- | --- |
| R1 | UI regex trong `Profile.jsx` có thể yêu cầu phone bắt đầu bằng `1-9`, trái với spec bắt đầu bằng `0`. | Test phone `0912345678` qua UI. |
| R2 | Placeholder UI gợi ý `0912345678` nhưng validation có thể từ chối. | Test update profile với placeholder-format phone. |
| R3 | Backend `PUT /api/users/me` có xử lý trường `role` nếu body gửi lên có `role`. | Gửi API có `role=admin`, kiểm tra role sau update. |
| R4 | Backend có thể thiếu server-side validation cho `phone`, `name`, `shipping_address`. | Gửi invalid input trực tiếp qua API. |
| R5 | API update trả message chung, cần gọi lại `GET /api/users/me` để xác minh dữ liệu. | Sau mỗi test valid/invalid, gọi GET hoặc refresh UI. |

## 10. Execution Checklist

- [ ] Chạy backend.
- [ ] Chạy frontend web.
- [ ] Đăng nhập bằng user thường.
- [ ] Ghi lại dữ liệu profile ban đầu.
- [ ] Execute các test case trong `FR04 Test Cases.md`.
- [ ] Điền `Actual Result`, `Status`, `Evidence`, `Bug ID`.
- [ ] Chụp screenshot hoặc lưu request/response cho case failed.
- [ ] Tạo GitHub Issue cho bug đã xác nhận.
- [ ] Cập nhật AI gap analysis.
