# FR22 - Form Requirements - Preparation

## 1. Goal

Prepare Domain Testing and Boundary Value Analysis for FR22 - Form Requirements.

FR22 is a cross-cutting GUI/form requirement. It applies to forms in Frontend Web, Web Admin, and Mobile where applicable:

- All required fields must show `*` beside the label.
- Email fields must use email-specific input behavior.
- Password fields must hide the password value.
- Error messages must appear above the submit button, not below it.
- Multi-step forms must show a clear Step Indicator.

Backend/API tests are included as bypass checks because UI-only form validation can be bypassed with direct API requests.

## 2. Test Setup

| Item | Value |
| --- | --- |
| Backend | `http://localhost:3000` |
| Frontend Web | `http://localhost:5173` |
| Web Admin | `http://localhost:5174` |
| Mobile | Expo / LAN URL from setup |
| Main UI forms | Login, Register, Forgot Password, Profile, Checkout, Product Detail quantity, Admin Login, Admin Category/Product/Coupon forms, Mobile login/register/forgot/profile |
| Backend APIs | `POST /api/register`, `POST /api/login`, `POST /api/forgot-password`, `POST /api/reset-password`, `PUT /api/users/me`, admin create APIs |
| Test user | `test@eshop.com` / `Test1234!` |
| Admin user | `admin@eshop.com` / `Admin123!` |

## 3. Source Context Read

| Source | Relevant findings |
| --- | --- |
| `eshop-sut/README.md` | FR22 defines required marker, email input type, password input type, error placement above submit, and Step Indicator for forms with 2+ steps. FR01/FR02/FR03 provide concrete auth form rules. |
| `eshop-sut/api_specification.md` | Auth/profile/admin APIs used for backend bypass checks. |
| `frontend-web/src/pages/Login.jsx` | Login email uses `type="text"` and password uses `type="text"`. Error is rendered after the form, below the submit button. Labels do not show `*`. |
| `frontend-web/src/pages/Register.jsx` | Register email uses `type="text"`; password uses `type="password"`; error appears above form; labels do not show `*`; confirm password field is absent. |
| `frontend-web/src/pages/ForgotPassword.jsx` | Forgot password is 2-step state but does not visibly show "Step 1 / 2"; email uses `type="text"`; reset password has no confirm password field; labels do not show `*`; errors use alert. |
| `frontend-web/src/pages/Profile.jsx` | Profile form has required name input but no `*`; email display uses `type="text"` even though it is disabled; phone/address labels do not show required/optional status. |
| `frontend-web/src/pages/Checkout.jsx` | Coupon error appears below the coupon apply button; checkout has total input form-like field. |
| `frontend-web/src/pages/ProductDetail.jsx` | Quantity input uses `type="number"` but has no `min=1`; FR22 marker only applies if field is required. |
| `frontend-admin/src/App.jsx` | Admin login email input has no `type="email"`; password uses `type="password"`; many admin forms use placeholders instead of labels and required fields do not show `*`. Errors often use alerts. |
| `frontend-mobile/App.js` | Password fields use `secureTextEntry`; email fields mostly use `autoCapitalize="none"` but do not use email keyboard type. Multi-step forgot password has state but no visible step indicator. |
| `backend/server.js` | Backend does not enforce email format or strong password rules consistently; OTP generated is 4 digits while requirement says 6 digits in FR03. |

## 4. Scope

In scope:

- Required marker visibility on required form fields.
- Email input behavior in Web (`type="email"`) and Mobile equivalent (`keyboardType="email-address"` / email optimized input).
- Password masking in Web (`type="password"`) and Mobile (`secureTextEntry`).
- Error message placement relative to submit button.
- Step Indicator for Forgot Password flow.
- Backend bypass validation for email/password/required fields.
- Representative forms across user web, admin web, and mobile.

Out of scope:

- Full business validation of each feature already covered by FR01, FR03, FR04, FR09, FR17.
- Visual design color/spacing unless it affects FR22 compliance.
- Complete accessibility audit beyond visible label/marker behavior.

## 5. Business Rules

| ID | Rule | Expected behavior |
| --- | --- | --- |
| BR1 | Required marker | Every required field has `*` beside the visible label. |
| BR2 | Email fields | Web email fields use `type="email"`; mobile email fields use email-specific keyboard/input behavior. |
| BR3 | Password fields | Web password fields use `type="password"`; mobile password fields use `secureTextEntry`. |
| BR4 | Error placement | Error messages appear above the submit button and are visible before retrying. |
| BR5 | Multi-step forms | Any form with 2 or more steps shows a clear Step Indicator such as `Buoc 1 / 2`. |
| BR6 | Backend bypass protection | Backend rejects invalid email/password/required field inputs even when UI validation is bypassed. |
| BR7 | Required marker consistency | Required marker appears on Web, Admin, and Mobile labels where the field is required. |
| BR8 | Optional fields | Optional fields should not be falsely marked as required. |

## 6. Domain Variables

| ID | Variable | Valid domain | Invalid domain |
| --- | --- | --- | --- |
| DV1 | Form surface | Frontend Web, Web Admin, Mobile | Surface omitted from test coverage |
| DV2 | Required field marker | Label has visible `*` beside required field | No label, no `*`, `*` far from label, optional field marked required |
| DV3 | Email input type | Web `type="email"`; Mobile email keyboard/input behavior | Web `type="text"`; Mobile generic keyboard only |
| DV4 | Password input type | Web `type="password"`; Mobile `secureTextEntry` | Web `type="text"`; Mobile plaintext password |
| DV5 | Error message placement | Above submit button | Below submit, alert only, hidden, not persistent |
| DV6 | Step Indicator | Visible `Step 1/2`, `Buoc 1 / 2`, progress indicator | No step indicator, only content changes |
| DV7 | Required value | Non-empty value | Empty, whitespace-only, missing field, null |
| DV8 | Email value | `user@domain.com` | `abc`, `user@`, `@domain.com`, empty, whitespace |
| DV9 | Password value | Strong password per FR01 | 7 chars, 8 chars missing class, no special char, empty, plaintext exposure |
| DV10 | OTP/reset flow state | Step 1 request, step 2 reset | Skip step, wrong token length, missing token, no indicator |

## 7. Domain Partitions

### Required Marker

- Required text input with visible label and `*`.
- Required text input with label but no `*`.
- Required input with placeholder only and no label.
- Optional field with no `*`.
- Optional field incorrectly marked with `*`.

### Email Input

- Login email.
- Register email.
- Forgot password email.
- Admin login email.
- Mobile email fields.
- Disabled profile email display.

### Password Input

- Login password.
- Register password.
- Forgot password new password.
- Admin login password.
- Mobile password fields.

### Error Placement

- Inline error above submit.
- Error below submit.
- Browser-native validation bubble.
- Alert dialog only.
- API error not rendered in form.

### Multi-Step Forms

- Forgot password step 1.
- Forgot password step 2.
- Back navigation to step 1.
- Mobile forgot password flow.

### Backend Bypass

- Invalid email sent directly to register/login/forgot-password.
- Weak password sent directly to register/reset-password.
- Missing required fields sent directly to register/profile/admin create endpoints.

## 8. Boundary Value Candidates

| ID | Variable | Below boundary | At boundary | Above boundary | Expected |
| --- | --- | --- | --- | --- | --- |
| B1 | Required text length | empty string `""` | one visible char `"A"` | normal text `"Nguyen Van A"` | Empty rejected; at/above accepted if valid. |
| B2 | Whitespace-only required value | `""` | `" "` | `" A "` | Empty/whitespace-only rejected after trim. |
| B3 | Password minimum length | 7 chars | 8 chars missing required classes | 8+ chars with all required classes | Only strong password accepted. |
| B4 | Email format | `abc` | `a@b.c` | `user@example.com` | Invalid rejected; valid accepted. |
| B5 | OTP length from requirement | 5 digits | 6 digits | 7 digits | Only 6-digit OTP should be generated/accepted if following FR03. |
| B6 | Step count | 1-step form | 2-step form | 3-step form | Step indicator required for 2+ steps only. |
| B7 | Error position | Below submit | Above submit | Global top of form | Above submit or form-level before submit is acceptable; below submit is not. |

## 9. Risks to Verify

| Risk ID | Observation | Planned verification |
| --- | --- | --- |
| R1 | Web Login email/password use `type="text"`. | FE tests inspect Login DOM and try visible password. |
| R2 | Register/Forgot email fields use `type="text"`. | FE tests inspect type and attempt invalid email. |
| R3 | Required labels usually lack `*`. | FE/Admin/Mobile marker checks. |
| R4 | Forgot password has 2 steps but no visible Step Indicator. | FE and Mobile forgot-password tests. |
| R5 | Errors are often alerts or below submit. | Error placement tests across Login, Forgot, Checkout, Admin forms. |
| R6 | Backend accepts invalid email/weak password when UI is bypassed. | API tests for register/reset/profile/admin forms. |
| R7 | Mobile has equivalent form requirements but no HTML input type. | Use mobile-specific expected behavior: `secureTextEntry`, email keyboard, visible labels/markers. |
| R8 | FR22 is cross-cutting and can overlap with FR01/FR03/FR04/FR17. | Keep FR22 tests focused on form mechanics and bypass validation, not full feature behavior. |

## 10. Execution Checklist

- [ ] Start backend: `cd eshop-sut/backend && node server.js`.
- [ ] Start Frontend Web: `cd eshop-sut/frontend-web && npm run dev`.
- [ ] Start Web Admin: `cd eshop-sut/frontend-admin && npm run dev`.
- [ ] Start Mobile if testing mobile: `cd eshop-sut/frontend-mobile && npm start`.
- [ ] Inspect form DOM/input props for Web/Admin.
- [ ] Execute UI validation and error placement tests.
- [ ] Execute backend/API bypass tests.
- [ ] Capture screenshots for failed UI form rules.
- [ ] Record actual results, bug IDs, and AI gap notes.

