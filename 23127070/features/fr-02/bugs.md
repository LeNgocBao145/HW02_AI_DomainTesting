# FR-02 Bug Reports

Source: `execution_results.md`

Scope: FR-02 login and logout only.

Generated on: 2026-07-07.

## BUG-FR02-001: Non-admin user token can access admin users API

| Field | Value |
|---|---|
| Bug ID | `BUG-FR02-001` |
| Bug Title | Non-admin user token can access admin users API |
| Feature | `FR-02` |
| Related Requirement | `FR02-RQ-LOGIN-ADMIN`; admin authenticated state must require an admin session |
| Related Domain | `FR02-ADMINSESSION-I05`; `FR02-BR-I03` |
| Related Boundary | N/A; no FR-02 ordered BVA boundary applies |
| Related Test Case | `TC-FR02-DT-038` |
| Severity | Critical |
| Priority | High |
| Status | Open |
| Evidence | Bug screenshots attached below; reproduced behavior is documented in Actual Result. |
| GitHub Issue | Pending |

### Environment

| Item | Value |
|---|---|
| Operating System | Windows 11 Home |
| Browser | Chrome `150.0.7871.46` |
| Backend | `http://localhost:3000` |
| User Web | `http://localhost:5173` |
| Admin Web | `http://localhost:5174` |
| Runtime / Stack | Node.js backend with SQLite; React/Vite web frontends |

### Preconditions

- Backend service is running at `http://localhost:3000`.
- Seeded non-admin user account exists:
  - Email: `test@eshop.com`
  - Password: `Test1234!`
  - Role: `user`
- Admin protected endpoint is reachable at `/api/admin/users`.
- Tester has a request editor or API client.

### Steps to Reproduce

1. Authenticate as the seeded non-admin user using:
   - Email: `test@eshop.com`
   - Password: `Test1234!`
2. Capture the returned non-admin authentication token.
3. Send a request to the admin endpoint:
   - Method: `GET`
   - URL: `http://localhost:3000/api/admin/users`
   - Header: `Authorization: Bearer <non-admin-user-token>`
4. Observe the HTTP status code and response body.

### Expected Result

The system must not treat a non-admin session as an authenticated admin session.

Expected observable behavior:

- Request is rejected with an authorization error, such as HTTP `401` or `403`.
- Admin user data is not returned.
- Admin authenticated state is not granted.

### Actual Result

The backend accepted the non-admin user token for the admin users endpoint.

Observed behavior:

- Endpoint: `GET /api/admin/users`
- Authentication used: non-admin user token for `test@eshop.com`
- HTTP status: `200`
- Response body returned admin user data, including:
  - `admin@eshop.com`
  - `test@eshop.com`
  - role values and account metadata

### Attachments

![Login as non-admin user to get token](../../bug_screenshots/bug-fr02-001/01-login-to-user-to-get-token.png)

![Admin users API bypassed with user token](../../bug_screenshots/bug-fr02-001/02-admin-got-bypassed-by-user-token.png)

### Root Cause Hypothesis

ASSUMPTION: The admin backend endpoint appears to validate that a token is present and valid, but may not enforce that the authenticated token belongs to a user with role `admin`.

This is a hypothesis only. No source code fix or confirmed root-cause investigation was performed during bug reporting.

### Impact

- A regular authenticated user can retrieve admin-only user data through a backend admin endpoint.
- The issue violates the admin role separation implied by the FR-02 admin login workflow.
- The issue creates a security risk because user/account metadata is exposed to a non-admin session.

### Traceability

| Trace Level | Reference |
|---|---|
| Requirement | `FR02-RQ-LOGIN-ADMIN` |
| Domain | `FR02-ADMINSESSION-I05`; `FR02-BR-I03` |
| Boundary | N/A |
| Test Case | `TC-FR02-DT-038` |
| Execution Result | `execution_results.md` |
| Bug | `BUG-FR02-001` |
