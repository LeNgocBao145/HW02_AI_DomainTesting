# FR22 - Form Requirements - Test Cases

## 1. Test Environment

| Item | Value |
| --- | --- |
| Feature | FR22 - Form Requirements |
| Backend URL | `http://localhost:3000` |
| Frontend Web URL | `http://localhost:5173` |
| Web Admin URL | `http://localhost:5174` |
| Mobile | Expo / LAN URL from setup |
| API under test | `POST /api/register`, `POST /api/login`, `POST /api/forgot-password`, `POST /api/reset-password`, `PUT /api/users/me`, admin create APIs |
| Test account | `test@eshop.com` / `Test1234!` |
| Admin account | `admin@eshop.com` / `Admin123!` |
| Browser/device | TBD |
| Test date | TBD |

## 2. Execution Strategy

FR22 is mainly a frontend/form requirement, but backend tests are included to detect bypass bugs.

- **Frontend/UI tests (`FR22-FE-*`)**: inspect visible labels, required markers, email/password input behavior, error placement, and step indicators.
- **Backend/API tests (`FR22-BE-*`)**: send invalid or missing data directly to APIs to confirm the server does not rely only on UI form controls.
- **Mobile tests (`FR22-MOB-*`)**: check React Native equivalents for email/password fields and step indicators.

## 3. Frontend Web Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR22-FE-001 | Login email field uses email type | Frontend Web running | Login page | 1. Open `/login`. 2. Inspect email input. | Email field uses `type="email"` and browser blocks invalid email format. | TBD | Not run | TBD | TBD |
| FR22-FE-002 | Login password field is masked | Frontend Web running | Login page | 1. Open `/login`. 2. Type password. 3. Inspect input type/visual masking. | Password field uses `type="password"` and input is not visible as plaintext. | TBD | Not run | TBD | TBD |
| FR22-FE-003 | Login required fields show `*` | Frontend Web running | Login page | 1. Open `/login`. 2. Check Email and Password labels. | Required fields show `*` beside labels. | TBD | Not run | TBD | TBD |
| FR22-FE-004 | Login error appears above submit button | Frontend Web running | Wrong credentials | 1. Enter invalid credentials. 2. Submit. | Error message appears above the submit button. | TBD | Not run | TBD | TBD |
| FR22-FE-005 | Register name/email/password required markers | Frontend Web running | Register page | 1. Open `/register`. 2. Check required labels. | Name, Email, Password labels show `*`. | TBD | Not run | TBD | TBD |
| FR22-FE-006 | Register email field uses email type | Frontend Web running | `abc` | 1. Open `/register`. 2. Type invalid email. 3. Submit. | Email field uses `type="email"` and invalid format is blocked before API call. | TBD | Not run | TBD | TBD |
| FR22-FE-007 | Register password field is masked | Frontend Web running | `Password123!` | 1. Open `/register`. 2. Type password. | Password field uses `type="password"`. | TBD | Not run | TBD | TBD |
| FR22-FE-008 | Register error appears above submit button | Frontend Web running | Weak password or duplicate email | 1. Submit invalid register form. | Error appears above submit button. | TBD | Not run | TBD | TBD |
| FR22-FE-009 | Register confirm password field exists if required by FR01 | Frontend Web running | Password mismatch | 1. Open `/register`. 2. Look for confirm password field. | Registration form has confirm password field and rejects mismatch. | TBD | Not run | TBD | TBD |
| FR22-FE-010 | Forgot password step 1 has Step Indicator | Frontend Web running | Forgot password page | 1. Open `/forgot-password`. | UI shows clear indicator such as `Buoc 1 / 2`. | TBD | Not run | TBD | TBD |
| FR22-FE-011 | Forgot password email field uses email type | Frontend Web running | `abc` | 1. Open `/forgot-password`. 2. Type invalid email. 3. Submit step 1. | Email field uses `type="email"` and invalid email is blocked. | TBD | Not run | TBD | TBD |
| FR22-FE-012 | Forgot password step 1 required marker | Frontend Web running | Forgot password page | 1. Check email label. | Required email label shows `*`. | TBD | Not run | TBD | TBD |
| FR22-FE-013 | Forgot password step 2 has Step Indicator | Valid email exists; OTP requested | `test@eshop.com` | 1. Request OTP. 2. Observe step 2. | UI shows clear indicator such as `Buoc 2 / 2`. | TBD | Not run | TBD | TBD |
| FR22-FE-014 | Forgot password step 2 password is masked | Forgot password step 2 visible | New password | 1. Type new password. | New password field uses `type="password"`. | TBD | Not run | TBD | TBD |
| FR22-FE-015 | Forgot password step 2 required markers | Forgot password step 2 visible | OTP and new password labels | 1. Check OTP and password labels. | Required OTP/password labels show `*`. | TBD | Not run | TBD | TBD |
| FR22-FE-016 | Forgot password error appears above submit button | Forgot password step 2 visible | Wrong OTP | 1. Submit wrong OTP. | Error appears above submit button, not alert-only or below submit. | TBD | Not run | TBD | TBD |
| FR22-FE-017 | Profile required name marker | User logged in | Profile page | 1. Open `/profile`. 2. Check `Ho Ten` label. | Required name field shows `*`. | TBD | Not run | TBD | TBD |
| FR22-FE-018 | Profile disabled email input behavior | User logged in | Profile page | 1. Inspect disabled email field. | Email field is not editable; if treated as email field, uses email input semantics or is clearly read-only display. | TBD | Not run | TBD | TBD |
| FR22-FE-019 | Profile validation error placement | User logged in | Invalid phone | 1. Enter invalid phone. 2. Submit profile. | Validation error appears above submit button, not only as alert. | TBD | Not run | TBD | TBD |
| FR22-FE-020 | Checkout coupon error placement | User logged in with cart | Expired/nonexistent coupon | 1. Open checkout. 2. Enter invalid coupon. 3. Apply. | Coupon error appears above the relevant submit/apply button. | TBD | Not run | TBD | TBD |
| FR22-FE-021 | Product quantity required/min boundary marker | Product detail page open | Quantity field | 1. Open product detail. 2. Inspect quantity label/input. | Quantity input clearly indicates required/minimum behavior; invalid empty/0 values are blocked or corrected. | TBD | Not run | TBD | TBD |

## 4. Web Admin Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR22-FE-022 | Admin login email field uses email type | Web Admin running | Admin login page | 1. Open `http://localhost:5174`. 2. Inspect Email input. | Email field uses `type="email"`. | TBD | Not run | TBD | TBD |
| FR22-FE-023 | Admin login password is masked | Web Admin running | Admin login page | 1. Type password. | Password field uses `type="password"`. | TBD | Not run | TBD | TBD |
| FR22-FE-024 | Admin login required markers | Web Admin running | Admin login page | 1. Check Email and Password labels/placeholders. | Required fields show labels with `*`, not placeholder-only. | TBD | Not run | TBD | TBD |
| FR22-FE-025 | Admin login error placement | Web Admin running | Wrong credentials | 1. Submit wrong admin login. | Error appears above submit button. | TBD | Not run | TBD | TBD |
| FR22-FE-026 | Admin category required marker | Admin logged in | Category tab | 1. Open Categories. 2. Check category name input. | Required category name has visible label and `*`. | TBD | Not run | TBD | TBD |
| FR22-FE-027 | Admin product form required markers | Admin logged in | Product tab | 1. Open Products. 2. Check name, price, category fields. | Required fields show `*` beside labels. | TBD | Not run | TBD | TBD |
| FR22-FE-028 | Admin product error placement | Admin logged in | Empty/invalid product form | 1. Submit invalid product. | Error appears above submit button. | TBD | Not run | TBD | TBD |
| FR22-FE-029 | Admin coupon form required markers | Admin logged in | Coupon tab | 1. Open Coupons. 2. Check code, type, discount, expiry, min order, max uses. | Required fields show labels with `*`. | TBD | Not run | TBD | TBD |
| FR22-FE-030 | Admin coupon error placement | Admin logged in | Duplicate code `SAVE10` | 1. Submit duplicate coupon. | Error appears above submit button, not alert-only. | TBD | Not run | TBD | TBD |
| FR22-FE-031 | Admin import form error placement | Admin logged in | Invalid CSV/import data | 1. Open Products import. 2. Submit invalid import. | Error report is visible above/near import action and before retry. | TBD | Not run | TBD | TBD |

## 5. Mobile Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR22-MOB-001 | Mobile login email uses email keyboard behavior | Mobile app running | Login screen | 1. Open login. 2. Focus email field. | Email field uses email-optimized input behavior, e.g. email keyboard and no autocapitalize. | TBD | Not run | TBD | TBD |
| FR22-MOB-002 | Mobile login password is masked | Mobile app running | Login screen | 1. Type password. | Password uses `secureTextEntry` and is not visible. | TBD | Not run | TBD | TBD |
| FR22-MOB-003 | Mobile login required markers | Mobile app running | Login screen | 1. Check Email and Password labels. | Required labels show `*`. | TBD | Not run | TBD | TBD |
| FR22-MOB-004 | Mobile register required markers | Mobile app running | Register screen | 1. Check name, email, password labels. | Required labels show `*`. | TBD | Not run | TBD | TBD |
| FR22-MOB-005 | Mobile register email input behavior | Mobile app running | Register screen | 1. Focus email field. | Email field uses email-optimized keyboard/input behavior. | TBD | Not run | TBD | TBD |
| FR22-MOB-006 | Mobile forgot password Step Indicator | Mobile app running | Forgot password screen | 1. Open forgot password. 2. Request OTP. | Step 1 and Step 2 show clear step indicator. | TBD | Not run | TBD | TBD |
| FR22-MOB-007 | Mobile reset password is masked | Mobile forgot step 2 visible | New password | 1. Type new password. | Password uses `secureTextEntry`. | TBD | Not run | TBD | TBD |
| FR22-MOB-008 | Mobile error placement | Mobile login/register/forgot | Invalid input | 1. Submit invalid form. | Error appears before the relevant submit action and remains visible. | TBD | Not run | TBD | TBD |

## 6. Backend/API Test Cases

| TC ID | Purpose | Preconditions | Request | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR22-BE-001 | Backend rejects invalid register email | Backend running | `POST /api/register` with `email="abc"` and otherwise valid body | 1. Send request. | Backend rejects invalid email format. | TBD | Not run | TBD | TBD |
| FR22-BE-002 | Backend rejects missing register name | Backend running | `POST /api/register` missing `name` | 1. Send request. | Backend rejects missing required name. | TBD | Not run | TBD | TBD |
| FR22-BE-003 | Backend rejects weak register password below length | Backend running | `password="Aa1!"` | 1. Send request with valid name/email. | Backend rejects weak password. | TBD | Not run | TBD | TBD |
| FR22-BE-004 | Backend accepts strong register password at valid boundary | Backend running; unique email | `password="Aa12345!"` | 1. Send valid register request. | Backend accepts strong password with >=8 chars and required classes. | TBD | Not run | TBD | TBD |
| FR22-BE-005 | Backend rejects login invalid email format | Backend running | `POST /api/login` with `email="abc"` | 1. Send request. | Backend rejects invalid email format with clear error. | TBD | Not run | TBD | TBD |
| FR22-BE-006 | Backend rejects forgot password invalid email format | Backend running | `POST /api/forgot-password` with `email="abc"` | 1. Send request. | Backend rejects invalid email format. | TBD | Not run | TBD | TBD |
| FR22-BE-007 | Backend generated OTP length follows requirement | Backend running; user exists | `POST /api/forgot-password` with `test@eshop.com` | 1. Send request. 2. Inspect `resetToken`. | Reset token is 6 digits per FR03/FR22 multi-step flow context. | TBD | Not run | TBD | TBD |
| FR22-BE-008 | Backend rejects weak reset password | Valid reset token available | `POST /api/reset-password` with weak `newPassword` | 1. Request OTP. 2. Reset using weak password. | Backend rejects weak password. | TBD | Not run | TBD | TBD |
| FR22-BE-009 | Backend rejects profile missing required name | User token available | `PUT /api/users/me` with empty/missing `name` | 1. Send request. 2. GET profile. | Backend rejects missing required form field and preserves old data. | TBD | Not run | TBD | TBD |
| FR22-BE-010 | Backend rejects admin category empty required field | Admin token available | `POST /api/categories` with `name=""` | 1. Send request. 2. GET categories. | Backend rejects empty required category name. | TBD | Not run | TBD | TBD |
| FR22-BE-011 | Backend rejects admin product missing required fields | Admin token available | `POST /api/products` missing name/price/category | 1. Send request. 2. GET products. | Backend rejects missing required fields. | TBD | Not run | TBD | TBD |
| FR22-BE-012 | Backend rejects admin coupon missing required fields | Admin token available | `POST /api/admin/coupons` missing code/type/discount/expiry | 1. Send request. 2. GET coupons. | Backend rejects missing required fields. | TBD | Not run | TBD | TBD |

## 7. Boundary Coverage

| Boundary ID | Covered by | Values |
| --- | --- | --- |
| Required text empty/min | FR22-FE-003, FR22-FE-005, FR22-BE-002, FR22-BE-009, FR22-BE-010 | empty, one char, normal text |
| Email format | FR22-FE-001, FR22-FE-006, FR22-FE-011, FR22-FE-022, FR22-BE-001, FR22-BE-005, FR22-BE-006 | invalid `abc`, minimal valid `a@b.c`, normal valid |
| Password visibility | FR22-FE-002, FR22-FE-007, FR22-FE-014, FR22-FE-023, FR22-MOB-002, FR22-MOB-007 | plaintext vs masked |
| Password strength length | FR22-BE-003, FR22-BE-004, FR22-BE-008 | below 8, at 8 weak, at 8 strong |
| Step count | FR22-FE-010, FR22-FE-013, FR22-MOB-006 | 1-step, 2-step |
| Error position | FR22-FE-004, FR22-FE-008, FR22-FE-016, FR22-FE-020, FR22-FE-025, FR22-FE-030, FR22-MOB-008 | above submit, below submit, alert only |
| OTP length | FR22-BE-007 | 4, 5, 6 digits |

## 8. API Request Samples

### 8.1. Invalid register email

```http
POST /api/register HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "name": "FR22 User",
  "email": "abc",
  "password": "Aa12345!"
}
```

Expected: backend rejects invalid email.

### 8.2. Weak register password

```http
POST /api/register HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "name": "FR22 User",
  "email": "fr22-user@example.com",
  "password": "Aa1!"
}
```

Expected: backend rejects weak password.

### 8.3. Forgot password OTP length

```http
POST /api/forgot-password HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "test@eshop.com"
}
```

Expected: response includes a 6-digit OTP/reset token.

### 8.4. Profile missing required name

```http
PUT /api/users/me HTTP/1.1
Host: localhost:3000
Authorization: Bearer <user-token>
Content-Type: application/json

{
  "name": "",
  "phone": "0912345678",
  "shipping_address": "123 Le Loi, Q1"
}
```

Expected: backend rejects missing required field and preserves existing profile data.

## 9. Automation Plan

Recommended automation artifacts:

| File | Purpose |
| --- | --- |
| `FR22/fr22-ui-static-check.mjs` | Static DOM/source check for input types, required markers, password masking, and step indicator text in Web/Admin/Mobile source files. |
| `FR22/fr22-be-automation.mjs` | API bypass tests for invalid email, weak password, missing required fields, OTP length, and server-side validation. |
| `FR22/fr22-automation-report.md` | Markdown report with pass/fail counts and suggested bug mapping. |

Automation sequence:

1. Static scan known form source files for `type="email"`, `type="password"`, `secureTextEntry`, `keyboardType`, required markers, and step indicator text.
2. Login/register API tests with generated unique emails.
3. Forgot-password OTP length test using existing `test@eshop.com`.
4. Profile/admin required-field bypass tests.
5. Write Markdown report.

Use manual screenshots for visual placement checks because exact "above submit" layout is more reliable with browser evidence.

## 10. Bug Report Template

```md
### BUG-FR22-XXX - <title>

| Field | Detail |
| --- | --- |
| Feature | FR22 - Form Requirements |
| Related test case | FR22-... |
| Severity | Critical / High / Medium / Low |
| Preconditions | <state before test> |
| Test data | <input/request> |
| Expected result | <from spec> |
| Actual result | <observed behavior> |
| Evidence | <screenshot/request/response/report> |
| Notes | <root cause or risk> |
```

## 11. Potential Bug Mapping

These are not confirmed until execution.

| Potential Bug ID | Related cases | Possible issue | Severity |
| --- | --- | --- | --- |
| BUG-FR22-001 | FR22-FE-001, FR22-FE-006, FR22-FE-011, FR22-FE-022 | Email fields use text/generic input instead of email-specific input. | Medium |
| BUG-FR22-002 | FR22-FE-002 | Login password field is visible/plaintext. | High |
| BUG-FR22-003 | FR22-FE-003, FR22-FE-005, FR22-FE-012, FR22-FE-017, FR22-FE-024, FR22-FE-029, FR22-MOB-003, FR22-MOB-004 | Required fields do not show `*` beside labels. | Medium |
| BUG-FR22-004 | FR22-FE-004, FR22-FE-016, FR22-FE-020, FR22-FE-025, FR22-FE-030 | Error messages appear below submit or only as alerts. | Medium |
| BUG-FR22-005 | FR22-FE-010, FR22-FE-013, FR22-MOB-006 | Forgot password has multiple steps but no clear Step Indicator. | Medium |
| BUG-FR22-006 | FR22-FE-009 | Register/reset form lacks confirm password field required by related auth requirement. | High |
| BUG-FR22-007 | FR22-BE-001 to FR22-BE-008 | Backend accepts invalid email/weak password or generates wrong OTP length. | High |
| BUG-FR22-008 | FR22-BE-009 to FR22-BE-012 | Backend accepts missing required form fields when UI is bypassed. | High |

## 12. AI Gap Analysis

Fill after execution.

| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | TBD | Manual execution / source review / automation | TBD | TBD | TBD |

Likely AI gaps to watch:

- AI may only inspect one form, while FR22 applies across Web, Admin, and Mobile.
- AI may confuse browser-native validation with backend validation.
- AI may miss visual placement of errors because source code alone does not prove layout.
- AI may miss mobile equivalents because React Native does not use HTML `type`.
- AI may treat missing `*` markers as minor, but FR22 states all required fields must show them.

