# Bug Report

> **GitHub Issue Link:** `TBD`

## Pool A  Authentication, Categories, and Products

### FR-02: Login and account lockout

### Bug reporting

#### Bug Metadata

| Attribute | Details |
| :--- | :--- |
| **Bug ID** | `BUG-FR02-001` |
| **Title** | Non-admin user token can access admin users API |
| **Severity** | Critical |
| **Priority** | High |
| **Status** | Open |
| **Related Test Case** | `TC-FR02-DT-038` |
| **Evidence** | Bug screenshots attached below; reproduced behavior is documented in Actual Result. |
| **Feature Bug File** | [features/fr-02/bugs.md](features/fr-02/bugs.md) |
| **GitHub Issue** | Pending |

#### Environment

| Item | Value |
| :--- | :--- |
| Operating System | Windows 11 Home |
| Browser | Chrome `150.0.7871.46` |
| Backend | `http://localhost:3000` |
| User Web | `http://localhost:5173` |
| Admin Web | `http://localhost:5174` |
| Runtime / Stack | Node.js backend with SQLite; React/Vite web frontends |

#### Preconditions

- Backend service is running at `http://localhost:3000`.
- Seeded non-admin user account exists: `test@eshop.com` / `Test1234!`.
- Admin protected endpoint is reachable at `/api/admin/users`.
- Tester has a request editor or API client.

#### Steps to Reproduce

1. Authenticate as the seeded non-admin user with `test@eshop.com` / `Test1234!`.
2. Capture the returned non-admin authentication token.
3. Send `GET http://localhost:3000/api/admin/users`.
4. Set request header `Authorization: Bearer <non-admin-user-token>`.
5. Observe the HTTP status code and response body.

#### Expected Result

The system must not treat a non-admin session as an authenticated admin session.

- Request is rejected with an authorization error, such as HTTP `401` or `403`.
- Admin user data is not returned.
- Admin authenticated state is not granted.

#### Actual Result

The backend accepted the non-admin user token for `GET /api/admin/users`.

- HTTP status: `200`.
- Response body returned admin user data, including `admin@eshop.com`, `test@eshop.com`, role values, and account metadata.

#### Attachments

![Login as non-admin user to get token](bug_screenshots/bug-fr02-001/01-login-to-user-to-get-token.png)

![Admin users API bypassed with user token](bug_screenshots/bug-fr02-001/02-admin-got-bypassed-by-user-token.png)

#### Root Cause Hypothesis

ASSUMPTION: The admin backend endpoint appears to validate that a token is present and valid, but may not enforce that the authenticated token belongs to a user with role `admin`.

This is a hypothesis only. No source code fix or confirmed root-cause investigation was performed during bug reporting.

#### Traceability

| Trace Level | Reference |
| :--- | :--- |
| Requirement | `FR02-RQ-LOGIN-ADMIN` |
| Domain | `FR02-ADMINSESSION-I05`; `FR02-BR-I03` |
| Boundary | N/A |
| Test Case | `TC-FR02-DT-038` |
| Bug | `BUG-FR02-001` |

---

## Pool B  Shopping Cart and Checkout

### FR-07: Shopping cart

### Bug reporting

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | TBD |
| **Title** | TBD |
| **Severity** | TBD |
| **Priority** | TBD |

#### Description
TBD

#### Steps to Reproduce
1. TBD

#### Expected Result
TBD

#### Actual Result
TBD

#### Attachments
![Bug screenshot](bug_screenshots/TBD.png)

![GitHub issue screenshot](github_issue_screenshots/TBD-ISSUE.png)

---

## Pool C  Web Admin

### FR-14: Category management CRUD

### Bug reporting

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | TBD |
| **Title** | TBD |
| **Severity** | TBD |
| **Priority** | TBD |

#### Description
TBD

#### Steps to Reproduce
1. TBD

#### Expected Result
TBD

#### Actual Result
TBD

#### Attachments
![Bug screenshot](bug_screenshots/TBD.png)

![GitHub issue screenshot](github_issue_screenshots/TBD-ISSUE.png)

---

## Pool D  Mobile App

### FR-06: Product detail view (Mobile)

### Bug reporting

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | TBD |
| **Title** | TBD |
| **Severity** | TBD |
| **Priority** | TBD |

#### Description
TBD

#### Steps to Reproduce
1. TBD

#### Expected Result
TBD

#### Actual Result
TBD

#### Attachments
![Bug screenshot](bug_screenshots/TBD.png)

![GitHub issue screenshot](github_issue_screenshots/TBD-ISSUE.png)
