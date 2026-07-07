# Bug Report

> **GitHub Issues:** see the per-bug issue links below.

## GitHub Issue Screenshot Evidence

Original execution evidence images are not retained in this submission. GitHub Issue screenshots are retained separately in [github_issue_screenshots/](github_issue_screenshots/), with one PNG per reported bug.

| Feature | Reported Bugs | GitHub Issue Screenshot Files |
| --- | --- | --- |
| FR-02 | `BUG-FR02-001` | `github_issue_screenshots/bug-fr02-001.png` |
| FR-07 | `BUG-FR07-001` to `BUG-FR07-022` | `github_issue_screenshots/bug-fr07-001.png` to `github_issue_screenshots/bug-fr07-022.png` |
| FR-14 | `BUG-FR14-001` to `BUG-FR14-022` | `github_issue_screenshots/bug-fr14-001.png` to `github_issue_screenshots/bug-fr14-022.png` |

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
| **Evidence** | N/A - screenshot not retained; reproduced behavior is documented in Actual Result. |
| **Feature Bug File** | [features/fr-02/bugs.md](features/fr-02/bugs.md) |
| **GitHub Issue** | [BUG-FR02-001](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/63) |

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

N/A - screenshot not retained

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
| `BUG-FR07-001` | `TC-FR07-DT-002` | Empty cart does not display required illustration | Minor | Medium | N/A - screenshot not retained | [BUG-FR07-001](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/64) |
| `BUG-FR07-002` | `TC-FR07-DT-004` | Cart table uses `Giá` instead of required `Đơn giá` column | Minor | Medium | N/A - screenshot not retained | [BUG-FR07-002](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/65) |
| `BUG-FR07-003` | `TC-FR07-DT-006` | Cart total label uses `Tổng tạm tính` instead of `Tổng cộng` | Minor | Medium | N/A - screenshot not retained | [BUG-FR07-003](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/66) |
| `BUG-FR07-004` | `TC-FR07-DT-008` | Adding the same product creates duplicate cart rows | Major | High | N/A - screenshot not retained | [BUG-FR07-004](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/67) |
| `BUG-FR07-005` | `TC-FR07-DT-010` | Quantity adjustment controls are missing from cart rows | Major | High | N/A - screenshot not retained | [BUG-FR07-005](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/68) |
| `BUG-FR07-006` | `TC-FR07-DT-014` | Product removal bypasses required confirmation dialog | Major | High | N/A - screenshot not retained | [BUG-FR07-006](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/69) |
| `BUG-FR07-007` | `TC-FR07-DT-024` | Cart API duplicate product add creates duplicate rows | Major | High | N/A - screenshot not retained | [BUG-FR07-007](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/70) |
| `BUG-FR07-008` | `TC-FR07-DT-025` | Cart API accepts add request missing product ID | Major | Medium | N/A - screenshot not retained | [BUG-FR07-008](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/71) |
| `BUG-FR07-009` | `TC-FR07-DT-026` | Cart API accepts product ID with unexpected type | Major | Medium | N/A - screenshot not retained | [BUG-FR07-009](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/72) |
| `BUG-FR07-010` | `TC-FR07-DT-027` | Cart API accepts nonexistent product ID | Major | Medium | N/A - screenshot not retained | [BUG-FR07-010](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/73) |
| `BUG-FR07-011` | `TC-FR07-DT-028` | Cart API accepts item missing product name | Major | Medium | N/A - screenshot not retained | [BUG-FR07-011](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/74) |
| `BUG-FR07-012` | `TC-FR07-DT-029` | Cart API accepts whitespace-only product name | Major | Medium | N/A - screenshot not retained | [BUG-FR07-012](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/75) |
| `BUG-FR07-013` | `TC-FR07-DT-030` | Cart API accepts non-string product name | Major | Medium | N/A - screenshot not retained | [BUG-FR07-013](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/76) |
| `BUG-FR07-014` | `TC-FR07-DT-031` | Cart API accepts item missing price | Major | High | N/A - screenshot not retained | [BUG-FR07-014](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/77) |
| `BUG-FR07-015` | `TC-FR07-DT-032` | Cart API accepts non-numeric price | Major | High | N/A - screenshot not retained | [BUG-FR07-015](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/78) |
| `BUG-FR07-016` | `TC-FR07-DT-033` | Cart API accepts negative price | Major | High | N/A - screenshot not retained | [BUG-FR07-016](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/79) |
| `BUG-FR07-017` | `TC-FR07-DT-034` | Cart API accepts item missing quantity | Major | High | N/A - screenshot not retained | [BUG-FR07-017](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/80) |
| `BUG-FR07-018` | `TC-FR07-DT-035` | Cart API accepts zero quantity | Major | High | N/A - screenshot not retained | [BUG-FR07-018](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/81) |
| `BUG-FR07-019` | `TC-FR07-DT-036` | Cart API accepts negative quantity | Major | High | N/A - screenshot not retained | [BUG-FR07-019](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/82) |
| `BUG-FR07-020` | `TC-FR07-DT-037` | Cart API accepts decimal quantity | Major | High | N/A - screenshot not retained | [BUG-FR07-020](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/83) |
| `BUG-FR07-021` | `TC-FR07-DT-038` | Cart API accepts non-numeric quantity | Major | High | N/A - screenshot not retained | [BUG-FR07-021](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/84) |
| `BUG-FR07-022` | `TC-FR07-DT-041` | Product detail page add-to-cart does not add product to cart | Major | High | N/A - screenshot not retained | [BUG-FR07-022](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/102) |

#### Execution Summary

| Metric | Count |
| :--- | ---: |
| Test cases executed or assessed | 41 |
| Passed | 12 |
| Failed | 22 |
| Blocked | 7 |
| Bugs reported | 22 |

---

## Pool C  Web Admin

### FR-14: Category management CRUD

### Bug reporting

Full FR-14 bug details: [features/fr-14/bugs.md](features/fr-14/bugs.md)

#### Bug Summary

| Bug ID | Related Test Case | Title | Severity | Priority | Evidence | GitHub Issue |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `BUG-FR14-001` | `TC-FR14-DT-010` | Admin UI creates blank category when name is empty | Major | High | N/A - evidence not retained | [BUG-FR14-001](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/103) |
| `BUG-FR14-002` | `TC-FR14-DT-011` | Admin UI creates blank category when name is whitespace-only | Major | High | N/A - evidence not retained | [BUG-FR14-002](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/104) |
| `BUG-FR14-003` | `TC-FR14-DT-018` | Category create API allows non-admin user to create category | Critical | High | N/A - evidence not retained | [BUG-FR14-003](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/105) |
| `BUG-FR14-004` | `TC-FR14-DT-020` | Category create API accepts omitted `name` field | Major | High | N/A - evidence not retained | [BUG-FR14-004](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/106) |
| `BUG-FR14-005` | `TC-FR14-DT-021` | Category create API accepts `null` category name | Major | High | N/A - evidence not retained | [BUG-FR14-005](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/107) |
| `BUG-FR14-006` | `TC-FR14-DT-022` | Category create API accepts empty string category name | Major | High | N/A - evidence not retained | [BUG-FR14-006](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/108) |
| `BUG-FR14-007` | `TC-FR14-DT-023` | Category create API accepts whitespace-only category name | Major | High | N/A - evidence not retained | [BUG-FR14-007](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/109) |
| `BUG-FR14-008` | `TC-FR14-DT-024` | Category create API accepts object value as category name | Major | High | N/A - evidence not retained | [BUG-FR14-008](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/110) |
| `BUG-FR14-009` | `TC-FR14-DT-027` | Category update API allows non-admin user to update category | Critical | High | N/A - evidence not retained | [BUG-FR14-009](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/111) |
| `BUG-FR14-010` | `TC-FR14-DT-028` | Category update API accepts empty string category name | Major | High | N/A - evidence not retained | [BUG-FR14-010](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/112) |
| `BUG-FR14-011` | `TC-FR14-DT-029` | Category update API accepts whitespace-only category name | Major | High | N/A - evidence not retained | [BUG-FR14-011](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/113) |
| `BUG-FR14-012` | `TC-FR14-DT-030` | Category update API accepts omitted `name` field and stores `null` | Major | High | N/A - evidence not retained | [BUG-FR14-012](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/114) |
| `BUG-FR14-013` | `TC-FR14-DT-031` | Category update API reports success for nonexistent category ID | Minor | Medium | N/A - evidence not retained | [BUG-FR14-013](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/115) |
| `BUG-FR14-014` | `TC-FR14-DT-032` | Category update API reports success for malformed category ID | Minor | Medium | N/A - evidence not retained | [BUG-FR14-014](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/116) |
| `BUG-FR14-015` | `TC-FR14-DT-033` | Category update API reports success for zero category ID | Minor | Medium | N/A - evidence not retained | [BUG-FR14-015](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/117) |
| `BUG-FR14-016` | `TC-FR14-DT-037` | Category delete API allows non-admin user to delete category | Critical | High | N/A - evidence not retained | [BUG-FR14-016](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/118) |
| `BUG-FR14-017` | `TC-FR14-DT-038` | Category delete API reports success for nonexistent category ID | Minor | Medium | N/A - evidence not retained | [BUG-FR14-017](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/119) |
| `BUG-FR14-018` | `TC-FR14-DT-039` | Category delete API reports success for malformed category ID | Minor | Medium | N/A - evidence not retained | [BUG-FR14-018](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/120) |
| `BUG-FR14-019` | `TC-FR14-DT-040` | Category delete API reports success for zero category ID | Minor | Medium | N/A - evidence not retained | [BUG-FR14-019](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/121) |
| `BUG-FR14-020` | `TC-FR14-DT-043` | Admin UI does not trim category name before storing | Major | High | N/A - screenshot not retained | [BUG-FR14-020](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/122) |
| `BUG-FR14-021` | `TC-FR14-DT-044` | Admin UI deletes category without confirmation dialog | Major | High | N/A - screenshot not retained | [BUG-FR14-021](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/123) |
| `BUG-FR14-022` | `TC-FR14-DT-045` | Admin UI has no edit action for category update | Major | High | N/A - screenshot not retained | [BUG-FR14-022](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/124) |

#### Execution Summary

| Metric | Count |
| :--- | ---: |
| Test cases executed | 45 |
| Passed | 23 |
| Failed | 22 |
| Blocked | 0 |
| Bugs reported | 22 |

#### Notes

- GitHub Issues for FR-14 have been created and linked in the bug summary table.
- Runtime test data was cleaned up after execution. The final category list contains only seeded categories.

---

## Pool D  Mobile App

### FR-21: Product detail view (Mobile)

### Bug reporting

Detailed FR-21 bug status is stored in [features/fr-21/bugs.md](features/fr-21/bugs.md).

#### Bug Summary

| Metric | Count |
| :--- | ---: |
| Test cases executed or assessed | 36 |
| Passed | 2 |
| Failed | 0 |
| Blocked | 34 |
| Bugs reported | 0 |

No confirmed FR-21 bug report was generated because no executed test case failed.

#### Blocked Execution Notes

| Reason | Impact |
| :--- | :--- |
| Interactive mobile runtime unavailable | Mobile UI display, quantity input, add-to-cart, feedback, and cart-effect cases could not be executed. |
| Controlled response/proxy/state editor unavailable | Missing-field, unexpected-type, null-state, and network-failure cases could not be executed. |
| No separate FR-21 evidence artifact retained | Evidence is recorded textually in `features/fr-21/execution_results.md`. |

#### Traceability

| Trace Level | Reference |
| :--- | :--- |
| Requirement | `FR21-RQ-*` in [features/fr-21/spec.md](features/fr-21/spec.md) |
| Domain | `FR21-*` domains in [features/fr-21/domain_analysis.md](features/fr-21/domain_analysis.md) |
| Boundary | N/A in [features/fr-21/bva_analysis.md](features/fr-21/bva_analysis.md) |
| Test Case | `TC-FR21-DT-001` to `TC-FR21-DT-036` |
| Bug | No confirmed bug |

#### Notes

- Blocked test cases are not defects.
- Future bug reports should be generated only after the blocked mobile cases are executed against an interactive mobile runtime or controlled test environment.
