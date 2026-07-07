# FR-02: Login and Logout

## Feature Overview

FR-02 covers login and logout behavior for the EShop user and admin interfaces.

This specification is based on the available FR-02 UI screenshots:

- `feature-ui/ui-user-login.png`
- `feature-ui/ui-user-logout.png`
- `feature-ui/ui-admin-login.png`
- `feature-ui/ui-admin-logout.png`

The original feature label mentions "Login and account lockout", but no account lockout requirement is visible in the provided UI screenshots and no functional rule is currently specified for lockout behavior.

## Scope

Included:

- User login.
- User logout.
- Admin login.
- Admin logout.
- Authenticated session state only as needed to verify login and logout.

Excluded:

- Forgot password link.
- Registration link.
- Cart navigation.
- Admin sidebar navigation.
- Admin non-logout navigation/content.
- Account lockout behavior unless an explicit requirement is provided later.

## User Workflow

### User Login and Logout

1. User opens the user login screen.
2. User enters `Username`.
3. User enters `Mat khau`.
4. User clicks `Sign In`.
5. If login succeeds, the system displays an authenticated user navigation state.
6. User clicks `Thoat`.
7. The system logs the user out.

### Admin Login and Logout

1. Admin opens the admin login screen.
2. Admin enters `Email`.
3. Admin enters `Password`.
4. Admin clicks `Login`.
5. If login succeeds, the system displays the admin authenticated state.
6. Admin clicks `Dang xuat`.
7. The system logs the admin out.

## Inputs

| Input | Type | Required | Validation Rule | Source |
|---|---|---|---|---|
| Username | Text field | ASSUMPTION: required | No explicit validation rule visible | `ui-user-login.png` |
| Mat khau | Password field | ASSUMPTION: required | No explicit validation rule visible | `ui-user-login.png` |
| Email | Text/email field | ASSUMPTION: required | No explicit validation rule visible; ASSUMPTION: email-like credential expected from placeholder | `ui-admin-login.png` |
| Password | Password field | ASSUMPTION: required | No explicit validation rule visible | `ui-admin-login.png` |
| Authenticated user session | Hidden/system-generated state | ASSUMPTION: required after successful user login | Not directly visible; inferred from authenticated user UI | `ui-user-logout.png` |
| Authenticated admin session | Hidden/system-generated state | ASSUMPTION: required after successful admin login | Not directly visible; inferred from authenticated admin UI | `ui-admin-logout.png` |

## Actions

| Action | Actor | Source |
|---|---|---|
| Enter username | User | `ui-user-login.png` |
| Enter user password | User | `ui-user-login.png` |
| Click `Sign In` | User | `ui-user-login.png` |
| Click `Thoat` | Authenticated user | `ui-user-logout.png` |
| Enter admin email | Admin | `ui-admin-login.png` |
| Enter admin password | Admin | `ui-admin-login.png` |
| Click `Login` | Admin | `ui-admin-login.png` |
| Click `Dang xuat` | Authenticated admin | `ui-admin-logout.png` |

## Outputs

| Output | Source |
|---|---|
| User login form is displayed with `Username`, `Mat khau`, and `Sign In`. | `ui-user-login.png` |
| Authenticated user navigation state is displayed after successful login. | `ui-user-logout.png` |
| User logout action `Thoat` is visible in authenticated user state. | `ui-user-logout.png` |
| Admin login form is displayed with `Email`, `Password`, and `Login`. | `ui-admin-login.png` |
| Admin authenticated state is displayed after successful admin login. | `ui-admin-logout.png` |
| Admin logout action `Dang xuat` is visible in authenticated admin state. | `ui-admin-logout.png` |

## Validation Rules

Explicit validation rules:

- None visible in the provided screenshots.

ASSUMPTION:

- User login requires non-empty `Username`.
- User login requires non-empty `Mat khau`.
- Admin login requires non-empty `Email`.
- Admin login requires non-empty `Password`.
- Admin `Email` expects an email-like credential because the field placeholder is `Email`.
- Invalid credential behavior exists, but the error message and response behavior are unspecified.
- Logout clears the authenticated session.

## Explicit Requirements

- The user login screen provides `Username`, `Mat khau`, and `Sign In`.
- The authenticated user state provides `Thoat`.
- The admin login screen provides `Email`, `Password`, and `Login`.
- The authenticated admin state provides `Dang xuat`.

## Assumptions

- ASSUMPTION: User and admin login are both part of FR-02.
- ASSUMPTION: `Username`, `Mat khau`, `Email`, and `Password` are required.
- ASSUMPTION: Successful login creates an authenticated session.
- ASSUMPTION: `Thoat` logs out the authenticated user.
- ASSUMPTION: `Dang xuat` logs out the authenticated admin.
- ASSUMPTION: Account lockout is out of scope until explicit lockout requirements are provided.
