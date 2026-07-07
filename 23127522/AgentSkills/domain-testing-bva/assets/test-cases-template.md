# <FEATURE_ID> - <Feature Name> - Test Cases

## 1. Test Environment

| Item | Value |
| --- | --- |
| Feature | <FEATURE_ID> - <Feature Name> |
| Backend URL | `<backend URL>` |
| Frontend/Admin/Mobile URL | `<URL>` |
| API under test | `<endpoints>` |
| Test account | TBD |
| Browser/device | TBD |
| Test date | TBD |

## 2. Frontend/UI Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <FEATURE>-FE-001 | <purpose> | <preconditions> | <data> | 1. <step> | <expected> | TBD | Not run | TBD | TBD |

## 3. Backend/API Test Cases

| TC ID | Purpose | Preconditions | Request | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <FEATURE>-BE-001 | <purpose> | <preconditions> | `<request>` | 1. <step> | <expected> | TBD | Not run | TBD | TBD |

## 4. Boundary Coverage

| Boundary ID | Covered by | Values |
| --- | --- | --- |
| B1 | <test ids> | <values> |

## 5. API Request Samples

```http
PUT /api/example HTTP/1.1
Host: localhost:3000
Authorization: Bearer <token>
Content-Type: application/json

{
  "field": "value"
}
```

## 6. Confirmed Bugs

### BUG-<FEATURE>-001 - <title>

| Field | Detail |
| --- | --- |
| Feature | <FEATURE_ID> |
| Related test case | <TC ID> |
| Severity | <severity> |
| Preconditions | <preconditions> |
| Test data | <data> |
| Expected result | <expected> |
| Actual result | <actual> |
| Evidence | <evidence> |
| Notes | <notes> |
