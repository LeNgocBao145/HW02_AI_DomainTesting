# [FR-02] Test Execution Results

Scope: FR-02 login and logout only.

Task type: test execution. Bug reports are tracked separately in `bugs.md`.

Executed on: 2026-07-07.

Tester: Manual tester / Codex-assisted documentation.

## Reporting Policy

| Rule | Value |
|---|---|
| Execution results | Keep all test case outcomes in this file. |
| Bug reports | Report only failed cases that are real bugs. |
| Pass-case evidence | Not required. |
| Bug evidence | Required only for failed bug cases. |

## Source Inputs

| Source | Usage |
|---|---|
| `spec.md` | Approved FR-02 behavior, scope, explicit requirements, and assumptions. |
| `domain_analysis.md` | Equivalence classes and business-rule domains. |
| `bva_analysis.md` | Boundary analysis result. No approved BVA values apply to FR-02. |
| `test_cases.md` | Existing manual test cases executed or assessed. |
| Running SUT | Backend, user web, and admin web behavior observed during execution. |

## Execution Environment

| ID | Details |
|---|---|
| ENV-FR02-EXEC-001 | Windows 11 Home; Chrome `150.0.7871.46`; Backend `http://localhost:3000`; User Web `http://localhost:5173`; Admin Web `http://localhost:5174`; Node.js backend with SQLite; React/Vite web frontends. |

## Test Data

| Placeholder | Value Used |
|---|---|
| `<valid_user_username>` | `test@eshop.com` |
| `<valid_user_password>` | `Test1234!` |
| `<unknown_username>` | `unknown-fr02@example.com` |
| `<wrong_user_password>` | `Wrong123!` |
| `<valid_admin_email>` | `admin@eshop.com` |
| `<valid_admin_password>` | `Admin123!` |
| `<unknown_admin_email>` | `unknown-admin-fr02@example.com` |
| `<wrong_admin_password>` | `WrongAdmin123!` |
| `<valid_non_admin_email>` | `test@eshop.com` |
| `<valid_non_admin_password>` | `Test1234!` |
| `<request_editor>` | Direct HTTP request against the running backend where the visible UI could not submit omitted, null, unexpected-type, or tampered-session data. |

## Status Summary

| Status | Count |
|---|---:|
| Pass | 32 |
| Fail | 1 |
| Blocked | 2 |
| Not Applicable | 3 |
| Total | 38 |

## Execution Results

| Test ID | Test Data Used | Actual Result | Status | Evidence | Bug ID |
|---|---|---|---|---|---|
| `TC-FR02-DT-001` | Username: `test@eshop.com`<br>Mat khau: `Test1234!` | User login succeeded. Authenticated user navigation state was displayed and `Thoat` was visible. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-002` | Username: empty<br>Mat khau: `Test1234!` | Login was not accepted. Authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-003` | Username: `"   "`<br>Mat khau: `Test1234!` | Login was rejected. Authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-004` | Username: omitted<br>Mat khau: `Test1234!` | Modified login request returned HTTP `401` with `Invalid email or password`. No authenticated user state was created. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-005` | Username: `12345`<br>Mat khau: `Test1234!` | Modified login request returned HTTP `401` with `Invalid email or password`. No authenticated user state was created. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-006` | Username: `<invalid_username_format_per_confirmed_rule>`<br>Mat khau: `Test1234!` | No confirmed username format rejection rule exists in the approved specification or domain analysis. | Not Applicable | N/A | N/A |
| `TC-FR02-DT-007` | Username: `unknown-fr02@example.com`<br>Mat khau: `Test1234!` | Login was rejected. Authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-008` | Username: `test@eshop.com`<br>Mat khau: empty | Login was not accepted. Authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-009` | Username: `test@eshop.com`<br>Mat khau: `"   "` | Login was rejected. Authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-010` | Username: `test@eshop.com`<br>Mat khau: omitted | Modified login request returned HTTP `401` with `Invalid email or password`. No authenticated user state was created. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-011` | Username: `test@eshop.com`<br>Mat khau: `12345` | Modified login request returned HTTP `401` with `Invalid email or password`. No authenticated user state was created. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-012` | Username: `test@eshop.com`<br>Mat khau: `<invalid_user_password_format_per_confirmed_rule>` | No confirmed user password format rejection rule exists in the approved specification or domain analysis. | Not Applicable | N/A | N/A |
| `TC-FR02-DT-013` | Username: `test@eshop.com`<br>Mat khau: `Wrong123!` | Login was rejected. Authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-014` | Existing authenticated user session for `test@eshop.com`, then `Thoat` | User logout cleared the visible authenticated user state. `Thoat` was no longer available and unauthenticated navigation was displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-015` | Session: missing authenticated user session | No server-side logout endpoint was available. A protected user-session request without authentication returned HTTP `401` with `Unauthorized`; authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-016` | Session: expired authenticated user session | Execution could not create or confirm an expired user session because the approved specification defines no session expiration rule and the SUT exposes no approved expiration control. | Blocked | N/A | N/A |
| `TC-FR02-DT-017` | Session: `Bearer tampered.invalid.token` | Protected user-session request returned HTTP `403` with `Forbidden`; authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-018` | Session: `Bearer true` | Protected user-session request returned HTTP `403` with `Forbidden`; authenticated user state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-019` | Email: `admin@eshop.com`<br>Password: `Admin123!` | Admin login succeeded. Admin authenticated state was displayed and `Dang xuat` was visible. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-020` | Email: empty<br>Password: `Admin123!` | Admin login was not accepted. Admin login form remained visible and an alert/error dialog was shown. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-021` | Email: `"   "`<br>Password: `Admin123!` | Admin login was rejected. Admin login form remained visible and an alert/error dialog was shown. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-022` | Email: omitted<br>Password: `Admin123!` | Modified login request returned HTTP `401` with `Invalid email or password`. Admin authenticated state was not created. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-023` | Email: `12345`<br>Password: `Admin123!` | Modified login request returned HTTP `401` with `Invalid email or password`. Admin authenticated state was not created. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-024` | Email: `not-an-email`<br>Password: `Admin123!` | Admin login was rejected. Admin login form remained visible and an alert/error dialog was shown. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-025` | Email: `unknown-admin-fr02@example.com`<br>Password: `Admin123!` | Admin login was rejected. Admin login form remained visible and an alert/error dialog was shown. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-026` | Email: `test@eshop.com`<br>Password: `Test1234!` | Admin login UI rejected the valid non-admin credential. Admin login form remained visible and an alert/error dialog was shown. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-027` | Email: `admin@eshop.com`<br>Password: empty | Admin login was not accepted. Admin login form remained visible and an alert/error dialog was shown. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-028` | Email: `admin@eshop.com`<br>Password: `"   "` | Admin login was rejected. Admin login form remained visible and an alert/error dialog was shown. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-029` | Email: `admin@eshop.com`<br>Password: omitted | Modified login request returned HTTP `401` with `Invalid email or password`. Admin authenticated state was not created. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-030` | Email: `admin@eshop.com`<br>Password: `12345` | Modified login request returned HTTP `401` with `Invalid email or password`. Admin authenticated state was not created. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-031` | Email: `admin@eshop.com`<br>Password: `<invalid_admin_password_format_per_confirmed_rule>` | No confirmed admin password format rejection rule exists in the approved specification or domain analysis. | Not Applicable | N/A | N/A |
| `TC-FR02-DT-032` | Email: `admin@eshop.com`<br>Password: `WrongAdmin123!` | Admin login was rejected. Admin login form remained visible and an alert/error dialog was shown. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-033` | Existing authenticated admin session for `admin@eshop.com`, then `Dang xuat` | Admin logout cleared the visible authenticated admin state. `Dang xuat` was no longer available and admin login form was displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-034` | Session: missing authenticated admin session | No server-side logout endpoint was available. A protected admin request without authentication returned HTTP `401` with `Unauthorized`; authenticated admin state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-035` | Session: expired authenticated admin session | Execution could not create or confirm an expired admin session because the approved specification defines no session expiration rule and the SUT exposes no approved expiration control. | Blocked | N/A | N/A |
| `TC-FR02-DT-036` | Session: `Bearer tampered.invalid.token` | Protected admin request returned HTTP `403` with `Forbidden`; authenticated admin state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-037` | Session: `Bearer true` | Protected admin request returned HTTP `403` with `Forbidden`; authenticated admin state was not displayed. | Pass | N/A - pass-case evidence not required | N/A |
| `TC-FR02-DT-038` | Non-admin session from `test@eshop.com` / `Test1234!` used against admin authenticated area | Backend accepted the non-admin user token for `GET /api/admin/users` and returned HTTP `200` with admin user data. Expected behavior was that a non-admin session must not be treated as an authenticated admin session. | Fail | Not required as a separate file; see Actual Result | `BUG-FR02-001` |

## Failures Linked to Bugs

| Test ID | Summary | Evidence | Bug ID |
|---|---|---|---|
| `TC-FR02-DT-038` | Non-admin authenticated token was accepted by an admin backend endpoint and returned admin user data. | Not required as a separate file; see Actual Result | `BUG-FR02-001` |

## Blocked Cases

| Test ID | Reason |
|---|---|
| `TC-FR02-DT-016` | The approved FR-02 materials define no session expiration rule and the running SUT exposes no approved way to force an expired user session. |
| `TC-FR02-DT-035` | The approved FR-02 materials define no session expiration rule and the running SUT exposes no approved way to force an expired admin session. |

## Not Applicable Cases

| Test ID | Reason |
|---|---|
| `TC-FR02-DT-006` | No confirmed username format rejection rule exists. |
| `TC-FR02-DT-012` | No confirmed user password format rejection rule exists. |
| `TC-FR02-DT-031` | No confirmed admin password format rejection rule exists. |

## Assumptions

- Direct HTTP requests are valid for test cases that explicitly require `<request_editor>` or cannot be submitted through the visible UI.
- Generic rejection is acceptable when the approved specification does not require a specific validation message.
- The backend protected endpoints are valid observable session/authentication checks for hidden session-state domains.
- No BVA cases are executed because `bva_analysis.md` identifies no approved ordered boundaries for FR-02.
- Evidence for passed test cases is intentionally omitted because only reportable bugs require evidence.
