# FR22 - Mobile Form Requirements - Preparation

## 1. Goal

Prepare Domain Testing and Boundary Value Analysis for FR22 on the Mobile app only.

This document intentionally limits FR22 coverage to `frontend-mobile/App.js`. Web user pages and Web Admin pages are out of scope for this feature test round.

FR22 mobile rules to verify:

- All required fields show `*` beside the visible label.
- Email fields use mobile email input behavior, such as `keyboardType="email-address"` and no auto-capitalization.
- Password fields hide the password value with `secureTextEntry`.
- Error messages appear above the submit button, not below it or only in an alert.
- Multi-step forms show a clear Step Indicator, such as `Buoc 1 / 2` and `Buoc 2 / 2`.

Backend/API behavior is only supporting context because the mobile app calls backend APIs. It is not the main scope for FR22 mobile UI testing.

## 2. Test Setup

| Item | Value |
| --- | --- |
| Feature | FR22 - Form Requirements |
| Scope | Mobile app only |
| Mobile app | `eshop-sut/frontend-mobile` |
| Run command | `cd eshop-sut/frontend-mobile && npm start` |
| Backend URL | `http://localhost:3000` or LAN backend IP configured in `API_URL` |
| Main source file | `frontend-mobile/App.js` |
| Test user | `test@eshop.com` / `Test1234!` |
| Device | Android emulator / iOS simulator / physical phone via Expo |

## 3. Source Context Read

| Source | Relevant findings |
| --- | --- |
| `eshop-sut/README.md` | FR22 requires required `*`, email input type, hidden password input, error above submit button, and Step Indicator for forms with 2+ steps. For mobile, HTML `type` maps to React Native equivalents. |
| `eshop-sut/frontend-mobile/App.js` | Mobile app contains Login, Register, Forgot Password, Profile, Product Detail, Cart, and Checkout forms in one React Native file. |
| `renderLogin` | Email field has `autoCapitalize="none"` but no `keyboardType="email-address"`. Password uses `secureTextEntry`. Login error is rendered after submit button. Labels do not visibly show `*`. |
| `renderRegister` | Name/email/password labels do not visibly show `*`. Email has `autoCapitalize="none"` but no email keyboard. Password uses `secureTextEntry`. Register error is rendered above fields and submit button. |
| `renderForgotPassword` | Flow has `forgotStep` state but no clear visible Step Indicator. Email field has no email keyboard. New password uses `secureTextEntry`. Some errors use `Alert.alert`. |
| `renderProfile` | Profile labels do not show required markers. Phone uses `keyboardType="phone-pad"`. Invalid phone/name errors use `Alert.alert`. |
| `renderProductDetail` | Quantity input uses `keyboardType="numeric"` and is normalized in logic, but the label does not show required/minimum marker. |
| `renderCheckout` | Coupon input uppercases code and disables apply for empty code. Coupon error appears below the apply button. |

## 4. Scope

In scope:

- Mobile Login form.
- Mobile Register form.
- Mobile Forgot Password 2-step form.
- Mobile Profile form.
- Mobile Product Detail quantity input.
- Mobile Checkout coupon form.
- React Native form properties such as `keyboardType`, `secureTextEntry`, `autoCapitalize`, visible labels, and inline error placement.
- Manual mobile testing with screenshots for UI/placement bugs.

Out of scope:

- Frontend Web pages.
- Web Admin pages.
- Full backend/API bypass testing.
- Full business validation already covered by FR01, FR03, FR04, FR09, and FR17.
- Visual design polish unless it affects FR22 compliance.

## 5. Business Rules

| ID | Rule | Expected mobile behavior |
| --- | --- | --- |
| BR1 | Required marker | Every required mobile form field has `*` beside the visible label. |
| BR2 | Email input | Email fields use email-optimized input behavior, preferably `keyboardType="email-address"` and `autoCapitalize="none"`. |
| BR3 | Password masking | Password fields use `secureTextEntry` and do not show plaintext. |
| BR4 | Error placement | Validation/API error is visible above the related submit button. |
| BR5 | Multi-step indicator | Forms with 2+ steps show clear step text/progress, e.g. `Buoc 1 / 2`. |
| BR6 | Mobile equivalent | Because React Native does not use HTML `type`, mobile equivalents are accepted instead of `type="email"` or `type="password"`. |

## 6. Domain Variables

| ID | Variable | Valid domain | Invalid domain |
| --- | --- | --- | --- |
| DV1 | Mobile form surface | Login, Register, Forgot Password, Profile, Product Detail, Checkout | Web/Admin form included in FR22 mobile scope |
| DV2 | Required marker | Label has visible `*` beside required field | No `*`, placeholder-only, optional field incorrectly marked required |
| DV3 | Email input behavior | `keyboardType="email-address"` with `autoCapitalize="none"` | Generic keyboard only, auto-capitalized email |
| DV4 | Password input behavior | `secureTextEntry` enabled | Plaintext password visible |
| DV5 | Error placement | Error text rendered before submit button | Error below submit, alert-only, hidden, disappears too fast |
| DV6 | Step Indicator | Visible `Buoc 1 / 2`, `Buoc 2 / 2`, or equivalent | No visible indicator while state changes |
| DV7 | Required value | Non-empty visible value | Empty, whitespace-only, missing value |
| DV8 | Email value | `user@domain.com` | `abc`, `user@`, `@domain.com`, empty |
| DV9 | Password value | Strong password per FR01 | Too short, missing required character class, empty |
| DV10 | Numeric input | Positive integer where quantity is required | Empty, `0`, negative, non-numeric text |

## 7. Domain Partitions

### Mobile Form Surface

- Login form.
- Register form.
- Forgot Password step 1.
- Forgot Password step 2.
- Profile form.
- Product Detail quantity input.
- Checkout coupon input.

### Required Marker

- Required label with `*`.
- Required label without `*`.
- Placeholder-only input.
- Optional field with no `*`.
- Optional field incorrectly marked with `*`.

### Email Input

- Login email.
- Register email.
- Forgot password email.
- Disabled/read-only profile email display.

### Password Input

- Login password.
- Register password.
- Forgot password new password.

### Error Placement

- Inline error above submit.
- Inline error below submit.
- `Alert.alert` only.
- No visible error.

### Multi-Step Form

- Forgot Password step 1 before OTP request.
- Forgot Password step 2 after OTP request.
- Back navigation from step 2 to step 1.

## 8. Boundary Value Candidates

| ID | Variable | Below boundary | At boundary | Above boundary | Expected |
| --- | --- | --- | --- | --- | --- |
| B1 | Required text length | `""` | `"A"` | `"Nguyen Van A"` | Empty rejected; at/above accepted if otherwise valid. |
| B2 | Whitespace-only value | `""` | `" "` | `" A "` | Empty/whitespace-only rejected after trim. |
| B3 | Email format | `abc` | `a@b.c` | `user@example.com` | Invalid rejected or clearly shown as error; valid accepted. |
| B4 | Password length/strength | 7 chars | 8 chars missing class | 8+ chars strong | Only strong password accepted. |
| B5 | Step count | 1-step form | 2-step form | 3-step form | Step indicator required for 2+ steps only. |
| B6 | Error position | Below submit | Above submit | Top of form before submit | Above submit is expected; below submit/alert-only is invalid. |
| B7 | Quantity value | `0` | `1` | `2` | Minimum quantity should be clear and invalid values corrected/rejected. |

## 9. Risks to Verify

| Risk ID | Observation | Planned verification |
| --- | --- | --- |
| R1 | Mobile email fields may not use `keyboardType="email-address"`. | Inspect source and focus email fields on device. |
| R2 | Required labels may not show `*`. | Check Login/Register/Forgot/Profile/Quantity/Coupon labels. |
| R3 | Login error is rendered after the submit button. | Submit invalid login and capture screenshot. |
| R4 | Forgot Password uses two states but has no visible Step Indicator. | Test step 1 and step 2 on mobile. |
| R5 | Some errors use `Alert.alert`, which does not satisfy inline placement above submit. | Trigger forgot/profile errors and record evidence. |
| R6 | React Native does not use HTML input `type`. | Evaluate mobile equivalents instead of web attributes. |
| R7 | Product quantity and checkout coupon behave like form fields but may not show required/minimum cues. | Test empty/invalid quantity and empty/invalid coupon. |

## 10. Execution Checklist

- [ ] Start backend: `cd eshop-sut/backend && node server.js`.
- [ ] Start mobile app: `cd eshop-sut/frontend-mobile && npm start`.
- [ ] Confirm the phone/emulator can reach backend `API_URL`.
- [ ] Run source/static check if using automation.
- [ ] Execute mobile manual test cases on Expo.
- [ ] Capture screenshots for failed FR22 mobile rules.
- [ ] Record actual result, status, evidence, bug ID, and AI gap notes.
