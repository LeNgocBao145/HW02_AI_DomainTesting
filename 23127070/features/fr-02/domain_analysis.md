# [FR-02]

Source: `features/fr-02/spec.md`

Scope: login and logout only.

Out of scope: forgot password, registration, cart navigation, admin non-logout navigation/content, and account lockout until explicit lockout requirements are provided.

Traceability convention:

- `FR02-RQ-LOGIN-USER`: User can submit the user login form.
- `FR02-RQ-LOGOUT-USER`: Authenticated user can log out using `Thoat`.
- `FR02-RQ-LOGIN-ADMIN`: Admin can submit the admin login form.
- `FR02-RQ-LOGOUT-ADMIN`: Authenticated admin can log out using `Dang xuat`.
- `FR02-ASM-*`: Assumption from the approved spec, not an explicit validation rule.

No boundary values and no test cases are generated in this document.

---

## Input: Username

### Valid Domains

| ID | Description |
|---|---|
| FR02-USERNAME-V01 | Non-empty text entered into the user `Username` field. Trace: `FR02-RQ-LOGIN-USER`, `FR02-ASM-USERNAME-REQUIRED`. |
| FR02-USERNAME-V02 | Username value that belongs to a credential pair accepted by the system with the supplied `Mat khau`. Trace: `FR02-RQ-LOGIN-USER`; ASSUMPTION because the approved spec does not define credential storage or matching rules. |

### Invalid Domains

| ID | Description |
|---|---|
| FR02-USERNAME-I01 | Empty username field. Trace: `FR02-ASM-USERNAME-REQUIRED`. |
| FR02-USERNAME-I02 | Whitespace-only username. Trace: `FR02-ASM-USERNAME-REQUIRED`; ASSUMPTION that whitespace-only should not count as a meaningful username. |
| FR02-USERNAME-I03 | Null or omitted username value submitted outside the visible UI. Trace: `FR02-ASM-USERNAME-REQUIRED`; ASSUMPTION because null/omission is not directly observable from the screenshot. |
| FR02-USERNAME-I04 | Unexpected non-string username type submitted outside the visible UI, such as number, boolean, array, or object. Trace: `FR02-ASM-USERNAME-REQUIRED`; ASSUMPTION because the visible UI text field normally accepts text input only. |
| FR02-USERNAME-I05 | Username format rejected by an implementation-specific rule. Trace: none; ASSUMPTION only. The approved spec provides no explicit username format rule, so this domain is a placeholder for any later confirmed rule and must not be treated as expected behavior yet. |
| FR02-USERNAME-I06 | Username that does not belong to a valid credential pair with the supplied `Mat khau`. Trace: `FR02-RQ-LOGIN-USER`; ASSUMPTION because invalid-credential behavior is mentioned as unspecified. |

### Rationale

- The UI screenshot shows a `Username` input on the user login form.
- The approved spec marks the field as required only by ASSUMPTION.
- No explicit username format, length, character-set, case-sensitivity, trimming, or normalization rule is provided.
- Empty and null/omitted values are separated because they may travel through different code paths.
- Whitespace-only is separated from empty because user-entered text can look non-empty while being semantically blank.
- Unexpected data types are included for completeness, but they are only applicable through non-UI submission paths.
- Credential matching is a business-rule domain because login success depends on the relationship between `Username` and `Mat khau`, not on `Username` alone.

---

## Input: Mat khau

### Valid Domains

| ID | Description |
|---|---|
| FR02-USERPASS-V01 | Non-empty password text entered into the user `Mat khau` field. Trace: `FR02-RQ-LOGIN-USER`, `FR02-ASM-USERPASS-REQUIRED`. |
| FR02-USERPASS-V02 | Password value that belongs to a credential pair accepted by the system with the supplied `Username`. Trace: `FR02-RQ-LOGIN-USER`; ASSUMPTION because the approved spec does not define credential storage or matching rules. |

### Invalid Domains

| ID | Description |
|---|---|
| FR02-USERPASS-I01 | Empty user password field. Trace: `FR02-ASM-USERPASS-REQUIRED`. |
| FR02-USERPASS-I02 | Whitespace-only user password. Trace: `FR02-ASM-USERPASS-REQUIRED`; ASSUMPTION that whitespace-only should not count as a meaningful password. |
| FR02-USERPASS-I03 | Null or omitted user password value submitted outside the visible UI. Trace: `FR02-ASM-USERPASS-REQUIRED`; ASSUMPTION because null/omission is not directly observable from the screenshot. |
| FR02-USERPASS-I04 | Unexpected non-string password type submitted outside the visible UI, such as number, boolean, array, or object. Trace: `FR02-ASM-USERPASS-REQUIRED`; ASSUMPTION because the visible password field normally accepts text input only. |
| FR02-USERPASS-I05 | Password format rejected by an implementation-specific rule. Trace: none; ASSUMPTION only. The approved spec provides no explicit password composition, length, or character rule for login. |
| FR02-USERPASS-I06 | Password that does not belong to a valid credential pair with the supplied `Username`. Trace: `FR02-RQ-LOGIN-USER`; ASSUMPTION because invalid-credential behavior is mentioned as unspecified. |

### Rationale

- The UI screenshot shows a `Mat khau` password input on the user login form.
- The approved spec marks the field as required only by ASSUMPTION.
- No explicit password length, composition, masking, trimming, or allowed-character rule is provided for login.
- Empty, whitespace-only, null/omitted, and unexpected-type domains are kept separate to preserve validation traceability.
- Credential matching is a business-rule domain because login success depends on the password matching the supplied username.

---

## Input: Email

### Valid Domains

| ID | Description |
|---|---|
| FR02-ADMINEMAIL-V01 | Non-empty text entered into the admin `Email` field. Trace: `FR02-RQ-LOGIN-ADMIN`, `FR02-ASM-ADMINEMAIL-REQUIRED`. |
| FR02-ADMINEMAIL-V02 | Email-like credential entered into the admin `Email` field. Trace: `FR02-ASM-ADMINEMAIL-FORMAT`; ASSUMPTION because the approved spec infers email-like input from the placeholder. |
| FR02-ADMINEMAIL-V03 | Admin email value that belongs to a credential pair accepted by the system with the supplied admin `Password`. Trace: `FR02-RQ-LOGIN-ADMIN`; ASSUMPTION because the approved spec does not define credential storage or matching rules. |

### Invalid Domains

| ID | Description |
|---|---|
| FR02-ADMINEMAIL-I01 | Empty admin email field. Trace: `FR02-ASM-ADMINEMAIL-REQUIRED`. |
| FR02-ADMINEMAIL-I02 | Whitespace-only admin email. Trace: `FR02-ASM-ADMINEMAIL-REQUIRED`; ASSUMPTION that whitespace-only should not count as a meaningful email. |
| FR02-ADMINEMAIL-I03 | Null or omitted admin email value submitted outside the visible UI. Trace: `FR02-ASM-ADMINEMAIL-REQUIRED`; ASSUMPTION because null/omission is not directly observable from the screenshot. |
| FR02-ADMINEMAIL-I04 | Unexpected non-string admin email type submitted outside the visible UI, such as number, boolean, array, or object. Trace: `FR02-ASM-ADMINEMAIL-REQUIRED`; ASSUMPTION because the visible input field normally accepts text input only. |
| FR02-ADMINEMAIL-I05 | Invalid email-like format. Trace: `FR02-ASM-ADMINEMAIL-FORMAT`; ASSUMPTION because the approved spec only infers email-like input from the placeholder and provides no formal syntax rule. |
| FR02-ADMINEMAIL-I06 | Admin email that does not belong to a valid admin credential pair with the supplied admin `Password`. Trace: `FR02-RQ-LOGIN-ADMIN`; ASSUMPTION because invalid-credential behavior is mentioned as unspecified. |
| FR02-ADMINEMAIL-I07 | Non-admin credential submitted in the admin login form. Trace: `FR02-RQ-LOGIN-ADMIN`; ASSUMPTION because admin authorization/role checking is implied by the separate admin login UI but not explicitly specified. |

### Rationale

- The admin login screenshot shows an `Email` input.
- The approved spec treats email-like format as an ASSUMPTION from the placeholder, not an explicit requirement.
- Empty, whitespace-only, null/omitted, unexpected type, and malformed email-like input are separate invalid domains.
- Admin login has a business-rule domain for role/authorization because a successful admin login should lead to an admin authenticated state, but the approved spec does not define the role validation mechanism.
- No explicit email length, case normalization, domain validation, or allowed-character rule is provided.

---

## Input: Password

### Valid Domains

| ID | Description |
|---|---|
| FR02-ADMINPASS-V01 | Non-empty password text entered into the admin `Password` field. Trace: `FR02-RQ-LOGIN-ADMIN`, `FR02-ASM-ADMINPASS-REQUIRED`. |
| FR02-ADMINPASS-V02 | Password value that belongs to a valid admin credential pair with the supplied admin `Email`. Trace: `FR02-RQ-LOGIN-ADMIN`; ASSUMPTION because the approved spec does not define credential storage or matching rules. |

### Invalid Domains

| ID | Description |
|---|---|
| FR02-ADMINPASS-I01 | Empty admin password field. Trace: `FR02-ASM-ADMINPASS-REQUIRED`. |
| FR02-ADMINPASS-I02 | Whitespace-only admin password. Trace: `FR02-ASM-ADMINPASS-REQUIRED`; ASSUMPTION that whitespace-only should not count as a meaningful password. |
| FR02-ADMINPASS-I03 | Null or omitted admin password value submitted outside the visible UI. Trace: `FR02-ASM-ADMINPASS-REQUIRED`; ASSUMPTION because null/omission is not directly observable from the screenshot. |
| FR02-ADMINPASS-I04 | Unexpected non-string admin password type submitted outside the visible UI, such as number, boolean, array, or object. Trace: `FR02-ASM-ADMINPASS-REQUIRED`; ASSUMPTION because the visible password field normally accepts text input only. |
| FR02-ADMINPASS-I05 | Password format rejected by an implementation-specific rule. Trace: none; ASSUMPTION only. The approved spec provides no explicit admin password composition, length, or character rule for login. |
| FR02-ADMINPASS-I06 | Admin password that does not belong to a valid admin credential pair with the supplied admin `Email`. Trace: `FR02-RQ-LOGIN-ADMIN`; ASSUMPTION because invalid-credential behavior is mentioned as unspecified. |

### Rationale

- The admin login screenshot shows a `Password` input.
- The approved spec marks the field as required only by ASSUMPTION.
- No explicit admin password length, composition, masking, trimming, or allowed-character rule is provided.
- Credential matching is a business-rule domain because successful admin login depends on both `Email` and `Password`.
- Unexpected data types are included only for non-UI submission paths.

---

## Input: Authenticated user session

### Valid Domains

| ID | Description |
|---|---|
| FR02-USERSESSION-V01 | Authenticated user session exists after successful user login. Trace: `FR02-RQ-LOGIN-USER`, `FR02-RQ-LOGOUT-USER`, `FR02-ASM-USERSESSION-CREATED`. |
| FR02-USERSESSION-V02 | Authenticated user session is cleared after user clicks `Thoat`. Trace: `FR02-RQ-LOGOUT-USER`, `FR02-ASM-LOGOUT-CLEARS-SESSION`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR02-USERSESSION-I01 | Missing authenticated user session when attempting user logout. Trace: `FR02-RQ-LOGOUT-USER`; ASSUMPTION because direct unauthenticated access to logout is not shown. |
| FR02-USERSESSION-I02 | Expired authenticated user session when attempting user logout. Trace: `FR02-RQ-LOGOUT-USER`; ASSUMPTION because session expiration is not specified. |
| FR02-USERSESSION-I03 | Tampered or invalid authenticated user session submitted outside the visible UI. Trace: `FR02-RQ-LOGOUT-USER`; ASSUMPTION because session token/cookie details are not visible. |
| FR02-USERSESSION-I04 | Unexpected non-session value submitted as session state outside the visible UI. Trace: `FR02-RQ-LOGOUT-USER`; ASSUMPTION because session representation is not specified. |
| FR02-USERSESSION-I05 | Logout does not clear the authenticated user session. Trace: `FR02-ASM-LOGOUT-CLEARS-SESSION`; ASSUMPTION because the approved spec states logout clears the session as an assumption. |

### Rationale

- The approved spec includes authenticated user session as a hidden/system-generated input inferred from authenticated UI.
- The visible UI does not expose the session representation, so null, expired, tampered, and unexpected-type domains are assumptions.
- Session state is a business-rule domain because logout behavior depends on whether the user is authenticated.
- No explicit session token format, storage type, expiration rule, or invalid-session message is provided.

---

## Input: Authenticated admin session

### Valid Domains

| ID | Description |
|---|---|
| FR02-ADMINSESSION-V01 | Authenticated admin session exists after successful admin login. Trace: `FR02-RQ-LOGIN-ADMIN`, `FR02-RQ-LOGOUT-ADMIN`, `FR02-ASM-ADMINSESSION-CREATED`. |
| FR02-ADMINSESSION-V02 | Authenticated admin session is cleared after admin clicks `Dang xuat`. Trace: `FR02-RQ-LOGOUT-ADMIN`, `FR02-ASM-LOGOUT-CLEARS-SESSION`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR02-ADMINSESSION-I01 | Missing authenticated admin session when attempting admin logout. Trace: `FR02-RQ-LOGOUT-ADMIN`; ASSUMPTION because direct unauthenticated access to logout is not shown. |
| FR02-ADMINSESSION-I02 | Expired authenticated admin session when attempting admin logout. Trace: `FR02-RQ-LOGOUT-ADMIN`; ASSUMPTION because session expiration is not specified. |
| FR02-ADMINSESSION-I03 | Tampered or invalid authenticated admin session submitted outside the visible UI. Trace: `FR02-RQ-LOGOUT-ADMIN`; ASSUMPTION because session token/cookie details are not visible. |
| FR02-ADMINSESSION-I04 | Unexpected non-session value submitted as admin session state outside the visible UI. Trace: `FR02-RQ-LOGOUT-ADMIN`; ASSUMPTION because session representation is not specified. |
| FR02-ADMINSESSION-I05 | Non-admin authenticated session used where an admin session is required. Trace: `FR02-RQ-LOGIN-ADMIN`, `FR02-RQ-LOGOUT-ADMIN`; ASSUMPTION because the approved spec implies a separate admin authenticated state but does not define role handling. |
| FR02-ADMINSESSION-I06 | Logout does not clear the authenticated admin session. Trace: `FR02-ASM-LOGOUT-CLEARS-SESSION`; ASSUMPTION because the approved spec states logout clears the session as an assumption. |

### Rationale

- The approved spec includes authenticated admin session as a hidden/system-generated input inferred from authenticated admin UI.
- Admin session role is a business-rule domain because the admin login form leads to an admin authenticated state.
- The visible UI does not expose session representation, role encoding, token format, or expiration behavior.
- Missing, expired, tampered, non-admin, and unexpected-type session domains are included as assumptions to preserve traceability without inventing expected messages or implementation details.

---

## Cross-Input Business-Rule Domains

| ID | Description |
|---|---|
| FR02-BR-V01 | User login succeeds only when `Username` and `Mat khau` form a valid user credential pair. ASSUMPTION from login workflow. |
| FR02-BR-I01 | User login fails when either `Username` or `Mat khau` is valid-looking alone but the pair is not accepted. ASSUMPTION because invalid credential behavior is unspecified. |
| FR02-BR-V02 | Admin login succeeds only when `Email` and `Password` form a valid admin credential pair. ASSUMPTION from admin login workflow. |
| FR02-BR-I02 | Admin login fails when either `Email` or `Password` is valid-looking alone but the pair is not accepted. ASSUMPTION because invalid credential behavior is unspecified. |
| FR02-BR-I03 | Admin login fails when credentials are valid for a non-admin user but not authorized for admin access. ASSUMPTION because a separate admin login state is visible but role rules are not specified. |
| FR02-BR-V03 | User logout succeeds when an authenticated user session exists. ASSUMPTION from logout workflow. |
| FR02-BR-V04 | Admin logout succeeds when an authenticated admin session exists. ASSUMPTION from logout workflow. |
| FR02-BR-I04 | Logout behavior with missing, expired, or invalid session is unspecified. ASSUMPTION domain only; expected output must be confirmed before testing. |

## Domain Coverage Notes

- Explicit UI-supported inputs are covered: `Username`, `Mat khau`, `Email`, `Password`, `Authenticated user session`, and `Authenticated admin session`.
- Invalid formats are only explicit for admin `Email` as an ASSUMPTION from the placeholder; no formal email syntax is specified.
- Username and password format rules are not specified. Any format-based invalid domain for those inputs remains ASSUMPTION.
- Null, omitted, unexpected-type, tampered-session, and expired-session domains are not directly reachable through the visible UI and are included as robustness assumptions for non-UI or system-level submission paths.
- Account lockout is intentionally excluded because the approved spec says no lockout rule is currently specified.
