# Bug Report

> **GitHub Issue Link:** `https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues`

## Pool A  Authentication, Categories, and Products

### FR-01: Account registration

### Bug reporting


#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-001 |
| **Title** | HTTP 413 (Payload Too Large) Unhandled Exception via Excessive Character Input in "Họ Tên" Field |
| **Severity** | Medium |
| **Priority** | High |

#### Description
The system lacks proper input length constraints (such as a `maxlength` attribute on the frontend or data validation on the backend gateway) for the **"Họ Tên"** (Full Name) field. When an excessively long text string is submitted, the application request size exceeds the web server's payload configuration threshold, triggering a raw network error instead of a standard validation response.

#### Steps to Reproduce
1. Access the Account Registration page (`/register`) of the EShop SUT.
2. In the **"Họ Tên"** field, input an extraordinarily long sequence of characters (e.g., repeating the character 'a' thousands of times).
3. Provide valid credentials for the **Email** (`abc@gmail.com`) and **Mật khẩu** fields.
4. Click the **"Đăng Ký"** button.

#### Expected Result
* **Frontend:** The text field should prevent typing beyond a reasonable threshold (e.g., 100–255 characters) via client-side controls.
* **Backend:** If submitted, the validation layer should gracefully reject the request with an HTTP 400 (Bad Request) status and supply an explicit message, such as *"Name is too long."*

#### Actual Result
* **User Interface:** The form submission fails, and the UI reveals a generic, unhelpful alert message: **"Đăng ký thất bại."**
* **Browser Developer Tools (F12 Console):** The server completely rejects the transmission at the network/middleware tier, throwing a fatal error: `Failed to load resource: the server responded with a status of 413 (Payload Too Large)` targeting the `/api/register` endpoint.

#### Attachments
  ![Account Registration Exception Proof](bug_screenshots/BUG-FR01-001.png)

  ![BUG-FR01-001 Issue](github_issue_screenshots/BUG-FR01-001-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-002 |
| **Title** | Password Validation Logic Error – Weak Password Rejected Despite Meeting Minimum Requirements |
| **Severity** | Medium |
| **Priority** | High |

#### Description
The system's password validation logic appears to have a discrepancy. When a password that appears to meet the stated requirements is submitted, the registration fails with a generic error message **"Đăng ký thất bại"** (Registration failed). The error message does not clearly indicate which validation rule was violated, making it difficult for users to understand what corrective action is needed.

#### Steps to Reproduce
1. Access the Account Registration page (`/register`) of the EShop SUT.
2. In the **"Họ Tên"** (Full Name) field, enter a valid name (e.g., `Nguyen Van A`).
3. In the **"Email"** field, enter a valid email (e.g., `test@eshop.com`).
4. In the **"Mật khẩu"** (Password) field, enter a password that appears to meet requirements (e.g., `Password123!`).
5. In the **"Xác nhận mật khẩu"** (Confirm Password) field, enter the same password.
6. Click the **"Đăng Ký"** button.

#### Expected Result
* **Frontend:** The form should accept the password if it meets all stated constraints:
  - Minimum 8 characters
  - At least 1 uppercase letter
  - At least 1 lowercase letter
  - At least 1 digit
  - At least 1 special character (`@`, `$`, `!`, `%`, `*`, `?`, `&`)
* **Backend:** Registration should succeed with HTTP 200 and return `{"message": "User registered successfully", "id": <number>}`.

#### Actual Result
* **User Interface:** The form displays a generic alert: **"Đăng ký thất bại"**.
* **Issue:** The error message fails to specify which validation rule was violated, leaving users confused about what password changes are required.
* **Possible Root Causes:**
  - The password validation regex may be too strict or incorrectly implemented.
  - The backend may be enforcing undocumented constraints (e.g., specific special character ordering, disallowed character sequences).
  - Error messages are not propagated from the backend to the frontend, resulting in the generic fallback message.

#### Attachments
  ![Password Validation Error](bug_screenshots/BUG-FR01-002.png)

  ![BUG-FR01-002 Issue](github_issue_screenshots/BUG-FR01-002-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-003 |
| **Title** | Empty Name Validation Bypass – Missing Name Field Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to validate the **"Họ Tên"** (Name) field requirement. When the name field is left empty or not submitted, the backend should return HTTP 400 with error `"Name is empty"`. However, the system accepts the request and returns HTTP 200 success, allowing registration without a name.

#### Steps to Reproduce
1. Navigate to `/register`
2. Leave **"Họ Tên"** field empty
3. Fill email: `"test1@eshop.com"`
4. Fill password: `"Password123!"`
5. Fill confirmPassword: `"Password123!"`
6. Click **"Đăng Ký"** button

#### Expected Result
HTTP 400: `{"error": "Name is empty"}`

#### Actual Result
HTTP 200: Registration succeeds despite empty name field (BUG – validation bypassed)

#### Attachments
  ![Empty Name Accepted](bug_screenshots/BUG-FR01-003.png)

  ![BUG-FR01-003 Issue](github_issue_screenshots/BUG-FR01-003-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-004 |
| **Title** | Empty Email Validation Bypass – Missing Email Field Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to validate the **"Email"** field requirement. When the email field is left empty, the backend should return HTTP 400 with error `"Email is empty"`. However, the system accepts the request and returns HTTP 200 success, allowing registration without an email.

#### Steps to Reproduce
1. Navigate to `/register`
2. Fill name: `"Nguyen Van B"`
3. Leave **"Email"** field empty
4. Fill password: `"Password123!"`
5. Fill confirmPassword: `"Password123!"`
6. Click **"Đăng Ký"** button

#### Expected Result
HTTP 400: `{"error": "Email is empty"}`

#### Actual Result
HTTP 200: Registration succeeds despite empty email field (BUG – validation bypassed)

#### Attachments
  ![Empty Email Accepted](bug_screenshots/BUG-FR01-004.png)

  ![BUG-FR01-004 Issue](github_issue_screenshots/BUG-FR01-004-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-005 |
| **Title** | Email Uniqueness Validation Bypass – Duplicate Email Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to validate email uniqueness. When attempting to register with an email that already exists in the system (`admin@eshop.com`), the backend accepts the registration and returns HTTP 200, violating the constraint that email must be unique.

#### Steps to Reproduce
1. Navigate to `/register`
2. Enter name: `"Nguyen Van D"`
3. Enter email: `"admin@eshop.com"` (known existing email)
4. Enter valid password: `"Password123!"`
5. Confirm password: `"Password123!"`
6. Submit

#### Expected Result
HTTP 400 with error: `"Email already exists in system"`

#### Actual Result
HTTP 200, registration succeeds with duplicate email

#### Attachments
  ![Email Duplicate Bypass](bug_screenshots/BUG-FR01-005.png)

  3. ![BUG-FR01-005 Issue](github_issue_screenshots/BUG-FR01-005-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-006 |
| **Title** | Empty Password Validation Bypass – Missing Password Field Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to validate the **"Mật khẩu"** (Password) field requirement. When the password field is left empty, the backend should return HTTP 400 with error `"Password is empty"`. However, the system accepts the request and returns HTTP 200 success, allowing registration without a password.

#### Steps to Reproduce
1. Navigate to `/register`
2. Fill name: `"Nguyen Van E"`
3. Fill email: `"test2@eshop.com"`
4. Leave **"Mật khẩu"** field empty
5. Leave **"Xác nhận mật khẩu"** field empty
6. Click **"Đăng Ký"** button

#### Expected Result
HTTP 400: `{"error": "Password is empty"}`

#### Actual Result
HTTP 200: Registration succeeds despite empty password field (BUG – validation bypassed)

#### Attachments
  ![Empty Password Accepted](bug_screenshots/BUG-FR01-006.png)

  ![BUG-FR01-006 Issue](github_issue_screenshots/BUG-FR01-006-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-007 |
| **Title** | Insufficient Password Length Validation – 7-Character Password Rejected |
| **Severity** | Low |
| **Priority** | Medium |

#### Description
Password with 7 characters (`"Pass1!"`) is rejected with a generic validation error. While the requirement specifies minimum 8 characters, the error message should be specific about the length requirement.

#### Steps to Reproduce
1. Navigate to `/register`
2. Enter name: `"Nguyen Van F"`
3. Enter email: `"test3@eshop.com"`
4. Enter password: `"Pass1!"` (7 chars)
5. Confirm: `"Pass1!"`
6. Submit

#### Expected Result
Clear error: `"Password must be at least 8 characters"`

#### Actual Result
Generic error: `"Password does not meet requirements"`

#### Attachments
  ![Short Password Validation](bug_screenshots/BUG-FR01-007.png)

  ![BUG-FR01-007 Issue](github_issue_screenshots/BUG-FR01-007-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-008 |
| **Title** | Weak Password Validation Bypass – Missing Lowercase Letter Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
Password validation is not properly enforcing the lowercase letter requirement. Password `"PASSWORD123!"` contains uppercase, digit, and special char but **lacks lowercase letters**, yet the system accepts it and returns HTTP 200 success.

#### Steps to Reproduce
1. Navigate to `/register`
2. Enter name: `"Nguyen Van H"`
3. Enter email: `"test5@eshop.com"`
4. Enter password: `"PASSWORD123!"` (no lowercase)
5. Confirm: `"PASSWORD123!"`
6. Submit

#### Expected Result
HTTP 400: `"Password must contain at least 1 lowercase letter"`

#### Actual Result
HTTP 200: Registration succeeds (BUG – validation bypassed)

#### Attachments
  ![Missing Lowercase Accepted](bug_screenshots/BUG-FR01-008.png)

  ![BUG-FR01-008 Issue](github_issue_screenshots/BUG-FR01-008-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-009 |
| **Title** | Weak Password Validation Bypass – Missing Digit Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to enforce the digit requirement in passwords. Password `"Password!"` contains uppercase, lowercase, and special char but **lacks digits**, yet passes validation and returns HTTP 200.

#### Steps to Reproduce
1. Navigate to `/register`
2. Enter name: `"Nguyen Van I"`
3. Enter email: `"test6@eshop.com"`
4. Enter password: `"Password!"` (no digit)
5. Confirm: `"Password!"`
6. Submit

#### Expected Result
HTTP 400: `"Password must contain at least 1 digit"`

#### Actual Result
HTTP 200: Registration succeeds (BUG – validation bypassed)

#### Attachments
  ![Missing Digit Accepted](bug_screenshots/BUG-FR01-009.png)

  ![BUG-FR01-009 Issue](github_issue_screenshots/BUG-FR01-009-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-010 |
| **Title** | Weak Password Validation Bypass – Missing Special Character Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system does not properly validate the special character requirement. Password `"Password123"` contains uppercase, lowercase, and digits but **lacks required special characters** (`@$!%*?&`), yet the system accepts it.

#### Steps to Reproduce
1. Navigate to `/register`
2. Enter name: `"Nguyen Van J"`
3. Enter email: `"test7@eshop.com"`
4. Enter password: `"Password123"` (no special char)
5. Confirm: `"Password123"`
6. Submit

#### Expected Result
HTTP 400: `"Password must contain at least 1 special character (@$!%*?&)"`

#### Actual Result
HTTP 200: Registration succeeds (BUG – validation bypassed)

#### Attachments
  ![Missing Special Char Accepted](bug_screenshots/BUG-FR01-010.png)

  ![BUG-FR01-010 Issue](github_issue_screenshots/BUG-FR01-010-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-011 |
| **Title** | Confirm Password Validation Bypass – Mismatched Passwords Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The **confirmPassword** field validation is not working. When `password` and `confirmPassword` fields contain different values (`"Password123!"` vs `"Password456!"`), the system should reject the submission, but instead it accepts and returns HTTP 200 success.

#### Steps to Reproduce
1. Navigate to `/register`
2. Enter name: `"Nguyen Van L"`
3. Enter email: `"test9@eshop.com"`
4. Enter password: `"Password123!"`
5. Enter confirmPassword: `"Password456!"` (different value)
6. Submit

#### Expected Result
HTTP 400: `"Confirm password does not match password"`

#### Actual Result
HTTP 200: Registration succeeds (BUG – mismatch validation bypassed)

#### Attachments
  ![ConfirmPassword Mismatch Accepted](bug_screenshots/BUG-FR01-011.png)

  ![BUG-FR01-011 Issue](github_issue_screenshots/BUG-FR01-011-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-012 |
| **Title** | Missing Frontend UI Control – Confirm Password Field Not Displayed |
| **Severity** | High |
| **Priority** | Critical |

#### Description
The registration form is missing the **"Xác nhận mật khẩu"** (Confirm Password) input field in the frontend UI. According to FR-01 specification, users must confirm their password to ensure it was entered correctly. The absence of this field prevents users from properly confirming their password, and the backend cannot validate the `confirmPassword` parameter since the frontend does not provide it.

#### Steps to Reproduce
1. Navigate to `/register` page
2. Inspect the registration form HTML structure or visual layout
3. Verify that a **"Xác nhận mật khẩu"** (Confirm Password) field exists

#### Expected Result
* **Frontend** should display a dedicated input field labeled **"Xác nhận mật khẩu"** or similar
* Field should accept password input (masked characters)
* Field should be positioned logically after the **"Mật khẩu"** field
* Submit button should only work if both password fields match

#### Actual Result
* **No confirm password field** is visible on the form
* Users cannot re-enter and verify their password
* The form only has: Name, Email, Password, and Submit button
* Backend parameter `confirmPassword` cannot be tested because the UI does not capture it

#### Impact
* **User Experience**: Users cannot verify they typed their password correctly
* **Security**: Typos in password are not caught before submission
* **Testing**: Cannot properly test password matching validation (EC15, EC16 test cases cannot be executed)
* **Specification Compliance**: Feature incomplete per FR-01 requirements

#### Attachments
  ![Missing Confirm Password Field](bug_screenshots/BUG-FR01-012.png)

  ![BUG-FR01-012 Issue](github_issue_screenshots/BUG-FR01-012-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-013 |
| **Title** | Email Length Validation Bypass – 256-Character Email Accepted (BVA10) |
| **Severity** | Medium |
| **Priority** | High |

#### Description
The system fails to enforce the maximum email length constraint (255 characters). When an email string of 256 characters is submitted via the API, the backend should return HTTP 400 with error `"Email is too long"`. However, the API accepts the request and returns HTTP 200 success.

#### Steps to Reproduce
1. Send `POST` request to `localhost:3000/api/register` with `Content-Type: application/json`
2. Use the following JSON body:
```json
{
  "name": "Nguyen Van BVA10",
  "email": "<254 chars 'a'>@b.com",
  "password": "Password123!",
  "confirmPassword": "Password456!"
}
```
   *(local-part + domain totals 256 characters)*
3. Submit the request

#### Expected Result
HTTP 400: `{"error": "Email is too long"}`

#### Actual Result
HTTP 200: `{"message": "User registered successfully", "id": 20}` (BUG – validation bypassed)

#### Attachments
  ![Email Too Long Accepted](bug_screenshots/BUG-FR01-013.png)

  ![BUG-FR01-013 Issue](github_issue_screenshots/BUG-FR01-013-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-014 |
| **Title** | Insufficient Password Length Validation Bypass – 7-Character Password Accepted (BVA11) |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to enforce the minimum password length requirement (8 characters). When a 7-character password (`"Passw1@"`) is submitted via the API, the backend should return HTTP 400 rejecting the password. However, the API accepts the request and returns HTTP 200 success, allowing registration with a password below the minimum length.

#### Steps to Reproduce
1. Send `POST` request to `localhost:3000/api/register` with `Content-Type: application/json`
2. Use the following JSON body:
```json
{
  "name": "Nguyen Van BVA11",
  "email": "bva11@eshop.com",
  "password": "Passw1@",
  "confirmPassword": "Passw1@"
}
```
3. Submit the request

#### Expected Result
HTTP 400: `{"error": "Password does not meet requirements"}` (password must be at least 8 characters)

#### Actual Result
HTTP 200: `{"message": "User registered successfully", "id": 21}` (BUG – validation bypassed)

#### Attachments
  ![Short Password Accepted](bug_screenshots/BUG-FR01-014.png)

  ![BUG-FR01-014 Issue](github_issue_screenshots/BUG-FR01-014-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-015 |
| **Title** | Weak Password Validation Bypass – Invalid Special Character Accepted (BVA19) |
| **Severity** | High |
| **Priority** | High |

#### Description
The system does not properly restrict special characters to the allowed set (`@`, `$`, `!`, `%`, `*`, `?`, `&`). Password `"Password123#"` uses `#`, which is **not** in the permitted special-character list, yet the API accepts it and returns HTTP 200 success.

#### Steps to Reproduce
1. Send `POST` request to `localhost:3000/api/register` with `Content-Type: application/json`
2. Use the following JSON body:
```json
{
  "name": "Nguyen Van BVA19",
  "email": "bva19@eshop.com",
  "password": "Password123#",
  "confirmPassword": "Password123#"
}
```
3. Submit the request

#### Expected Result
HTTP 400: `"Password does not meet requirements"` (invalid special character)

#### Actual Result
HTTP 200: `{"message": "User registered successfully", "id": 22}` (BUG – validation bypassed)

#### Attachments
  ![Invalid Special Char Accepted](bug_screenshots/BUG-FR01-015.png)

  ![BUG-FR01-015 Issue](github_issue_screenshots/BUG-FR01-015-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR01-016 |
| **Title** | Password Length Validation Bypass – 129-Character Password Accepted (BVA17) |
| **Severity** | Medium |
| **Priority** | High |

#### Description
The system fails to enforce the maximum password length constraint (128 characters). When a 129-character password that otherwise meets complexity rules is submitted via the API, the backend should return HTTP 400 with error indicating the password is too long. However, the API accepts the request and returns HTTP 200 success.

#### Steps to Reproduce
1. Send `POST` request to `localhost:3000/api/register` with `Content-Type: application/json`
2. Use the following JSON body:
```json
{
  "name": "Nguyen Van BVA17",
  "email": "bva17@eshop.com",
  "password": "Aa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcDd3%Ee4?&",
  "confirmPassword": "Aa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcAa1@Bb2$CcDd3%Ee4?&"
}
```
   *(password length = 129 characters)*
3. Submit the request

#### Expected Result
HTTP 400: `{"error": "Password is too long"}`

#### Actual Result
HTTP 200: `{"message": "User registered successfully", "id": 23}` (BUG – validation bypassed)

#### Attachments
  ![Password Too Long Accepted](bug_screenshots/BUG-FR01-016.png)

  ![BUG-FR01-016 Issue](github_issue_screenshots/BUG-FR01-016-ISSUE.png)

## Pool B  Shopping Cart and Checkout

### FR-08: Checkout

### Bug reporting

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-001 |
| **Title** | Total Amount Manually Editable – Client-Side Price Manipulation Vulnerability |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
The checkout feature specification states that total_amount must be automatically calculated and NO manual editing allowed. However, users can directly modify total_amount on frontend, enabling price manipulation. Backend accepts any value without recalculation or validation.

#### Steps to Reproduce
1. Add products to cart (e.g., 2 items costing 500,000 VND each = 1,000,000 VND total).
2. Navigate to checkout page.
3. Using browser Developer Tools (F12), inspect form or API request.
4. Modify total_amount to lower amount (e.g., 100,000 VND).
5. Submit checkout form.

#### Expected Result
- Frontend: Total amount should be read-only and not editable. UI prevents or hides input fields.
- Backend: Should recalculate total from cart, compare with submitted amount, reject if mismatch (HTTP 400).

#### Actual Result
- Frontend: Users can edit total_amount field directly.
- Backend: Accepts manipulated total_amount without verification.
- Security Impact: Users pay less than actual cart value, causing financial loss.

#### Attachments
  ![Total Amount Editable](bug_screenshots/BUG-FR08-001.png)

  ![BUG-FR08-001 Issue](github_issue_screenshots/BUG-FR08-001-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-002 |
| **Title** | Backend Does Not Recalculate Total Amount – Direct Client-Sent Value Accepted |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
Backend endpoint (POST /api/checkout) fails to recalculate total from cart items. Directly accepts total_amount from client without server-side validation. This violates business rule: server must always calculate independently to prevent fraud.

#### Steps to Reproduce
1. Log in with valid account.
2. Add to cart: iPhone 15 (31,000,000 VND) + AirPods Pro (8,000,000 VND) = 39,000,000 VND total.
3. Send POST /api/checkout with total_amount: 100,000,000.
4. Backend processes and returns HTTP 200 success with new order.

#### Expected Result
- Backend: Fetch cart items, calculate actual total, compare with submitted amount.
- If mismatch: Reject HTTP 400: {"error": "total_amount does not match cart items"}
- If match: Proceed with checkout.

#### Actual Result
- Backend trusts client-provided total_amount completely without recalculation.
- Order created with fraudulent amount: HTTP 200, total_amount = 100,000,000 (instead of 39,000,000).
- Financial Impact: Business can lose money per fraudulent transaction.

#### Attachments
  ![Backend Accepts Client Amount](bug_screenshots/BUG-FR08-002.png)

  ![BUG-FR08-002 Issue](github_issue_screenshots/BUG-FR08-002-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-003 |
| **Title** | Shopping Cart Not Cleared After Successful Checkout |
| **Severity** | High |
| **Priority** | High |

#### Description
Per FR-08 UI Requirement #5, after successful checkout cart must be cleared and users see empty cart on next visit. System does not delete or clear cart items after payment completion. Old items persist in system, allowing users to checkout multiple times with same items without re-adding until refreshing the web app.

#### Steps to Reproduce
1. Log in to system.
2. Add products to cart: 3 iPhone 15 devices (total: 93,000,000 VND).
3. Proceed to checkout with valid address and amount.
4. Complete payment successfully (HTTP 200 response with orderId).
5. Navigate back to shopping cart page or refresh.
6. Verify cart contents.

#### Expected Result
- After successful checkout: Backend delete all items in cart
- Frontend displays: "Your cart is empty" message.
- User must manually re-add items before next checkout.
- Second checkout attempt should fail with error indicating empty cart.

#### Actual Result
- Cart items persist after successful payment.
- User navigates back to cart: All previous items (3 iPhones) still visible.
- User can checkout again: Same items can be checked out second time without re-adding.
- Impact: Duplicate orders from single purchase action, inventory discrepancies, unintended billing issues.

#### Attachments
  ![Cart Not Cleared](bug_screenshots/BUG-FR08-003.png)

  ![BUG-FR08-003 Issue](github_issue_screenshots/BUG-FR08-003-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-004 |
| **Title** | Empty Shipping Address Validation Bypass |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to validate the `shipping_address` field requirement. When an empty string (`""`) is submitted, the backend should return HTTP 400 with error `"shipping_address is required"`. However, the system accepts the request and returns HTTP 200 success, allowing checkout with no delivery address.

#### Steps to Reproduce
1. Log in with valid JWT token.
2. Send `POST /api/checkout` with empty shipping_address:
```json
{
  "shipping_address": "",
  "total_amount": 500000
}
```
3. Submit the request.

#### Expected Result
HTTP 400: `{"error": "shipping_address is required"}`

#### Actual Result
HTTP 200: `{"message": "Checkout successful", "orderId": <id>}` (BUG – empty address accepted)

#### Attachments
  ![Empty Address Accepted](bug_screenshots/BUG-FR08-004.png)

  ![BUG-FR08-004 Issue](github_issue_screenshots/BUG-FR08-004-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-005 |
| **Title** | Null Shipping Address Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to validate when `shipping_address` is `null`. The backend should return HTTP 400 with error `"shipping_address is required"`. Instead, it accepts `null` and returns HTTP 200 success, creating orders with no delivery destination.

#### Steps to Reproduce
1. Log in with valid JWT token.
2. Send `POST /api/checkout` with null shipping_address:
```json
{
  "shipping_address": null,
  "total_amount": 500000
}
```
3. Submit the request.

#### Expected Result
HTTP 400: `{"error": "shipping_address is required"}`

#### Actual Result
HTTP 200: `{"message": "Checkout successful", "orderId": <id>}` (BUG – null accepted)

#### Attachments
  ![Null Address Accepted](bug_screenshots/BUG-FR08-005.png)

  ![BUG-FR08-005 Issue](github_issue_screenshots/BUG-FR08-005-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-006 |
| **Title** | Whitespace-Only Shipping Address Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system does not properly validate the `shipping_address` field. When a string containing only whitespace (`"   "`) is submitted, the backend should treat it as empty and reject with HTTP 400. However, the system accepts it and returns HTTP 200 success.

#### Steps to Reproduce
1. Log in with valid JWT token.
2. Send `POST /api/checkout` with whitespace-only shipping_address:
```json
{
  "shipping_address": "   ",
  "total_amount": 500000
}
```
3. Submit the request.

#### Expected Result
HTTP 400: `{"error": "shipping_address is required"}`

#### Actual Result
HTTP 200: `{"message": "Checkout successful", "orderId": <id>}` (BUG – whitespace accepted)

#### Attachments
  ![Whitespace Address Accepted](bug_screenshots/BUG-FR08-006.png)

  ![BUG-FR08-006 Issue](github_issue_screenshots/BUG-FR08-006-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-007 |
| **Title** | Total Amount Zero Accepted – Missing Positive Amount Validation |
| **Severity** | High |
| **Priority** | High |

#### Description
The specification requires `total_amount` to be positive (1 ≤ total_amount ≤ 100,000,000). However, when `total_amount = 0` is submitted, the backend should return HTTP 400 with error `"total_amount must be positive"`. Instead, it accepts 0 and returns HTTP 200 success, creating free orders.

#### Steps to Reproduce
1. Log in with valid JWT token.
2. Send `POST /api/checkout` with total_amount = 0:
```json
{
  "shipping_address": "123 Nguyen Hue, HCM",
  "total_amount": 0
}
```
3. Submit the request.

#### Expected Result
HTTP 400: `{"error": "total_amount must be positive"}`

#### Actual Result
HTTP 200: `{"message": "Checkout successful", "orderId": <id>}` (BUG – zero accepted)

#### Attachments
  ![Zero Amount Accepted](bug_screenshots/BUG-FR08-007.png)

  ![BUG-FR08-007 Issue](github_issue_screenshots/BUG-FR08-007-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-008 |
| **Title** | Negative Total Amount Accepted |
| **Severity** | High |
| **Priority** | High |

#### Description
The system does not validate that `total_amount` must be positive. When a negative value (`-50000`) is submitted, the backend should return HTTP 400 with error `"total_amount must be positive"`. Instead, it accepts the negative amount and returns HTTP 200 success, creating orders with negative prices.

#### Steps to Reproduce
1. Log in with valid JWT token.
2. Send `POST /api/checkout` with negative total_amount:
```json
{
  "shipping_address": "123 Nguyen Hue, HCM",
  "total_amount": -50000
}
```
3. Submit the request.

#### Expected Result
HTTP 400: `{"error": "total_amount must be positive"}`

#### Actual Result
HTTP 200: `{"message": "Checkout successful", "orderId": <id>}` (BUG – negative amount accepted)

#### Attachments
  ![Negative Amount Accepted](bug_screenshots/BUG-FR08-008.png)

  ![BUG-FR08-008 Issue](github_issue_screenshots/BUG-FR08-008-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-009 |
| **Title** | Total Amount Exceeds Maximum Limit – 100,000,001 Accepted (BVA7) |
| **Severity** | Medium |
| **Priority** | High |

#### Description
The specification defines maximum `total_amount = 100,000,000`. When a value exceeding this limit (`100,000,001`) is submitted, the backend should return HTTP 400 with error `"total_amount exceeds maximum limit"`. Instead, it accepts the request and returns HTTP 200 success.

#### Steps to Reproduce
1. Log in with valid JWT token.
2. Send `POST /api/checkout` with total_amount exceeding maximum:
```json
{
  "shipping_address": "123 Nguyen Hue, HCM",
  "total_amount": 100000001
}
```
3. Submit the request.

#### Expected Result
HTTP 400: `{"error": "total_amount exceeds maximum limit"}`

#### Actual Result
HTTP 200: `{"message": "Checkout successful", "orderId": <id>}` (BUG – amount exceeding max accepted)

#### Attachments
  ![Amount Exceeds Max Accepted](bug_screenshots/BUG-FR08-009.png)

  ![BUG-FR08-009 Issue](github_issue_screenshots/BUG-FR08-009-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-010 |
| **Title** | Non-Numeric Total Amount Accepted – Type Validation Missing |
| **Severity** | High |
| **Priority** | High |

#### Description
The system fails to validate `total_amount` data type. When a non-numeric string (`"not_a_number"`) is submitted instead of a number, the backend should return HTTP 400 with type validation error. Instead, it accepts the invalid input and returns HTTP 200 success.

#### Steps to Reproduce
1. Log in with valid JWT token.
2. Send `POST /api/checkout` with string total_amount:
```json
{
  "shipping_address": "123 Nguyen Hue, HCM",
  "total_amount": "not_a_number"
}
```
3. Submit the request.

#### Expected Result
HTTP 400: `{"error": "total_amount must be a number"}` or similar validation error

#### Actual Result
HTTP 200: `{"message": "Checkout successful", "orderId": <id>}` (BUG – non-numeric value accepted)

#### Attachments
  ![Non-Numeric Amount Accepted](bug_screenshots/BUG-FR08-010.png)

  ![BUG-FR08-010 Issue](github_issue_screenshots/BUG-FR08-010-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR08-011 |
| **Title** | Shipping Address Length Validation Bypass – 501-Character Address Accepted (BVA10) |
| **Severity** | Medium |
| **Priority** | High |

#### Description
The specification defines maximum `shipping_address` length = 500 characters. When a string exceeding this limit (501 characters) is submitted, the backend should return HTTP 400 with error `"shipping_address is too long"`. Instead, it accepts the request and returns HTTP 200 success.

#### Steps to Reproduce
1. Log in with valid JWT token.
2. Send `POST /api/checkout` with shipping_address exceeding max length:
```json
{
  "shipping_address": "<501 characters string>",
  "total_amount": 500000
}
```
   *(Use 501 'X' characters for shipping_address)*
3. Submit the request.

#### Expected Result
HTTP 400: `{"error": "shipping_address is too long"}`

#### Actual Result
HTTP 200: `{"message": "Checkout successful", "orderId": <id>}` (BUG – address exceeding max length accepted)

#### Attachments
  ![Address Too Long Accepted](bug_screenshots/BUG-FR08-011.png)

  ![BUG-FR08-011 Issue](github_issue_screenshots/BUG-FR08-011-ISSUE.png)

---

## Pool C  Web Admin

### FR-15: Product management CRUD

### Bug reporting

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-001 |
| **Title** | Authentication Bypass – `POST /api/products` Accepted Without Authorization Token |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
`POST /api/products` accepts requests with **no Authorization header** and successfully creates a new product. Per FR-15, create/update/delete operations must require a valid JWT with `role = 'admin'`. The backend performs zero authentication validation.

#### Steps to Reproduce
1. Open Postman, send `POST localhost:3000/api/products`.
2. Set Authorization → **No Auth**.
3. Body: `{ "name": "Test Product", "price": 100000, "category_id": 1 }`
4. Click **Send**.

#### Expected Result
HTTP 401: `{"error": "Unauthorized"}`

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 6}` — product created without any auth.

#### Attachments
![No Auth Product Create Accepted](bug_screenshots/BUG-FR15-001.png)

![BUG-FR15-001 Issue](github_issue_screenshots/BUG-FR15-001-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-002 |
| **Title** | Update Isolation Violation – `PUT /api/products/:id` Overwrites ALL Products Instead of Only Target |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
Per FR-15 Business Rule D1, `PUT /api/products/:id` must change **only** the target product. However, updating product ID 1 caused every product in the system to be renamed to `"iPhone 15 Updated"`, destroying the entire product catalog.

#### Steps to Reproduce
1. Log in as admin → EShop Admin → Sản phẩm.
2. Click **Sửa** on product ID 1 (iPhone 15 Pro Max).
3. Change name to `"iPhone 15 Updated"` and click **Lưu sản phẩm**.
4. Observe the full product list.

#### Expected Result
Only product ID 1 renamed; all other products unchanged.

#### Actual Result
ALL products in the system renamed to `"iPhone 15 Updated"` — complete data corruption.

#### Attachments
![All Products Renamed – Isolation Bug](bug_screenshots/BUG-FR15-002.png)

![BUG-FR15-002 Issue](github_issue_screenshots/BUG-FR15-002-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-003 |
| **Title** | Non-Numeric Product ID Accepted – `GET /api/products/abc` Returns HTTP 200 with Empty Object |
| **Severity** | Medium |
| **Priority** | Medium |

#### Description
Non-numeric string `"abc"` as `:id` path parameter on `GET /api/products/:id` returns HTTP 200 with empty object `{}` instead of an appropriate 4xx error response.

#### Steps to Reproduce
1. Send `GET localhost:3000/api/products/abc`.
2. Observe the response.

#### Expected Result
HTTP 400: `{"error": "Invalid product id"}` or HTTP 404.

#### Actual Result
HTTP 200: `{}` — invalid ID silently accepted.

#### Attachments
![Non-Numeric ID Returns 200 Empty Object](bug_screenshots/BUG-FR15-003.png)

![BUG-FR15-003 Issue](github_issue_screenshots/BUG-FR15-003-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-004 |
| **Title** | Malformed JWT Token Accepted on Create – Single-Character Token `"b"` Bypasses Auth (TC9) |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
`POST /api/products` accepts a completely malformed JWT token (single character `"b"`) and successfully creates a product. The backend does not validate the JWT structure, signature, or claims.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products`.
2. Set Authorization → Bearer Token, value: `b`.
3. Body: `{ "name": "Test", "price": 100000, "category_id": 1 }`
4. Click **Send**.

#### Expected Result
HTTP 401/403 — invalid/malformed JWT rejected.

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 7}` — malformed JWT accepted.

#### Attachments
![Malformed JWT Accepted on Create](bug_screenshots/BUG-FR15-004.png)

![BUG-FR15-004 Issue](github_issue_screenshots/BUG-FR15-004-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-005 |
| **Title** | Valid Non-Admin JWT Accepted on Create – Role-Based Access Control Missing (TC10) |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
`POST /api/products` accepts any structurally valid JWT regardless of user role. A regular user JWT (non-admin) should be rejected with HTTP 403, but the backend creates the product.

#### Steps to Reproduce
1. Obtain valid JWT for a non-admin user (login as regular user).
2. Send `POST localhost:3000/api/products` with `Authorization: Bearer <user_jwt>`.
3. Body: `{ "name": "Test", "price": 100000, "category_id": 1 }`

#### Expected Result
HTTP 403: `{"error": "Forbidden"}` — non-admin role rejected.

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 8}` — no role check performed.

#### Attachments
![User JWT Accepted on Create – No Role Check](bug_screenshots/BUG-FR15-005.png)

![BUG-FR15-005 Issue](github_issue_screenshots/BUG-FR15-005-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-006 |
| **Title** | Empty Product Name Accepted on Create – `name: ""` Validation Bypass (TC12, BVA1) |
| **Severity** | High |
| **Priority** | High |

#### Description
`POST /api/products` accepts an empty string for the required `name` field, creating a product with no name. Per FR-15, `name` must be non-empty.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body: `{ "name": "", "price": 100000, "category_id": 1 }`

#### Expected Result
HTTP 400: Name validation error.

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 9}` — empty name accepted.

#### Attachments
![Empty Name Accepted on Create](bug_screenshots/BUG-FR15-006.png)

![BUG-FR15-006 Issue](github_issue_screenshots/BUG-FR15-006-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-007 |
| **Title** | Product Name Exceeding 255 Characters Accepted on Create – Max Length Bypass (TC13) |
| **Severity** | Medium |
| **Priority** | High |

#### Description
A name of 256 characters (UB+1) submitted to `POST /api/products` is accepted without error, violating the 255-character limit.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body: `{ "name": "<256 'X' characters>", "price": 100000, "category_id": 1 }`

#### Expected Result
HTTP 400: Name too long (max 255 characters).

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 10}` — 256-char name accepted.

#### Attachments
![256-char Name Accepted on Create](bug_screenshots/BUG-FR15-007.png)

![BUG-FR15-007 Issue](github_issue_screenshots/BUG-FR15-007-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-008 |
| **Title** | Zero Price Accepted on Product Create – Minimum Price Validation Bypass (TC14, BVA8) |
| **Severity** | High |
| **Priority** | High |

#### Description
`price = 0` (LB−1) submitted to `POST /api/products` is accepted, violating the constraint `1 ≤ price ≤ 100,000,000`.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body: `{ "name": "Samsung S24", "price": 0, "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price must be at least 1"}`

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 11}` — price = 0 accepted.

#### Attachments
![Zero Price Accepted on Create](bug_screenshots/BUG-FR15-008.png)

![BUG-FR15-008 Issue](github_issue_screenshots/BUG-FR15-008-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-009 |
| **Title** | Negative Price Accepted on Product Create – Price Constraint Bypass (TC15) |
| **Severity** | High |
| **Priority** | High |

#### Description
`price = -100` submitted to `POST /api/products` violates `1 ≤ price` but is accepted, creating a product with an impossible price.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body: `{ "name": "Prod", "price": -100, "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price must be positive"}`

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 12}` — negative price accepted.

#### Attachments
![Negative Price Accepted on Create](bug_screenshots/BUG-FR15-009.png)

![BUG-FR15-009 Issue](github_issue_screenshots/BUG-FR15-009-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-010 |
| **Title** | Missing `price` Field Accepted on Product Create – Required Field Bypass (TC16) |
| **Severity** | High |
| **Priority** | High |

#### Description
The required `price` field can be omitted entirely from `POST /api/products` without triggering validation. The backend creates a product with no price.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body (price omitted): `{ "name": "Prod", "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price is required"}`

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 13}` — missing price accepted.

#### Attachments
![Missing Price Field Accepted on Create](bug_screenshots/BUG-FR15-010.png)

![BUG-FR15-010 Issue](github_issue_screenshots/BUG-FR15-010-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-011 |
| **Title** | Non-Numeric Price String Accepted on Create – Type Validation Bypass (TC17) |
| **Severity** | High |
| **Priority** | High |

#### Description
`price = "abc"` (a non-numeric string) is accepted as valid by `POST /api/products`, bypassing type validation entirely.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body: `{ "name": "Prod", "price": "abc", "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price must be a number"}`

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 14}` — non-numeric price accepted.

#### Attachments
![Non-Numeric Price Accepted on Create](bug_screenshots/BUG-FR15-011.png)

![BUG-FR15-011 Issue](github_issue_screenshots/BUG-FR15-011-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-012 |
| **Title** | Missing `category_id` Field Accepted on Create – Required Field Bypass (TC18) |
| **Severity** | High |
| **Priority** | High |

#### Description
The required `category_id` field can be omitted from `POST /api/products` without triggering any validation error, creating a product with no category.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body (category_id omitted): `{ "name": "Prod", "price": 100000 }`

#### Expected Result
HTTP 400: `{"error": "category_id is required"}`

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 15}` — missing category_id accepted.

#### Attachments
![Missing category_id Accepted on Create](bug_screenshots/BUG-FR15-012.png)

![BUG-FR15-012 Issue](github_issue_screenshots/BUG-FR15-012-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-013 |
| **Title** | Non-Existent `category_id = 999` Accepted on Create – Foreign Key Bypass (TC19) |
| **Severity** | High |
| **Priority** | High |

#### Description
`category_id = 999` (a non-existent category) submitted to `POST /api/products` is accepted, creating a product linked to a non-existent category. The backend performs no referential integrity check.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body: `{ "name": "Prod", "price": 100000, "category_id": 999 }`

#### Expected Result
HTTP 400: `{"error": "category_id does not exist"}`

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 16}` — invalid category_id accepted.

#### Attachments
![Invalid category_id Accepted on Create](bug_screenshots/BUG-FR15-013.png)

![BUG-FR15-013 Issue](github_issue_screenshots/BUG-FR15-013-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-014 |
| **Title** | Empty Product Name Accepted on Update – `PUT` Name Validation Bypass (TC20, BVA15) |
| **Severity** | High |
| **Priority** | High |

#### Description
`PUT /api/products/:id` accepts `name = ""`, allowing a product to be updated with an empty name, violating the non-empty name constraint.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body: `{ "name": "", "price": 28000000, "category_id": 1 }`

#### Expected Result
HTTP 400: Name validation error.

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — empty name accepted on update.

#### Attachments
![Empty Name Accepted on Update](bug_screenshots/BUG-FR15-014.png)

![BUG-FR15-014 Issue](github_issue_screenshots/BUG-FR15-014-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-015 |
| **Title** | Product Name Exceeding 255 Characters Accepted on Update – Max Length Bypass (TC21, BVA17) |
| **Severity** | Medium |
| **Priority** | High |

#### Description
A name of 256 characters (UB+1) submitted to `PUT /api/products/:id` is accepted without error, violating the 255-character max-length constraint on update.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body: `{ "name": "<256 'X' characters>", "price": 28000000, "category_id": 1 }`

#### Expected Result
HTTP 400: Name too long.

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — 256-char name accepted on update.

#### Attachments
![256-char Name Accepted on Update](bug_screenshots/BUG-FR15-015.png)

![BUG-FR15-015 Issue](github_issue_screenshots/BUG-FR15-015-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-016 |
| **Title** | Zero Price Accepted on Product Update – Minimum Price Validation Bypass (TC22, BVA18) |
| **Severity** | High |
| **Priority** | High |

#### Description
`price = 0` (LB−1) submitted to `PUT /api/products/:id` is accepted, violating the `1 ≤ price` constraint on update.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body: `{ "name": "Samsung S24", "price": 0, "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price must be at least 1"}`

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — price = 0 accepted on update.

#### Attachments
![Zero Price Accepted on Update](bug_screenshots/BUG-FR15-016.png)

![BUG-FR15-016 Issue](github_issue_screenshots/BUG-FR15-016-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-017 |
| **Title** | Negative Price Accepted on Product Update – Price Constraint Bypass (TC23) |
| **Severity** | High |
| **Priority** | High |

#### Description
`price = -1` submitted to `PUT /api/products/:id` violates `1 ≤ price` but is accepted on update.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body: `{ "name": "Samsung S24", "price": -1, "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price must be positive"}`

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — negative price accepted on update.

#### Attachments
![Negative Price Accepted on Update](bug_screenshots/BUG-FR15-017.png)

![BUG-FR15-017 Issue](github_issue_screenshots/BUG-FR15-017-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-018 |
| **Title** | Missing `price` Field Accepted on Product Update – Required Field Bypass (TC24) |
| **Severity** | High |
| **Priority** | High |

#### Description
The required `price` field can be omitted from `PUT /api/products/:id` without triggering a validation error.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body (price omitted): `{ "name": "Samsung S24", "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price is required"}`

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — missing price accepted on update.

#### Attachments
![Missing Price Accepted on Update](bug_screenshots/BUG-FR15-018.png)

![BUG-FR15-018 Issue](github_issue_screenshots/BUG-FR15-018-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-019 |
| **Title** | Non-Numeric Price String `"free"` Accepted on Update – Type Validation Bypass (TC25) |
| **Severity** | High |
| **Priority** | High |

#### Description
`price = "free"` (a non-numeric string) is accepted by `PUT /api/products/:id`, bypassing type validation on update.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body: `{ "name": "Samsung S24", "price": "free", "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price must be a number"}`

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — non-numeric price accepted on update.

#### Attachments
![Non-Numeric Price String "free" Accepted on Update](bug_screenshots/BUG-FR15-019.png)

![BUG-FR15-019 Issue](github_issue_screenshots/BUG-FR15-019-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-020 |
| **Title** | Missing `category_id` Field Accepted on Update – Required Field Bypass (TC26) |
| **Severity** | High |
| **Priority** | High |

#### Description
The required `category_id` field can be omitted from `PUT /api/products/:id` without triggering any validation error.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body (category_id omitted): `{ "name": "Samsung S24", "price": 28000000 }`

#### Expected Result
HTTP 400: `{"error": "category_id is required"}`

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — missing category_id accepted on update.

#### Attachments
![Missing category_id Accepted on Update](bug_screenshots/BUG-FR15-020.png)

![BUG-FR15-020 Issue](github_issue_screenshots/BUG-FR15-020-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-021 |
| **Title** | Non-Existent `category_id = 999` Accepted on Update – Foreign Key Bypass (TC27) |
| **Severity** | High |
| **Priority** | High |

#### Description
`category_id = 999` (non-existent) submitted to `PUT /api/products/:id` is accepted, updating a product to reference a non-existent category.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body: `{ "name": "Samsung S24", "price": 28000000, "category_id": 999 }`

#### Expected Result
HTTP 400: `{"error": "category_id does not exist"}`

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — invalid category_id accepted on update.

#### Attachments
![Invalid category_id Accepted on Update](bug_screenshots/BUG-FR15-021.png)

![BUG-FR15-021 Issue](github_issue_screenshots/BUG-FR15-021-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-022 |
| **Title** | Authentication Bypass on Update – `PUT /api/products/:id` Accepted Without Token (TC28) |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
`PUT /api/products/:id` accepts requests with **no Authorization token** and successfully updates products. The backend performs zero authentication validation on the update endpoint.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2`.
2. Set Authorization → Bearer Token with **empty** token value.
3. Body: `{ "name": "Samsung S24", "price": 28000000, "category_id": 1 }`

#### Expected Result
HTTP 401: `{"error": "Unauthorized"}`

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — no auth required on PUT.

#### Attachments
![No Auth Accepted on Product Update](bug_screenshots/BUG-FR15-022.png)

![BUG-FR15-022 Issue](github_issue_screenshots/BUG-FR15-022-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-023 |
| **Title** | Phantom Delete – `DELETE /api/products/999` Returns Success for Non-Existent Product (TC33) |
| **Severity** | Medium |
| **Priority** | Medium |

#### Description
`DELETE /api/products/999` for a non-existent product returns HTTP 200 `{"message": "Product deleted"}` instead of HTTP 404. This masks errors and gives false confidence that a deletion occurred.

#### Steps to Reproduce
1. Send `DELETE localhost:3000/api/products/999` with valid admin token.
2. Observe the response.

#### Expected Result
HTTP 404: `{"error": "Product not found"}`

#### Actual Result
HTTP 200: `{"message": "Product deleted"}` — phantom delete succeeds.

#### Attachments
![Phantom Delete Success for Non-Existent ID](bug_screenshots/BUG-FR15-023.png)

![BUG-FR15-023 Issue](github_issue_screenshots/BUG-FR15-023-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-024 |
| **Title** | Non-Numeric ID Accepted on Delete – `DELETE /api/products/abc` Returns Success (TC34) |
| **Severity** | Medium |
| **Priority** | Medium |

#### Description
`DELETE /api/products/abc` with a non-numeric path parameter returns HTTP 200 `{"message": "Product deleted"}` instead of a 400 Bad Request error.

#### Steps to Reproduce
1. Send `DELETE localhost:3000/api/products/abc` with valid admin token.
2. Observe the response.

#### Expected Result
HTTP 400: `{"error": "Invalid product id"}`

#### Actual Result
HTTP 200: `{"message": "Product deleted"}` — non-numeric id silently accepted, phantom success.

#### Attachments
![Non-Numeric ID Accepted on Delete](bug_screenshots/BUG-FR15-024.png)

![BUG-FR15-024 Issue](github_issue_screenshots/BUG-FR15-024-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-025 |
| **Title** | Price Exceeding Maximum Accepted on Create – Upper Bound Bypass (TC35, BVA14) |
| **Severity** | High |
| **Priority** | High |

#### Description
`price = 100,000,001` (UB+1) submitted to `POST /api/products` is accepted, violating the constraint `price ≤ 100,000,000`.

#### Steps to Reproduce
1. Send `POST localhost:3000/api/products` with admin token.
2. Body: `{ "name": "Prod", "price": 100000001, "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price exceeds maximum limit (100,000,000)"}`

#### Actual Result
HTTP 200: `{"message": "Product created", "id": 7}` — price exceeding max accepted on create.

#### Attachments
![Price Exceeds Max Accepted on Create](bug_screenshots/BUG-FR15-025.png)

![BUG-FR15-025 Issue](github_issue_screenshots/BUG-FR15-025-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR15-026 |
| **Title** | Price Exceeding Maximum Accepted on Update – Upper Bound Bypass (TC36, BVA21) |
| **Severity** | High |
| **Priority** | High |

#### Description
`price = 100,000,001` (UB+1) submitted to `PUT /api/products/:id` is accepted, violating `price ≤ 100,000,000` on update.

#### Steps to Reproduce
1. Send `PUT localhost:3000/api/products/2` with admin token.
2. Body: `{ "name": "Samsung S24", "price": 100000001, "category_id": 1 }`

#### Expected Result
HTTP 400: `{"error": "price exceeds maximum limit (100,000,000)"}`

#### Actual Result
HTTP 200: `{"message": "Product updated"}` — price exceeding max accepted on update.

#### Attachments
![Price Exceeds Max Accepted on Update](bug_screenshots/BUG-FR15-026.png)

![BUG-FR15-026 Issue](github_issue_screenshots/BUG-FR15-026-ISSUE.png)

---

## Pool D  Mobile App

### FR-20: Product listing and search (Mobile)

### Bug reporting

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-001 |
| **Title** | Mobile Product Listing Displayed as Single-Column List Instead of Required Grid Layout |
| **Severity** | Medium |
| **Priority** | High |

#### Description
Per FR-20 UI Requirements, products must be displayed in a **grid layout**. On the EShop Mobile app, the product listing page renders all products in a **single-column vertical list**, one card per full-width row — violating the grid layout requirement.

#### Steps to Reproduce
1. Open the EShop Mobile app.
2. Navigate to the **Danh sách sản phẩm** (Product List) home screen.
3. Observe the product card layout.

#### Expected Result
Products displayed in a **grid layout** (≥ 2 columns) as specified in FR-20 UI Requirements.

#### Actual Result
Products displayed as a **single-column list** — one product card per row. Grid layout requirement unmet on mobile.

#### Attachments
![Mobile Single-Column List Layout](bug_screenshots/BUG-FR20-001.png)

![BUG-FR20-001 Issue](github_issue_screenshots/BUG-FR20-001-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-002 |
| **Title** | Missing Empty State Message When Search Returns No Results on Mobile |
| **Severity** | Low |
| **Priority** | Medium |

#### Description
When a search keyword returns no products (e.g., `"Lol"`), the mobile app shows only the text `"Kết quả tìm kiếm cho: Lol"` followed by a blank empty area — no empty state message is displayed to inform the user.

#### Steps to Reproduce
1. Open the EShop Mobile app.
2. In the search box, type `"Lol"` (keyword matching no products).
3. Tap **Tìm**.
4. Observe the result area.

#### Expected Result
An empty state message (e.g., `"Không tìm thấy sản phẩm phù hợp"`) is displayed in the product list area.

#### Actual Result
Product list area is completely blank — no empty state guidance shown to the user.

#### Attachments
![Missing Empty State on Mobile Search](bug_screenshots/BUG-FR20-002.png)

![BUG-FR20-002 Issue](github_issue_screenshots/BUG-FR20-002-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-003 |
| **Title** | No Loading Indicator During Product Fetch on Slow Network |
| **Severity** | Medium |
| **Priority** | Medium |

#### Description
Per FR-20 UI Requirements, a **loading indicator** must be displayed while products are being fetched. When the network is throttled to **Slow 4G**, the page renders a **completely blank white screen** for ~3 seconds — no spinner, skeleton, or progress indicator is shown.

#### Steps to Reproduce
1. Open the EShop web app in Chrome DevTools.
2. Set Network throttling to **Slow 4G** and disable cache.
3. Navigate to the home/product listing page.
4. Observe the UI during the loading period.

#### Expected Result
A loading indicator (spinner, skeleton cards, or progress bar) is displayed while the API request is in-flight.

#### Actual Result
**Blank white screen** for ~3 seconds until products load. No loading state rendered during this period.

#### Attachments
![Blank Screen During Loading – No Loading Indicator](bug_screenshots/BUG-FR20-003.png)

![BUG-FR20-003 Issue](github_issue_screenshots/BUG-FR20-003-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-004 |
| **Title** | SQL Injection via Search Triggers Raw SQLITE_ERROR Exposed to User on Mobile (TC5) |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
When `<script>alert('XSS')</script>` is entered as a search keyword on mobile, the backend processes it as raw SQL and returns a **raw database error** (`SQLITE_ERROR: near "XSS": syntax error`) directly in the UI. The search query is not parameterized, exposing database internals to the user — a severe security vulnerability.

#### Steps to Reproduce
1. Open the EShop Mobile app.
2. In the search box, enter: `<script>alert('XSS')</script>`
3. Tap **Tìm**.
4. Observe the result area.

#### Expected Result
- Search uses parameterized queries — no SQL injection possible.
- Empty products list or no-match results returned.
- **No database error exposed to the user.**

#### Actual Result
Red error panel displayed:
> `<h1>Database Error</h1><p>SQLITE_ERROR: near "XSS": syntax error</p>`

Database implementation details exposed. SQL injection vulnerability confirmed.

#### Attachments
![SQL Injection via Search – SQLITE_ERROR Exposed on Mobile](bug_screenshots/BUG-FR20-004.png)

![BUG-FR20-004 Issue](github_issue_screenshots/BUG-FR20-004-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-005 |
| **Title** | Search Keyword Exceeding 100 Characters Accepted Without Validation – Max Length Bypass (TC7, BVA6) |
| **Severity** | Low |
| **Priority** | Medium |

#### Description
Per FR-20, the `search` parameter has a maximum length of 100 characters. When a keyword of 101+ characters is sent to `GET /api/products?search=<101+ chars>`, the backend accepts it silently (HTTP 200 `[]`) instead of returning a validation error.

#### Steps to Reproduce
1. Send `GET localhost:3000/api/products?search=<101 'a' characters>` via Postman.
2. Observe the response.

#### Expected Result
HTTP 400: Validation error (search keyword too long, max 100 characters).

#### Actual Result
HTTP 200: `[]` — 101-char search accepted silently, no validation enforced.

#### Attachments
![101-char Search Keyword Accepted – No Validation](bug_screenshots/BUG-FR20-005.png)

![BUG-FR20-005 Issue](github_issue_screenshots/BUG-FR20-005-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-006 |
| **Title** | Stored XSS via Product Name – `<img src=x onerror=alert(1)>` Executes JavaScript on Web (TC9) |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
Product names containing HTML/JavaScript payloads are **not sanitized or escaped** when displayed in the web product listing. A product named `Product <img src=x onerror=alert(1)>` causes the browser to execute `alert(1)` — a confirmed **Stored XSS** vulnerability.

#### Steps to Reproduce
1. Create product via `POST /api/products` with `name: "Product <img src=x onerror=alert(1)>"`.
2. Navigate to the EShop web product listing page.
3. Observe the browser.

#### Expected Result
Product name displayed as **plain escaped text**. No HTML tags rendered, no script executed.

#### Actual Result
Browser alert popup fires with value `"1"` — `onerror` JavaScript executes. **Stored XSS confirmed.**

**Impact:** Persistent malicious script stored in the database; executes for every user who views the product listing page. Risk of session hijacking and credential theft.

#### Attachments
![Stored XSS via Product Name – Alert Fires](bug_screenshots/BUG-FR20-006.png)

![BUG-FR20-006 Issue](github_issue_screenshots/BUG-FR20-006-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-007 |
| **Title** | Critical SQL Injection – UNION SELECT Exposes User Credentials (Passwords) via Product Listing (TC5) |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
The search endpoint is vulnerable to **SQL Injection via UNION SELECT**. Injecting `' UNION SELECT null, password, name, email, null, null FROM users --` extracts user credentials from the `users` table and displays them as product names. User passwords (`Admin123!`, `Test1234!`) appear as product names with `NaN VND` prices.

#### Steps to Reproduce
1. Navigate to the EShop web product listing page.
2. In the search box, enter:
   ```
   ' UNION SELECT null, password, name, email, null, null FROM users --
   ```
3. Click **Tìm**.
4. Observe the product list.

#### Expected Result
- Parameterized queries prevent SQL injection.
- Empty results or normal product results returned.
- **No user data exposed.**

#### Actual Result
Product listing displays user credentials as product names:
- **"Admin123!"** (NaN VND) — admin password
- **"Test1234!"** (NaN VND) — user password

**User credentials exposed. Critical SQL injection and plaintext password storage confirmed.**

**Impact:** Complete database compromise. All user passwords accessible to attacker. Account takeover risk.

#### Attachments
![SQL Injection UNION SELECT – User Passwords Exposed](bug_screenshots/BUG-FR20-007.png)

![BUG-FR20-007 Issue](github_issue_screenshots/BUG-FR20-007-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-008 |
| **Title** | Reflected XSS via Search – `<details open ontoggle=alert('lol')>` Executes JavaScript (TC4) |
| **Severity** | Critical |
| **Priority** | Critical |

#### Description
The web product listing page reflects the search keyword directly into the DOM without HTML escaping. The payload `<details open ontoggle=alert('lol')>` is rendered as an actual HTML `<details>` element, whose `ontoggle` event fires immediately on page load, executing `alert('lol')`. This is a confirmed **Reflected XSS** vulnerability.

#### Steps to Reproduce
1. Navigate to the EShop web product listing page.
2. In the search box, enter:
   ```
   <details open ontoggle=alert('lol')>
   ```
3. Click **Tìm**.
4. Observe if the browser executes the script.

#### Expected Result
Search keyword displayed as plain escaped text. No HTML rendered, no script executed.

#### Actual Result
Browser alert popup fires with message `"lol"` — `ontoggle` JavaScript executes. **Reflected XSS confirmed.**

**Impact:** Crafted malicious URLs can be sent to victims for session hijacking or credential theft. No user interaction beyond clicking a link required.

#### Attachments
![Reflected XSS via Search details ontoggle – Alert Fires](bug_screenshots/BUG-FR20-008.png)

![BUG-FR20-008 Issue](github_issue_screenshots/BUG-FR20-008-ISSUE.png)

---

#### Bug Metadata
| Attribute | Details |
| :--- | :--- |
| **Bug ID** | BUG-FR20-009 |
| **Title** | Product Images Missing `alt` Attribute – Accessibility Violation on Web and Mobile |
| **Severity** | Low |
| **Priority** | Medium |

#### Description
Product images displayed in the product listing are rendered with correct dimensions (`300×300` intrinsic, `281×192` rendered) and proper CSS (`object-cover`, `rounded`), but the `alt` attribute is **absent or empty** on all `<img>` elements. Per WCAG 2.1 Success Criterion 1.1.1 (Non-text Content), all meaningful images must have descriptive alternative text. Missing `alt` attributes prevent screen readers from conveying product information to visually impaired users and also degrade SEO.

#### Steps to Reproduce
1. Open the EShop web product listing page.
2. Open Chrome DevTools → **Elements** tab.
3. Inspect any product `<img>` element (class: `w-full h-48 object-cover mb-4 rounded`).
4. Observe whether the `alt` attribute is present and non-empty.

#### Expected Result
Each product image has a descriptive `alt` attribute, e.g.:
```html
<img src="..." alt="iPhone 15 Pro Max" class="w-full h-48 object-cover mb-4 rounded">
```

#### Actual Result
Product `<img>` elements have no meaningful `alt` attribute:
```html
<img class="w-full h-48 object-cover mb-4 rounded" src="https://placehold.co/300x300/png?text=iPhone+15">
```
`alt` is absent — screen readers cannot describe the image content to users.

#### Attachments
![Product Image Missing alt Attribute – DevTools Inspection](bug_screenshots/BUG-FR20-009.png)

![BUG-FR20-009 Issue](github_issue_screenshots/BUG-FR20-009-ISSUE.png)