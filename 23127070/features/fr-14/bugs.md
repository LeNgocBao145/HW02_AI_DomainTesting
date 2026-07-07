# FR-14 Bug Reports

Source: `execution_results.md`

Scope: FR-14 category management only.

Generated on: 2026-07-07.

## Bug Summary

| Bug ID | Related Test Case | Title | Severity | Priority | Evidence | Status |
|---|---|---|---|---|---|---|
| BUG-FR14-001 | TC-FR14-DT-010 | Admin UI creates blank category when name is empty | Major | High | [screenshot](evidence/TC-FR14-DT-010-empty-name-created.png) | Open |
| BUG-FR14-002 | TC-FR14-DT-011 | Admin UI creates blank category when name is whitespace-only | Major | High | [screenshot](evidence/TC-FR14-DT-011-whitespace-name-created.png) | Open |
| BUG-FR14-003 | TC-FR14-DT-018 | Category create API allows non-admin user to create category | Critical | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-004 | TC-FR14-DT-020 | Category create API accepts omitted `name` field | Major | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-005 | TC-FR14-DT-021 | Category create API accepts `null` category name | Major | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-006 | TC-FR14-DT-022 | Category create API accepts empty string category name | Major | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-007 | TC-FR14-DT-023 | Category create API accepts whitespace-only category name | Major | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-008 | TC-FR14-DT-024 | Category create API accepts object value as category name | Major | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-009 | TC-FR14-DT-027 | Category update API allows non-admin user to update category | Critical | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-010 | TC-FR14-DT-028 | Category update API accepts empty string category name | Major | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-011 | TC-FR14-DT-029 | Category update API accepts whitespace-only category name | Major | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-012 | TC-FR14-DT-030 | Category update API accepts omitted `name` field and stores `null` | Major | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-013 | TC-FR14-DT-031 | Category update API reports success for nonexistent category ID | Minor | Medium | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-014 | TC-FR14-DT-032 | Category update API reports success for malformed category ID | Minor | Medium | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-015 | TC-FR14-DT-033 | Category update API reports success for zero category ID | Minor | Medium | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-016 | TC-FR14-DT-037 | Category delete API allows non-admin user to delete category | Critical | High | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-017 | TC-FR14-DT-038 | Category delete API reports success for nonexistent category ID | Minor | Medium | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-018 | TC-FR14-DT-039 | Category delete API reports success for malformed category ID | Minor | Medium | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-019 | TC-FR14-DT-040 | Category delete API reports success for zero category ID | Minor | Medium | [API log](evidence/fr14-api-execution-log.json) | Open |
| BUG-FR14-020 | TC-FR14-DT-043 | Admin UI does not trim category name before storing | Major | High | N/A - screenshot not retained | Open |
| BUG-FR14-021 | TC-FR14-DT-044 | Admin UI deletes category without confirmation dialog | Major | High | N/A - screenshot not retained | Open |
| BUG-FR14-022 | TC-FR14-DT-045 | Admin UI has no edit action for category update | Major | High | N/A - screenshot not retained | Open |

---

## BUG-FR14-001: Admin UI creates blank category when name is empty

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-001` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; Admin Web `http://localhost:5174`; Backend `http://localhost:3000` |
| Related Requirement | `FR14-RQ-NAME-REQUIRED` |
| Related Domain | `FR14-NAME-I03`; `FR14-LIST-I06`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-010` |
| Evidence | [screenshot](evidence/TC-FR14-DT-010-empty-name-created.png) |
| GitHub Issue | [BUG-FR14-001](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/103) |

### Preconditions

- Admin frontend and backend are running.
- Admin is logged in.
- Category page is open.

### Steps to Reproduce

1. Leave `Tên danh mục mới` empty.
2. Click `Thêm mới`.
3. Observe the category table.

### Expected Result

Empty category name is rejected and no blank category row is created.

### Actual Result

The system creates a blank category row.

### Root Cause Hypothesis

ASSUMPTION: The UI submits the empty string and the backend insert endpoint does not validate `name` before saving.

---

## BUG-FR14-002: Admin UI creates blank category when name is whitespace-only

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-002` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; Admin Web `http://localhost:5174`; Backend `http://localhost:3000` |
| Related Requirement | `FR14-RQ-NAME-REQUIRED`; `FR14-ASM-WHITESPACE-EMPTY` |
| Related Domain | `FR14-NAME-I04`; `FR14-LIST-I06`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-011` |
| Evidence | [screenshot](evidence/TC-FR14-DT-011-whitespace-name-created.png) |
| GitHub Issue | [BUG-FR14-002](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/104) |

### Preconditions

- Admin frontend and backend are running.
- Admin is logged in.
- Category page is open.

### Steps to Reproduce

1. Enter three spaces in `Tên danh mục mới`.
2. Click `Thêm mới`.
3. Observe the category table.

### Expected Result

Whitespace-only category name is rejected and no whitespace-only row is created.

### Actual Result

The system creates another blank-looking category row.

### Root Cause Hypothesis

ASSUMPTION: Category name is not trimmed before required-field validation.

---

## BUG-FR14-003: Category create API allows non-admin user to create category

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-003` |
| Severity | Critical |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-MUTATION-AUTH`; `FR14-RQ-ADMIN-ROLE` |
| Related Domain | `FR14-AUTH-I04`; `FR14-BR-I01` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-018` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-003](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/105) |

### Preconditions

- Backend is running.
- Non-admin token exists for `test@eshop.com`.

### Steps to Reproduce

1. Send `POST /api/categories` with non-admin bearer token.
2. Use payload `{ "name": "TC-FR14-NonAdminCreate" }`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected because data-changing category APIs require admin role. Category is not created.

### Actual Result

API returned HTTP `200` with `Category created`, and the category appeared in the list.

### Root Cause Hypothesis

ASSUMPTION: The category create route verifies token validity but does not enforce `role = 'admin'`.

---

## BUG-FR14-004: Category create API accepts omitted `name` field

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-004` |
| Severity | Major |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-NAME-REQUIRED` |
| Related Domain | `FR14-NAME-I01`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-020` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-004](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/106) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `POST /api/categories` with admin bearer token.
2. Use payload `{}`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected because `name` is required. No null or blank category is created.

### Actual Result

API returned HTTP `200` with `Category created`; invalid blank/null row count increased.

### Root Cause Hypothesis

ASSUMPTION: Backend insert route destructures `name` without checking that it exists before inserting.

---

## BUG-FR14-005: Category create API accepts `null` category name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-005` |
| Severity | Major |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-NAME-REQUIRED` |
| Related Domain | `FR14-NAME-I02`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-021` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-005](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/107) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `POST /api/categories` with admin bearer token.
2. Use payload `{ "name": null }`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected because category name must be non-empty.

### Actual Result

API returned HTTP `200` with `Category created`; invalid blank/null row count increased.

### Root Cause Hypothesis

ASSUMPTION: Backend does not reject `null` before database insert.

---

## BUG-FR14-006: Category create API accepts empty string category name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-006` |
| Severity | Major |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-NAME-REQUIRED` |
| Related Domain | `FR14-NAME-I03`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-022` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-006](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/108) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `POST /api/categories` with admin bearer token.
2. Use payload `{ "name": "" }`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected because category name cannot be empty.

### Actual Result

API returned HTTP `200` with `Category created`; invalid blank row count increased.

### Root Cause Hypothesis

ASSUMPTION: Backend does not check for empty string before insert.

---

## BUG-FR14-007: Category create API accepts whitespace-only category name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-007` |
| Severity | Major |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-NAME-REQUIRED`; `FR14-ASM-WHITESPACE-EMPTY` |
| Related Domain | `FR14-NAME-I04`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-023` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-007](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/109) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `POST /api/categories` with admin bearer token.
2. Use payload `{ "name": "   " }`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected because whitespace-only category name is empty after trimming.

### Actual Result

API returned HTTP `200` with `Category created`; invalid whitespace row count increased.

### Root Cause Hypothesis

ASSUMPTION: Backend does not trim or validate whitespace-only category names.

---

## BUG-FR14-008: Category create API accepts object value as category name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-008` |
| Severity | Major |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-NAME-REQUIRED` |
| Related Domain | `FR14-NAME-I05`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-024` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-008](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/110) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `POST /api/categories` with admin bearer token.
2. Use payload `{ "name": { "text": "Invalid" } }`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected because category name must be text.

### Actual Result

API returned HTTP `200` with `Category created`; created row had name `[object Object]`.

### Root Cause Hypothesis

ASSUMPTION: Backend does not enforce a string type and coerces object values during database insertion.

---

## BUG-FR14-009: Category update API allows non-admin user to update category

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-009` |
| Severity | Critical |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-MUTATION-AUTH`; `FR14-RQ-ADMIN-ROLE` |
| Related Domain | `FR14-AUTH-I04`; `FR14-BR-I01` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-027` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-009](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/111) |

### Preconditions

- Backend is running.
- Non-admin token exists.
- A disposable category exists.

### Steps to Reproduce

1. Send `PUT /api/categories/<created_category_id>` with non-admin bearer token.
2. Use payload `{ "name": "TC-FR14-NonAdminUpdated" }`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected and target category remains unchanged.

### Actual Result

API returned HTTP `200` with `Category updated`; target category changed.

### Root Cause Hypothesis

ASSUMPTION: The update route uses token authentication but does not enforce admin role.

---

## BUG-FR14-010: Category update API accepts empty string category name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-010` |
| Severity | Major |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-NAME-REQUIRED` |
| Related Domain | `FR14-NAME-I03`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-028` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-010](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/112) |

### Preconditions

- Backend is running.
- Valid admin token exists.
- A disposable category exists.

### Steps to Reproduce

1. Send `PUT /api/categories/<created_category_id>` with admin bearer token.
2. Use payload `{ "name": "" }`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected and target category name remains unchanged.

### Actual Result

API returned HTTP `200` with `Category updated`; target category name became empty string.

### Root Cause Hypothesis

ASSUMPTION: Update route does not validate `name` before saving.

---

## BUG-FR14-011: Category update API accepts whitespace-only category name

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-011` |
| Severity | Major |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-NAME-REQUIRED`; `FR14-ASM-WHITESPACE-EMPTY` |
| Related Domain | `FR14-NAME-I04`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-029` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-011](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/113) |

### Preconditions

- Backend is running.
- Valid admin token exists.
- A disposable category exists.

### Steps to Reproduce

1. Send `PUT /api/categories/<created_category_id>` with admin bearer token.
2. Use payload `{ "name": "   " }`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected and target category name remains unchanged.

### Actual Result

API returned HTTP `200` with `Category updated`; target category name became whitespace.

### Root Cause Hypothesis

ASSUMPTION: Update route does not trim or reject whitespace-only names.

---

## BUG-FR14-012: Category update API accepts omitted `name` field and stores `null`

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-012` |
| Severity | Major |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-NAME-REQUIRED` |
| Related Domain | `FR14-NAME-I01`; `FR14-BR-I03` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-030` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-012](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/114) |

### Preconditions

- Backend is running.
- Valid admin token exists.
- A disposable category exists.

### Steps to Reproduce

1. Send `PUT /api/categories/<created_category_id>` with admin bearer token.
2. Use payload `{}`.
3. Send `GET /api/categories`.

### Expected Result

Request is rejected and target category name remains unchanged.

### Actual Result

API returned HTTP `200` with `Category updated`; target category name became `null`.

### Root Cause Hypothesis

ASSUMPTION: Update route destructures missing `name` as `undefined`, which is stored as a null-like value.

---

## BUG-FR14-013: Category update API reports success for nonexistent category ID

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-013` |
| Severity | Minor |
| Priority | Medium |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-API-PUT-CATEGORY`; `FR14-ASM-EXISTING-ID-REQUIRED` |
| Related Domain | `FR14-ID-I03`; `FR14-BR-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-031` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-013](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/115) |

### Preconditions

- Backend is running.
- Valid admin token exists.
- Category ID `99999999` does not exist.

### Steps to Reproduce

1. Send `PUT /api/categories/99999999` with admin bearer token.
2. Use payload `{ "name": "TC-FR14-ShouldNotExist" }`.

### Expected Result

Request is rejected or clearly reports target not found.

### Actual Result

API returned HTTP `200` with `Category updated`.

### Root Cause Hypothesis

ASSUMPTION: Update route does not check affected row count after executing SQL.

---

## BUG-FR14-014: Category update API reports success for malformed category ID

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-014` |
| Severity | Minor |
| Priority | Medium |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-API-PUT-CATEGORY`; `FR14-ASM-EXISTING-ID-REQUIRED` |
| Related Domain | `FR14-ID-I04`; `FR14-BR-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-032` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-014](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/116) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `PUT /api/categories/abc` with admin bearer token.
2. Use valid payload `{ "name": "TC-FR14-MalformedID" }`.

### Expected Result

Request is rejected or clearly reports invalid target.

### Actual Result

API returned HTTP `200` with `Category updated`.

### Root Cause Hypothesis

ASSUMPTION: Update route does not validate `:id` format and does not verify whether a row was updated.

---

## BUG-FR14-015: Category update API reports success for zero category ID

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-015` |
| Severity | Minor |
| Priority | Medium |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-API-PUT-CATEGORY`; `FR14-ASM-EXISTING-ID-REQUIRED` |
| Related Domain | `FR14-ID-I05`; `FR14-BR-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-033` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-015](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/117) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `PUT /api/categories/0` with admin bearer token.
2. Use valid payload `{ "name": "TC-FR14-ZeroID" }`.

### Expected Result

Request is rejected or clearly reports invalid target.

### Actual Result

API returned HTTP `200` with `Category updated`.

### Root Cause Hypothesis

ASSUMPTION: Update route does not validate nonpositive IDs or affected row count.

---

## BUG-FR14-016: Category delete API allows non-admin user to delete category

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-016` |
| Severity | Critical |
| Priority | High |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-MUTATION-AUTH`; `FR14-RQ-ADMIN-ROLE` |
| Related Domain | `FR14-AUTH-I04`; `FR14-BR-I01` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-037` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-016](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/118) |

### Preconditions

- Backend is running.
- Non-admin token exists.
- A disposable category exists.

### Steps to Reproduce

1. Send `DELETE /api/categories/<created_category_id>` with non-admin bearer token.
2. Send `GET /api/categories`.

### Expected Result

Request is rejected and target category remains.

### Actual Result

API returned HTTP `200` with `Category deleted`; target category was removed.

### Root Cause Hypothesis

ASSUMPTION: Delete route uses token authentication but does not enforce admin role.

---

## BUG-FR14-017: Category delete API reports success for nonexistent category ID

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-017` |
| Severity | Minor |
| Priority | Medium |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-API-DELETE-CATEGORY`; `FR14-ASM-EXISTING-ID-REQUIRED` |
| Related Domain | `FR14-ID-I03`; `FR14-BR-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-038` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-017](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/119) |

### Preconditions

- Backend is running.
- Valid admin token exists.
- Category ID `99999999` does not exist.

### Steps to Reproduce

1. Send `DELETE /api/categories/99999999` with admin bearer token.

### Expected Result

Request is rejected or clearly reports target not found.

### Actual Result

API returned HTTP `200` with `Category deleted`.

### Root Cause Hypothesis

ASSUMPTION: Delete route does not check affected row count after executing SQL.

---

## BUG-FR14-018: Category delete API reports success for malformed category ID

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-018` |
| Severity | Minor |
| Priority | Medium |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-API-DELETE-CATEGORY`; `FR14-ASM-EXISTING-ID-REQUIRED` |
| Related Domain | `FR14-ID-I04`; `FR14-BR-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-039` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-018](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/120) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `DELETE /api/categories/abc` with admin bearer token.

### Expected Result

Request is rejected or clearly reports invalid target.

### Actual Result

API returned HTTP `200` with `Category deleted`.

### Root Cause Hypothesis

ASSUMPTION: Delete route does not validate `:id` format and does not verify whether a row was deleted.

---

## BUG-FR14-019: Category delete API reports success for zero category ID

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-019` |
| Severity | Minor |
| Priority | Medium |
| Environment | Backend `http://localhost:3000`; API client |
| Related Requirement | `FR14-RQ-API-DELETE-CATEGORY`; `FR14-ASM-EXISTING-ID-REQUIRED` |
| Related Domain | `FR14-ID-I05`; `FR14-BR-I04` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-040` |
| Evidence | [API log](evidence/fr14-api-execution-log.json) |
| GitHub Issue | [BUG-FR14-019](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/121) |

### Preconditions

- Backend is running.
- Valid admin token exists.

### Steps to Reproduce

1. Send `DELETE /api/categories/0` with admin bearer token.

### Expected Result

Request is rejected or clearly reports invalid target.

### Actual Result

API returned HTTP `200` with `Category deleted`.

### Root Cause Hypothesis

ASSUMPTION: Delete route does not validate nonpositive IDs or affected row count.

---

## BUG-FR14-020: Admin UI does not trim category name before storing

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-020` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; Admin Web `http://localhost:5174`; Backend `http://localhost:3000` |
| Related Requirement | `FR14-RQ-NAME-TRIM`; `FR14-ASM-TRIM-NAME` |
| Related Domain | `FR14-NAME-I06` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-043` |
| Evidence | N/A - screenshot not retained |
| GitHub Issue | [BUG-FR14-020](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/122) |

### Preconditions

- Admin frontend and backend are running.
- Admin is logged in.
- Category page is open.

### Steps to Reproduce

1. Enter a category name with leading and trailing spaces, for example `"  TC-FR14-Trim-Name  "`.
2. Click `Thêm mới`.
3. Observe the created category row.

### Expected Result

The category name is stored and displayed without leading or trailing spaces.

### Actual Result

The category name keeps leading/trailing spaces instead of being normalized.

### Root Cause Hypothesis

ASSUMPTION: The Admin UI and backend do not trim category names before storing or displaying them.

---

## BUG-FR14-021: Admin UI deletes category without confirmation dialog

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-021` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; Admin Web `http://localhost:5174`; Backend `http://localhost:3000` |
| Related Requirement | `FR14-RQ-DELETE-CONFIRM`; `FR14-ASM-DELETE-CONFIRM` |
| Related Domain | `FR14-ACTION-I07`; `FR14-BR-I07` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-044` |
| Evidence | N/A - screenshot not retained |
| GitHub Issue | [BUG-FR14-021](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/123) |

### Preconditions

- Admin frontend and backend are running.
- Admin is logged in.
- A disposable category exists.

### Steps to Reproduce

1. Open the category management page.
2. Click delete for a disposable category.
3. Observe whether a confirmation dialog appears before deletion.

### Expected Result

A confirmation dialog appears before the category is deleted. The category is removed only after admin confirms.

### Actual Result

The category is deleted immediately without a confirmation dialog.

### Root Cause Hypothesis

ASSUMPTION: The delete button directly calls the delete operation without a confirmation step.

---

## BUG-FR14-022: Admin UI has no edit action for category update

| Field | Value |
|---|---|
| Bug ID | `BUG-FR14-022` |
| Severity | Major |
| Priority | High |
| Environment | Windows 11 Home; Chrome `150.0.7871.46`; Admin Web `http://localhost:5174`; Backend `http://localhost:3000` |
| Related Requirement | `FR14-RQ-UPDATE-CATEGORY-UI`; `FR14-RQ-API-PUT-CATEGORY` |
| Related Domain | `FR14-ACTION-I06`; `FR14-BR-I06` |
| Related Boundary | N/A |
| Related Test Case | `TC-FR14-DT-045` |
| Evidence | N/A - screenshot not retained |
| GitHub Issue | [BUG-FR14-022](https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues/124) |

### Preconditions

- Admin frontend and backend are running.
- Admin is logged in.
- Category page is open.
- At least one category row exists.

### Steps to Reproduce

1. Open the category management page as admin.
2. Inspect the action controls for category rows.
3. Compare available UI actions with the category update API capability.

### Expected Result

Admin UI provides an edit/update action for category rows so admin can update category information.

### Actual Result

The category API supports update, but the Admin UI does not expose an edit/update action for category rows.

### Root Cause Hypothesis

ASSUMPTION: The Admin category UI implements list, create, and delete actions but does not implement the update action that exists in the backend API.
