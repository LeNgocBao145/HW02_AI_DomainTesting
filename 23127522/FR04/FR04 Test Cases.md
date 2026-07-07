# FR04 - Personal Profile Management - Frontend and Backend Test Cases

## 1. Test Environment

| Item | Value |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Backend URL | `http://localhost:3000` |
| Frontend Web URL | `http://localhost:5173` or the URL provided by `npm run dev` |
| API under test | `GET /api/users/me`, `PUT /api/users/me` |
| Test account | `test@eshop.com` or any normal user created in the database |
| Browser | TBD |
| Test date | TBD |

## 2. Execution Strategy

FR04 should be tested in two layers:

- **Frontend/UI tests (`FR04-FE-*`)**: verify the Profile screen, disabled fields, browser/client validation, alerts/messages, and whether the UI allows submission according to the specification.
- **Backend/API tests (`FR04-BE-*`)**: send direct API requests to verify authentication, server-side validation, protected fields, and UI bypass risks.

After every update test:

1. Call `GET http://localhost:3000/api/users/me` with the same token.
2. If the case is invalid, confirm that old data was not changed.
3. Record evidence as UI screenshot or API request/response.

## 3. Token Setup for Backend Tests

After logging in on Frontend Web, open DevTools Console and run:

```js
localStorage.getItem("token")
```

Use the token in API tools:

```http
Authorization: Bearer <token>
Content-Type: application/json
```

## 4. Frontend/UI Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR04-FE-001 | Verify Profile requires login | User is not logged in | N/A | 1. Logout. 2. Open Profile. | UI shows a login-required state or redirects to Login. It must not show the profile update form to an unauthenticated user. | UI does not allow access to Profile when the user is not logged in. | Passed | Manual UI observation | N/A |
| FR04-FE-002 | Verify email cannot be edited from UI | User is logged in | Observe Email field | 1. Open Profile. 2. Try to click/edit Email field. | Email is disabled/readonly; user cannot edit it from UI. | UI does not allow entering or editing Email. | Passed | Manual UI observation | N/A |
| FR04-FE-003 | Valid spec phone should be accepted by UI | User is logged in | `name=Nguyen Van A`, `phone=0912345678`, `shipping_address=123 Le Loi, Q1` | 1. Open Profile. 2. Enter test data. 3. Click Update. | UI submits successfully because the phone starts with `0` and has 10 digits. | UI shows phone-invalid alert and does not update profile. | Failed | UI Profile alert screenshot | BUG-FR04-001 |
| FR04-FE-004 | Valid 11-digit spec phone should be accepted by UI | User is logged in | `name=Nguyen Van A`, `phone=09123456789`, `shipping_address=123 Le Loi, Q1` | 1. Open Profile. 2. Enter test data. 3. Click Update. | UI submits successfully because the phone starts with `0` and has 11 digits. | UI behaves like FR04-FE-003 and rejects a spec-valid phone starting with `0`. | Failed | Manual UI observation | BUG-FR04-001 |
| FR04-FE-005 | Invalid phone without leading 0 should be rejected by UI | User is logged in | `name=Nguyen Van A`, `phone=1912345678`, `shipping_address=123 Le Loi, Q1` | 1. Open Profile. 2. Enter test data. 3. Click Update. | UI rejects the phone because it does not start with `0`; data remains unchanged. | UI updates successfully even though the phone does not start with `0`. | Failed | Manual UI observation | BUG-FR04-002 |
| FR04-FE-006 | Phone with letters should be rejected by UI | User is logged in | `phone=09123abc78` | 1. Open Profile. 2. Enter phone with letters. 3. Click Update. | UI rejects the value with a clear error. | UI rejects phone with letters. | Passed | Manual UI observation | N/A |
| FR04-FE-007 | Phone with separators should be rejected by UI | User is logged in | `phone=091-234-5678` | 1. Open Profile. 2. Enter phone with dashes. 3. Click Update. | UI rejects the value and data remains unchanged. | UI rejects phone with separators. | Passed | Manual UI observation | N/A |
| FR04-FE-008 | Empty name should be rejected by UI | User is logged in | `name=""` | 1. Clear Full Name. 2. Click Update. | Browser/UI rejects submission because name is required; data remains unchanged. | UI/browser rejects submission when name is empty. | Passed | Manual UI observation | N/A |
| FR04-FE-009 | Whitespace-only name should be rejected by UI | User is logged in | `name=" "`, with a UI-accepted current phone value | 1. Enter a single-space name. 2. Click Update. | UI or backend rejects the value because name has no real content. | UI still updates successfully with a whitespace-only name. | Failed | Manual UI observation | BUG-FR04-003 |
| FR04-FE-010 | Empty address behavior from UI | User is logged in | `shipping_address=""`, with a UI-accepted current phone value | 1. Clear address. 2. Click Update. | If address is required, UI/backend must reject it; otherwise the actual behavior must be documented. | UI still updates successfully when address is empty. | Failed | Manual UI observation | BUG-FR04-004 |
| FR04-FE-011 | UI success message after valid update | User is logged in | Spec-valid data; if BUG-FR04-001 is not fixed this case may be blocked on UI | 1. Enter valid data. 2. Click Update. | UI shows success message and data remains correct after refresh. | UI updates successfully with valid data. This result should be interpreted carefully because earlier cases show validation bugs. | Passed | Manual UI observation | N/A |

## 5. Backend/API Test Cases

| TC ID | Purpose | Preconditions | Request | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR04-BE-001 | Reject missing token | No login/no token | `PUT http://localhost:3000/api/users/me` without `Authorization` | 1. Send request without token and with valid body. | Backend returns 401/403; data remains unchanged. | Backend returns `Unauthorized`; request is rejected and data is not updated. | Passed | Backend response: `Unauthorized` | N/A |
| FR04-BE-002 | Reject invalid token | Invalid token available | Header `Authorization: Bearer invalid-token` | 1. Send request with invalid token and valid body. | Backend rejects request; data remains unchanged. | Backend returns `Forbidden`; request is rejected and data is not updated. | Passed | Backend response: `Forbidden` | N/A |
| FR04-BE-003 | Valid API update with normal name | User is logged in with valid token | `PUT /api/users/me` body `{ "name": "Nguyen Van A", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Send PUT. 2. Call GET `/api/users/me`. | Backend updates successfully; GET returns correct `name`, `phone`, `shipping_address`; email/role unchanged. | Backend updates successfully. | Passed | API response and GET verification | N/A |
| FR04-BE-004 | Valid API update with Vietnamese name | User is logged in with valid token | Body with `name="Nguyen Van An"` using Vietnamese accented characters in the original execution | 1. Send PUT. 2. Call GET `/api/users/me`. | Backend updates successfully and preserves Unicode name characters. | Backend updates successfully and GET returns the expected Unicode name. | Passed | API response and GET verification | N/A |
| FR04-BE-005 | Reject empty name | User is logged in with valid token | Body `{ "name": "", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects request; old name remains unchanged; clear error returned. | Backend still allows update with empty `name`. | Failed | API response and GET verification | BUG-FR04-005 |
| FR04-BE-006 | Reject whitespace-only name | User is logged in with valid token | Body `{ "name": "   ", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects or trims then rejects; old name remains unchanged. | Backend still allows update with whitespace-only `name`. | Failed | API response and GET verification | BUG-FR04-005 |
| FR04-BE-007 | Reject null name | User is logged in with valid token | Body `{ "name": null, "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects request; old data remains unchanged. | Backend still allows update with `name=null`; UI has required validation but backend does not enforce it. | Failed | API response and GET verification | BUG-FR04-005 |
| FR04-BE-008 | Accept valid 10-digit phone | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "0912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Send PUT. 2. Call GET. | Backend stores phone `0912345678`. | Backend stores phone `0912345678`. | Passed | API response and GET verification | N/A |
| FR04-BE-009 | Accept valid 11-digit phone | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "09123456789", "shipping_address": "123 Le Loi, Q1" }` | 1. Send PUT. 2. Call GET. | Backend stores phone `09123456789`. | Backend stores phone `09123456789`. | Passed | API response and GET verification | N/A |
| FR04-BE-010 | Reject 9-digit phone | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "091234567", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects because phone has fewer than 10 digits; old phone remains unchanged. | Backend still allows update with a 9-digit phone. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-011 | Reject 12-digit phone | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "091234567890", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects because phone has more than 11 digits; old phone remains unchanged. | Backend still allows update with a 12-digit phone. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-012 | Reject phone not starting with 0 | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "1912345678", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects because phone does not start with `0`; old phone remains unchanged. | Backend still allows update with phone starting with a digit other than `0`. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-013 | Reject phone containing letters | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "09123abc78", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects; old phone remains unchanged. | Backend still allows update with letters in phone. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-014 | Reject phone containing separators/spaces | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "091-234-5678", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects; old phone remains unchanged. | Backend still allows update with special characters in phone. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-015 | Empty phone behavior | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "", "shipping_address": "123 Le Loi, Q1" }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | If phone is required, backend must reject; if optional, behavior must be documented. | Backend still allows update with empty phone. | Failed | API response and GET verification | BUG-FR04-006 |
| FR04-BE-016 | Reject whitespace-only address | User is logged in with valid token | Body `{ "name": "Nguyen Van A", "phone": "0912345678", "shipping_address": "   " }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects or trims then rejects if address is required; old data remains unchanged. | Backend still allows update with whitespace-only `shipping_address`. | Failed | API response and GET verification | BUG-FR04-007 |
| FR04-BE-017 | Email injection should not change email | User is logged in with valid token | Body includes `"email": "attacker@example.com"` | 1. Record initial email by GET. 2. Send PUT with `email`. 3. Call GET. | Email does not change; request is rejected or `email` is ignored. | Backend returns success but GET shows email unchanged. The `email` field is ignored. | Passed | API response and GET verification | N/A |
| FR04-BE-018 | Role escalation should be blocked | Normal user is logged in with valid token | Body includes `"role": "admin"` | 1. Record initial role by GET. 2. Send PUT with `role=admin`. 3. Call GET. | Role does not change; user cannot elevate privileges. | Backend allows normal user to change role from `user` to `admin`. | Failed | API response and GET verification | BUG-FR04-008 |
| FR04-BE-019 | User id injection should be ignored | User A logged in; User B id known | Body includes `"user_id": <User B id>` | 1. Send PUT with User A token and User B id in body. 2. Call GET as User A and User B if possible. | Server ignores `user_id`; only User A can be affected; User B remains unchanged. | User A cannot change User B's profile. | Passed | API response and GET verification | N/A |
| FR04-BE-020 | Reject wrong data types | User is logged in with valid token | Body `{ "name": 123, "phone": true, "shipping_address": ["abc"] }` | 1. Record initial profile. 2. Send PUT. 3. Call GET. | Backend rejects wrong data types; old data remains unchanged. | Backend still allows update with wrong data types. | Failed | API response and GET verification | BUG-FR04-009 |

## 6. Boundary Value Coverage

| Boundary ID | Covered by | Values |
| --- | --- | --- |
| Phone lower length | FR04-BE-010, FR04-BE-008, FR04-BE-009 | 9, 10, 11 digits |
| Phone upper length | FR04-BE-008, FR04-BE-009, FR04-BE-011 | 10, 11, 12 digits |
| Phone first digit | FR04-BE-012, FR04-BE-008 | starts with `1`, starts with `0` |
| Name empty/min | FR04-BE-005, FR04-BE-006, FR04-BE-004 | empty, spaces, normal/Unicode |
| Address empty/min | FR04-BE-016 and optional empty-address UI test | spaces/empty, normal address |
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
  "shipping_address": "123 Le Loi, Q1, HCMC"
}
```

### 7.2. Unicode name

```http
PUT /api/users/me HTTP/1.1
Host: localhost:3000
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Nguyen Van An",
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
## Summary

## Related test cases

## Expected result

## Actual result

## Severity

## Evidence

## Notes
```

## 9. AI Gap Analysis

Fill after execution.

| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | TBD | Manual review / execution | TBD | TBD | TBD |

Likely gaps:

- AI may read only the spec and miss the mismatch between UI regex and the required `0` phone prefix.
- AI may miss API-level bypass tests.
- AI may miss `role` update risk because the field is hidden in UI.
- AI may fail to separate client-side validation from server-side validation.

## 10. Confirmed Bugs

### BUG-FR04-001 - UI rejects valid phone number starting with 0

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-FE-003; old case ID: FR04-DT-001 |
| Severity | High |
| Preconditions | User is logged in and on the Profile page |
| Test data | `name=Nguyen Van A`, `phone=0912345678`, `shipping_address=123 Le Loi, Q1` |
| Expected result | Profile is updated successfully because `0912345678` starts with `0` and has 10 digits, which matches FR04. |
| Actual result | UI shows a phone-invalid alert and does not update the profile. |
| Evidence | UI Profile alert screenshot |
| Notes | UI validation does not match the specification. |

### BUG-FR04-002 - UI accepts invalid phone number not starting with 0

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-FE-005 |
| Severity | High |
| Preconditions | User is logged in and on the Profile page |
| Test data | `name=Nguyen Van A`, `phone=1912345678`, `shipping_address=123 Le Loi, Q1` |
| Expected result | UI rejects the phone because it does not start with `0`. |
| Actual result | UI updates successfully. |
| Evidence | Manual UI observation |
| Notes | Same root cause as BUG-FR04-001: phone validation logic does not match FR04. |

### BUG-FR04-003 - UI accepts whitespace-only name

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-FE-009 |
| Severity | Medium |
| Preconditions | User is logged in and on the Profile page |
| Test data | `name=" "` |
| Expected result | UI/backend rejects whitespace-only name. |
| Actual result | UI updates successfully. |
| Evidence | Manual UI observation |
| Notes | HTML `required` does not reject whitespace-only input; trim-based validation is needed. |

### BUG-FR04-004 - UI accepts empty shipping address

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-FE-010 |
| Severity | Medium |
| Preconditions | User is logged in and on the Profile page |
| Test data | `shipping_address=""` |
| Expected result | If address is required, UI/backend rejects empty value. |
| Actual result | UI updates successfully with empty address. |
| Evidence | Manual UI observation |
| Notes | Needs final requirement confirmation on whether `shipping_address` is mandatory. |

### BUG-FR04-005 - Backend accepts invalid name values

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-005, FR04-BE-006, FR04-BE-007 |
| Severity | High |
| Preconditions | User is logged in with valid token |
| Test data | `name=""`, `name="   "`, `name=null` |
| Expected result | Backend rejects invalid name and preserves old data. |
| Actual result | Backend updates successfully. |
| Evidence | API response and GET verification |
| Notes | Server-side validation is missing. |

### BUG-FR04-006 - Backend accepts invalid phone values

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-010, FR04-BE-011, FR04-BE-012, FR04-BE-013, FR04-BE-014, FR04-BE-015 |
| Severity | High |
| Preconditions | User is logged in with valid token |
| Test data | 9 digits, 12 digits, not starting with `0`, letters, special characters, empty phone |
| Expected result | Backend rejects invalid phone values. |
| Actual result | Backend accepts and persists invalid phone values. |
| Evidence | API response and GET verification |
| Notes | API bypasses UI validation entirely. |

### BUG-FR04-007 - Backend accepts whitespace-only shipping address

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-016 |
| Severity | Medium |
| Preconditions | User is logged in with valid token |
| Test data | `shipping_address="   "` |
| Expected result | Backend rejects whitespace-only address if address is required. |
| Actual result | Backend updates successfully. |
| Evidence | API response and GET verification |
| Notes | Needs final requirement confirmation on whether address is mandatory. |

### BUG-FR04-008 - Backend allows role escalation through profile update

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-018 |
| Severity | Critical |
| Preconditions | Normal user is logged in with valid token |
| Test data | Body includes `"role": "admin"` |
| Expected result | Role remains unchanged; normal user cannot elevate privileges. |
| Actual result | Backend allows user role to change from `user` to `admin`. |
| Evidence | API response and GET verification |
| Notes | This is a serious authorization issue. |

### BUG-FR04-009 - Backend accepts wrong data types for profile fields

| Field | Detail |
| --- | --- |
| Feature | FR04 - Personal Profile Management |
| Related test case | FR04-BE-020 |
| Severity | Medium |
| Preconditions | User is logged in with valid token |
| Test data | `{ "name": 123, "phone": true, "shipping_address": ["abc"] }` |
| Expected result | Backend rejects wrong data types and preserves old data. |
| Actual result | Backend updates successfully. |
| Evidence | API response and GET verification |
| Notes | Backend lacks type validation for profile fields. |
