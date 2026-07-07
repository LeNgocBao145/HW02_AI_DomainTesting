# [FR-14]

Source: `features/fr-14/spec.md`

Scope: category management only.

Out of scope: product, coupon, order, dashboard, public category filtering, uniqueness, and name length limits.

Traceability convention:

- `FR14-RQ-*`: explicit requirement from the approved specification.
- `FR14-ASM-*`: assumption from the approved specification.
- `FR14-BR-*`: cross-input business rule.

No boundary values and no test cases are generated in this document.

---

## Input: Admin Session and Auth Token

### Valid Domains

| ID | Description |
|---|---|
| FR14-AUTH-V01 | Admin web session is authenticated as a user with `role = 'admin'`. Trace: `FR14-RQ-ADMIN-ROLE`. |
| FR14-AUTH-V02 | Category data-changing API request includes `Authorization: Bearer <admin_token>` where token is valid and role is `admin`. Trace: `FR14-RQ-MUTATION-AUTH`. |
| FR14-AUTH-V03 | Public category list request uses `GET /api/categories` with no token. Trace: `FR14-RQ-API-GET-CATEGORIES`; `FR14-ASM-PUBLIC-GET`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR14-AUTH-I01 | Admin category UI is accessed without an authenticated admin session. Trace: `FR14-RQ-ADMIN-ROLE`. |
| FR14-AUTH-I02 | Data-changing category API request omits the `Authorization` header. Trace: `FR14-RQ-MUTATION-AUTH`. |
| FR14-AUTH-I03 | Data-changing category API request uses a malformed, expired, or otherwise invalid bearer token. Trace: `FR14-RQ-MUTATION-AUTH`. |
| FR14-AUTH-I04 | Data-changing category API request uses a valid token for a non-admin user. Trace: `FR14-RQ-MUTATION-AUTH`; `FR14-RQ-ADMIN-ROLE`. |
| FR14-AUTH-I05 | Data-changing category API request uses an unexpected authorization value, such as `Bearer true`, a number-like token, or an object serialized as text. Trace: `FR14-RQ-MUTATION-AUTH`. |

### Rationale

- FR-12 explicitly restricts Admin subsystem access to `role = 'admin'`.
- FR-12 explicitly requires valid JWT and admin role for data-changing `/api/categories` operations.
- `GET /api/categories` is included as public read behavior because the API specification documents it and FR-12 only names data-changing category operations for admin authorization.
- Missing, invalid, non-admin, and unexpected token values must be separated because they can fail for different reasons.

---

## Input: Category Name

### Valid Domains

| ID | Description |
|---|---|
| FR14-NAME-V01 | Category name is present and contains non-empty plain text, such as `Smart Watches`. Trace: `FR14-RQ-NAME-REQUIRED`; `FR14-RQ-CREATE-CATEGORY`. |
| FR14-NAME-V02 | Category name is present and contains Vietnamese or accented text, such as `Máy ảnh`. Trace: `FR14-RQ-NAME-REQUIRED`; no allowed-character restriction is specified. |
| FR14-NAME-V03 | Category name is present and contains internal spaces or common punctuation, such as `Gaming - Console`. Trace: `FR14-RQ-NAME-REQUIRED`; no format restriction is specified. |
| FR14-NAME-V04 | Category name is present, non-empty, and very long. Trace: `FR14-RQ-NAME-REQUIRED`; no maximum length is specified. |
| FR14-NAME-V05 | Category name with leading or trailing spaces is normalized by trimming before storage. Trace: `FR14-RQ-NAME-TRIM`; `FR14-ASM-TRIM-NAME`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR14-NAME-I01 | Category name field is omitted from an API create or update request. Trace: `FR14-RQ-NAME-REQUIRED`. |
| FR14-NAME-I02 | Category name is `null`. Trace: `FR14-RQ-NAME-REQUIRED`. |
| FR14-NAME-I03 | Category name is an empty string `""`. Trace: `FR14-RQ-NAME-REQUIRED`. |
| FR14-NAME-I04 | Category name is whitespace-only, such as `"   "`. Trace: `FR14-RQ-NAME-REQUIRED`; `FR14-ASM-WHITESPACE-EMPTY`. |
| FR14-NAME-I05 | Category name has an unexpected non-string type, such as number, boolean, array, or object. Trace: `FR14-RQ-NAME-REQUIRED`; ASSUMPTION because the API body example uses text. |
| FR14-NAME-I06 | Category name is stored with leading or trailing spaces instead of trimmed normalized text. Trace: `FR14-RQ-NAME-TRIM`; `FR14-ASM-TRIM-NAME`. |

### Rationale

- The only explicit category-name validation is required and non-empty.
- No source defines a uniqueness rule, maximum length, or allowed characters.
- Leading/trailing whitespace is a normalization domain because accidental spaces should not become part of the stored category name.
- Vietnamese names, punctuation, and very long non-empty names stay valid or assumption-valid because no approved requirement rejects them.
- Empty, omitted, null, whitespace-only, and unexpected type values are separate invalid domains because each can bypass a different validation path.

---

## Input: Category ID

### Valid Domains

| ID | Description |
|---|---|
| FR14-ID-V01 | Category ID identifies an existing category row for delete. Trace: `FR14-RQ-DELETE-CATEGORY`; `FR14-RQ-API-DELETE-CATEGORY`. |
| FR14-ID-V02 | Category ID identifies an existing category row for API update. Trace: `FR14-RQ-API-PUT-CATEGORY`; `FR14-ASM-API-UPDATE-IN-SCOPE`. |
| FR14-ID-V03 | Category ID returned by a successful create operation can be used in later view, update, or delete operations. Trace: `FR14-RQ-API-POST-CATEGORY`; `FR14-RQ-API-GET-CATEGORIES`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR14-ID-I01 | Category ID is missing or omitted from an update/delete API path. Trace: `FR14-RQ-API-PUT-CATEGORY`; `FR14-RQ-API-DELETE-CATEGORY`. |
| FR14-ID-I02 | Category ID path value is empty or `null` equivalent. Trace: `FR14-RQ-API-PUT-CATEGORY`; `FR14-RQ-API-DELETE-CATEGORY`. |
| FR14-ID-I03 | Category ID does not reference an existing category. Trace: `FR14-ASM-EXISTING-ID-REQUIRED`. |
| FR14-ID-I04 | Category ID has an invalid format or unexpected type, such as `abc`, object text, array text, or boolean text. Trace: `FR14-RQ-API-PUT-CATEGORY`; `FR14-RQ-API-DELETE-CATEGORY`. |
| FR14-ID-I05 | Category ID is zero or negative and does not identify an existing category. Trace: `FR14-ASM-EXISTING-ID-REQUIRED`. |

### Rationale

- Delete and update target a specific category through row selection or `:id` path parameter.
- The specification does not define ID numeric range, but valid update/delete requires an existing category.
- Missing, empty/null, nonexistent, invalid-format, and nonpositive IDs are separated because they represent different invalid path domains.

---

## Input: Category List State

### Valid Domains

| ID | Description |
|---|---|
| FR14-LIST-V01 | Category list displays existing categories. Trace: `FR14-RQ-VIEW-CATEGORY`; `FR14-RQ-API-GET-CATEGORIES`. |
| FR14-LIST-V02 | Category list displays required UI columns: `ID`, `Tên Danh Mục`, and `Hành động`. Trace: `ui-admin-category.png`; `FR14-RQ-VIEW-CATEGORY`. |
| FR14-LIST-V03 | After a valid create operation, the new category appears in the category list. Trace: `FR14-RQ-CREATE-CATEGORY`; `FR14-RQ-VIEW-CATEGORY`. |
| FR14-LIST-V04 | After a valid delete operation, the selected category no longer appears in the category list. Trace: `FR14-RQ-DELETE-CATEGORY`; `FR14-RQ-VIEW-CATEGORY`. |
| FR14-LIST-V05 | After a valid API update operation, the updated category name appears in API list output. Trace: `FR14-RQ-API-PUT-CATEGORY`; `FR14-RQ-API-GET-CATEGORIES`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR14-LIST-I01 | Category page does not display a category list. Trace: `FR14-RQ-VIEW-CATEGORY`. |
| FR14-LIST-I02 | Category list misses one or more visible columns: `ID`, `Tên Danh Mục`, or `Hành động`. Trace: `ui-admin-category.png`; `FR14-RQ-VIEW-CATEGORY`. |
| FR14-LIST-I03 | Category created with a valid name does not appear in the list after refresh. Trace: `FR14-RQ-CREATE-CATEGORY`; `FR14-RQ-VIEW-CATEGORY`. |
| FR14-LIST-I04 | Deleted category remains visible after refresh. Trace: `FR14-RQ-DELETE-CATEGORY`; `FR14-RQ-VIEW-CATEGORY`. |
| FR14-LIST-I05 | Delete or update affects the wrong category row. Trace: `FR14-RQ-DELETE-CATEGORY`; `FR14-RQ-API-PUT-CATEGORY`. |
| FR14-LIST-I06 | Category with missing, empty, null, or whitespace-only name is created and displayed as a valid row. Trace: `FR14-RQ-NAME-REQUIRED`. |

### Rationale

- FR-14 includes view behavior, so list state is an input/output state domain.
- Create, delete, and update must be observable through the category list.
- Required visible columns come from the approved UI screenshot.
- Invalid empty-name rows must be treated as list-state failures because the defect becomes visible in the table.

---

## Input: Category Action

### Valid Domains

| ID | Description |
|---|---|
| FR14-ACTION-V01 | View action displays category management page and category rows. Trace: `FR14-RQ-VIEW-CATEGORY`. |
| FR14-ACTION-V02 | Create action submits a non-empty category name. Trace: `FR14-RQ-CREATE-CATEGORY`; `FR14-RQ-NAME-REQUIRED`. |
| FR14-ACTION-V03 | Delete action targets one selected category row. Trace: `FR14-RQ-DELETE-CATEGORY`. |
| FR14-ACTION-V04 | API update action targets one selected category ID and submits a non-empty name. Trace: `FR14-RQ-API-PUT-CATEGORY`; `FR14-ASM-API-UPDATE-IN-SCOPE`. |
| FR14-ACTION-V05 | Admin UI edit action is available for category rows. Trace: `FR14-RQ-UPDATE-CATEGORY-UI`. |
| FR14-ACTION-V06 | Admin UI delete action shows confirmation before deleting a row. Trace: `FR14-RQ-DELETE-CONFIRM`; `FR14-ASM-DELETE-CONFIRM`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR14-ACTION-I01 | Create action is unavailable on the category page. Trace: `FR14-RQ-CREATE-CATEGORY`. |
| FR14-ACTION-I02 | Delete action is unavailable for category rows. Trace: `FR14-RQ-DELETE-CATEGORY`. |
| FR14-ACTION-I03 | Create action succeeds when required category name is invalid. Trace: `FR14-RQ-NAME-REQUIRED`. |
| FR14-ACTION-I04 | Delete action succeeds without a valid selected category ID. Trace: `FR14-RQ-DELETE-CATEGORY`; `FR14-ASM-EXISTING-ID-REQUIRED`. |
| FR14-ACTION-I05 | API update action succeeds without a valid selected category ID or valid name. Trace: `FR14-RQ-API-PUT-CATEGORY`; `FR14-RQ-NAME-REQUIRED`. |
| FR14-ACTION-I06 | Admin UI has no edit/update action even though category update is part of CRUD. Trace: `FR14-RQ-UPDATE-CATEGORY-UI`; `FR14-RQ-API-PUT-CATEGORY`. |
| FR14-ACTION-I07 | Admin UI delete removes a category immediately without confirmation. Trace: `FR14-RQ-DELETE-CONFIRM`; `FR14-ASM-DELETE-CONFIRM`. |

### Rationale

- Actions are separate from data values because a valid UI can display data but omit required controls.
- Create and delete are explicit FR-14 user actions.
- Update is included for both API and Admin UI coverage because FR-14 is Category CRUD and the API specification documents category update.
- Invalid action domains focus on unavailable controls and action requests that should be rejected because required inputs are missing or invalid.

---

## Input: Cross-Input Business Rules

### Valid Domains

| ID | Description |
|---|---|
| FR14-BR-V01 | Admin session plus valid non-empty category name creates a category. Trace: `FR14-RQ-ADMIN-ROLE`; `FR14-RQ-CREATE-CATEGORY`; `FR14-RQ-NAME-REQUIRED`. |
| FR14-BR-V02 | Admin token plus existing category ID deletes exactly the selected category. Trace: `FR14-RQ-MUTATION-AUTH`; `FR14-RQ-DELETE-CATEGORY`; `FR14-ID-V01`. |
| FR14-BR-V03 | Admin token plus existing category ID and valid non-empty name updates exactly the selected category through API. Trace: `FR14-RQ-MUTATION-AUTH`; `FR14-RQ-API-PUT-CATEGORY`; `FR14-RQ-NAME-REQUIRED`. |
| FR14-BR-V04 | Public `GET /api/categories` returns the category list without mutating data. Trace: `FR14-RQ-API-GET-CATEGORIES`; `FR14-ASM-PUBLIC-GET`. |
| FR14-BR-V05 | Admin UI edit action updates the selected category name. Trace: `FR14-RQ-UPDATE-CATEGORY-UI`. |
| FR14-BR-V06 | Admin UI delete requires confirmation and only confirmed deletion removes the selected category. Trace: `FR14-RQ-DELETE-CONFIRM`; `FR14-RQ-DELETE-CATEGORY`. |

### Invalid Domains

| ID | Description |
|---|---|
| FR14-BR-I01 | Non-admin token can create, update, or delete a category. Trace: `FR14-RQ-MUTATION-AUTH`; `FR14-RQ-ADMIN-ROLE`. |
| FR14-BR-I02 | Missing or invalid token can create, update, or delete a category. Trace: `FR14-RQ-MUTATION-AUTH`. |
| FR14-BR-I03 | Admin token can create or update a category with missing, empty, null, whitespace-only, or unexpected-type name. Trace: `FR14-RQ-NAME-REQUIRED`. |
| FR14-BR-I04 | Admin token can update or delete a nonexistent, missing, empty, malformed, zero, or negative category ID as if the operation succeeded. Trace: `FR14-ASM-EXISTING-ID-REQUIRED`. |
| FR14-BR-I05 | A category mutation changes a category other than the selected target. Trace: `FR14-RQ-DELETE-CATEGORY`; `FR14-RQ-API-PUT-CATEGORY`. |
| FR14-BR-I06 | Admin UI does not expose category edit/update even though category update exists. Trace: `FR14-RQ-UPDATE-CATEGORY-UI`; `FR14-RQ-API-PUT-CATEGORY`. |
| FR14-BR-I07 | Admin UI delete bypasses confirmation and removes the selected category immediately. Trace: `FR14-RQ-DELETE-CONFIRM`. |

### Rationale

- Business-rule domains combine role, token, action, name validity, and category identity.
- The strongest FR-14 risks are authorization bypass, required-name bypass, and wrong-row mutation.
- The invalid domains remain traceable to explicit requirements or marked assumptions where the specification is silent.
