# [FR-14] Execution Results

Feature: FR-14 Category Management CRUD.

Execution date: 2026-07-07.

Tester: AI Agent (Codex).

Environment: Windows 11 Home; Chrome `150.0.7871.46`; backend `http://localhost:3000`; admin frontend `http://localhost:5174`.

Scope: execute existing FR-14 manual test cases only. Do not fix defects.

Cleanup status: disposable FR-14 categories and blank/object-name rows were deleted after execution. Final category list contains only seed categories: `Điện thoại`, `Laptop`, `Phụ kiện`.

## Summary

| Total | Pass | Fail | Blocked | Not Applicable |
|---:|---:|---:|---:|---:|
| 45 | 23 | 22 | 0 | 0 |

## Evidence Index

| Evidence | Path |
|---|---|
| Login required screenshot | `evidence/TC-FR14-DT-002-login-required.png` |
| Non-admin blocked screenshot | `evidence/TC-FR14-DT-003-non-admin-blocked.png` |
| Category page screenshot | `evidence/TC-FR14-DT-001-category-page.png` |
| Valid UI create screenshot | `evidence/TC-FR14-DT-006-to-009-valid-ui-create.png` |
| Empty name UI failure screenshot | `evidence/TC-FR14-DT-010-empty-name-created.png` |
| Whitespace name UI failure screenshot | `evidence/TC-FR14-DT-011-whitespace-name-created.png` |
| Delete selected UI screenshot | `evidence/TC-FR14-DT-012-delete-selected.png` |
| UI execution log | `evidence/fr14-ui-execution-log.json` |
| API execution log | `evidence/fr14-api-execution-log.json` |
| API cleanup log | `evidence/fr14-api-cleanup-log.json` |
| Newly reported FR-14 bugs | N/A - screenshots not retained |

## Results

| Test ID | Execution Date | Tester | Environment | Test Data Used | Actual Result | Status | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-FR14-DT-001 | 2026-07-07 | Codex | Chrome/Admin UI | Admin `admin@eshop.com` | Admin category page displayed heading `Quản lý Danh mục`, category rows, and columns `ID`, `Tên Danh Mục`, `Hành động`. | Pass | `evidence/TC-FR14-DT-001-category-page.png` | Seed rows visible. |
| TC-FR14-DT-002 | 2026-07-07 | Codex | Chrome/Admin UI | No admin session | Admin UI displayed login form; category page was not accessible without login. | Pass | `evidence/TC-FR14-DT-002-login-required.png` | Browser session cleared before access. |
| TC-FR14-DT-003 | 2026-07-07 | Codex | Chrome/Admin UI | `test@eshop.com` / `Test1234!` | Non-admin login attempt stayed on Admin Login screen after alert path; category page was not accessible. | Pass | `evidence/TC-FR14-DT-003-non-admin-blocked.png` | UI blocks non-admin access. |
| TC-FR14-DT-004 | 2026-07-07 | Codex | Chrome/Admin UI | Admin session | Category page showed `Tên danh mục mới` input and `Thêm mới` button. | Pass | `evidence/TC-FR14-DT-001-category-page.png` | Create controls available. |
| TC-FR14-DT-005 | 2026-07-07 | Codex | Chrome/Admin UI | Admin session; seed categories | Each category row showed a `Xóa` button in the action column. | Pass | `evidence/TC-FR14-DT-001-category-page.png` | Delete controls available. |
| TC-FR14-DT-006 | 2026-07-07 | Codex | Chrome/Admin UI | `TC-FR14-UI-Plain-*` | Plain non-empty category was created and appeared in the table. | Pass | `evidence/TC-FR14-DT-006-to-009-valid-ui-create.png` | Disposable row cleaned up. |
| TC-FR14-DT-007 | 2026-07-07 | Codex | Chrome/Admin UI | `Máy ảnh TC-FR14-*` | Vietnamese category name was created and displayed correctly in the table. | Pass | `evidence/TC-FR14-DT-006-to-009-valid-ui-create.png` | Disposable row cleaned up. |
| TC-FR14-DT-008 | 2026-07-07 | Codex | Chrome/Admin UI | `Gaming - Console TC-FR14-*` | Category name with internal spaces and punctuation was created and displayed. | Pass | `evidence/TC-FR14-DT-006-to-009-valid-ui-create.png` | Disposable row cleaned up. |
| TC-FR14-DT-009 | 2026-07-07 | Codex | Chrome/Admin UI | Non-empty name > 256 chars | Very long non-empty category was created and displayed without crash. | Pass | `evidence/TC-FR14-DT-006-to-009-valid-ui-create.png` | No max length exists in approved spec. |
| TC-FR14-DT-010 | 2026-07-07 | Codex | Chrome/Admin UI | Empty category name | UI submitted empty value and backend created a blank category row. | Fail | `evidence/TC-FR14-DT-010-empty-name-created.png` | Candidate bug: required name validation missing. |
| TC-FR14-DT-011 | 2026-07-07 | Codex | Chrome/Admin UI | Whitespace-only category name | UI submitted whitespace-only value and backend created another blank-looking category row. | Fail | `evidence/TC-FR14-DT-011-whitespace-name-created.png` | Candidate bug: whitespace-only name accepted. |
| TC-FR14-DT-012 | 2026-07-07 | Codex | Chrome/Admin UI | Two disposable categories | Clicking `Xóa` removed only the selected disposable category; the other disposable category remained. | Pass | `evidence/TC-FR14-DT-012-delete-selected.png` | Remaining disposable row cleaned up by API cleanup. |
| TC-FR14-DT-013 | 2026-07-07 | Codex | Backend API | `GET /api/categories` without token | API returned HTTP `200` with category list. | Pass | `evidence/fr14-api-execution-log.json` | Read-only public list behaved as assumed. |
| TC-FR14-DT-014 | 2026-07-07 | Codex | Backend API | Admin token; plain name | API returned HTTP `200`, `Category created`, and new category appeared in list. | Pass | `evidence/fr14-api-execution-log.json` | Created ID `12`; cleaned up. |
| TC-FR14-DT-015 | 2026-07-07 | Codex | Backend API | Admin token; `Âm thanh TC-FR14-Unicode-20260707` | API returned HTTP `200`, `Category created`; category was listed with accented name intact. | Pass | `evidence/fr14-api-execution-log.json` | Re-executed with Unicode-safe payload; cleaned up. |
| TC-FR14-DT-016 | 2026-07-07 | Codex | Backend API | No authorization header | API returned HTTP `401` `Unauthorized`; category was not created. | Pass | `evidence/fr14-api-execution-log.json` | Missing token rejected. |
| TC-FR14-DT-017 | 2026-07-07 | Codex | Backend API | Invalid bearer token | API returned HTTP `403` `Forbidden`; category was not created. | Pass | `evidence/fr14-api-execution-log.json` | Invalid token rejected. |
| TC-FR14-DT-018 | 2026-07-07 | Codex | Backend API | Non-admin token; valid name | API returned HTTP `200`, `Category created`, and category was created with non-admin token. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: role check missing for category create. |
| TC-FR14-DT-019 | 2026-07-07 | Codex | Backend API | `Authorization: Bearer true` | API returned HTTP `403` `Forbidden`; category was not created. | Pass | `evidence/fr14-api-execution-log.json` | Unexpected token rejected. |
| TC-FR14-DT-020 | 2026-07-07 | Codex | Backend API | Admin token; payload `{}` | API returned HTTP `200`, `Category created`; invalid blank/null row count increased from `0` to `1`. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: omitted name accepted. |
| TC-FR14-DT-021 | 2026-07-07 | Codex | Backend API | Admin token; `name: null` | API returned HTTP `200`, `Category created`; invalid blank/null row count increased. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: null name accepted. |
| TC-FR14-DT-022 | 2026-07-07 | Codex | Backend API | Admin token; `name: ""` | API returned HTTP `200`, `Category created`; invalid blank row count increased. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: empty name accepted. |
| TC-FR14-DT-023 | 2026-07-07 | Codex | Backend API | Admin token; `name: "   "` | API returned HTTP `200`, `Category created`; invalid whitespace row count increased. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: whitespace-only name accepted. |
| TC-FR14-DT-024 | 2026-07-07 | Codex | Backend API | Admin token; object name | API returned HTTP `200`, `Category created`; category name became `[object Object]`. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: unexpected name type accepted. |
| TC-FR14-DT-025 | 2026-07-07 | Codex | Backend API | Admin token; existing test category ID | API returned HTTP `200`, `Category updated`; target category name changed to expected value. | Pass | `evidence/fr14-api-execution-log.json` | Valid API update works for valid input. |
| TC-FR14-DT-026 | 2026-07-07 | Codex | Backend API | No authorization header; existing ID | API returned HTTP `401` `Unauthorized`; target category remained unchanged. | Pass | `evidence/fr14-api-execution-log.json` | Missing token rejected. |
| TC-FR14-DT-027 | 2026-07-07 | Codex | Backend API | Non-admin token; existing ID | API returned HTTP `200`, `Category updated`; target category changed with non-admin token. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: role check missing for category update. |
| TC-FR14-DT-028 | 2026-07-07 | Codex | Backend API | Admin token; existing ID; empty name | API returned HTTP `200`, `Category updated`; target category name became empty string. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: update accepts empty name. |
| TC-FR14-DT-029 | 2026-07-07 | Codex | Backend API | Admin token; existing ID; whitespace-only name | API returned HTTP `200`, `Category updated`; target category name became whitespace. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: update accepts whitespace-only name. |
| TC-FR14-DT-030 | 2026-07-07 | Codex | Backend API | Admin token; existing ID; payload `{}` | API returned HTTP `200`, `Category updated`; target category name became `null`. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: update accepts omitted name. |
| TC-FR14-DT-031 | 2026-07-07 | Codex | Backend API | Admin token; ID `99999999` | API returned HTTP `200`, `Category updated` for nonexistent ID. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: false success for nonexistent update target. |
| TC-FR14-DT-032 | 2026-07-07 | Codex | Backend API | Admin token; ID `abc` | API returned HTTP `200`, `Category updated` for malformed ID. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: false success for malformed update target. |
| TC-FR14-DT-033 | 2026-07-07 | Codex | Backend API | Admin token; ID `0` | API returned HTTP `200`, `Category updated` for zero ID. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: false success for invalid update target. |
| TC-FR14-DT-034 | 2026-07-07 | Codex | Backend API | Admin token; existing test category ID | API returned HTTP `200`, `Category deleted`; target category was removed. | Pass | `evidence/fr14-api-execution-log.json` | Valid delete works. |
| TC-FR14-DT-035 | 2026-07-07 | Codex | Backend API | No authorization header; existing ID | API returned HTTP `401` `Unauthorized`; target category remained. | Pass | `evidence/fr14-api-execution-log.json` | Missing token rejected. |
| TC-FR14-DT-036 | 2026-07-07 | Codex | Backend API | Invalid bearer token; existing ID | API returned HTTP `403` `Forbidden`; target category remained. | Pass | `evidence/fr14-api-execution-log.json` | Invalid token rejected. |
| TC-FR14-DT-037 | 2026-07-07 | Codex | Backend API | Non-admin token; existing ID | API returned HTTP `200`, `Category deleted`; target category was removed with non-admin token. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: role check missing for category delete. |
| TC-FR14-DT-038 | 2026-07-07 | Codex | Backend API | Admin token; ID `99999999` | API returned HTTP `200`, `Category deleted` for nonexistent ID. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: false success for nonexistent delete target. |
| TC-FR14-DT-039 | 2026-07-07 | Codex | Backend API | Admin token; ID `abc` | API returned HTTP `200`, `Category deleted` for malformed ID. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: false success for malformed delete target. |
| TC-FR14-DT-040 | 2026-07-07 | Codex | Backend API | Admin token; ID `0` | API returned HTTP `200`, `Category deleted` for zero ID. | Fail | `evidence/fr14-api-execution-log.json` | Candidate bug: false success for invalid delete target. |
| TC-FR14-DT-041 | 2026-07-07 | Codex | Backend API | Admin token; `PUT /api/categories/` | API returned HTTP `404` `Cannot PUT /api/categories/`; no category was updated. | Pass | `evidence/fr14-api-execution-log.json` | Missing path ID rejected by route. |
| TC-FR14-DT-042 | 2026-07-07 | Codex | Backend API | Admin token; `DELETE /api/categories/` | API returned HTTP `404` `Cannot DELETE /api/categories/`; no category was deleted. | Pass | `evidence/fr14-api-execution-log.json` | Missing path ID rejected by route. |
| TC-FR14-DT-043 | 2026-07-07 | Codex | Chrome/Admin UI | Category name with leading/trailing spaces | Category name was not trimmed before storage/display. Leading and trailing spaces remained part of the category name. | Fail | N/A - screenshot not retained | Candidate bug: category name normalization is missing. |
| TC-FR14-DT-044 | 2026-07-07 | Codex | Chrome/Admin UI | Disposable category delete action | Clicking delete removed the category immediately. No confirmation dialog appeared before deletion. | Fail | N/A - screenshot not retained | Candidate bug: destructive delete confirmation is missing. |
| TC-FR14-DT-045 | 2026-07-07 | Codex | Chrome/Admin UI | Category row action controls | Category API supports update, but the Admin UI category rows did not expose an edit/update action. | Fail | N/A - screenshot not retained | Candidate bug: UI does not expose category update operation. |
