# Report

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

During the test design phase, the AI assistant failed to automatically define upper boundary constraints for the `total_amount` and `shipping_address` fields, and completely missed critical business logic validation requirements.

**Reason**: The failure of the AI tool to identify these gaps can be attributed to the following factors:

**Context-Bound Rigidness**: The AI operates strictly as a context-driven engine. Because the provided System Under Test (SUT) specification in `README.md` that the AI automatically read did not explicitly define upper bound limits for `total_amount` and `shipping_address`, the AI treated these domains as unbounded or assumed default constraints without validating their security implications.

**Inability to Infer Business Logic Requirements**: AI models lack the domain expertise to autonomously identify business logic vulnerabilities. The AI failed to recognize that:
- The `total_amount` must be recalculated server-side to prevent price manipulation attacks
- The shopping cart must be cleared after successful checkout to maintain transaction integrity
- The `total_amount` value sent by clients should never be trusted without server-side verification

These are implicit security and business requirements that require real-world e-commerce domain knowledge, which the AI cannot infer from specifications alone.

**Human Mitigation & Adjustments**: To close this gap, human intervention was required. I leveraged industry best practices and defensive programming principles to:
- Introduce upper boundary test cases for `shipping_address` (max 500 characters)
- Define maximum limit for `total_amount` (max 100,000,000 VND)
- Add test cases to verify server-side amount recalculation
- Add test cases to verify cart clearance after checkout

**Execution Results**: 11 out of 23 test cases failed, exposing critical financial security vulnerabilities (price manipulation) and business logic failures (cart not cleared).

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

During the test design phase, the AI assistant failed to automatically define an upper boundary constraint for the `price` field and did not proactively suggest test cases for cross-functional requirements (authentication/authorization from FR-12).

**Reason**: The failure of the AI tool to identify these gaps can be attributed to the following factors:

**Context-Bound Rigidness**: The AI operates strictly as a context-driven engine. Because the provided System Under Test (SUT) specification in `README.md` that the AI automatically read did not explicitly define an upper bound limit for `price`, the AI treated the domain as having only a lower boundary (price ≥ 1). Without explicit constraints, the AI cannot infer realistic business limits.

**Inability to Infer Cross-Feature Dependencies**: AI models struggle to autonomously connect requirements across multiple features. Although FR-12 (Access Control) explicitly states that Create/Update/Delete operations require admin authentication, the AI did not proactively integrate FR-12 constraints into FR-15 test design unless explicitly prompted. This demonstrates the AI's limitation in understanding implicit requirement dependencies and cross-functional testing scope.

**Lack of Security-First Mindset**: The AI did not prioritize security testing patterns such as:
- Testing authentication bypass scenarios
- Testing authorization privilege escalation
- Testing data isolation in multi-record update operations

These require a security-aware testing mindset that AI tools currently lack without explicit guidance.

**Human Mitigation & Adjustments**: To close this gap, human intervention was required. I:
- Defined upper boundary for `price` based on business context (max 100,000,000 VND, aligned with FR-08)
- Manually integrated FR-12 authentication/authorization test cases into FR-15 test suite
- Added specific test cases for update isolation verification

**Execution Results**: 26 out of 57 test cases failed, revealing:
- Complete absence of authentication and authorization controls
- Critical data corruption bug (update isolation violation - all products renamed instead of target product)
- No input validation for any field (name, price, category_id)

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

During the test design phase, the AI assistant failed to automatically define length constraints for the `search` input field and did not proactively suggest security-focused test cases (SQL Injection, XSS) without explicit prompting.

**Reason**: The failure of the AI tool to identify these gaps can be attributed to the following factors:

**Context-Bound Rigidness**: The AI operates strictly as a context-driven engine. Because the provided System Under Test (SUT) specification in `README.md` that the AI automatically read did not explicitly define a maximum length for the `search` parameter, the AI treated it as an unbounded string input. Without explicit constraints in the specification, the AI cannot infer realistic input limits.

**Inability to Infer Security Requirements**: AI models lack inherent security expertise and cannot autonomously identify OWASP Top 10 vulnerabilities unless explicitly instructed. The AI failed to recognize that:
- User input in search queries is a primary SQL Injection attack vector
- Search keywords displayed on UI are Reflected XSS attack vectors
- Product names from database are Stored XSS attack vectors

These security test cases require specialized security testing knowledge (penetration testing mindset) that general-purpose AI assistants do not possess without explicit security-focused prompts.

**Prompt Quality Dependency**: The quality and completeness of AI-generated test cases are heavily dependent on the specificity and security-awareness of the input prompt. A generic prompt like "generate test cases for product search" will not trigger security test case generation, whereas a prompt like "generate test cases including SQL injection and XSS attack scenarios" will.

**Human Mitigation & Adjustments**: To close this gap, human intervention was required. I:
- Defined maximum length constraint for `search` keyword (max 100 characters)
- Manually crafted SQL Injection test cases with realistic attack payloads
- Manually crafted Reflected XSS and Stored XSS test cases
- Added UI/UX and accessibility test cases based on mobile app best practices

**Execution Results**: 9 out of 15 test cases failed, uncovering:
- Critical SQL Injection vulnerability allowing full database compromise
- Critical Stored XSS and Reflected XSS vulnerabilities
- Multiple UI/UX violations (missing grid layout, no loading indicator, no empty state)
- Accessibility violation (missing alt attributes on images)
