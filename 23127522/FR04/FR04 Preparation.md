# FR04 - Personal Profile Management - Preparation

## 1. Goal

This document prepares Domain Testing and Boundary Value Analysis for **FR04 - Personal Profile Management**.

Objectives:

- Identify input domains and partitions for profile update.
- Select boundary values for phone, name, address, authentication, and protected fields.
- Prepare a basis for manual execution, backend automation, bug reporting, and AI gap analysis.

## 2. Test Setup

According to `eshop-sut/setup_guide.md`, FR04 testing requires:

- Backend API: `eshop-sut/backend`
  - Install dependencies if needed: `npm install`
  - Seed/reset database if needed: `node database.js`
  - Start server: `node server.js`
  - Default URL: `http://localhost:3000`
- Frontend Web: `eshop-sut/frontend-web`
  - Install dependencies if needed: `npm install`
  - Start app: `npm run dev`
  - Common URL: `http://localhost:5173`

Web Admin is not required for FR04 because FR04 is a normal-user profile feature.

## 3. Scope

FR04 allows an authenticated user to update their own personal profile:

- `name`: full name.
- `phone`: phone number.
- `shipping_address`: default shipping address.

Fields that must not be changed through FR04:

- `email`.
- `role`.
- Another user's profile.

Out of scope:

- Order history.
- Order cancellation.
- Admin features.

## 4. Sources

- `eshop-sut/README.md`, FR04 section.
- `eshop-sut/api_specification.md`, `GET /api/users/me` and `PUT /api/users/me`.
- `eshop-sut/frontend-web/src/pages/Profile.jsx`.
- `eshop-sut/backend/server.js`.
- HW02 requirement section 6.

## 5. Business Rules

| ID | Rule | Expected behavior |
| --- | --- | --- |
| BR1 | Authentication required | Only a user with a valid token can view or update profile data. |
| BR2 | Self-profile only | A user can update only their own profile; server identity must come from the JWT token. |
| BR3 | Editable fields | Only `name`, `phone`, and `shipping_address` may be updated. |
| BR4 | Email protection | `email` must not be changed through UI or profile update API. |
| BR5 | Role protection | `role` must not be changed through UI or profile update API. |
| BR6 | Phone format | A valid phone starts with `0`, contains digits only, and has 10-11 digits. |
| BR7 | Name validity | `name` must not be empty or whitespace-only. |
| BR8 | Address validity | `shipping_address` must not be empty or whitespace-only if treated as required. |

## 6. Domain Variables

| ID | Variable | Valid domain | Invalid domain |
| --- | --- | --- | --- |
| DV1 | Authentication state | Valid token | Missing token, invalid token, expired token |
| DV2 | User identity | User id from token | Client-supplied `user_id` for another user |
| DV3 | `name` | Non-empty string, not whitespace-only | Empty, whitespace-only, `null`, wrong type |
| DV4 | `phone` | 10-11 digit string starting with `0` | 9 digits, 12 digits, not starting with `0`, letters, special characters, spaces, empty, `null` |
| DV5 | `shipping_address` | Non-empty string, not whitespace-only | Empty, whitespace-only, `null`, wrong type |
| DV6 | Protected fields | No `email` or `role` in request body | Contains `email`, `role`, or both |
| DV7 | Request source | Valid UI request | Direct API request used to bypass UI validation |

## 7. Domain Partitions

### Authentication

- A1: Valid token.
- A2: Missing token.
- A3: Invalid token.
- A4: Expired token.

### Name

- N1: Normal ASCII name.
- N2: Vietnamese name with accents.
- N3: One-character name.
- N4: Empty name.
- N5: Whitespace-only name.
- N6: `null` or wrong data type.

### Phone

- P1: Valid, starts with `0`, 10 digits.
- P2: Valid, starts with `0`, 11 digits.
- P3: Invalid, 9 digits.
- P4: Invalid, 12 digits.
- P5: Invalid, 10-11 digits but not starting with `0`.
- P6: Invalid, contains letters.
- P7: Invalid, contains separators, special characters, or spaces.
- P8: Empty or `null`.

### Shipping Address

- S1: Valid address with letters and numbers.
- S2: Valid address with comma, slash, or dash.
- S3: One-character address.
- S4: Empty address.
- S5: Whitespace-only address.
- S6: `null` or wrong data type.

### Protected Fields

- F1: Request contains only allowed fields.
- F2: Request includes `email`.
- F3: Request includes `role`.
- F4: Request includes both `email` and `role`.
- F5: Request includes another user's `user_id`.

## 8. Boundary Value Candidates

| ID | Variable | Below boundary | At boundary | Above boundary | Expected |
| --- | --- | --- | --- | --- | --- |
| B1 | Phone lower length | 9 digits | 10 digits | 11 digits | Invalid, valid, valid |
| B2 | Phone upper length | 10 digits | 11 digits | 12 digits | Valid, valid, invalid |
| B3 | Phone first digit | Starts with `1` | Starts with `0` | N/A | Invalid, valid |
| B4 | Name empty/min | Empty | 1 character | Normal name | Invalid, needs confirmation, valid |
| B5 | Address empty/min | Empty | 1 character | Full address | Invalid/needs confirmation, needs confirmation, valid |
| B6 | Authentication | No token | Valid token | Invalid/expired token | Invalid, valid, invalid |
| B7 | Protected fields | No protected field | Contains `email` or `role` | Contains both | Valid, must be blocked or ignored, must be blocked or ignored |

## 9. Key Risks

| Risk ID | Observation | Planned verification |
| --- | --- | --- |
| R1 | UI regex in `Profile.jsx` may require phone to start with `1-9`, which conflicts with the spec requiring `0`. | Test phone `0912345678` through UI. |
| R2 | UI placeholder suggests `0912345678`, but validation may reject it. | Test update with the placeholder-format phone. |
| R3 | Backend `PUT /api/users/me` may process `role` if it is sent in the request body. | Send API request with `role=admin` and verify role after update. |
| R4 | Backend may lack server-side validation for `phone`, `name`, and `shipping_address`. | Send invalid inputs directly through API. |
| R5 | API update returns a generic message; `GET /api/users/me` is needed to verify persisted data. | After each valid/invalid update, call GET or refresh UI. |

## 10. Execution Checklist

- [ ] Start backend.
- [ ] Start frontend web.
- [ ] Log in as a normal user.
- [ ] Record the initial profile data.
- [ ] Execute test cases in `FR04 Test Cases.md`.
- [ ] Fill in `Actual Result`, `Status`, `Evidence`, and `Bug ID`.
- [ ] Capture screenshot or save request/response for failed cases.
- [ ] Create GitHub Issues for confirmed bugs.
- [ ] Update AI gap analysis.
