## System Under Test (SUT)

### Pool A  Authentication, Categories, and Products

### FR-01: Account registration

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

### Domain Testing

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

### Representative Test Cases

| #TC | Partitions Covered | name | email | password | confirmPassword | Expected Output |
| --- | --- | --- | --- | --- | --- | --- |
| TC1 | EC1, EC4, EC8, EC15, EC17 | Nguyen Van A | newuser@eshop.com | Password123! | Password123! | Success: registered, redirect to login |
| TC2 | EC2, EC18 | (empty) | test1@eshop.com | Password123! | Password123! | Error: name is empty |
| TC3 | EC3, EC19 | Nguyen Van B | (empty) | Password123! | Password123! | Error: email is empty |
| TC4 | EC5, EC20 | Nguyen Van C | invalidemail | Password123! | Password123! | Error: invalid email format |
| TC5 | EC6, EC21 | Nguyen Van D | admin@eshop.com | Password123! | Password123! | Error: email already exists |
| TC6 | EC7, EC22 | Nguyen Van E | test2@eshop.com | (empty) | (empty) | Error: password is empty |
| TC7 | EC9, EC23 | Nguyen Van F | test3@eshop.com | Pass1! | Pass1! | Error: password does not meet requirements (too short) |
| TC8 | EC10, EC23 | Nguyen Van G | test4@eshop.com | password123! | password123! | Error: password does not meet requirements (missing uppercase) |
| TC9 | EC11, EC23 | Nguyen Van H | test5@eshop.com | PASSWORD123! | PASSWORD123! | Error: password does not meet requirements (missing lowercase) |
| TC10 | EC12, EC23 | Nguyen Van I | test6@eshop.com | Password! | Password! | Error: password does not meet requirements (missing digit) |
| TC11 | EC13, EC23 | Nguyen Van J | test7@eshop.com | Password123 | Password123 | Error: password does not meet requirements (missing special char) |
| TC12 | EC14, EC24 | Nguyen Van K | test8@eshop.com | Password123! | (empty) | Error: confirmPassword is empty |
| TC13 | EC16, EC25 | Nguyen Van L | test9@eshop.com | Password123! | Password456! | Error: confirmPassword does not match password |

### Boundary Value Analysis

| #TC | Partition | name | email | password | confirmPassword | Expected Output | BVA Point |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BVA1 | name length | (empty) | bva1@eshop.com | Password123! | Password123! | Error: name is empty | LB−1 (length=0) |
| BVA2 | name length | A | bva2@eshop.com | Password123! | Password123! | Success: registered | LB (length=1) |
| BVA3 | name length | AB | bva3@eshop.com | Password123! | Password123! | Success: registered | LB+1 (length=2) |
| BVA4 | name length | John Doe Smith | bva4@eshop.com | Password123! | Password123! | Success: registered | Interior (length=14) |
| BVA5 | password length | Nguyen Van BVA5 | bva5@eshop.com | Passw1@ | Passw1@ | Error: password too short | LB−1 (length=7) |
| BVA6 | password length | Nguyen Van BVA6 | bva6@eshop.com | Passwo1@ | Passwo1@ | Success: registered | LB (length=8) |
| BVA7 | password length | Nguyen Van BVA7 | bva7@eshop.com | Passwor1@ | Passwor1@ | Success: registered | LB+1 (length=9) |
| BVA8 | password length | Nguyen Van BVA8 | bva8@eshop.com | Password123456! | Password123456! | Success: registered | Interior (length=15) |
| BVA9 | special char boundary | Nguyen Van BVA9 | bva9@eshop.com | Password123@ | Password123@ | Success: registered | Valid special char (@) |
| BVA10 | special char boundary | Nguyen Van BVA10 | bva10@eshop.com | Password123# | Password123# | Error: password does not meet requirements | Invalid special char (#) |

### Pool B  Shopping Cart and Checkout

### FR-08: Checkout

### Domain Testing

### Boundary Value Analysis

### Pool C  Web Admin

### FR-15: Product management CRUD

### Domain Testing

### Boundary Value Analysis

### Pool D  Mobile App

### FR: Product listing and search

### Domain Testing

### Boundary Value Analysis