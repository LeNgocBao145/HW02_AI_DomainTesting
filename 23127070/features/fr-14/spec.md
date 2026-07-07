# FR-14: Category Management CRUD

## Feature Overview

FR-14 covers category management in the EShop Admin web interface and category API endpoints.

Primary requirement source:

- `../../../eshop-sut/README.md`, section `FR-14: Quản lý Danh mục (Category CRUD)`.

Supporting sources:

- `feature-ui/ui-admin-category.png`
- `../../../eshop-sut/README.md`, section `FR-12: Kiểm soát truy cập (Access Control)`
- `../../../eshop-sut/api_specification.md`, section `3.4 Danh mục (Categories)`

## Scope

Included:

- Admin access to the category management page.
- Viewing category records.
- Creating a category with a required category name.
- Normalizing category names by trimming leading and trailing whitespace.
- Editing category information from the Admin UI.
- Deleting a category.
- Confirming before deleting a category from the Admin UI.
- API category listing via `GET /api/categories`.
- API category creation via `POST /api/categories`.
- API category deletion via `DELETE /api/categories/:id`.
- API category update via `PUT /api/categories/:id`, because the API specification explicitly documents it.
- Authorization requirements for data-changing category API operations.

Excluded:

- Product management.
- Coupon management.
- Order management.
- User management.
- Dashboard metrics.
- Public product filtering by category.
- Category uniqueness, because no source states category names must be unique.
- Category name maximum length or allowed character set, because no source defines those rules.

## Requirement IDs

| ID | Requirement |
|---|---|
| FR14-RQ-ADMIN-ROLE | Admin subsystem is only for accounts with `role = 'admin'`. |
| FR14-RQ-MUTATION-AUTH | Data-changing category APIs must require a valid JWT and `role = 'admin'`. |
| FR14-RQ-VIEW-CATEGORY | Admin can view categories. |
| FR14-RQ-CREATE-CATEGORY | Admin can add a category. |
| FR14-RQ-UPDATE-CATEGORY-UI | Admin can edit category information from the Admin UI. |
| FR14-RQ-DELETE-CATEGORY | Admin can delete a category. |
| FR14-RQ-NAME-REQUIRED | Category name is required and must not be empty. |
| FR14-RQ-NAME-TRIM | Category name should be trimmed before validation and storage. |
| FR14-RQ-DELETE-CONFIRM | Admin UI should show a confirmation dialog before deleting a category. |
| FR14-RQ-API-GET-CATEGORIES | API supports `GET /api/categories`. |
| FR14-RQ-API-POST-CATEGORY | API supports `POST /api/categories` with body `{"name": "Tên DM"}`. |
| FR14-RQ-API-PUT-CATEGORY | API supports `PUT /api/categories/:id`. |
| FR14-RQ-API-DELETE-CATEGORY | API supports `DELETE /api/categories/:id`. |

## User Workflow

### Admin Category Page

1. Admin logs in to the Admin web interface.
2. Admin selects `Danh mục` from the sidebar.
3. System displays the `Quản lý Danh mục` page.
4. System displays category rows with ID, category name, and action column.
5. Admin enters a new category name in the `Tên danh mục mới` text field.
6. Admin selects `Thêm mới`.
7. System trims leading/trailing spaces and creates the category when the normalized name is non-empty.
8. System refreshes the category list and shows the new category.
9. Admin edits an existing category name.
10. System saves the updated category name and refreshes the category list.
11. Admin selects the delete action for a category.
12. System displays a confirmation dialog before deletion.
13. If admin confirms, system deletes the selected category.
14. If admin cancels, system keeps the category unchanged.
15. System refreshes the category list after confirmed deletion.

### Category API Workflow

1. Client sends `GET /api/categories`.
2. System returns the category list.
3. Admin client sends `POST /api/categories` with `Authorization: Bearer <admin_token>` and a non-empty `name`.
4. System creates the category and returns a success response.
5. Admin client sends `PUT /api/categories/:id` with `Authorization: Bearer <admin_token>` and a non-empty `name`.
6. System updates the category identified by `id`.
7. Admin client sends `DELETE /api/categories/:id` with `Authorization: Bearer <admin_token>`.
8. System deletes the category identified by `id`.

## Inputs

| Input | Type | Required | Validation Rule | Source |
|---|---|---|---|---|
| Admin session | Hidden/system state | Required for Admin UI | Admin subsystem is only for `role = 'admin'`. | `README.md` FR-12 |
| Auth token | Header/system value | Required for data-changing category APIs | Must be a valid JWT and must contain `role = 'admin'`. | `README.md` FR-12 |
| Category list state | System data | Required for view workflow | Existing categories must be displayed in the Admin category page. | `README.md` FR-14, `ui-admin-category.png` |
| Category ID | Hidden/system/API value | Required for update/delete | Must identify the category selected for update or delete. Exact numeric constraints are not specified. | `api_specification.md`, `ui-admin-category.png` |
| Category name | Text field/API body | Required for create and update | Must be present, trimmed, and not empty after trimming. No length, format, character set, or uniqueness rule is specified. | `README.md` FR-14, `api_specification.md`, `ui-admin-category.png`; `FR14-ASM-TRIM-NAME` |
| Category action | Button/API method | Required | Supported actions are view, add, update through API, and delete. | `README.md` FR-14, `api_specification.md`, `ui-admin-category.png` |
| Delete confirmation choice | Dialog choice | Required for Admin UI delete | Admin confirms before deletion; cancel keeps the category unchanged. | `FR14-ASM-DELETE-CONFIRM` |

## Actions

| Action | Actor | Source | Scope |
|---|---|---|---|
| Open Admin web interface | Admin | `README.md` FR-12 | Included as precondition |
| Select `Danh mục` sidebar item | Admin | `ui-admin-category.png` | Included |
| View category list | Admin/system | `README.md` FR-14, `ui-admin-category.png` | Included |
| Enter category name | Admin | `ui-admin-category.png` | Included |
| Select edit/update for a category row | Admin | CRUD scope; `api_specification.md` documents category update | Included |
| Select `Thêm mới` | Admin | `README.md` FR-14, `ui-admin-category.png` | Included |
| Select `Xóa` for a category row | Admin | `README.md` FR-14, `ui-admin-category.png` | Included |
| Confirm or cancel category deletion | Admin | `FR14-ASM-DELETE-CONFIRM` | Included |
| Send `GET /api/categories` | Client | `api_specification.md` | Included |
| Send `POST /api/categories` | Admin client | `api_specification.md`, `README.md` FR-12 | Included |
| Send `PUT /api/categories/:id` | Admin client | `api_specification.md`, `README.md` FR-12 | Included |
| Send `DELETE /api/categories/:id` | Admin client | `api_specification.md`, `README.md` FR-12 | Included |

## Outputs

| Output | Source |
|---|---|
| Admin category page displays heading `Quản lý Danh mục`. | `ui-admin-category.png` |
| Category list displays columns `ID`, `Tên Danh Mục`, and `Hành động`. | `ui-admin-category.png` |
| Existing categories are visible in the category list. | `README.md` FR-14, `ui-admin-category.png` |
| Category name input is visible with placeholder `Tên danh mục mới`. | `ui-admin-category.png` |
| `Thêm mới` action is visible. | `ui-admin-category.png` |
| `Xóa` action is visible per category row. | `ui-admin-category.png` |
| Edit/update action is visible for category rows. | CRUD scope; `api_specification.md` documents category update |
| Creating a valid category adds it to the category list. | `README.md` FR-14 |
| Creating a category without a non-empty name is rejected. | `README.md` FR-14 |
| Category name is stored without leading or trailing spaces. | `FR14-ASM-TRIM-NAME` |
| Updating a category from the Admin UI changes the selected category name. | CRUD scope; `api_specification.md` documents category update |
| Delete confirmation dialog appears before Admin UI deletion. | `FR14-ASM-DELETE-CONFIRM` |
| Deleting a category removes the selected category from the category list. | `README.md` FR-14 |
| Data-changing category API requests without valid admin authorization are rejected. | `README.md` FR-12 |
| Category API returns success for valid create, update, and delete requests. | `api_specification.md` |

## Validation Rules

Explicit validation rules:

- Admin subsystem is restricted to accounts with `role = 'admin'`.
- Data-changing category API operations require a valid JWT.
- Data-changing category API operations require `role = 'admin'` in the token.
- Category name is required.
- Category name must not be empty.
- Category name should be trimmed before validation and storage.
- Admin UI should provide an edit/update action for category rows.
- Admin UI category deletion should require confirmation.

Rules not specified:

- Category name maximum length.
- Category name minimum length beyond non-empty.
- Category name allowed characters.
- Category name uniqueness.
- Whether whitespace-only name counts as empty. ASSUMPTION: whitespace-only should be treated as empty for validation.
- Error message text.
- Behavior when deleting or updating a nonexistent category ID.

## Explicit Requirements

- FR-14: Admin can add, view, edit, and delete categories.
- FR-14: Category name is mandatory and cannot be empty.
- FR-14: Category name should not retain accidental leading or trailing whitespace.
- FR-14: Admin UI delete should require confirmation before destructive deletion.
- FR-12: Admin subsystem is only for admin accounts.
- FR-12: Data-changing category APIs must require a valid JWT and admin role.
- API specification: `GET /api/categories` lists categories.
- API specification: `POST /api/categories` creates a category with body `{"name": "Tên DM"}`.
- API specification: `PUT /api/categories/:id` updates a category.
- API specification: `DELETE /api/categories/:id` deletes a category.

## Assumptions

| ID | Assumption |
|---|---|
| FR14-ASM-WHITESPACE-EMPTY | Whitespace-only category names are empty for validation purposes. |
| FR14-ASM-TRIM-NAME | Leading and trailing spaces are accidental input and should be removed before storing category names. |
| FR14-ASM-DELETE-CONFIRM | Category deletion is destructive, so Admin UI deletion should require confirmation before removing a row. |
| FR14-ASM-EXISTING-ID-REQUIRED | A valid category ID must refer to an existing category for update and delete. |
| FR14-ASM-API-UPDATE-IN-SCOPE | API update is included for FR-14 because the API specification documents `PUT /api/categories/:id`. |
| FR14-ASM-PUBLIC-GET | Read-only `GET /api/categories` may be public because FR-12 only names data-changing `/api/categories` operations as requiring admin authorization. |
| FR14-ASM-DESKTOP-UI | The Admin UI is tested with desktop browser behavior matching the supplied screenshot. |
