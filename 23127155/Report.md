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
| 2 | **error** | String | Email already exists in system | Error |
| 3 | **error** | String | Invalid email format | Error |
| 4 | **error** | String | Password does not meet requirements | Error |
| 5 | **error** | String | Confirm password does not match password | Error |
| 6 | **error** | String | Name is empty | Error |

**Domain Testing**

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