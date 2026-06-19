## System Under Test (SUT)

### Pool A  Authentication, Categories, and Products

**FR-01: Account registration**

### Input Variables

| # | Variable | Type | Constraints |
| --- | --- | --- | --- |
| 1 | **name** | String | Required, non-empty |
| 2 | **email** | String | Required, valid format (`user@domain.com`), must be unique in system |
| 3 | **password** | String | Required, min 8 chars, ≥1 uppercase, ≥1 lowercase, ≥1 digit, ≥1 special char (`@`, `$`, `!`, `%`, `*`, `?`, `&`) |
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

**Domain Testing**

### Equivalence Classes

| EC | Variable | Class | Valid/Invalid |
| --- | --- | --- | --- |
| **Input - Name** |
| EC1 | name | Non-empty string | Valid |
| EC2 | name | Empty string | Invalid |
| **Input - Email** |
| EC3 | email | Empty string | Invalid |
| EC4 | email | Valid format (`user@domain.com`) and unique | Valid |
| EC5 | email | Invalid format (missing @, malformed domain, etc.) | Invalid |
| EC6 | email | Valid format but already exists in system (duplicate) | Invalid |
| **Input - Password** |
| EC7 | password | Empty string | Invalid |
| EC8 | password | Length ≥ 8, ≥1 uppercase, ≥1 lowercase, ≥1 digit, ≥1 special char | Valid |
| EC9 | password | Length < 8 characters | Invalid |
| EC10 | password | Length ≥ 8 but missing ≥1 uppercase letter | Invalid |
| EC11 | password | Length ≥ 8 but missing ≥1 lowercase letter | Invalid |
| EC12 | password | Length ≥ 8 but missing ≥1 digit | Invalid |
| EC13 | password | Length ≥ 8 but missing ≥1 special char | Invalid |
| **Input - Confirm Password** |
| EC14 | confirmPassword | Empty string | Invalid |
| EC15 | confirmPassword | Exactly matches password | Valid |
| EC16 | confirmPassword | Does not match password | Invalid |
| **Output** |
| EC17 | registration_result | Success: all inputs valid → `{"message": "User registered successfully", "id": <id>}` + redirect to login | Valid |
| EC18 | registration_result | Error: name empty | Invalid |
| EC19 | registration_result | Error: email empty | Invalid |
| EC20 | registration_result | Error: email format invalid | Invalid |
| EC21 | registration_result | Error: email already exists | Invalid |
| EC22 | registration_result | Error: password empty | Invalid |
| EC23 | registration_result | Error: password does not meet requirements | Invalid |
| EC24 | registration_result | Error: confirmPassword empty | Invalid |
| EC25 | registration_result | Error: confirmPassword mismatch | Invalid |

**Boundary Value Analysis**

### Pool B  Shopping Cart and Checkout

**FR-08: Checkout**

**Domain Testing**

**Boundary Value Analysis**

### Pool C  Web Admin

**FR-15: Product management CRUD**

**Domain Testing**

**Boundary Value Analysis**

### Pool D  Mobile App

**FR: Product listing and search**

**Domain Testing**

**Boundary Value Analysis**