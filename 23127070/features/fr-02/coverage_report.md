# Coverage Report

Scope: FR-02 login and logout only.

Review inputs:

- `spec.md`
- `domain_analysis.md`
- `bva_analysis.md`
- `test_cases.md`

Review date: 2026-07-07.

## Covered

### Summary

| Coverage Item | Result | Notes |
|---|---|---|
| Generated test cases reviewed | Covered | 38 FR-02 test cases reviewed: TC-FR02-DT-001 to TC-FR02-DT-038. |
| Valid equivalence classes | Covered | 17 of 17 valid EC/business-rule domains are referenced by at least one test case. |
| Invalid equivalence classes | Covered | 40 of 40 invalid EC/business-rule domains are referenced by at least one test case. |
| Applicable boundary values | Covered / N/A | No ordered FR-02 minimum or maximum boundary exists in `bva_analysis.md`; all BVA columns are N/A. |
| Empty input cases | Covered | User username, user password, admin email, and admin password empty cases are covered. |
| Null or omitted cases | Covered with combined cases | Null and omitted values are covered as combined ECs for required login inputs. |
| Whitespace cases | Covered | User username, user password, admin email, and admin password whitespace-only cases are covered. |
| Invalid formats | Covered where approved or conditional | Admin email invalid format is covered. Username/password format cases are conditional because no confirmed format rule exists. |
| Invalid data types | Covered by representative cases | Required text/password fields and session values have unexpected-type representative cases. |
| Business-rule domains | Covered | Valid credential pairs, invalid credential pairs, logout session state, and admin role constraints are covered. |
| Duplicate test cases | Covered | No duplicate test IDs or duplicate objective/data/expected-result signatures were found. |

### Valid Equivalence Class Coverage

| Domain | Covered By |
|---|---|
| `FR02-USERNAME-V01`, `FR02-USERNAME-V02` | TC-FR02-DT-001 |
| `FR02-USERPASS-V01`, `FR02-USERPASS-V02` | TC-FR02-DT-001 |
| `FR02-USERSESSION-V01` | TC-FR02-DT-001 |
| `FR02-USERSESSION-V02` | TC-FR02-DT-014 |
| `FR02-ADMINEMAIL-V01`, `FR02-ADMINEMAIL-V02`, `FR02-ADMINEMAIL-V03` | TC-FR02-DT-019 |
| `FR02-ADMINPASS-V01`, `FR02-ADMINPASS-V02` | TC-FR02-DT-019 |
| `FR02-ADMINSESSION-V01` | TC-FR02-DT-019 |
| `FR02-ADMINSESSION-V02` | TC-FR02-DT-033 |
| `FR02-BR-V01` | TC-FR02-DT-001 |
| `FR02-BR-V02` | TC-FR02-DT-019 |
| `FR02-BR-V03` | TC-FR02-DT-014 |
| `FR02-BR-V04` | TC-FR02-DT-033 |

### Invalid Equivalence Class Coverage

| Domain | Covered By |
|---|---|
| `FR02-USERNAME-I01` | TC-FR02-DT-002 |
| `FR02-USERNAME-I02` | TC-FR02-DT-003 |
| `FR02-USERNAME-I03` | TC-FR02-DT-004 |
| `FR02-USERNAME-I04` | TC-FR02-DT-005 |
| `FR02-USERNAME-I05` | TC-FR02-DT-006 |
| `FR02-USERNAME-I06` | TC-FR02-DT-007 |
| `FR02-USERPASS-I01` | TC-FR02-DT-008 |
| `FR02-USERPASS-I02` | TC-FR02-DT-009 |
| `FR02-USERPASS-I03` | TC-FR02-DT-010 |
| `FR02-USERPASS-I04` | TC-FR02-DT-011 |
| `FR02-USERPASS-I05` | TC-FR02-DT-012 |
| `FR02-USERPASS-I06` | TC-FR02-DT-013 |
| `FR02-USERSESSION-I01` | TC-FR02-DT-015 |
| `FR02-USERSESSION-I02` | TC-FR02-DT-016 |
| `FR02-USERSESSION-I03` | TC-FR02-DT-017 |
| `FR02-USERSESSION-I04` | TC-FR02-DT-018 |
| `FR02-USERSESSION-I05` | TC-FR02-DT-014 |
| `FR02-ADMINEMAIL-I01` | TC-FR02-DT-020 |
| `FR02-ADMINEMAIL-I02` | TC-FR02-DT-021 |
| `FR02-ADMINEMAIL-I03` | TC-FR02-DT-022 |
| `FR02-ADMINEMAIL-I04` | TC-FR02-DT-023 |
| `FR02-ADMINEMAIL-I05` | TC-FR02-DT-024 |
| `FR02-ADMINEMAIL-I06` | TC-FR02-DT-025 |
| `FR02-ADMINEMAIL-I07` | TC-FR02-DT-026 |
| `FR02-ADMINPASS-I01` | TC-FR02-DT-027 |
| `FR02-ADMINPASS-I02` | TC-FR02-DT-028 |
| `FR02-ADMINPASS-I03` | TC-FR02-DT-029 |
| `FR02-ADMINPASS-I04` | TC-FR02-DT-030 |
| `FR02-ADMINPASS-I05` | TC-FR02-DT-031 |
| `FR02-ADMINPASS-I06` | TC-FR02-DT-032 |
| `FR02-ADMINSESSION-I01` | TC-FR02-DT-034 |
| `FR02-ADMINSESSION-I02` | TC-FR02-DT-035 |
| `FR02-ADMINSESSION-I03` | TC-FR02-DT-036 |
| `FR02-ADMINSESSION-I04` | TC-FR02-DT-037 |
| `FR02-ADMINSESSION-I05` | TC-FR02-DT-038 |
| `FR02-ADMINSESSION-I06` | TC-FR02-DT-033 |
| `FR02-BR-I01` | TC-FR02-DT-007, TC-FR02-DT-013 |
| `FR02-BR-I02` | TC-FR02-DT-025, TC-FR02-DT-032 |
| `FR02-BR-I03` | TC-FR02-DT-026, TC-FR02-DT-038 |
| `FR02-BR-I04` | TC-FR02-DT-015 to TC-FR02-DT-018; TC-FR02-DT-034 to TC-FR02-DT-037 |

### Specific Checklist Coverage

| Checklist Item | Status | Covered By |
|---|---|---|
| Empty `Username` | Covered | TC-FR02-DT-002 |
| Empty `Mat khau` | Covered | TC-FR02-DT-008 |
| Empty admin `Email` | Covered | TC-FR02-DT-020 |
| Empty admin `Password` | Covered | TC-FR02-DT-027 |
| Null/omitted `Username` | Covered with combined null/omitted case | TC-FR02-DT-004 |
| Null/omitted `Mat khau` | Covered with combined null/omitted case | TC-FR02-DT-010 |
| Null/omitted admin `Email` | Covered with combined null/omitted case | TC-FR02-DT-022 |
| Null/omitted admin `Password` | Covered with combined null/omitted case | TC-FR02-DT-029 |
| Whitespace-only `Username` | Covered | TC-FR02-DT-003 |
| Whitespace-only `Mat khau` | Covered | TC-FR02-DT-009 |
| Whitespace-only admin `Email` | Covered | TC-FR02-DT-021 |
| Whitespace-only admin `Password` | Covered | TC-FR02-DT-028 |
| Username invalid format | Conditional coverage | TC-FR02-DT-006; no confirmed username format rule exists. |
| User password invalid format | Conditional coverage | TC-FR02-DT-012; no confirmed user password format rule exists. |
| Admin email invalid format | Covered | TC-FR02-DT-024 |
| Admin password invalid format | Conditional coverage | TC-FR02-DT-031; no confirmed admin password format rule exists. |
| Invalid data type for username | Covered | TC-FR02-DT-005 |
| Invalid data type for user password | Covered | TC-FR02-DT-011 |
| Invalid data type for admin email | Covered | TC-FR02-DT-023 |
| Invalid data type for admin password | Covered | TC-FR02-DT-030 |
| Invalid user session value | Covered | TC-FR02-DT-017, TC-FR02-DT-018 |
| Invalid admin session value | Covered | TC-FR02-DT-036, TC-FR02-DT-037 |
| Extremely long inputs | Missing as explicit robustness cases | No approved length limit or long-input EC exists. See recommended additional test cases. |

## Missing

No approved FR-02 equivalence class is missing from the generated test cases.

No applicable approved boundary value is missing because FR-02 has no ordered minimum, maximum, length, retry-count, timeout, or token-size boundary in the approved artifacts.

The following review-checklist gaps remain:

| Gap | Reason | Impact |
|---|---|---|
| Explicit extremely long input cases are not generated. | The approved spec and domain analysis define no input length limit or long-input equivalence class. | Robustness coverage is weaker for oversized text values, but no requirement-based defect can be claimed from this gap alone. |
| Explicit `null` and omitted-value cases are combined. | Domain analysis groups null and omitted values into the same EC for required inputs. | Requirement coverage is acceptable, but execution observability would improve if explicit `null` payloads and omitted parameters were separated. |
| Multiple invalid data types are represented by one test per input. | Domain analysis groups number, boolean, array, and object values into one unexpected-type EC. | Domain coverage is acceptable, but strict API robustness coverage would improve with separate type representatives. |
| Username/password format tests are conditional. | No approved username, user password, or admin password format rule exists. | These cases must remain N/A unless a later requirement confirms a format rule. |

## Recommended Additional Test Cases

Add the following only if robustness testing beyond the current approved equivalence classes is allowed. Treat all expected results as ASSUMPTION because no length limit or exact validation message is specified.

| Proposed Test ID | Purpose | Test Data | Expected Result | Traceability |
|---|---|---|---|---|
| TC-FR02-DT-039 | Verify user login rejects or safely handles an extremely long username. | Username: 4096-character text value<br>Mat khau: `<valid_user_password>` | ASSUMPTION: Login is rejected or handled without crash. Authenticated user state is not displayed. | New robustness domain: extremely long `Username`; no approved boundary. |
| TC-FR02-DT-040 | Verify user login rejects or safely handles an extremely long user password. | Username: `<valid_user_username>`<br>Mat khau: 4096-character text value | ASSUMPTION: Login is rejected or handled without crash. Authenticated user state is not displayed. | New robustness domain: extremely long `Mat khau`; no approved boundary. |
| TC-FR02-DT-041 | Verify admin login rejects or safely handles an extremely long admin email value. | Email: 4096-character email-like or malformed text value<br>Password: `<valid_admin_password>` | ASSUMPTION: Admin login is rejected or handled without crash. Admin authenticated state is not displayed. | New robustness domain: extremely long admin `Email`; no approved boundary. |
| TC-FR02-DT-042 | Verify admin login rejects or safely handles an extremely long admin password. | Email: `<valid_admin_email>`<br>Password: 4096-character text value | ASSUMPTION: Admin login is rejected or handled without crash. Admin authenticated state is not displayed. | New robustness domain: extremely long admin `Password`; no approved boundary. |
| TC-FR02-DT-043 | Split explicit null username from omitted username. | Request body contains username/email field with value `null` and valid password. | ASSUMPTION: Login is rejected. Authenticated user state is not displayed. | Refinement of `FR02-USERNAME-I03`. |
| TC-FR02-DT-044 | Split explicit null user password from omitted user password. | Request body contains valid username and password field with value `null`. | ASSUMPTION: Login is rejected. Authenticated user state is not displayed. | Refinement of `FR02-USERPASS-I03`. |
| TC-FR02-DT-045 | Split explicit null admin email from omitted admin email. | Request body contains admin email field with value `null` and valid admin password. | ASSUMPTION: Admin login is rejected. Admin authenticated state is not displayed. | Refinement of `FR02-ADMINEMAIL-I03`. |
| TC-FR02-DT-046 | Split explicit null admin password from omitted admin password. | Request body contains valid admin email and password field with value `null`. | ASSUMPTION: Admin login is rejected. Admin authenticated state is not displayed. | Refinement of `FR02-ADMINPASS-I03`. |
| TC-FR02-DT-047 | Add boolean representative for unexpected username type if strict type coverage is required. | Username/email field: `true`<br>Other fields valid. | ASSUMPTION: Login is rejected. Authenticated state is not displayed. | Optional refinement of `FR02-USERNAME-I04`. |
| TC-FR02-DT-048 | Add array/object representatives for unexpected credential field types if strict API robustness coverage is required. | Credential field value: `[]` or `{}`<br>Other fields valid. | ASSUMPTION: Login is rejected. Authenticated state is not displayed. | Optional refinement of unexpected-type ECs. |
