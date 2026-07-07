# FR17 - Coupon Management CRUD - Test Cases

## 1. Test Environment

| Item | Value |
| --- | --- |
| Feature | FR17 - Coupon Management CRUD |
| Backend URL | `http://localhost:3000` |
| Web Admin URL | `http://localhost:5174` |
| API under test | `GET /api/coupons`, `POST /api/admin/coupons`, `DELETE /api/admin/coupons/:id` |
| Admin account | `admin@eshop.com` / `Admin123!` |
| Normal user account | `test@eshop.com` / `Test1234!` |
| Browser | TBD |
| Test date | TBD |

## 2. Execution Strategy

Test FR17 in two layers:

- **Frontend/UI tests (`FR17-FE-*`)**: verify Web Admin login, Coupon tab, visible fields, form validation, create flow, delete flow, table refresh, and form requirement behavior.
- **Backend/API tests (`FR17-BE-*`)**: verify token/role authorization, required fields, enum validation, numeric boundaries, uniqueness, persistence, delete behavior, hidden-field bypass, and missing update support.

After each create/delete API test:

1. Call `GET http://localhost:3000/api/coupons` with admin token.
2. Confirm the target coupon is created/deleted.
3. If the test is invalid, confirm the coupon list did not change unexpectedly.

## 3. Token Setup for Backend Tests

Admin login request:

```http
POST /api/login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "admin@eshop.com",
  "password": "Admin123!"
}
```

Normal user login request:

```http
POST /api/login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "test@eshop.com",
  "password": "Test1234!"
}
```

Use returned token:

```http
Authorization: Bearer <token>
Content-Type: application/json
```

## 4. Frontend/UI Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR17-FE-001 | Verify Admin UI requires login | User is not logged in to Web Admin | N/A | 1. Open `http://localhost:5174`. | Admin login form is shown. Coupon management UI is not visible. | Admin login form is shown; coupon management UI is not accessible before login. | Passed | Manual UI observation | N/A |
| FR17-FE-002 | Reject normal user login to Admin UI | Backend running; normal user exists | `test@eshop.com` / `Test1234!` | 1. Open Web Admin. 2. Login with normal user. | UI rejects login and does not store `adminToken`. | UI rejects normal user login to Admin UI. | Passed | Manual UI observation | N/A |
| FR17-FE-003 | Admin can open Coupon tab and view coupons | Admin logged in | Seed coupons exist | 1. Login as admin. 2. Click `Ma Giam Gia`. | Coupon table is visible and shows existing coupons such as `SAVE10`, `BIGBUY`, `VIP100`, `EXPIRED`. | Admin can open the Coupon tab and view existing coupons. | Passed | Manual UI observation | N/A |
| FR17-FE-004 | Create valid percent coupon from UI | Admin logged in; coupon code does not exist | `code=FR17P10`, `type=percent`, `discount_value=10`, `min_order_amount=0`, `expired_at=2099-12-31`, `max_uses_per_user=1` | 1. Open Coupon tab. 2. Fill fields. 3. Click create. 4. Observe table. | Coupon is created and appears in table with exact values. | Valid percent coupon is created and appears in the table. | Passed | Manual UI observation | N/A |
| FR17-FE-005 | Create valid fixed coupon from UI | Admin logged in; coupon code does not exist | `code=FR17F50`, `type=fixed`, `discount_value=50000`, `min_order_amount=100000`, `expired_at=2099-12-31`, `max_uses_per_user=2` | 1. Fill valid fixed coupon. 2. Submit. | Coupon is created and displayed as fixed amount. | Valid fixed coupon is created and displayed in the table. | Passed | Manual UI observation | N/A |
| FR17-FE-006 | UI converts coupon code to uppercase | Admin logged in | Type `fr17lower` in code input | 1. Type lowercase code. 2. Observe input before submit. | Input value becomes uppercase `FR17LOWER`. | Cannot observe lowercase intermediate value because the input only allows/keeps uppercase text. | Blocked / Not applicable | Manual UI observation | N/A |
| FR17-FE-007 | UI blocks empty required code | Admin logged in | `code=""`, other fields valid | 1. Leave code empty. 2. Submit. | Browser/UI blocks submit; no coupon is created. | UI blocks empty code; no coupon is created. | Passed | Manual UI observation | N/A |
| FR17-FE-008 | UI blocks empty discount value | Admin logged in | `discount_value=""`, other fields valid | 1. Leave discount value empty. 2. Submit. | Browser/UI blocks submit; no coupon is created. | UI blocks empty discount value. | Passed | Manual UI observation | N/A |
| FR17-FE-009 | UI blocks empty expiry date | Admin logged in | `expired_at=""`, other fields valid | 1. Leave expiry date empty. 2. Submit. | Browser/UI blocks submit; no coupon is created. | UI blocks empty expiry date. | Passed | Manual UI observation | N/A |
| FR17-FE-010 | UI blocks max uses below 1 | Admin logged in | `max_uses_per_user=0` | 1. Enter 0 in max uses field. 2. Submit. | UI/browser rejects value below min 1; no coupon is created. | UI blocks max uses value below 1. | Passed | Manual UI observation | N/A |
| FR17-FE-011 | UI handles duplicate code error | Admin logged in | `code=SAVE10`, other fields valid | 1. Fill duplicate code. 2. Submit. | UI shows a clear duplicate/error message; existing `SAVE10` remains unchanged. | UI/backend shows duplicate-code warning/error; duplicate coupon is not created. | Passed | Manual UI observation | N/A |
| FR17-FE-012 | UI should reject zero discount value | Admin logged in | `discount_value=0`, other fields valid | 1. Fill zero discount. 2. Submit. | UI or backend rejects because discount must be positive. | UI allows `discount_value=0` and creates a new coupon. | Failed | `bugs_screenshot/FR17/BUG-FR17-FE-012.png` | BUG-FR17-003 |
| FR17-FE-013 | UI should reject negative min order amount | Admin logged in | `min_order_amount=-1`, other fields valid | 1. Fill negative min order. 2. Submit. | UI or backend rejects because min order amount must be >= 0. | UI allows `min_order_amount=-1` and creates/adds the coupon. | Failed | `bugs_screenshot/FR17/BUG-FR17-FE-013.png` | BUG-FR17-004 |
| FR17-FE-014 | Delete coupon from UI | Admin logged in; test coupon exists | Coupon `FR17DEL` created before test | 1. Find test coupon. 2. Click `Xoa`. 3. Refresh/list again. | Only the selected coupon is deleted from the table. | Selected coupon is deleted from the table. | Passed | Manual UI observation | N/A |
| FR17-FE-015 | Check whether delete requires confirmation | Admin logged in; test coupon exists | Coupon `FR17CONFIRM` | 1. Click delete. 2. Observe whether confirmation dialog appears. | If delete is destructive, UI should ask for confirmation before deletion. If spec does not require confirmation for FR17, record actual behavior. | UI deletes without asking for confirmation. | Failed | Manual UI observation | BUG-FR17-010 |
| FR17-FE-016 | Required fields should have `*` marker per FR22 | Admin logged in | Coupon form labels | 1. Open Coupon tab. 2. Inspect required labels. | All required fields show `*` beside labels. | Required form labels do not show `*` markers. | Failed | Manual UI observation | BUG-FR17-009 |
| FR17-FE-017 | Error message position follows FR22 | Admin logged in | Invalid create data, e.g. duplicate code | 1. Submit invalid form. 2. Observe error placement. | Error message appears above submit button, not below it. | Duplicate code shows a SQL/duplicate warning, but placement and FR22 compliance still need confirmation. | Needs review | Manual UI observation | N/A |
| FR17-FE-018 | Update/edit support check | Admin logged in; coupon table visible | Existing coupon | 1. Inspect Coupon table and form. 2. Look for Edit/Update action. | If full CRUD is required, UI should provide edit/update. Current FR17 spec only says Add/View/Delete; if no edit exists, record as spec/API gap. | Coupon UI supports create and delete only; no update/edit action is available. | Failed | `bugs_screenshot/FR17/BUG-FR17-FE-018.png` | BUG-FR17-008 |

## 5. Backend/API Test Cases

| TC ID | Purpose | Preconditions | Request | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR17-BE-001 | Reject list coupons without token | Backend running | `GET /api/coupons` without `Authorization` | 1. Send request without token. | Backend returns 401/403. | TBD | Not run | TBD | TBD |
| FR17-BE-002 | Reject list coupons with invalid token | Backend running | `GET /api/coupons` with `Bearer invalid-token` | 1. Send request with invalid token. | Backend returns 401/403. | TBD | Not run | TBD | TBD |
| FR17-BE-003 | Reject list coupons with normal user token | Normal user token available | `GET /api/coupons` with user token | 1. Login as normal user. 2. Send GET coupons. | Backend rejects because coupon management/listing for admin should require admin role. | TBD | Not run | TBD | TBD |
| FR17-BE-004 | Admin can list coupons | Admin token available | `GET /api/coupons` with admin token | 1. Login as admin. 2. Send GET coupons. | Backend returns coupon array with seed coupons. | TBD | Not run | TBD | TBD |
| FR17-BE-005 | Reject create coupon without token | Backend running | `POST /api/admin/coupons` without token, valid body | 1. Send valid create request without token. | Backend returns 401/403 and no coupon is created. | TBD | Not run | TBD | TBD |
| FR17-BE-006 | Reject create coupon with invalid token | Backend running | `POST /api/admin/coupons` with invalid token | 1. Send valid create request with invalid token. | Backend returns 401/403 and no coupon is created. | TBD | Not run | TBD | TBD |
| FR17-BE-007 | Reject create coupon with normal user token | Normal user token available | `POST /api/admin/coupons` with user token and valid body | 1. Login normal user. 2. Send create request. 3. GET coupons with admin token. | Backend rejects because only admin may create coupons. | TBD | Not run | TBD | TBD |
| FR17-BE-008 | Create valid percent coupon | Admin token available; code is unique | Body `{ "code": "FR17P01", "type": "percent", "discount_value": 10, "min_order_amount": 0, "expired_at": "2099-12-31", "max_uses_per_user": 1 }` | 1. Send POST. 2. GET coupons. | Backend returns success and list contains exact coupon values. | TBD | Not run | TBD | TBD |
| FR17-BE-009 | Create valid fixed coupon | Admin token available; code is unique | Body `{ "code": "FR17F01", "type": "fixed", "discount_value": 50000, "min_order_amount": 100000, "expired_at": "2099-12-31", "max_uses_per_user": 2 }` | 1. Send POST. 2. GET coupons. | Backend returns success and list contains exact coupon values. | TBD | Not run | TBD | TBD |
| FR17-BE-010 | Reject duplicate code | Admin token available; `SAVE10` exists | Body with `code="SAVE10"` and otherwise valid fields | 1. Send POST duplicate. 2. GET coupons. | Backend rejects duplicate code; existing coupon remains unchanged. | TBD | Not run | TBD | TBD |
| FR17-BE-011 | Reject empty code | Admin token available | Body `{ "code": "", "type": "percent", "discount_value": 10, "min_order_amount": 0, "expired_at": "2099-12-31", "max_uses_per_user": 1 }` | 1. Send POST. 2. GET coupons. | Backend rejects empty code; no empty-code coupon is created. | TBD | Not run | TBD | TBD |
| FR17-BE-012 | Reject whitespace-only code | Admin token available | Body with `code="   "` and other fields valid | 1. Send POST. 2. GET coupons. | Backend trims/rejects whitespace-only code. | TBD | Not run | TBD | TBD |
| FR17-BE-013 | Reject missing code field | Admin token available | Body missing `code` | 1. Send POST. 2. GET coupons. | Backend rejects missing required code. | TBD | Not run | TBD | TBD |
| FR17-BE-014 | Reject invalid type enum | Admin token available | Body with `type="percentage"` | 1. Send POST. 2. GET coupons. | Backend rejects type outside `percent`/`fixed`. | TBD | Not run | TBD | TBD |
| FR17-BE-015 | Reject missing type | Admin token available | Body missing `type` | 1. Send POST. | Backend rejects missing required type. | TBD | Not run | TBD | TBD |
| FR17-BE-016 | Reject zero discount value boundary | Admin token available | Body with `discount_value=0` | 1. Send POST. 2. GET coupons. | Backend rejects because discount value must be positive. | TBD | Not run | TBD | TBD |
| FR17-BE-017 | Accept minimum positive discount value | Admin token available; code unique | Body with `discount_value=1` | 1. Send POST. 2. GET coupons. | Backend creates coupon successfully. | TBD | Not run | TBD | TBD |
| FR17-BE-018 | Reject negative discount value | Admin token available | Body with `discount_value=-1` | 1. Send POST. 2. GET coupons. | Backend rejects negative discount. | TBD | Not run | TBD | TBD |
| FR17-BE-019 | Reject non-numeric discount value | Admin token available | Body with `discount_value="abc"` | 1. Send POST. | Backend rejects wrong type/value. | TBD | Not run | TBD | TBD |
| FR17-BE-020 | Reject negative min order amount boundary | Admin token available | Body with `min_order_amount=-1` | 1. Send POST. | Backend rejects because min order amount must be >= 0. | TBD | Not run | TBD | TBD |
| FR17-BE-021 | Accept min order amount at boundary 0 | Admin token available; code unique | Body with `min_order_amount=0` | 1. Send POST. 2. GET coupons. | Backend creates coupon successfully. | TBD | Not run | TBD | TBD |
| FR17-BE-022 | Accept min order amount above boundary | Admin token available; code unique | Body with `min_order_amount=1` | 1. Send POST. 2. GET coupons. | Backend creates coupon successfully. | TBD | Not run | TBD | TBD |
| FR17-BE-023 | Reject missing expiry date | Admin token available | Body missing `expired_at` | 1. Send POST. | Backend rejects missing expiry date. | TBD | Not run | TBD | TBD |
| FR17-BE-024 | Reject invalid expiry date format | Admin token available | Body with `expired_at="not-a-date"` | 1. Send POST. | Backend rejects invalid date. | TBD | Not run | TBD | TBD |
| FR17-BE-025 | Clarify past expiry date behavior | Admin token available; code unique | Body with `expired_at="2020-01-01"` | 1. Send POST. 2. GET coupons. | Needs confirmation: FR17 requires expiry date but does not say admin cannot create already-expired coupons. Record actual behavior. | TBD | Not run | TBD | TBD |
| FR17-BE-026 | Reject max uses below boundary | Admin token available | Body with `max_uses_per_user=0` | 1. Send POST. | Backend rejects because max uses per user must be >= 1. | TBD | Not run | TBD | TBD |
| FR17-BE-027 | Accept max uses at boundary 1 | Admin token available; code unique | Body with `max_uses_per_user=1` | 1. Send POST. 2. GET coupons. | Backend creates coupon successfully. | TBD | Not run | TBD | TBD |
| FR17-BE-028 | Accept max uses above boundary 2 | Admin token available; code unique | Body with `max_uses_per_user=2` | 1. Send POST. 2. GET coupons. | Backend creates coupon successfully. | TBD | Not run | TBD | TBD |
| FR17-BE-029 | Reject wrong JSON types | Admin token available | Body `{ "code": 123, "type": true, "discount_value": "ten", "min_order_amount": [], "expired_at": {}, "max_uses_per_user": "one" }` | 1. Send POST. | Backend rejects wrong data types. | TBD | Not run | TBD | TBD |
| FR17-BE-030 | Extra field injection should be ignored/rejected | Admin token available | Valid body plus `{ "id": 1, "is_active": 0 }` | 1. Send POST. 2. GET coupons. | Backend should not let client override protected fields such as id/is_active. | TBD | Not run | TBD | TBD |
| FR17-BE-031 | Reject delete without token | Existing test coupon id available | `DELETE /api/admin/coupons/:id` without token | 1. Send DELETE without token. 2. GET coupons. | Backend returns 401/403 and coupon remains. | TBD | Not run | TBD | TBD |
| FR17-BE-032 | Reject delete with invalid token | Existing test coupon id available | `DELETE /api/admin/coupons/:id` with invalid token | 1. Send DELETE. 2. GET coupons. | Backend returns 401/403 and coupon remains. | TBD | Not run | TBD | TBD |
| FR17-BE-033 | Reject delete with normal user token | Existing test coupon id available; normal user token available | `DELETE /api/admin/coupons/:id` with user token | 1. Send DELETE. 2. GET coupons with admin token. | Backend rejects because only admin may delete coupons. | TBD | Not run | TBD | TBD |
| FR17-BE-034 | Delete existing coupon as admin | Admin token available; create `FR17DELAPI` first | `DELETE /api/admin/coupons/<created_id>` | 1. Create test coupon. 2. Delete it. 3. GET coupons. | Backend returns success and target coupon no longer exists. | TBD | Not run | TBD | TBD |
| FR17-BE-035 | Delete non-existing coupon id | Admin token available | `DELETE /api/admin/coupons/999999` | 1. Send DELETE. 2. GET coupons. | Backend should return 404 or clear not-found error; list remains unchanged. | TBD | Not run | TBD | TBD |
| FR17-BE-036 | Delete invalid id format | Admin token available | `DELETE /api/admin/coupons/abc` | 1. Send DELETE. | Backend rejects invalid id format. | TBD | Not run | TBD | TBD |
| FR17-BE-037 | Update endpoint support check | Admin token available; test coupon exists | `PUT /api/admin/coupons/:id` with valid update body | 1. Send PUT request. | If full CRUD is required, update should be supported. If no update endpoint exists, record as spec/API gap. | TBD | Not run | TBD | TBD |

## 6. Boundary Coverage

| Boundary ID | Covered by | Values |
| --- | --- | --- |
| B1 - `discount_value > 0` | FR17-BE-016, FR17-BE-017, FR17-BE-018 | `0`, `1`, `-1` |
| B2 - `min_order_amount >= 0` | FR17-BE-020, FR17-BE-021, FR17-BE-022 | `-1`, `0`, `1` |
| B3 - `max_uses_per_user >= 1` | FR17-BE-026, FR17-BE-027, FR17-BE-028 | `0`, `1`, `2` |
| B4 - `code` uniqueness | FR17-BE-008, FR17-BE-010 | new code, duplicate `SAVE10` |
| B5 - delete id state | FR17-BE-034, FR17-BE-035, FR17-BE-036 | existing id, non-existing id, invalid id |
| B6 - role authorization | FR17-BE-001 to FR17-BE-007, FR17-BE-031 to FR17-BE-033 | no token, invalid token, user token, admin token |
| B7 - expiry date | FR17-BE-023, FR17-BE-024, FR17-BE-025 | missing, invalid, past date |

## 7. API Request Samples

### 7.1. List coupons

```http
GET /api/coupons HTTP/1.1
Host: localhost:3000
Authorization: Bearer <admin-token>
```

### 7.2. Create valid percent coupon

```http
POST /api/admin/coupons HTTP/1.1
Host: localhost:3000
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "code": "FR17P01",
  "type": "percent",
  "discount_value": 10,
  "min_order_amount": 0,
  "expired_at": "2099-12-31",
  "max_uses_per_user": 1
}
```

### 7.3. Create valid fixed coupon

```http
POST /api/admin/coupons HTTP/1.1
Host: localhost:3000
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "code": "FR17F01",
  "type": "fixed",
  "discount_value": 50000,
  "min_order_amount": 100000,
  "expired_at": "2099-12-31",
  "max_uses_per_user": 2
}
```

### 7.4. Delete coupon

```http
DELETE /api/admin/coupons/<coupon_id> HTTP/1.1
Host: localhost:3000
Authorization: Bearer <admin-token>
```

### 7.5. Normal user bypass check

```http
POST /api/admin/coupons HTTP/1.1
Host: localhost:3000
Authorization: Bearer <normal-user-token>
Content-Type: application/json

{
  "code": "USERBYPASS",
  "type": "percent",
  "discount_value": 10,
  "min_order_amount": 0,
  "expired_at": "2099-12-31",
  "max_uses_per_user": 1
}
```

Expected: request must be rejected because normal users are not admins.

## 8. Automation Plan

Create backend automation after manual review or when ready:

| File | Purpose |
| --- | --- |
| `FR17/fr17-be-automation.mjs` | Login admin and user, run backend/API cases, verify persistence with `GET /api/coupons`. |
| `FR17/fr17-be-automation-report.md` | Store total passed/failed, response snippets, and suggested bug mapping. |

Recommended automation flow:

1. Login admin and normal user.
2. Snapshot coupon list.
3. Run auth cases for list/create/delete.
4. Run valid create cases with unique timestamped codes.
5. Run invalid domain cases one variable at a time.
6. Run delete cases on automation-created coupons only.
7. Generate Markdown report.
8. Clean up automation-created coupons where possible.

Do not automate destructive delete against seed coupons such as `SAVE10`, `BIGBUY`, `VIP100`, or `EXPIRED`.

## 9. Bug Report Template

```md
### BUG-FR17-XXX - <title>

| Field | Detail |
| --- | --- |
| Feature | FR17 - Coupon Management CRUD |
| Related test case | FR17-... |
| Severity | Critical / High / Medium / Low |
| Preconditions | <state before test> |
| Test data | <input/request> |
| Expected result | <from spec> |
| Actual result | <observed behavior> |
| Evidence | <screenshot/request/response/report> |
| Notes | <root cause or risk> |
```

## 10. Potential Bug Mapping

These are not confirmed until execution:

| Potential Bug ID | Related cases | Possible issue | Severity |
| --- | --- | --- | --- |
| BUG-FR17-001 | FR17-BE-003, FR17-BE-007, FR17-BE-033 | Backend admin coupon APIs allow normal user token because only token existence is checked. | Critical |
| BUG-FR17-002 | FR17-BE-011 to FR17-BE-015 | Backend accepts missing/empty/invalid `code` or `type`. | High |
| BUG-FR17-003 | FR17-BE-016, FR17-BE-018, FR17-BE-019 | Backend accepts invalid `discount_value`. | High |
| BUG-FR17-004 | FR17-BE-020 | Backend accepts negative `min_order_amount`. | High |
| BUG-FR17-005 | FR17-BE-023, FR17-BE-024 | Backend accepts missing or invalid `expired_at`. | Medium |
| BUG-FR17-006 | FR17-BE-026, FR17-BE-029 | Backend accepts invalid `max_uses_per_user` or wrong data types. | High |
| BUG-FR17-007 | FR17-BE-035, FR17-BE-036 | Delete returns success for invalid/non-existing coupon id. | Medium |
| BUG-FR17-008 | FR17-FE-018, FR17-BE-037 | Missing update/edit support if full CRUD is required by assignment interpretation. | Medium |
| BUG-FR17-009 | FR17-FE-016, FR17-FE-017 | Coupon form does not meet FR22 form requirements. | Low/Medium |
| BUG-FR17-010 | FR17-FE-015 | Delete action does not ask for confirmation before destructive coupon deletion. | Medium |

## 11. AI Gap Analysis

Fill after execution.

| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | TBD | Manual execution / API automation | TBD | TBD | TBD |

Likely AI gaps to watch:

- AI may assume `/api/admin/coupons` checks admin role because the path contains `/admin`, but implementation must be tested with a normal user token.
- AI may trust UI `required` and `type=number` validation, but backend can be bypassed with direct JSON requests.
- AI may miss the CRUD wording mismatch: FR17 says Add/View/Delete in README, while the task label says CRUD.
- AI may generate delete tests that accidentally remove seed coupons; automation should create and delete its own test coupons.
