# Report

## System Under Test (SUT)

EShop - Vietnamese e-commerce demo application for testing practice.

Repository: https://github.com/ttbhanh/eshop-sut

### Pool A  Authentication, Categories, and Products

### FR-02: Login and account lockout

### Input Variables

| # | Variable | Type | Constraints |
| --- | --- | --- | --- |
| 1 | TBD | TBD | TBD |

### Output Variables

| # | Variable | Type | Value | Status |
| --- | --- | --- | --- | --- |
| 1 | TBD | TBD | TBD | TBD |

### Domain Testing

### Equivalence Classes

| EC | Variable | Class | Valid/Invalid |
| --- | --- | --- | --- |
| EC1 | TBD | TBD | TBD |

### Representative Test Cases

| #TC | Partitions Covered | Test Data | Expected Output |
| --- | --- | --- | --- |
| TC1 | TBD | TBD | TBD |

### Boundary Value Analysis

| #TC | Partition | Test Data | Expected Output | BVA Point |
| --- | --- | --- | --- | --- |
| BVA1 | TBD | TBD | TBD | TBD |

### AI Gap Analysis

TBD

### Pool B  Shopping Cart and Checkout

### FR-07: Shopping cart

### Input Variables

| # | Variable | Type | Constraints |
| --- | --- | --- | --- |
| 1 | Cart state | Hidden/system state | Empty and non-empty cart states must be handled. |
| 2 | Product added to cart | System/API value | Existing product, same product, product detail add, different product, and invalid product payloads. |
| 3 | Unit price | Numeric/system value | Displayed in cart row and used for line/cart total calculation. |
| 4 | Quantity | Integer/system value | Displayed in cart row; `+` and `-` controls are required; no approved max boundary. |
| 5 | Remove confirmation choice | Dialog choice | Confirmation required before deletion; cancel keeps cart unchanged. |
| 6 | Continue-shopping action | Navigation action | Returns user to home page. |
| 7 | Auth token | Header/system value | Required for cart API endpoints. |

### Output Variables

| # | Variable | Type | Value | Status |
| --- | --- | --- | --- | --- |
| 1 | Empty cart message | UI text | Clear empty-cart message | Tested |
| 2 | Empty cart illustration | UI visual | Illustration shown with empty cart | Failed |
| 3 | Cart table columns | UI table | `Sản phẩm`, `Đơn giá`, `Số lượng`, `Thành tiền`, `Thao tác` | Failed |
| 4 | Quantity controls | UI controls | `+` and `-` controls in quantity column | Failed |
| 5 | Total label | UI text | `Tổng cộng` | Failed |
| 6 | Remove confirmation | Dialog | Confirmation appears before deletion | Failed |
| 7 | Cart API response | JSON | Authenticated cart data or rejection for invalid requests | Tested |
| 8 | Product detail add-to-cart | UI action | Product detail page adds selected product to cart | Failed |

### Domain Testing

### Equivalence Classes

| Domain Group | Valid ECs | Invalid ECs | Status |
| --- | --- | --- | --- |
| Cart state | 5 | 6 | Covered |
| Product added to cart | 5 | 7 | Covered |
| Unit price | 3 | 5 | Covered |
| Quantity | 5 | 7 | Covered |
| Remove confirmation choice | 3 | 5 | Covered |
| Continue-shopping action | 3 | 4 | Covered |
| Auth token | 1 | 3 | Covered |
| Cross-input business rules | 5 | 5 | Covered |
| **Total** | **30** | **42** | **Covered** |

### Representative Test Cases

| #TC | Partitions Covered | Test Data | Expected Output |
| --- | --- | --- | --- |
| TC-FR07-DT-001 | Empty cart message | Empty cart | Clear empty-cart message displayed |
| TC-FR07-DT-004 | Filled cart table columns | `<product_a>` in cart | Required table columns displayed |
| TC-FR07-DT-008 | Same-product merge | `<product_a>` added twice | One row with quantity `2` |
| TC-FR07-DT-010 | Quantity adjustment controls | Filled cart | `+` and `-` controls displayed |
| TC-FR07-DT-014 | Remove confirmation | Filled cart | Confirmation shown before deletion |
| TC-FR07-DT-024 | API same-product merge | Same API product payload twice | One API cart row with quantity `2` |
| TC-FR07-DT-025 to TC-FR07-DT-038 | API invalid payload classes | Missing/invalid product, price, and quantity fields | Invalid payload rejected or not added as valid cart item |
| TC-FR07-DT-041 | Product detail add-to-cart | `http://localhost:5173/product/1` | Selected product appears in cart |

### Boundary Value Analysis

| #TC | Partition | Test Data | Expected Output | BVA Point |
| --- | --- | --- | --- | --- |
| N/A | N/A | N/A | N/A | No approved FR-07 ordered minimum and maximum boundary exists. |

### Execution Result

| Metric | Count |
| --- | ---: |
| Designed test cases | 41 |
| Executed or assessed | 41 |
| Passed | 12 |
| Failed | 22 |
| Blocked | 7 |
| Bugs reported | 22 |

Detailed execution results: [features/fr-07/execution_results.md](features/fr-07/execution_results.md)

### Bugs Found

| Bug Range | Summary | Evidence |
| --- | --- | --- |
| `BUG-FR07-001` to `BUG-FR07-006` | User web cart UI defects: missing illustration, wrong labels, duplicate rows, missing quantity controls, missing remove confirmation. | [features/fr-07/bugs.md](features/fr-07/bugs.md) |
| `BUG-FR07-007` to `BUG-FR07-021` | Cart API defects: duplicate same-product rows and invalid payloads accepted. | [features/fr-07/bugs.md](features/fr-07/bugs.md) |
| `BUG-FR07-022` | Product detail page add-to-cart does not add selected product to cart. | [features/fr-07/bugs.md](features/fr-07/bugs.md) |

### AI Gap Analysis

The AI initially treated the cart page as URL-reload-safe during UI execution. Human review corrected this because the React cart state is in-memory and full navigation resets it. UI test execution was rerun through in-app navigation via the `Giỏ hàng` link to preserve cart context.

Coverage review found no missing approved equivalence classes. Additional robustness cases for extremely long product names, very large prices, and very large quantities are recommended in [features/fr-07/coverage_report.md](features/fr-07/coverage_report.md), but they are not requirement-based BVA cases because no approved boundaries exist.

### Pool C  Web Admin

### FR-14: Category management CRUD

### Input Variables

| # | Variable | Type | Constraints |
| --- | --- | --- | --- |
| 1 | Admin session | Hidden/system state | Admin subsystem requires `role = 'admin'`. |
| 2 | Auth token | Header/system value | Data-changing category APIs require valid JWT and admin role. |
| 3 | Category list state | System data | Existing, created, deleted, and updated category states must be observable. |
| 4 | Category ID | Hidden/system/API value | Required for update/delete; must identify an existing category. No approved numeric range. |
| 5 | Category name | Text/API body | Required, not empty, and trimmed. No approved max length, uniqueness, or character-set rule. |
| 6 | Category action | UI button/API method | View, create, UI/API update, delete, and delete confirmation actions. |

### Output Variables

| # | Variable | Type | Value | Status |
| --- | --- | --- | --- | --- |
| 1 | Category page | UI | `Quản lý Danh mục` page with category table | Tested |
| 2 | Category table columns | UI | `ID`, `Tên Danh Mục`, `Hành động` | Tested |
| 3 | Created category row | UI/API | New category appears in list | Tested |
| 4 | Deleted category row | UI/API | Selected category removed from list | Tested |
| 5 | Updated category row | API | Updated name appears in list | Tested |
| 6 | Validation rejection | UI/API | Missing/empty/invalid names rejected | Failed |
| 7 | Authorization rejection | API | Non-admin mutation rejected | Failed |
| 8 | Invalid target rejection | API | Nonexistent/malformed IDs rejected | Failed |
| 9 | Trimmed category name | UI/API | Leading/trailing spaces removed before storage | Failed |
| 10 | Delete confirmation | UI dialog | Confirmation appears before deletion | Failed |
| 11 | UI edit action | UI action | Category row can be edited from Admin UI | Failed |

### Domain Testing

### Equivalence Classes

| Domain Group | Valid ECs | Invalid ECs | Status |
| --- | ---: | ---: | --- |
| Admin session and auth token | 3 | 5 | Covered |
| Category name | 5 | 6 | Covered |
| Category ID | 3 | 5 | Covered |
| Category list state | 5 | 6 | Covered |
| Category action | 6 | 7 | Covered |
| Cross-input business rules | 6 | 7 | Covered |
| **Total** | **28** | **39** | **Covered** |

### Representative Test Cases

| #TC | Partitions Covered | Test Data | Expected Output |
| --- | --- | --- | --- |
| TC-FR14-DT-001 | Admin view, list state, UI columns | Admin session | Category page and table are displayed. |
| TC-FR14-DT-006 | Valid create with plain non-empty name | `TC-FR14-UI-Plain-*` | Category appears in list. |
| TC-FR14-DT-010 | Empty UI category name | Empty string | Empty category is rejected. |
| TC-FR14-DT-018 | Non-admin create API | Non-admin token + valid name | Request is rejected. |
| TC-FR14-DT-024 | Unexpected category-name type | Object value | Request is rejected. |
| TC-FR14-DT-025 | Valid API update | Existing ID + valid name | Target category is updated. |
| TC-FR14-DT-031 | Nonexistent update ID | ID `99999999` | Request reports target not found. |
| TC-FR14-DT-037 | Non-admin delete API | Non-admin token + existing ID | Request is rejected. |
| TC-FR14-DT-042 | Missing delete ID path | `DELETE /api/categories/` | Request is rejected. |
| TC-FR14-DT-043 | Trim category name | `"  TC-FR14-Trim-Name  "` | Stored name has no leading/trailing spaces. |
| TC-FR14-DT-044 | Delete confirmation | Disposable category | Confirmation appears before deletion. |
| TC-FR14-DT-045 | UI edit action | Category row controls | Edit/update action is available. |

### Boundary Value Analysis

No BVA test cases were generated for FR-14.

| Input | BVA Status | Reason |
| --- | --- | --- |
| Category name | N/A | Required/non-empty is specified, but no maximum length or complete range exists. |
| Category ID | N/A | Existing ID is required, but no numeric ID boundary is approved. |
| Category list state | N/A | List states are categorical. |
| Auth token/session | N/A | Authorization state is categorical. |
| Category action | N/A | Actions are categorical. |

Detailed BVA rationale: [features/fr-14/bva_analysis.md](features/fr-14/bva_analysis.md)

### Execution Summary

| Metric | Count |
| --- | ---: |
| Test cases designed | 45 |
| Test cases executed | 45 |
| Passed | 23 |
| Failed | 22 |
| Blocked | 0 |
| Not applicable | 0 |
| Bugs reported | 22 |

Detailed artifacts:

- Specification: [features/fr-14/spec.md](features/fr-14/spec.md)
- Domain analysis: [features/fr-14/domain_analysis.md](features/fr-14/domain_analysis.md)
- BVA analysis: [features/fr-14/bva_analysis.md](features/fr-14/bva_analysis.md)
- Test cases: [features/fr-14/test_cases.md](features/fr-14/test_cases.md)
- Environment preparation: [features/fr-14/environment_preparation.md](features/fr-14/environment_preparation.md)
- Execution results: [features/fr-14/execution_results.md](features/fr-14/execution_results.md)
- Bugs: [features/fr-14/bugs.md](features/fr-14/bugs.md)
- Coverage review: [features/fr-14/coverage_report.md](features/fr-14/coverage_report.md)

### Bugs Found

| Bug Range | Summary | Evidence |
| --- | --- | --- |
| `BUG-FR14-001` to `BUG-FR14-002` | Admin UI accepts empty and whitespace-only category names, creating blank rows. | [features/fr-14/bugs.md](features/fr-14/bugs.md) |
| `BUG-FR14-003`, `BUG-FR14-009`, `BUG-FR14-016` | Category mutation APIs allow non-admin users to create, update, and delete categories. | [features/fr-14/bugs.md](features/fr-14/bugs.md) |
| `BUG-FR14-004` to `BUG-FR14-008`, `BUG-FR14-010` to `BUG-FR14-012` | Category create/update APIs accept missing, null, empty, whitespace-only, or unexpected-type names. | [features/fr-14/bugs.md](features/fr-14/bugs.md) |
| `BUG-FR14-013` to `BUG-FR14-015`, `BUG-FR14-017` to `BUG-FR14-019` | Category update/delete APIs report success for nonexistent, malformed, or zero IDs. | [features/fr-14/bugs.md](features/fr-14/bugs.md) |
| `BUG-FR14-020` to `BUG-FR14-022` | Admin UI misses category-name trimming, delete confirmation, and edit/update action support. | [features/fr-14/bugs.md](features/fr-14/bugs.md) |

### AI Gap Analysis

Human review expanded FR-14 UI expectations for full Category CRUD coverage: since the API supports category update, the Admin UI should expose an edit action. Review also added category-name trimming and destructive delete confirmation as UI validation expectations.

During API execution, one Vietnamese payload was initially affected by shell input encoding. The case was re-executed with Unicode-safe input and the evidence log was corrected. Coverage review found no missing approved equivalence classes; recommended additions remain outside the current spec.

### Pool D  Mobile App

### FR-06: Product detail view (Mobile)

### Input Variables

| # | Variable | Type | Constraints |
| --- | --- | --- | --- |
| 1 | TBD | TBD | TBD |

### Output Variables

| # | Variable | Type | Value | Status |
| --- | --- | --- | --- | --- |
| 1 | TBD | TBD | TBD | TBD |

### Domain Testing

### Equivalence Classes

| EC | Variable | Class | Valid/Invalid |
| --- | --- | --- | --- |
| EC1 | TBD | TBD | TBD |

### Representative Test Cases

| #TC | Partitions Covered | Test Data | Expected Output |
| --- | --- | --- | --- |
| TC1 | TBD | TBD | TBD |

### Boundary Value Analysis

| #TC | Partition | Test Data | Expected Output | BVA Point |
| --- | --- | --- | --- | --- |
| BVA1 | TBD | TBD | TBD | TBD |

### AI Gap Analysis

TBD
