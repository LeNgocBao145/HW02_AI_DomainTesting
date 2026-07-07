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
| 2 | Product added to cart | System/API value | Existing product, same product, different product, and invalid product payloads. |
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

### Domain Testing

### Equivalence Classes

| Domain Group | Valid ECs | Invalid ECs | Status |
| --- | --- | --- | --- |
| Cart state | 5 | 6 | Covered |
| Product added to cart | 4 | 6 | Covered |
| Unit price | 3 | 5 | Covered |
| Quantity | 5 | 7 | Covered |
| Remove confirmation choice | 3 | 5 | Covered |
| Continue-shopping action | 3 | 4 | Covered |
| Auth token | 1 | 3 | Covered |
| Cross-input business rules | 4 | 4 | Covered |
| **Total** | **28** | **40** | **Covered** |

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

### Boundary Value Analysis

| #TC | Partition | Test Data | Expected Output | BVA Point |
| --- | --- | --- | --- | --- |
| N/A | N/A | N/A | N/A | No approved FR-07 ordered minimum and maximum boundary exists. |

### Execution Result

| Metric | Count |
| --- | ---: |
| Designed test cases | 40 |
| Executed or assessed | 40 |
| Passed | 12 |
| Failed | 21 |
| Blocked | 7 |
| Bugs reported | 21 |

Detailed execution results: [features/fr-07/execution_results.md](features/fr-07/execution_results.md)

### Bugs Found

| Bug Range | Summary | Evidence |
| --- | --- | --- |
| `BUG-FR07-001` to `BUG-FR07-006` | User web cart UI defects: missing illustration, wrong labels, duplicate rows, missing quantity controls, missing remove confirmation. | [features/fr-07/bugs.md](features/fr-07/bugs.md) |
| `BUG-FR07-007` to `BUG-FR07-021` | Cart API defects: duplicate same-product rows and invalid payloads accepted. | [features/fr-07/bugs.md](features/fr-07/bugs.md) |

### AI Gap Analysis

The AI initially treated the cart page as URL-reload-safe during UI execution. Human review corrected this because the React cart state is in-memory and full navigation resets it. UI test execution was rerun through in-app navigation via the `Giỏ hàng` link to preserve cart context.

Coverage review found no missing approved equivalence classes. Additional robustness cases for extremely long product names, very large prices, and very large quantities are recommended in [features/fr-07/coverage_report.md](features/fr-07/coverage_report.md), but they are not requirement-based BVA cases because no approved boundaries exist.

### Pool C  Web Admin

### FR-14: Category management CRUD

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
