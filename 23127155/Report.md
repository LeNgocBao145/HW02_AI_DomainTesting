## System Under Test (SUT)

### Pool A  Authentication, Categories, and Products

### FR-01: Account registration

### Input Variables

| # | Variable | Type | Constraints |
| --- | --- | --- | --- |
| 1 | **name** | String | Required, non-empty, max 255 characters |
| 2 | **email** | String | Required, valid format (`user@domain.com`), must be unique in system, max 255 characters |
| 3 | **password** | String | Required, min 8 chars, max 128 chars, ≥1 uppercase, ≥1 lowercase, ≥1 digit, ≥1 special char (`@`, `$`, `!`, `%`, `*`, `?`, `&`) |
| 4 | **confirmPassword** | String | Required, must exactly match `password` field |

### Output Variables

| # | Variable | Type | Value | Status |
| --- | --- | --- | --- | --- |
| 1 | **response** | JSON | `{"message": "User registered successfully", "id": <number>}` + redirect to `/login` | Success |
| 2 | **error** | String | Name is empty | Error |
| 3 | **error** | String | Email is empty | Error |
| 4 | **error** | String | Invalid email format | Error |
| 5 | **error** | String | Email already exists in system | Error |
| 6 | **error** | String | Password is empty | Error |
| 7 | **error** | String | Password does not meet requirements | Error |
| 8 | **error** | String | Confirm password is empty | Error |
| 9 | **error** | String | Confirm password does not match password | Error |

### Domain Testing

### Equivalence Classes

| EC | Variable | Class | Valid/Invalid |
| --- | --- | --- | --- |
| **Input - Name** |
| EC1 | name | Non-empty string, 1 ≤ length ≤ 255 | Valid |
| EC2 | name | Empty string | Invalid |
| EC2a | name | Length > 255 characters | Invalid |
| **Input - Email** |
| EC3 | email | Empty string | Invalid |
| EC4 | email | Valid format (`user@domain.com`), unique, length ≤ 255 | Valid |
| EC5 | email | Invalid format (missing @, malformed domain, etc.) | Invalid |
| EC6 | email | Valid format but already exists in system (duplicate) | Invalid |
| EC6a | email | Length > 255 characters | Invalid |
| **Input - Password** |
| EC7 | password | Empty string | Invalid |
| EC8 | password | Length 8-128, ≥1 uppercase, ≥1 lowercase, ≥1 digit, ≥1 special char | Valid |
| EC9 | password | Length < 8 characters | Invalid |
| EC10 | password | Length ≥ 8 but missing ≥1 uppercase letter | Invalid |
| EC11 | password | Length ≥ 8 but missing ≥1 lowercase letter | Invalid |
| EC12 | password | Length ≥ 8 but missing ≥1 digit | Invalid |
| EC13 | password | Length ≥ 8 but missing ≥1 special char | Invalid |
| EC13a | password | Length > 128 characters | Invalid |
| **Input - Confirm Password** |
| EC14 | confirmPassword | Empty string | Invalid |
| EC15 | confirmPassword | Exactly matches password | Valid |
| EC16 | confirmPassword | Does not match password | Invalid |
| **Output** |
| EC17 | registration_result | Success: all inputs valid → `{"message": "User registered successfully", "id": <id>}` + redirect to login | Valid |
| EC18 | registration_result | Error: name empty | Invalid |
| EC19 | registration_result | Error: name too long | Invalid |
| EC20 | registration_result | Error: email empty | Invalid |
| EC21 | registration_result | Error: email too long | Invalid |
| EC22 | registration_result | Error: email format invalid | Invalid |
| EC23 | registration_result | Error: email already exists | Invalid |
| EC24 | registration_result | Error: password empty | Invalid |
| EC25 | registration_result | Error: password does not meet requirements | Invalid |
| EC25a | registration_result | Error: password too long | Invalid |
| EC26 | registration_result | Error: confirmPassword empty | Invalid |
| EC27 | registration_result | Error: confirmPassword mismatch | Invalid |

### Representative Test Cases

| #TC | Partitions Covered | name | email | password | confirmPassword | Expected Output |
| --- | --- | --- | --- | --- | --- | --- |
| TC1 | EC1, EC4, EC8, EC15, EC17 | Nguyen Van A | newuser@eshop.com | Password123! | Password123! | Success: registered, redirect to login |
| TC2 | EC2, EC18 | (empty) | test1@eshop.com | Password123! | Password123! | Error: name is empty |
| TC3 | EC3, EC20 | Nguyen Van B | (empty) | Password123! | Password123! | Error: email is empty |
| TC4 | EC5, EC22 | Nguyen Van C | invalidemail | Password123! | Password123! | Error: invalid email format |
| TC5 | EC6, EC23 | Nguyen Van D | admin@eshop.com | Password123! | Password123! | Error: email already exists |
| TC6 | EC7, EC24 | Nguyen Van E | test3@eshop.com | (empty) | (empty) | Error: password is empty |
| TC7 | EC10, EC25 | Nguyen Van F | test4@eshop.com | password123! | password123! | Error: password does not meet requirements (missing uppercase) |
| TC8 | EC11, EC25 | Nguyen Van G | test5@eshop.com | PASSWORD123! | PASSWORD123! | Error: password does not meet requirements (missing lowercase) |
| TC9 | EC12, EC25 | Nguyen Van H | test6@eshop.com | Password! | Password! | Error: password does not meet requirements (missing digit) |
| TC10 | EC13, EC25 | Nguyen Van I | test7@eshop.com | Password123 | Password123 | Error: password does not meet requirements (missing special char) |
| TC11 | EC14, EC26 | Nguyen Van J | test8@eshop.com | Password123! | (empty) | Error: confirmPassword is empty |
| TC12 | EC16, EC27 | Nguyen Van K | test9@eshop.com | Password123! | Password456! | Error: confirmPassword does not match password |

### Boundary Value Analysis

| #TC | Partition | name | email | password | confirmPassword | Expected Output | BVA Point |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BVA1 | name length | A | bva1@eshop.com | Password123! | Password123! | Success: registered | LB (length=1) |
| BVA2 | name length | AB | bva2@eshop.com | Password123! | Password123! | Success: registered | LB+1 (length=2) |
| BVA3 | name length | *(100 chars 'X')* | bva3@eshop.com | Password123! | Password123! | Success: registered | Interior (length=100) |
| BVA4 | name length | *(254 chars 'C')* | bva4@eshop.com | Password123! | Password123! | Success: registered | UB−1 (length=254) |
| BVA5 | name length | *(255 chars 'D')* | bva5@eshop.com | Password123! | Password123! | Success: registered | UB (length=255) |
| BVA6 | name length | *(256 chars 'E')* | bva6@eshop.com | Password123! | Password123! | Error: name too long | UB+1 (length=256) |
| BVA7 | email length | Nguyen Van BVA7 | *(100 chars email)* | Password123! | Password123! | Success: registered | Interior (length~100) |
| BVA8 | email length | Nguyen Van BVA8 | *(254 char email)* | Password123! | Password123! | Success: registered | UB−1 (length=254) |
| BVA9 | email length | Nguyen Van BVA9 | *(255 char email)* | Password123! | Password123! | Success: registered | UB (length=255) |
| BVA10 | email length | Nguyen Van BVA10 | *(256 char email)* | Password123! | Password123! | Error: email too long | UB+1 (length=256) |
| BVA11 | password length | Nguyen Van BVA11 | bva11@eshop.com | Passw1@ | Passw1@ | Error: password too short | LB−1 (length=7) |
| BVA12 | password length | Nguyen Van BVA12 | bva12@eshop.com | Passwo1@ | Passwo1@ | Success: registered | LB (length=8) |
| BVA13 | password length | Nguyen Van BVA13 | bva13@eshop.com | Passwor1@ | Passwor1@ | Success: registered | LB+1 (length=9) |
| BVA14 | password length | Nguyen Van BVA14 | bva14@eshop.com | Password123456! | Password123456! | Success: registered | Interior (length=15) |
| BVA15 | password length | Nguyen Van BVA15 | bva15@eshop.com | *(127 chars pass)* | *(127 chars pass)* | Success: registered | UB−1 (length=127) |
| BVA16 | password length | Nguyen Van BVA16 | bva16@eshop.com | *(128 chars pass)* | *(128 chars pass)* | Success: registered | UB (length=128) |
| BVA17 | password length | Nguyen Van BVA17 | bva17@eshop.com | *(129 chars pass)* | *(129 chars pass)* | Error: password too long | UB+1 (length=129) |
| BVA18 | special char boundary | Nguyen Van BVA18 | bva18@eshop.com | Password123@ | Password123@ | Success: registered | Valid special char (@) |
| BVA19 | special char boundary | Nguyen Van BVA19 | bva19@eshop.com | Password123# | Password123# | Error: password does not meet requirements | Invalid special char (#) |

### AI Gap Analysis

During the test design phase, the AI assistant completely failed to generate test cases evaluating the maximum boundary limits and input length validation for the Name and Email input fields (e.g., injecting payloads ranging from 1,000 to 10,000 characters).

**Reason**: The failure of the AI tool to identify these critical edge cases can be attributed to the following factors:

**Context-Bound Rigidness**: The AI operates strictly as a context-driven engine. Because the provided System Under Test (SUT) specification in `README.md` that the AI automatically read it did not explicitly define an upper bound limit for these fields, the AI treated the domain as infinite.

**Inability to Infer Implicit Requirements**: AI models lack intuitive software engineering foresight. They struggle to autonomously account for Implicit Requirements—such as database architecture constraints (e.g., VARCHAR(255) limitations), user interface layout structural integrity, and security vulnerabilities (e.g., Buffer Overflow or Denial of Service attacks)—unless explicitly instructed to do so.

**Human Mitigation & Adjustments**: To close this gap, human intervention was required. I leveraged industry standards and defensive testing principles to manually introduce extreme upper-bound test cases into the final test suite to verify system resilience against abnormal inputs.

### Bug reporting

> **GitHub Issue Link:** `https://github.com/LeNgocBao145/HW02_AI_DomainTesting/issues`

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

### Pool B  Shopping Cart and Checkout

### FR-08: Checkout

### Input Variables

| # | Variable | Type | Constraints | Optional |
| --- | --- | --- | --- | --- |
| 1 | **Authentication Token** (JWT) | String | Valid JWT token; user must be logged in | No |
| 2 | **shipping_address** | String | Non-empty; must contain valid delivery address, max 500 characters | **No** |
| 3 | **total_amount** | Number | Positive integer (VND); 1 ≤ total_amount ≤ 100,000,000 | No |

### Output Variables

| # | Variable | Type | Value | Status |
| --- | --- | --- | --- | --- |
| 1 | **message** | String | "Checkout successful" | Success |
| 2 | **orderId** | Integer | New order ID (≥ 1) | Success |
| 3 | **error** | String | "Unauthorized" | Error (401) |
| 4 | **error** | String | "Forbidden" | Error (403) |
| 5 | **error** | String | "shipping_address is required" | Error (400) |
| 5a | **error** | String | "shipping_address is too long" | Error (400) |
| 6 | **error** | String | "total_amount must be positive" | Error (400) |
| 7 | **error** | String | "total_amount exceeds maximum limit" | Error (400) |
| 8 | **error** | String | Database error message | Error (500) |

### UI/Frontend Requirements (FR-08)

| # | Requirement | Details |
| --- | --- | --- |
| 1 | Display full item list | Show all products in cart: name, unit price, quantity, subtotal for each item |
| 2 | Automatic total calculation | System auto-calculates `total_amount` from cart; **NO manual editing** |
| 3 | Shipping address input | Mandatory field; UI must validate non-empty address |
| 4 | Success confirmation | Display success message with orderId; navigate to order confirmation page |
| 5 | Cart clearance | After successful checkout, cart must be cleared (empty); user sees empty cart on next visit |

### Domain Testing

### Equivalence Classes

| EC | Variable | Class | Valid/Invalid |
|---|---|---|---|
| **Input - Authentication Token** |
| EC1 | Authentication Token | Valid JWT token; user is authenticated | Valid |
| EC2 | Authentication Token | No token provided (missing from header) | Invalid |
| EC3 | Authentication Token | Invalid/malformed JWT token | Invalid |
| EC4 | Authentication Token | Expired JWT token | Invalid |
| **Input - shipping_address** |
| EC5 | shipping_address | Non-empty string with valid address content | Valid |
| EC6 | shipping_address | Empty string ("") | Invalid |
| EC7 | shipping_address | Null or undefined | Invalid |
| EC8 | shipping_address | Whitespace only ("   ") | Invalid |
| EC8a | shipping_address | Length > 500 characters | Invalid |
| **Input - total_amount** |
| EC9 | total_amount | 1 ≤ total_amount ≤ 100,000,000 (valid range) | Valid |
| EC10 | total_amount | total_amount = 0 | Invalid |
| EC11 | total_amount | total_amount < 0 (negative) | Invalid |
| EC12 | total_amount | total_amount > 100,000,000 (exceeds max) | Invalid |
| EC13 | total_amount | total_amount is not a number (string, null, object) | Invalid |
| **Output - HTTP Response** |
| EC14 | HTTP 200 Success | `{"message": "Checkout successful", "orderId": <number>}` | Valid |
| EC15 | HTTP 401 Unauthorized | `{"error": "Unauthorized"}` | Invalid Output |
| EC16 | HTTP 403 Forbidden | `{"error": "Forbidden"}` | Invalid Output |
| EC17 | HTTP 400 Bad Request | `{"error": "shipping_address is required"}` | Invalid Output |
| EC18 | HTTP 400 Bad Request | `{"error": "total_amount must be positive"}` or related amount error | Invalid Output |
| EC19 | HTTP 500 Server Error | `{"error": "<database error message>"}` | Invalid Output |

### Representative Test Cases

| #TC | Partitions Covered | JWT Token | shipping_address | total_amount | Expected Output | HTTP Status |
|---|---|---|---|---|---|---|
| TC1 | EC1, EC5, EC9, EC14 | Valid token | "123 Nguyen Hue, HCM" | 500000 | `{"message": "Checkout successful", "orderId": <id>}` | 200 |
| TC2 | EC2, EC15 | (no token) | "123 Nguyen Hue, HCM" | 500000 | `{"error": "Unauthorized"}` | 401 |
| TC3 | EC3, EC16 | "invalid.token.xyz" | "123 Nguyen Hue, HCM" | 500000 | `{"error": "Forbidden"}` | 403 |
| TC4 | EC4, EC16 | Expired token | "123 Nguyen Hue, HCM" | 500000 | `{"error": "Forbidden"}` | 403 |
| TC5 | EC6, E17 | Valid token | "" (empty) | 500000 | `{"error": "shipping_address is required"}` | 400 |
| TC6 | EC7, E17 | Valid token | null | 500000 | `{"error": "shipping_address is required"}` | 400 |
| TC7 | EC8, E17 | Valid token | "   " (whitespace) | 500000 | `{"error": "shipping_address is required"}` | 400 |
| TC8 | EC10, E18 | Valid token | "123 Nguyen Hue, HCM" | 0 | `{"error": "total_amount must be positive"}` | 400 |
| TC9 | EC11, E18 | Valid token | "123 Nguyen Hue, HCM" | -50000 | `{"error": "total_amount must be positive"}` | 400 |
| TC10 | EC12 | Valid token | "123 Nguyen Hue, HCM" | 100000001 | `{"error": "total_amount exceeds maximum limit"}` | 400 |
| TC11 | EC13 | Valid token | "123 Nguyen Hue, HCM" | "not_a_number" | `{"error": "<validation error>"}` | 400 |
| TC14 | EC19 | Valid token | "123 Nguyen Hue, HCM" | 500000 | `{"error": "<database error>"}` | 500 |

### Boundary Value Analysis

| #TC | Partition | JWT Token | shipping_address | total_amount | Expected Output | HTTP Status | BVA Point |
|---|---|---|---|---|---|---|---|
| BVA1 | total_amount < LB | Valid token | "Address" | 0 | `{"error": "total_amount must be positive"}` | 400 | LB−1 |
| BVA2 | LB ≤ total_amount ≤ UB | Valid token | "Address" | 1 | `{"message": "Checkout successful", "orderId": <id>}` | 200 | LB |
| BVA3 | LB ≤ total_amount ≤ UB | Valid token | "Address" | 2 | `{"message": "Checkout successful", "orderId": <id>}` | 200 | LB+1 |
| BVA4 | LB ≤ total_amount ≤ UB | Valid token | "Address" | 50000000 | `{"message": "Checkout successful", "orderId": <id>}` | 200 | Interior |
| BVA5 | LB ≤ total_amount ≤ UB | Valid token | "Address" | 99999999 | `{"message": "Checkout successful", "orderId": <id>}` | 200 | UB−1 |
| BVA6 | LB ≤ total_amount ≤ UB | Valid token | "Address" | 100000000 | `{"message": "Checkout successful", "orderId": <id>}` | 200 | UB |
| BVA7 | total_amount > UB | Valid token | "Address" | 100000001 | `{"error": "total_amount exceeds maximum limit"}` | 400 | UB+1 |
| BVA8 | shipping_address length < UB | Valid token | "X" × 499 (length 499) | 500000 | `{"message": "Checkout successful", "orderId": <id>}` | 200 | UB-1 |
| BVA9 | shipping_address length = UB | Valid token | "X" × 500 (length 500) | 500000 | `{"message": "Checkout successful", "orderId": <id>}` | 200 | UB |
| BVA10 | shipping_address length > UB | Valid token | "Y" × 501 (length 501) | 500000 | `{"error": "shipping_address is too long"}` | 400 | UB+1 |

**Boundary Points Covered:**
- **LB−1**: total_amount = 0 (just below minimum)
- **LB**: total_amount = 1 (exact lower boundary)
- **LB+1**: total_amount = 2 (just above lower boundary)
- **Interior**: total_amount = 50,000,000 (well inside valid range)
- **UB−1**: total_amount = 99,999,999 (just below upper boundary)
- **UB**: total_amount = 100,000,000 (exact upper boundary)
- **UB+1**: total_amount = 100,000,001 (just above upper boundary)

### AI Gap Analysis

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

### Pool C  Web Admin

### FR-15: Product management CRUD

### Input Variables

#### A. Access control — Create / Update / Delete only (FR-12)

| # | Variable | Type | Constraints | Required |
| --- | --- | --- | --- | --- |
| A1 | **Authorization Token** (JWT) | String (`Authorization: Bearer <token>`) | Valid JWT; `role = 'admin'` | Yes |
| A2 | **Token state** | — | Missing / invalid / expired / non-admin (`role ≠ 'admin'`) | — |

#### B. Request body — Create (`POST`) & Update (`PUT`)

| # | Variable | Type | Constraints (FR-15) | Required |
| --- | --- | --- | --- | --- |
| B1 | **name** | String | Non-empty; max 255 characters | Yes |
| B2 | **price** | Number (integer VND) | `1 ≤ price ≤ 100,000,000` | Yes |
| B3 | **category_id** | Integer | Must exist in seeded categories (`GET /api/categories`) | Yes |
| B4 | **description** | String | No FR-15 constraint | No |
| B5 | **imageUrl** | String | No FR-15 constraint | No |

#### C. Path parameter — Read / Update / Delete

| # | Variable | Type | Constraints | Required |
| --- | --- | --- | --- | --- |
| C1 | **id** (`:id`) | Integer | Product identifier | Yes (GET detail, PUT, DELETE) |

#### D. Business rule (FR-15)

| # | Rule | Description |
| --- | --- | --- |
| D1 | **Update isolation** | `PUT /api/products/:id` must change only the target product; all others remain unchanged |

### Output Variables

#### Success (backend-observed where documented)

| # | Variable | Value / Behavior | Operation |
| --- | --- | --- | --- |
| O1 | **product_list** | JSON array of products | `GET /api/products` |
| O2 | **product_detail** | JSON object (product fields) | `GET /api/products/:id` |
| O3 | **create_result** | `{"message": "Product created", "id": <number>}` | `POST` |
| O4 | **update_result** | `{"message": "Product updated"}` | `PUT` |
| O5 | **delete_result** | `{"message": "Product deleted"}` | `DELETE` |
| O6 | **isolation_verified** | Only target product changed after PUT | `PUT` + `GET` compare |

#### Errors — Access control (FR-12, spec-expected)

| # | Variable | Expected behavior | HTTP |
| --- | --- | --- | --- |
| E1 | **auth_error** | No token or invalid token | 401 `{"error": "Unauthorized"}` |
| E2 | **forbidden_error** | Valid token, non-admin role | 403 `{"error": "Forbidden"}` |

> Backend currently does **not** enforce auth on product mutate endpoints — tests against FR-12 may fail (bug).

#### Errors — Input validation (FR-15, spec-expected)

| # | Variable | Trigger condition | HTTP (expected per spec) |
| --- | --- | --- | --- |
| E3 | **name_empty_error** | `name` missing or empty | 400 |
| E4 | **name_too_long_error** | `name` length > 255 | 400 |
| E5 | **price_invalid_error** | `price` missing, = 0, negative, non-numeric, or > 100,000,000 | 400 |
| E6 | **category_missing_error** | `category_id` missing or null | 400 |
| E7 | **category_invalid_error** | `category_id` not in system | 400 |

> Backend currently performs **no validation** — exact error messages are undefined in spec; Steps 2–4 use behavioral descriptions.

#### Other

| # | Situation | Backend-observed | Spec |
| --- | --- | --- | --- |
| E8 | `id` not found (GET) | `200` + `{}` | Not defined |
| E9 | `id` not found (PUT/DELETE) | Still returns success message | Not defined |
| E10 | **server_error** | `500` + `{"error": "<db message>"}` | — |

### Domain Testing

### Equivalence Classes

| EC | Variable | Class | Valid/Invalid |
| --- | --- | --- | --- |
| **Input — Authorization Token** *(POST / PUT / DELETE)* |
| EC1 | Authorization Token | Valid JWT; `role = 'admin'` | Valid |
| EC2 | Authorization Token | No token provided (missing `Authorization` header) | Invalid |
| EC3 | Authorization Token | Invalid / malformed JWT | Invalid |
| EC4 | Authorization Token | Expired JWT | Invalid |
| EC5 | Authorization Token | Valid JWT; `role ≠ 'admin'` (regular user) | Invalid |
| **Input — name** *(POST / PUT body)* |
| EC6 | name | Non-empty string; 1 ≤ length ≤ 255 | Valid |
| EC7 | name | Empty string `""` or field missing | Invalid |
| EC8 | name | Length > 255 characters | Invalid |
| **Input — price** *(POST / PUT body)* |
| EC9 | price | Numeric integer; `1 ≤ price ≤ 100,000,000` | Valid |
| EC10 | price | `price = 0` | Invalid |
| EC11 | price | `price < 0` (negative) | Invalid |
| EC12 | price | Field missing or `undefined` | Invalid |
| EC13 | price | Not a number (string, `null`, object, array) | Invalid |
| EC45 | price | `price > 100,000,000` (exceeds maximum) | Invalid |
| **Input — category_id** *(POST / PUT body)* |
| EC14 | category_id | Integer referencing an existing category (e.g. 1, 2, 3) | Valid |
| EC15 | category_id | Field missing or `null` | Invalid |
| EC16 | category_id | Integer not found in categories table (e.g. 999) | Invalid |
| **Input — description** *(POST / PUT body, optional)* |
| EC17 | description | Any string value, including empty or omitted | Valid |
| **Input — imageUrl** *(POST / PUT body, optional)* |
| EC18 | imageUrl | Any string value, including empty or omitted | Valid |
| **Input — id** *(GET detail / PUT / DELETE path param)* |
| EC19 | id | Integer referencing an existing product | Valid |
| EC20 | id | Integer not found in products table | Invalid |
| EC21 | id | Non-numeric value (e.g. `"abc"`) | Invalid |
| **Output — Read (GET)** |
| EC22 | product_list | HTTP 200; JSON array of product objects | Valid |
| EC23 | product_detail | HTTP 200; JSON object with product fields | Valid |
| EC24 | product_detail | HTTP 200; empty object `{}` *(backend-observed when id not found; spec silent)* | Invalid |
| EC25 | read_result | HTTP 500; database error | Invalid |
| **Output — Create (POST)** |
| EC26 | create_result | HTTP 200; `{"message": "Product created", "id": <number>}` | Valid |
| EC27 | create_result | HTTP 400; name validation failure *(spec-expected)* | Invalid |
| EC28 | create_result | HTTP 400; price validation failure *(spec-expected)* | Invalid |
| EC29 | create_result | HTTP 400; category validation failure *(spec-expected)* | Invalid |
| EC30 | create_result | HTTP 401; `{"error": "Unauthorized"}` *(spec-expected, FR-12)* | Invalid |
| EC31 | create_result | HTTP 403; `{"error": "Forbidden"}` *(spec-expected, FR-12)* | Invalid |
| EC32 | create_result | HTTP 500; database error | Invalid |
| **Output — Update (PUT)** |
| EC33 | update_result | HTTP 200; `{"message": "Product updated"}` | Valid |
| EC34 | update_isolation | Only the target product changes; all other products unchanged *(FR-15)* | Valid |
| EC35 | update_result | HTTP 400; name validation failure *(spec-expected)* | Invalid |
| EC36 | update_result | HTTP 400; price validation failure *(spec-expected)* | Invalid |
| EC37 | update_result | HTTP 400; category validation failure *(spec-expected)* | Invalid |
| EC38 | update_result | HTTP 401; `{"error": "Unauthorized"}` *(spec-expected)* | Invalid |
| EC39 | update_result | HTTP 403; `{"error": "Forbidden"}` *(spec-expected)* | Invalid |
| EC40 | update_result | HTTP 500; database error | Invalid |
| **Output — Delete (DELETE)** |
| EC41 | delete_result | HTTP 200; `{"message": "Product deleted"}` | Valid |
| EC42 | delete_result | HTTP 401; `{"error": "Unauthorized"}` *(spec-expected)* | Invalid |
| EC43 | delete_result | HTTP 403; `{"error": "Forbidden"}` *(spec-expected)* | Invalid |
| EC44 | delete_result | HTTP 500; database error | Invalid |

### Representative Test Cases

| #TC | Partitions Covered | Operation | JWT Token | id | name | price | category_id | Expected Output | HTTP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC1 | EC22 | `GET /api/products` | — | — | — | — | — | JSON array of products | 200 |
| TC2 | EC19, EC23 | `GET /api/products/:id` | — | 1 | — | — | — | JSON object with product fields | 200 |
| TC3 | EC1, EC6, EC9, EC14, EC17, EC18, EC26 | `POST /api/products` | Admin | — | "Test Product" | 150000 | 1 | `{"message": "Product created", "id": <n>}` | 200 |
| TC4 | EC1, EC6, EC9, EC14, EC19, EC33, EC34 | `PUT /api/products/:id` | Admin | 1 | "iPhone 15 Updated" | 31000000 | 1 | `{"message": "Product updated"}`; only product 1 changed | 200 |
| TC5 | EC1, EC19, EC41 | `DELETE /api/products/:id` | Admin | *(id from TC3)* | — | — | — | `{"message": "Product deleted"}` | 200 |
| TC6 | EC20, EC24 | `GET /api/products/:id` | — | 999 | — | — | — | `{}` *(backend-observed)* | 200 |
| TC7 | EC21 | `GET /api/products/:id` | — | abc | — | — | — | Error / non-product response | 4xx/5xx |
| TC8 | EC2, EC30 | `POST /api/products` | *(none)* | — | "Prod" | 100000 | 1 | `{"error": "Unauthorized"}` | 401 |
| TC9 | EC3, EC30 | `POST /api/products` | Invalid JWT | — | "Prod" | 100000 | 1 | `{"error": "Forbidden"}` | 403 |
| TC10 | EC4, EC30 | `POST /api/products` | Expired JWT | — | "Prod" | 100000 | 1 | `{"error": "Forbidden"}` | 403 |
| TC11 | EC5, EC31 | `POST /api/products` | User JWT | — | "Prod" | 100000 | 1 | `{"error": "Forbidden"}` | 403 |
| TC12 | EC7, EC27 | `POST /api/products` | Admin | — | "" | 100000 | 1 | Name validation error | 400 |
| TC13 | EC8, EC27 | `POST /api/products` | Admin | — | *(256 chars)* | 100000 | 1 | Name validation error | 400 |
| TC14 | EC10, EC28 | `POST /api/products` | Admin | — | "Prod" | 0 | 1 | Price validation error | 400 |
| TC15 | EC11, EC28 | `POST /api/products` | Admin | — | "Prod" | -100 | 1 | Price validation error | 400 |
| TC16 | EC12, EC28 | `POST /api/products` | Admin | — | "Prod" | *(omit)* | 1 | Price validation error | 400 |
| TC17 | EC13, EC28 | `POST /api/products` | Admin | — | "Prod" | "abc" | 1 | Price validation error | 400 |
| TC18 | EC15, EC29 | `POST /api/products` | Admin | — | "Prod" | 100000 | *(omit)* | Category validation error | 400 |
| TC19 | EC16, EC29 | `POST /api/products` | Admin | — | "Prod" | 100000 | 999 | Category validation error | 400 |
| TC20 | EC7, EC35 | `PUT /api/products/:id` | Admin | 2 | "" | 28000000 | 1 | Name validation error | 400 |
| TC21 | EC8, EC35 | `PUT /api/products/:id` | Admin | 2 | *(256 chars)* | 28000000 | 1 | Name validation error | 400 |
| TC22 | EC10, EC36 | `PUT /api/products/:id` | Admin | 2 | "Samsung S24" | 0 | 1 | Price validation error | 400 |
| TC23 | EC11, EC36 | `PUT /api/products/:id` | Admin | 2 | "Samsung S24" | -1 | 1 | Price validation error | 400 |
| TC24 | EC12, EC36 | `PUT /api/products/:id` | Admin | 2 | "Samsung S24" | *(omit)* | 1 | Price validation error | 400 |
| TC25 | EC13, EC36 | `PUT /api/products/:id` | Admin | 2 | "Samsung S24" | "free" | 1 | Price validation error | 400 |
| TC26 | EC15, EC37 | `PUT /api/products/:id` | Admin | 2 | "Samsung S24" | 28000000 | *(omit)* | Category validation error | 400 |
| TC27 | EC16, EC37 | `PUT /api/products/:id` | Admin | 2 | "Samsung S24" | 28000000 | 999 | Category validation error | 400 |
| TC28 | EC2, EC38 | `PUT /api/products/:id` | *(none)* | 2 | "Samsung S24" | 28000000 | 1 | `{"error": "Unauthorized"}` | 401 |
| TC29 | EC5, EC39 | `PUT /api/products/:id` | User JWT | 2 | "Samsung S24" | 28000000 | 1 | `{"error": "Forbidden"}` | 403 |
| TC30 | EC20 | `PUT /api/products/:id` | Admin | 999 | "Ghost" | 100000 | 1 | Not-found / no-op behavior *(spec silent)* | 200/4xx |
| TC31 | EC2, EC42 | `DELETE /api/products/:id` | *(none)* | 3 | — | — | — | `{"error": "Unauthorized"}` | 401 |
| TC32 | EC5, EC43 | `DELETE /api/products/:id` | User JWT | 3 | — | — | — | `{"error": "Forbidden"}` | 403 |
| TC33 | EC20 | `DELETE /api/products/:id` | Admin | 999 | — | — | — | Success or not-found *(spec silent; backend returns success)* | 200 |
| TC34 | EC21 | `DELETE /api/products/:id` | Admin | abc | — | — | — | Error / non-delete response | 4xx/5xx |
| TC35 | EC45, EC28 | `POST /api/products` | Admin | — | "Prod" | 100000001 | 1 | Price validation error (exceeds max) | 400 |
| TC36 | EC45, EC36 | `PUT /api/products/:id` | Admin | 2 | "Samsung S24" | 100000001 | 1 | Price validation error (exceeds max) | 400 |


### Boundary Value Analysis

| Variable | LB | UB | Notes |
| --- | --- | --- | --- |
| **name** (length) | 1 char | 255 chars | FR-15 explicit |
| **price** (VND) | 1 | 100,000,000 | Best-practice UB; aligned with FR-08 |

**Method:** Hold all other fields at valid defaults when testing one variable (`POST`/`PUT`, Admin JWT, `category_id=1`).

#### Partition: name length (1 ≤ length ≤ 255) — Create

| #TC | Partition | JWT | name | price | category_id | Expected Output | HTTP | BVA Point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BVA1 | name length < LB | Admin | `""` *(length 0)* | 100000 | 1 | Name validation error | 400 | LB−1 |
| BVA2 | 1 ≤ name ≤ 255 | Admin | `"A"` *(length 1)* | 100000 | 1 | `{"message": "Product created", "id": <n>}` | 200 | LB |
| BVA3 | 1 ≤ name ≤ 255 | Admin | `"AB"` *(length 2)* | 100000 | 1 | `{"message": "Product created", "id": <n>}` | 200 | LB+1 |
| BVA4 | 1 ≤ name ≤ 255 | Admin | `"BVA"` × 42 + `"X"` *(128 chars)* | 100000 | 1 | `{"message": "Product created", "id": <n>}` | 200 | Interior |
| BVA5 | 1 ≤ name ≤ 255 | Admin | `"C"` × 254 *(254 chars)* | 100000 | 1 | `{"message": "Product created", "id": <n>}` | 200 | UB−1 |
| BVA6 | 1 ≤ name ≤ 255 | Admin | `"D"` × 255 *(255 chars)* | 100000 | 1 | `{"message": "Product created", "id": <n>}` | 200 | UB |
| BVA7 | name length > UB | Admin | `"E"` × 256 *(256 chars)* | 100000 | 1 | Name validation error | 400 | UB+1 |

#### Partition: price (1 ≤ price ≤ 100,000,000) — Create

| #TC | Partition | JWT | name | price | category_id | Expected Output | HTTP | BVA Point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BVA8 | price < LB | Admin | "BVA Price Test" | 0 | 1 | Price validation error | 400 | LB−1 |
| BVA9 | 1 ≤ price ≤ UB | Admin | "BVA Price Test" | 1 | 1 | `{"message": "Product created", "id": <n>}` | 200 | LB |
| BVA10 | 1 ≤ price ≤ UB | Admin | "BVA Price Test" | 2 | 1 | `{"message": "Product created", "id": <n>}` | 200 | LB+1 |
| BVA11 | 1 ≤ price ≤ UB | Admin | "BVA Price Test" | 50000000 | 1 | `{"message": "Product created", "id": <n>}` | 200 | Interior |
| BVA12 | 1 ≤ price ≤ UB | Admin | "BVA Price Test" | 99999999 | 1 | `{"message": "Product created", "id": <n>}` | 200 | UB−1 |
| BVA13 | 1 ≤ price ≤ UB | Admin | "BVA Price Test" | 100000000 | 1 | `{"message": "Product created", "id": <n>}` | 200 | UB |
| BVA14 | price > UB | Admin | "BVA Price Test" | 100000001 | 1 | Price validation error | 400 | UB+1 |

#### Partition: name length — Update (`PUT /api/products/:id`)

| #TC | Partition | JWT | id | name | price | category_id | Expected Output | HTTP | BVA Point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BVA15 | name length < LB | Admin | 2 | `""` | 28000000 | 1 | Name validation error | 400 | LB−1 |
| BVA16 | 1 ≤ name ≤ 255 | Admin | 2 | `"X"` *(length 1)* | 28000000 | 1 | `{"message": "Product updated"}` | 200 | LB |
| BVA17 | name length > UB | Admin | 2 | `"Y"` × 256 | 28000000 | 1 | Name validation error | 400 | UB+1 |

#### Partition: price — Update (`PUT /api/products/:id`)

| #TC | Partition | JWT | id | name | price | category_id | Expected Output | HTTP | BVA Point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BVA18 | price < LB | Admin | 2 | "Samsung S24" | 0 | 1 | Price validation error | 400 | LB−1 |
| BVA19 | 1 ≤ price ≤ UB | Admin | 2 | "Samsung S24" | 1 | 1 | `{"message": "Product updated"}` | 200 | LB |
| BVA20 | 1 ≤ price ≤ UB | Admin | 2 | "Samsung S24" | 100000000 | 1 | `{"message": "Product updated"}` | 200 | UB |
| BVA21 | price > UB | Admin | 2 | "Samsung S24" | 100000001 | 1 | Price validation error | 400 | UB+1 |

### AI Gap Analysis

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

### Pool D  Mobile App

### FR-20: Product listing and search (Mobile)

#### Input Variables (Domain Testing)

| # | Variable | Type | Constraints | Optional? |
|---|----------|------|-------------|-----------|
| I1 | `search` | String | Optional query parameter; 0 ≤ length ≤ 100 characters; search keyword must be **displayed safely** (no HTML rendering, must be escaped for XSS prevention) | Yes |

#### Output Variables (Domain Testing)

**Success Cases:**

| # | Variable | Type | Description |
|---|----------|------|-------------|
| O1 | `products_list` | Array of Objects | Returned when API succeeds; each product contains `{id, name, price, imageUrl, description, category_id}` |
| O2 | `product_name` | String | Product name displayed on UI |
| O3 | `product_price` | Numeric | Product price returned from API (in ₫, must be formatted with thousand separators on display) |

**Error/Failure Cases:**

| # | Case | Output |
|---|------|--------|
| E1 | API error / network failure | Error response from API |
| E2 | Search returns empty result | Empty array returned from API |

#### UI Requirements

The following UI requirements are documented here for reference but are **outside the scope of domain testing**. They will be tested separately as GUI/UI test cases:

- Products displayed in grid layout (not list)
- Each product displays: image (with proper aspect ratio), product name, formatted price (₫ with thousand separators)
- Loading indicator displays while fetching
- Empty state message displays when no results found
- Home screen has exactly one main header (screen title), Each page has only 1 main header
- Product images have valid `alt` attribute with descriptive text (not empty)

### Domain Testing

### Equivalence Classes

| EC | Variable | Class | Valid/Invalid |
|---|----------|-------|---------------|
| **Input - Search Parameter (length constraint)** |
| EC1 | search | Empty string (length 0) — show all products | Valid |
| EC2 | search | 1 ≤ length ≤ 100 — valid search keyword | Valid |
| EC3 | search | Length > 100 characters — exceeds max length | Invalid |
| **Input - Search Parameter (special characters / XSS)** |
| EC4 | search | Keyword with HTML/special chars (e.g., `<script>`, `&`, `"`, `'`, `<img>`) — must be escaped | Valid |
| EC5 | search | Keyword with SQL special chars (e.g., `'`, `;`, `--`) — should not cause SQL injection | Valid |
| **Output - Products List (API Response)** |
| EC6 | products_list | Array with 1+ products returned (matching search results) | Valid |
| EC7 | products_list | Empty array (0 products found) — search keyword doesn't match anything | Valid |
| EC8 | products_list | API error response (null, undefined, malformed JSON) | Invalid |
| **Output - Product Price Formatting** |
| EC9 | product_price | Price numeric value from API (VND, any valid positive number) | Valid |
| EC10 | product_price | Price = 0 or negative from API (malformed data) | Invalid |
| **Output - XSS/HTML Escaping (Safety)** |
| EC11 | search_keyword_display | Search term with HTML/special chars **is safely escaped** (not rendered as HTML) | Valid |
| EC12 | search_keyword_display | Search term with HTML/special chars **is rendered as HTML** (XSS vulnerability) | Invalid |
| EC13 | product_name_display | Product name from API **is safely displayed** (no HTML injection) | Valid |
| EC14 | product_name_display | Product name from API **renders as HTML** (XSS vulnerability) | Invalid |

### Representative Test Cases

| #TC | Partitions Covered | search | Expected Output | Notes |
|---|---|---|---|---|
| TC1 | EC1, EC6 | "" (empty) | Array of all products from API | Show all products when search is empty |
| TC2 | EC2, EC6 | "iPhone" | Array of products matching "iPhone" | Valid search keyword, finds matching results |
| TC3 | EC2, EC7 | "xyz123notexist" | Empty array | Valid search keyword, no matching results |
| TC4 | EC4, EC11 | "<details open ontoggle=alert('lol')>" | Products list displayed; keyword safely escaped (not rendered as HTML) | Reflected XSS attack attempt — must be escaped on display |
| TC5 | EC5, EC11 | "' UNION SELECT null, password, name, email, null, null FROM users --" | Products list (or no match); SQL injection attempt safely handled | Parameterized query prevents attack, NO SQLITE_ERROR displayed |
| TC6 | EC2, EC6, EC9 | "Samsung" | Array of products with valid prices (positive numbers, ₫ format) | Verify price data integrity |
| TC7 | EC3 | "a" × 101 (length 101) | API validation error or truncate to 100 chars | Keyword exceeds max length constraint |
| TC8 | EC8 | (simulated API error) | Error response from API | API fails to return products |
| TC9 | EC2, EC13 | "Product \<img src=x onerror=alert(1)>" | Product name displayed safely; no script execution | Stored XSS in product name (from database) — should be escaped |

### Boundary Value Analysis

#### Partition: search keyword length (0 ≤ length ≤ 100)

| #TC | Partition | search (length) | Expected Output | BVA Point | Notes |
|---|---|---|---|---|---|
| BVA1 | 0 ≤ length ≤ 100 | "" (length 0) | Array of all products from API | LB | Lower boundary — empty search shows all products |
| BVA2 | 0 ≤ length ≤ 100 | "a" (length 1) | Products matching single character "a" | LB+1 | Just above lower boundary |
| BVA3 | 0 ≤ length ≤ 100 | "iPhone 15 Pro Max Mobile" (length ~25) | Products matching keyword | Interior | Well inside valid range |
| BVA4 | 0 ≤ length ≤ 100 | "X" × 99 (length 99) | Products matching (or empty); API search processes 99-char keyword | UB−1 | Just below upper boundary |
| BVA5 | 0 ≤ length ≤ 100 | "Y" × 100 (length 100) | Products matching (or empty); API search processes exactly 100-char keyword | UB | Upper boundary — max allowed length |
| BVA6 | length > UB | "Z" × 101 (length 101) | API validation error / truncate / reject | UB+1 | Just above upper boundary — exceeds constraint |

**Boundary Points Covered:**
- **LB**: length = 0 (exact lower boundary — empty search)
- **LB+1**: length = 1 (just above lower boundary)
- **Interior**: length ≈ 25 (well inside valid range)
- **UB−1**: length = 99 (just below upper boundary)
- **UB**: length = 100 (exact upper boundary)
- **UB+1**: length = 101 (just above upper boundary — invalid)

### AI Gap Analysis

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

FR01

All fail except valid test case

FR08

Tổng tiền thanh toán được tính tự động từ giỏ hàng nhưng cho phép người dùng chỉnh sửa trực tiếp.

Backend không tự tính lại tổng tiền; chấp nhận giá trị total_amount do client gửi lên.

Sau thanh toán thành công, giỏ hàng không được xóa.