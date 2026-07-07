# Main Report - HW02-AI Domain Testing on EShop

Student name: Ong Khánh Vinh  
Student ID: 23127522  
Class: 23KTPM1  
Assignment: HW02-AI - Domain Testing on EShop  
Repository branch/folder: `23127522`  

## 1. Scope and Selected Features

This report summarizes the Domain Testing, Boundary Value Analysis, execution results, automation evidence, and defect analysis for the four selected HW02 features.

| Pool | Feature | Report folders |
| --- | --- | --- |
| Pool A | FR04 - Personal Profile Management | `FR04/FR04 Preparation.md`, `FR04/FR04 Test Cases.md` |
| Pool B | FR09 - Discount Coupons | `FR09/FR09 Preparation.md`, `FR09/FR09 Test Cases.md` |
| Pool C | FR17 - Coupon Management CRUD | `FR17/FR17 Preparation.md`, `FR17/FR17 Test Cases.md` |
| Pool D | FR22 - Mobile Form Requirements | `FR22/FR22 Preparation.md`, `FR22/FR22 Test Cases.md` |

Supporting artifacts:

- Backend/source automation reports: `FR04/fr04-be-automation-report.md`, `FR09/fr09-be-automation-report.md`, `FR17/fr17-be-automation-report.md`, `FR22/fr22-automation-report.md`.
- Automation scripts: `FR04/fr04-be-automation.mjs`, `FR09/fr09-be-automation.mjs`, `FR17/fr17-be-automation.mjs`, `FR22/fr22-automation.mjs`.
- Bug evidence: `bugs_screenshot/FR04`, `bugs_screenshot/FR09`, `bugs_screenshot/FR17`, `bugs_screenshot/FR22`.
- Reusable Agent Skill: `AgentSkills/domain-testing-bva/`.

## 2. Testing Method

The testing approach followed the HW02 requirement for Domain Testing and Boundary Value Analysis:

1. Read the feature requirement, API specification, setup guide, and relevant frontend/backend/mobile source code.
2. Identify domain variables, valid partitions, invalid partitions, and bypass risks.
3. Select boundary values for numeric, length, authentication, enum, date, and form-state variables.
4. Create frontend/backend/mobile test cases from the partitions and boundaries.
5. Execute manual UI tests and backend/source automation where appropriate.
6. Record actual result, status, evidence, and bug ID in the feature test case Markdown.
7. Map failures to bug reports and screenshot/API evidence.
8. Review AI-generated plans and correct them after real execution.

## 3. Execution Summary

The following counts are calculated from the current Markdown test case files in each feature folder.

| Feature | Designed test cases | Passed | Failed | Not run | Other status |
| --- | ---: | ---: | ---: | ---: | ---: |
| FR04 | 31 | 14 | 17 | 0 | 0 |
| FR09 | 35 | 22 | 12 | 0 | 1 retest needed |
| FR17 | 55 | 11 | 5 | 37 | 2 (`Blocked / Not applicable`, `Needs review`) |
| FR22 | 22 | 9 | 13 | 0 | 0 |
| Total | 143 | 56 | 47 | 37 | 3 |

Additional automation reports:

| Feature | Automation scope | Total | Passed | Failed | Other |
| --- | --- | ---: | ---: | ---: | ---: |
| FR04 | Backend API | 20 | 8 | 12 | 0 |
| FR09 | Backend API | 23 | 13 | 9 | 1 retest needed |
| FR17 | Backend API | 37 | 18 | 19 | 0 |
| FR22 | Mobile source/static check | 22 | 6 | 16 | 0 |

Important interpretation note: FR17 backend rows in `FR17 Test Cases.md` are still recorded as `Not run`, while `FR17/fr17-be-automation-report.md` already contains backend automation results. This report keeps both facts separate instead of overwriting the source documents.

## 4. FR04 - Personal Profile Management

### 4.1 Domain Testing Summary

FR04 tests the profile update function for a normal authenticated user. The editable fields are `name`, `phone`, and `shipping_address`. Protected fields such as `email`, `role`, and another user's profile must not be changed through this feature.

Main domain variables:

| Variable | Valid domain | Invalid or risky domain |
| --- | --- | --- |
| Authentication | Valid user token | Missing, invalid, or expired token |
| User identity | User id derived from token | Client-supplied `user_id` for another user |
| `name` | Non-empty string, not whitespace-only | Empty, whitespace-only, `null`, wrong type |
| `phone` | 10-11 digit string starting with `0` | 9 digits, 12 digits, wrong prefix, letters, special characters, empty |
| `shipping_address` | Non-empty string if treated as required | Empty, whitespace-only, `null`, wrong type |
| Protected fields | Request contains only allowed fields | Request includes `email`, `role`, or both |

Frontend tests focused on login requirement, read-only email, phone validation, required name behavior, and address behavior. Backend tests focused on authentication, server-side validation, protected-field bypass, user-id injection, and role escalation.

### 4.2 Boundary Value Analysis

The FR04 boundary candidates were:

| Boundary | Values covered | Related cases |
| --- | --- | --- |
| Phone lower length | 9, 10, 11 digits | FR04-BE-010, FR04-BE-008, FR04-BE-009 |
| Phone upper length | 10, 11, 12 digits | FR04-BE-008, FR04-BE-009, FR04-BE-011 |
| Phone first digit | Starts with `1`, starts with `0` | FR04-BE-012, FR04-BE-008 |
| Name empty/minimum | Empty, whitespace, Unicode/normal name | FR04-BE-005, FR04-BE-006, FR04-BE-004 |
| Address empty/minimum | Empty or spaces, normal address | FR04-FE-010, FR04-BE-016 |
| Authentication boundary | No token, invalid token, valid token | FR04-BE-001, FR04-BE-002, FR04-BE-003 |

### 4.3 Results and Analysis

FR04 has 31 designed cases: 14 passed and 17 failed. Backend automation executed 20 API cases: 8 passed and 12 failed.

Confirmed bug groups from `FR04 Test Cases.md`:

- `BUG-FR04-001`: UI rejects a valid phone number starting with `0`.
- `BUG-FR04-002`: UI accepts an invalid phone number not starting with `0`.
- `BUG-FR04-003`: UI accepts whitespace-only name.
- `BUG-FR04-004`: UI accepts empty shipping address; this depends on final requirement interpretation.
- `BUG-FR04-005`: Backend accepts invalid name values.
- `BUG-FR04-006`: Backend accepts invalid phone values.
- `BUG-FR04-007`: Backend accepts whitespace-only shipping address; this depends on final requirement interpretation.
- `BUG-FR04-008`: Backend allows role escalation through profile update.
- `BUG-FR04-009`: Backend accepts wrong data types for profile fields.

The most severe FR04 issue is `BUG-FR04-008`, because a normal user can send `role=admin` in the profile update body and become an admin. The main validation pattern is that UI checks exist for some cases, but the backend accepts many invalid or dangerous values through direct API requests.

## 5. FR09 - Discount Coupons

### 5.1 Domain Testing Summary

FR09 tests coupon application during checkout. The feature depends on coupon existence, active state, expiry, minimum order amount, authentication, usage limit, discount formula, and final amount calculation.

Seed coupon data used in the test plan:

| Code | Type | Value | Min order | Expired at | Max uses/user |
| --- | --- | ---: | ---: | --- | ---: |
| `SAVE10` | percent | 10 | 300000 | 2099-12-31 | 1 |
| `BIGBUY` | fixed | 50000 | 500000 | 2099-12-31 | 1 |
| `VIP100` | fixed | 100000 | 300000 | 2099-12-31 | 2 |
| `EXPIRED` | percent | 20 | 100000 | 2020-01-01 | 1 |

Main domain variables:

| Variable | Valid domain | Invalid or risky domain |
| --- | --- | --- |
| Authentication | Valid logged-in user | Missing token, invalid token, body `user_id` mismatch |
| Coupon code | Existing active code | Empty, unknown, expired, inactive, wrong type |
| Order total | Positive number meeting minimum order | Below min, exactly at boundary if implementation uses `>`, zero, negative, wrong type |
| Discount type | `percent`, `fixed` | Invalid type in malformed data |
| Usage count | Below `max_uses_per_user` | At or above usage limit |
| Request source | Checkout UI or valid token API request | Direct API request with spoofed `user_id` |

### 5.2 Boundary Value Analysis

| Boundary | Values covered | Related cases |
| --- | --- | --- |
| `SAVE10.min_order_amount = 300000` | 299999, 300000, 300001 | FR09-BE-007, FR09-BE-008, FR09-BE-009 |
| `BIGBUY.min_order_amount = 500000` | 499999, 500000, 500001 | FR09-BE-022, FR09-BE-005, FR09-BE-023 |
| `VIP100.max_uses_per_user = 2` | 1 use, 2 uses | FR09-BE-015, FR09-BE-014 |
| `SAVE10.max_uses_per_user = 1` | 0 uses, 1 use | FR09-BE-004, FR09-BE-013 |
| Total positivity | -1, 0, below minimum | FR09-BE-016, FR09-BE-017, FR09-BE-007 |

### 5.3 Results and Analysis

FR09 has 35 designed cases: 22 passed, 12 failed, and 1 needs retest. Backend automation executed 23 cases: 13 passed, 9 failed, and 1 needs retest.

Confirmed bug groups from `FR09 Test Cases.md`:

- `BUG-FR09-001`: `POST /api/apply-coupon` does not require a valid JWT.
- `BUG-FR09-002`: Minimum order boundary rejects exact threshold, indicating `>` instead of `>=`.
- `BUG-FR09-003`: Percent coupon calculation returns incorrect `discount_amount` and `final_amount`.
- `BUG-FR09-004`: Backend trusts `user_id` from request body and allows usage-limit bypass.
- `BUG-FR09-005`: Checkout UI allows user to edit the total amount used for coupon/payment calculation.
- `BUG-FR09-006`: Backend accepts invalid `total_amount` data type.

The most important FR09 risks are business-logic and authorization risks. The editable total amount and body-controlled `user_id` can affect coupon eligibility, usage limit, and payment calculation. Boundary testing at exactly `300000` and `500000` exposed the min-order bug.

## 6. FR17 - Coupon Management CRUD

### 6.1 Domain Testing Summary

FR17 tests coupon management in Web Admin. The preparation file notes an important scope issue: the task label says "CRUD", but the SUT requirement/API found in the folder only describes Add/View/Delete. No update endpoint or edit UI was found, so update support is treated as a spec/API gap if full CRUD is expected.

Main domain variables:

| Variable | Valid domain | Invalid or risky domain |
| --- | --- | --- |
| Auth state | Valid admin token | No token, invalid token, normal user token |
| UI role | Admin logged into Web Admin | Anonymous or normal user |
| `code` | Unique non-empty code | Empty, whitespace-only, duplicate, missing, wrong type |
| `type` | `percent`, `fixed` | Invalid enum, empty, missing, wrong type |
| `discount_value` | Numeric value greater than 0 | 0, negative, empty, wrong type |
| `min_order_amount` | Numeric value `>= 0` | Negative, empty/wrong type |
| `expired_at` | Valid date string | Empty, missing, invalid date |
| `max_uses_per_user` | Integer `>= 1` | 0, negative, wrong type |
| Delete id | Existing coupon id | Non-existing id, invalid id, already deleted id |

Frontend tests covered login/access, coupon tab visibility, create valid coupons, UI validation, delete behavior, required markers, error placement, and missing update support. Backend automation covered list/create/delete authorization, field validation, numeric/date boundaries, protected-field injection, delete id behavior, and update endpoint support.

### 6.2 Boundary Value Analysis

| Boundary | Values covered | Related cases |
| --- | --- | --- |
| `discount_value > 0` | 0, 1, -1 | FR17-BE-016, FR17-BE-017, FR17-BE-018 |
| `min_order_amount >= 0` | -1, 0, 1 | FR17-BE-020, FR17-BE-021, FR17-BE-022 |
| `max_uses_per_user >= 1` | 0, 1, 2 | FR17-BE-026, FR17-BE-027, FR17-BE-028 |
| Code uniqueness | New code, duplicate `SAVE10` | FR17-BE-008, FR17-BE-010 |
| Delete id state | Existing id, non-existing id, invalid id | FR17-BE-034, FR17-BE-035, FR17-BE-036 |
| Role authorization | No token, invalid token, user token, admin token | FR17-BE-001 to FR17-BE-007, FR17-BE-031 to FR17-BE-033 |
| Expiry date | Missing, invalid, past date | FR17-BE-023, FR17-BE-024, FR17-BE-025 |

### 6.3 Results and Analysis

The current `FR17 Test Cases.md` table has 55 designed cases: 11 passed, 5 failed, 37 not run, 1 blocked/not applicable, and 1 needs review. The backend automation report separately executed 37 backend cases: 18 passed and 19 failed.

Observed and mapped FR17 issue groups:

- `BUG-FR17-001`: Backend admin coupon APIs allow normal user token for admin-only actions.
- `BUG-FR17-002`: Backend accepts missing/empty/invalid `code` or `type`.
- `BUG-FR17-003`: Backend/UI accept invalid `discount_value`, including `0` and negative values.
- `BUG-FR17-004`: Backend/UI accept negative `min_order_amount`.
- `BUG-FR17-005`: Backend accepts missing or invalid `expired_at`.
- `BUG-FR17-006`: Backend accepts invalid `max_uses_per_user` or wrong JSON types.
- `BUG-FR17-007`: Delete returns success for invalid or non-existing coupon id.
- `BUG-FR17-008`: Update/edit support is missing if full CRUD is required.
- `BUG-FR17-009`: Coupon form does not meet required-field marker expectations.
- `BUG-FR17-010`: Delete action does not ask for confirmation before destructive deletion.

The most important FR17 issue pattern is missing server-side authorization and validation. The backend accepts normal-user tokens for actions that should be admin-only and creates coupons with invalid or malformed values. The update/edit finding should be interpreted carefully because the feature preparation explicitly notes that the SUT requirement/API only describes Add/View/Delete.

## 7. FR22 - Mobile Form Requirements

### 7.1 Domain Testing Summary

FR22 was corrected to mobile-only scope. It tests React Native form requirements in `frontend-mobile/App.js`, not Web or Admin pages.

Mobile rules under test:

- Required fields show `*` beside visible labels.
- Email fields use mobile email input behavior, such as `keyboardType="email-address"` and `autoCapitalize="none"`.
- Password fields use `secureTextEntry`.
- Error messages appear above the submit button, not below it or only through alerts.
- Multi-step forms show a visible step indicator.

Main domain variables:

| Variable | Valid domain | Invalid or risky domain |
| --- | --- | --- |
| Mobile form surface | Login, Register, Forgot Password, Profile, Product Detail, Checkout | Web/Admin form included in FR22 mobile scope |
| Required marker | Visible label has `*` | No `*`, placeholder-only, optional field wrongly marked |
| Email input behavior | Email keyboard and no auto-capitalization | Generic keyboard, auto-capitalized email |
| Password behavior | `secureTextEntry` | Plaintext visible |
| Error placement | Inline error above submit | Error below submit, alert-only, no visible error |
| Step indicator | Visible `Step 1 / 2` equivalent | No visible indicator |
| Quantity value | Positive integer | Empty, `0`, decimal, negative, non-numeric |

### 7.2 Boundary Value Analysis

| Boundary | Values covered | Related cases |
| --- | --- | --- |
| Required text empty/minimum | Empty, one visible char, normal text | FR22-MOB-003, FR22-MOB-005, FR22-MOB-011, FR22-MOB-013, FR22-MOB-016 |
| Email format/input behavior | Invalid `abc`, minimal valid `a@b.c`, normal valid | FR22-MOB-001, FR22-MOB-006, FR22-MOB-010 |
| Password visibility | Plaintext vs masked | FR22-MOB-002, FR22-MOB-007, FR22-MOB-014 |
| Password strength | Weak below boundary, strong valid value | FR22-MOB-008, FR22-MOB-015 |
| Step count | One-step form, two-step form | FR22-MOB-009, FR22-MOB-012 |
| Error position | Above submit, below submit, alert-only | FR22-MOB-004, FR22-MOB-008, FR22-MOB-015, FR22-MOB-018, FR22-MOB-022 |
| Quantity boundary | 0, 1, 2 | FR22-MOB-019, FR22-MOB-020 |

### 7.3 Results and Analysis

FR22 has 22 mobile test cases: 9 passed and 13 failed. The source/static automation report executed 22 checks: 6 passed and 16 failed. The difference is expected because some Expo web/manual observations accepted behavior that the static source check flagged as insufficient.

Mapped FR22 issue groups:

- `BUG-FR22-001`: Mobile email fields do not consistently define `keyboardType="email-address"`.
- `BUG-FR22-002`: Required mobile fields do not show `*` beside labels.
- `BUG-FR22-003`: Some errors use alerts or are not rendered inline above submit.
- `BUG-FR22-004`: Forgot Password is a two-step flow but has no clear step indicator.
- `BUG-FR22-005`: Quantity input accepts unclear invalid boundaries, including decimal input and silent correction/increment of `0`.
- `BUG-FR22-006`: Profile invalid data handling does not satisfy inline form validation.

The strongest FR22 finding is consistency: password masking mostly works, but required markers, email keyboard props, step indicators, and inline error placement are not consistently implemented across forms.

## 8. Cross-Feature Defect Analysis

The discovered defects cluster into five main categories.

| Category | Features affected | Evidence from feature reports |
| --- | --- | --- |
| Missing server-side validation | FR04, FR09, FR17 | FR04 accepts invalid name/phone/types; FR09 accepts string total; FR17 accepts malformed coupon fields. |
| Authorization/identity trust issues | FR04, FR09, FR17 | FR04 role escalation; FR09 no auth/spoofed `user_id`; FR17 normal user token can access admin coupon APIs. |
| Boundary condition errors | FR09, FR17, FR22 | FR09 min-order equality; FR17 numeric lower boundaries; FR22 quantity `0`/decimal behavior. |
| UI/spec mismatch | FR04, FR09, FR17, FR22 | FR04 phone regex mismatch; FR09 editable checkout total; FR17 missing update if CRUD expected; FR22 required markers/step indicators. |
| AI assumption gaps | FR17, FR22, FR09 | AI initially over-assumed CRUD support for FR17, included non-mobile scope for FR22, and needed correction after FR09 backend retest. |

The highest-risk issues are authorization and payment/business-logic defects:

- FR04 role escalation through profile update.
- FR09 editable total and missing apply-coupon authentication.
- FR17 admin coupon APIs allowing normal-user tokens.

These issues can affect account privilege, coupon usage, payment calculation, and admin data integrity.

## 9. AI Gap Analysis

The feature files still keep `GAP-001` placeholder rows in some sections, but the actual work revealed concrete AI gaps:

| Gap | Found in | Why AI missed it | Student correction |
| --- | --- | --- | --- |
| UI regex/spec mismatch | FR04 | AI can read the spec but may miss real UI regex behavior until manual execution. | Tested the UI with `0912345678` and recorded `BUG-FR04-001`. |
| API bypass risk | FR04, FR09, FR17 | AI may assume UI validation is enough unless direct API bypass tests are requested. | Added backend automation and API cases for invalid JSON, protected fields, and auth. |
| Exact boundary implementation error | FR09 | AI may design min-order tests but cannot know implementation uses `>` without source/execution. | Added BVA at exact thresholds 300000 and 500000. |
| CRUD assumption | FR17 | The task name says CRUD, while the SUT requirement/API only exposes Add/View/Delete. | Recorded update support as a spec/API gap instead of inventing an update feature. |
| Mobile-only scope | FR22 | General "form requirements" can cause AI to include Web/Admin forms. | Rewrote FR22 preparation/test cases to mobile-only scope. |
| React Native equivalent behavior | FR22 | AI may search for HTML `type` instead of React Native props. | Evaluated `keyboardType`, `secureTextEntry`, `autoCapitalize`, source checks, and manual Expo observations. |

The main lesson is that AI is useful for generating test structure and coverage ideas, but final correctness requires human review, source reading, actual execution, and evidence capture.

## 10. Evidence and Traceability

| Feature | Test cases | Automation report | Screenshot evidence |
| --- | --- | --- | --- |
| FR04 | `FR04/FR04 Test Cases.md` | `FR04/fr04-be-automation-report.md` | `bugs_screenshot/FR04/` |
| FR09 | `FR09/FR09 Test Cases.md` | `FR09/fr09-be-automation-report.md` | `bugs_screenshot/FR09/` |
| FR17 | `FR17/FR17 Test Cases.md` | `FR17/fr17-be-automation-report.md` | `bugs_screenshot/FR17/` |
| FR22 | `FR22/FR22 Test Cases.md` | `FR22/fr22-automation-report.md` | `bugs_screenshot/FR22/` |

Git traceability is provided in `Git Commit Log.txt`. Prompt traceability and AI-use documentation are provided in `prompt_logs.md` and `appendix/AI Audit Report.md`.

## 11. Conclusion

The four selected features were prepared and tested with Domain Testing and Boundary Value Analysis. The strongest coverage came from combining manually executed UI/mobile cases with backend/source automation. FR04 and FR09 exposed high-risk validation and authorization/payment defects. FR17 exposed missing admin role enforcement and weak coupon validation. FR22 exposed inconsistent mobile form compliance across required markers, email keyboard behavior, step indicators, inline error placement, and quantity boundaries.

Overall, the testing artifacts show that the SUT has functional paths that work, but also significant validation, authorization, and boundary defects that should be fixed before relying on the application in a realistic e-commerce workflow.

