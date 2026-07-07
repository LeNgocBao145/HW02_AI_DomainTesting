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

#### Bug Summary

Detailed FR-07 bug reports are stored in [features/fr-07/bugs.md](features/fr-07/bugs.md).

| Bug ID | Related Test Case | Title | Severity | Priority | Evidence | GitHub Issue |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `BUG-FR07-001` | `TC-FR07-DT-002` | Empty cart does not display required illustration | Minor | Medium | [screenshot](bug_screenshots/bug-fr07-001/empty-card-without-illustration.png) | [BUG-FR07-001](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/64) |
| `BUG-FR07-002` | `TC-FR07-DT-004` | Cart table uses `Giá` instead of required `Đơn giá` column | Minor | Medium | [screenshot](bug_screenshots/bug-fr07-002/wrong-header-name.png) | [BUG-FR07-002](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/65) |
| `BUG-FR07-003` | `TC-FR07-DT-006` | Cart total label uses `Tổng tạm tính` instead of `Tổng cộng` | Minor | Medium | [screenshot](bug_screenshots/bug-fr07-003/wrong-total-price-label.png) | [BUG-FR07-003](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/66) |
| `BUG-FR07-004` | `TC-FR07-DT-008` | Adding the same product creates duplicate cart rows | Major | High | [screenshot](bug_screenshots/bug-fr07-004/duplicate.png) | [BUG-FR07-004](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/67) |
| `BUG-FR07-005` | `TC-FR07-DT-010` | Quantity adjustment controls are missing from cart rows | Major | High | [screenshot](bug_screenshots/bug-fr07-005/no-adjustment-controls.png) | [BUG-FR07-005](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/68) |
| `BUG-FR07-006` | `TC-FR07-DT-014` | Product removal bypasses required confirmation dialog | Major | High | N/A - screenshot not retained | [BUG-FR07-006](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/69) |
| `BUG-FR07-007` | `TC-FR07-DT-024` | Cart API duplicate product add creates duplicate rows | Major | High | [screenshot](bug_screenshots/bug-fr07-007/add-to-cart-bug.png) | [BUG-FR07-007](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/70) |
| `BUG-FR07-008` | `TC-FR07-DT-025` | Cart API accepts add request missing product ID | Major | Medium | [screenshot](bug_screenshots/bug-fr07-008/add-to-cart-bug.png) | [BUG-FR07-008](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/71) |
| `BUG-FR07-009` | `TC-FR07-DT-026` | Cart API accepts product ID with unexpected type | Major | Medium | [screenshot](bug_screenshots/bug-fr07-009/add-to-cart-bug.png) | [BUG-FR07-009](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/72) |
| `BUG-FR07-010` | `TC-FR07-DT-027` | Cart API accepts nonexistent product ID | Major | Medium | [screenshot](bug_screenshots/bug-fr07-010/add-to-cart-bug.png) | [BUG-FR07-010](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/73) |
| `BUG-FR07-011` | `TC-FR07-DT-028` | Cart API accepts item missing product name | Major | Medium | [screenshot](bug_screenshots/bug-fr07-011/add-to-cart-bug.png) | [BUG-FR07-011](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/74) |
| `BUG-FR07-012` | `TC-FR07-DT-029` | Cart API accepts whitespace-only product name | Major | Medium | [screenshot](bug_screenshots/bug-fr07-012/add-to-cart-bug.png) | [BUG-FR07-012](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/75) |
| `BUG-FR07-013` | `TC-FR07-DT-030` | Cart API accepts non-string product name | Major | Medium | [screenshot](bug_screenshots/bug-fr07-013/add-to-cart-bug.png) | [BUG-FR07-013](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/76) |
| `BUG-FR07-014` | `TC-FR07-DT-031` | Cart API accepts item missing price | Major | High | [screenshot](bug_screenshots/bug-fr07-014/add-to-cart-bug.png) | [BUG-FR07-014](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/77) |
| `BUG-FR07-015` | `TC-FR07-DT-032` | Cart API accepts non-numeric price | Major | High | [screenshot](bug_screenshots/bug-fr07-015/add-to-cart-bug.png) | [BUG-FR07-015](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/78) |
| `BUG-FR07-016` | `TC-FR07-DT-033` | Cart API accepts negative price | Major | High | [screenshot](bug_screenshots/bug-fr07-016/add-to-cart-bug.png) | [BUG-FR07-016](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/79) |
| `BUG-FR07-017` | `TC-FR07-DT-034` | Cart API accepts item missing quantity | Major | High | [screenshot](bug_screenshots/bug-fr07-017/add-to-cart-bug.png) | [BUG-FR07-017](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/80) |
| `BUG-FR07-018` | `TC-FR07-DT-035` | Cart API accepts zero quantity | Major | High | [screenshot](bug_screenshots/bug-fr07-018/add-to-cart-bug.png) | [BUG-FR07-018](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/81) |
| `BUG-FR07-019` | `TC-FR07-DT-036` | Cart API accepts negative quantity | Major | High | [screenshot](bug_screenshots/bug-fr07-019/add-to-cart-bug.png) | [BUG-FR07-019](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/82) |
| `BUG-FR07-020` | `TC-FR07-DT-037` | Cart API accepts decimal quantity | Major | High | [screenshot](bug_screenshots/bug-fr07-020/add-to-cart-bug.png) | [BUG-FR07-020](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/83) |
| `BUG-FR07-021` | `TC-FR07-DT-038` | Cart API accepts non-numeric quantity | Major | High | [screenshot](bug_screenshots/bug-fr07-021/add-to-cart-bug.png) | [BUG-FR07-021](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/84) |

#### Execution Summary

| Metric | Count |
| :--- | ---: |
| Test cases executed or assessed | 40 |
| Passed | 12 |
| Failed | 21 |
| Blocked | 7 |
| Bugs reported | 21 |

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
