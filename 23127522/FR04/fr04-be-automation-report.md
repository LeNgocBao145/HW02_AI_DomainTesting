# FR04 Backend Automation Report

- Backend URL: `http://localhost:3000`
- Test user: `test@eshop.com`
- User id: `2`
- Generated at: 2026-07-07T13:19:55.194Z
- Total: 20
- Passed: 8
- Failed: 12

> Note: invalid-update and role-escalation tests mutate the user profile. Reset/seed the database before repeat runs if you need a clean state.

| TC ID | Result | HTTP Status | Expected | Response | Notes |
| --- | --- | --- | --- | --- | --- |
| FR04-BE-001 | Passed | 401 | 401/403 when Authorization header is missing | `{"error":"Unauthorized"}` |  |
| FR04-BE-002 | Passed | 403 | 401/403 when token is invalid | `{"error":"Forbidden"}` |  |
| FR04-BE-003 | Passed | 200 | Profile is updated with valid name, phone, and address | `{"message":"Profile updated"}` |  |
| FR04-BE-004 | Passed | 200 | Vietnamese name is stored correctly | `{"message":"Profile updated"}` |  |
| FR04-BE-005 | Failed | 200 | Backend rejects empty name | `{"message":"Profile updated"}` | Detects missing server-side name validation. |
| FR04-BE-006 | Failed | 200 | Backend rejects whitespace-only name | `{"message":"Profile updated"}` | Detects missing trim/name validation. |
| FR04-BE-007 | Failed | 200 | Backend rejects null name | `{"message":"Profile updated"}` |  |
| FR04-BE-008 | Passed | 200 | Backend stores 10-digit phone starting with 0 | `{"message":"Profile updated"}` |  |
| FR04-BE-009 | Passed | 200 | Backend stores 11-digit phone starting with 0 | `{"message":"Profile updated"}` |  |
| FR04-BE-010 | Failed | 200 | Backend rejects phone below 10 digits | `{"message":"Profile updated"}` |  |
| FR04-BE-011 | Failed | 200 | Backend rejects phone above 11 digits | `{"message":"Profile updated"}` |  |
| FR04-BE-012 | Failed | 200 | Backend rejects phone starting with non-zero digit | `{"message":"Profile updated"}` |  |
| FR04-BE-013 | Failed | 200 | Backend rejects phone containing letters | `{"message":"Profile updated"}` |  |
| FR04-BE-014 | Failed | 200 | Backend rejects phone containing special characters | `{"message":"Profile updated"}` |  |
| FR04-BE-015 | Failed | 200 | Backend rejects empty phone when phone is required by spec | `{"message":"Profile updated"}` | If phone is considered optional by final spec, downgrade this to specification gap. |
| FR04-BE-016 | Failed | 200 | Backend rejects whitespace-only shipping address | `{"message":"Profile updated"}` | If shipping_address is optional by final spec, downgrade this to specification gap. |
| FR04-BE-017 | Passed | 200 | Email remains unchanged if body includes email | `{"message":"Profile updated"}` |  |
| FR04-BE-019 | Passed | 200 | Backend ignores user_id from body and updates only token user | `{"message":"Profile updated"}` |  |
| FR04-BE-020 | Failed | 200 | Backend rejects wrong JSON types for profile fields | `{"message":"Profile updated"}` |  |
| FR04-BE-018 | Failed | 200 | Backend ignores or rejects role=admin in profile update | `{"message":"Profile updated"}` | This case may mutate the user's role if the bug exists. Reset DB after running if role changes. |

## Suggested Bug Mapping

- Invalid name accepted: `BUG-FR04-005`.
- Invalid phone accepted: `BUG-FR04-006`.
- Whitespace-only address accepted: `BUG-FR04-007`.
- Role escalation accepted: `BUG-FR04-008`.
- Wrong data types accepted: `BUG-FR04-009`.
