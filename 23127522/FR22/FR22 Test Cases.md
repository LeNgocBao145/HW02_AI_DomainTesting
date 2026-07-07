# FR22 - Mobile Form Requirements - Test Cases

## 1. Test Environment

| Item | Value |
| --- | --- |
| Feature | FR22 - Form Requirements |
| Scope | Mobile app only |
| Mobile app | `eshop-sut/frontend-mobile` |
| Backend URL | `http://localhost:3000` or LAN backend IP in `API_URL` |
| Source under test | `frontend-mobile/App.js` |
| Test account | `test@eshop.com` / `Test1234!` |
| Device/emulator | TBD |
| Test date | TBD |

## 2. Execution Strategy

FR22 is tested only on the React Native mobile app.

- **Mobile UI tests (`FR22-MOB-*`)**: inspect labels, required markers, email keyboard behavior, password masking, error placement, and Step Indicator.
- **Source/static checks**: inspect `frontend-mobile/App.js` for React Native props such as `keyboardType`, `autoCapitalize`, and `secureTextEntry`.
- **Backend/API calls**: not a required FR22 test group in this mobile-only scope. They can be mentioned only when they explain a mobile UI result.

## 3. Mobile Test Cases

| TC ID | Purpose | Preconditions | Test data | Steps | Expected result | Actual result | Status | Evidence | Bug ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR22-MOB-001 | Login email uses email keyboard behavior | Mobile app running | Login screen | 1. Open mobile app. 2. Go to Login. 3. Focus email/username field. 4. Inspect source or keyboard behavior. | Email field uses email-optimized input, e.g. `keyboardType="email-address"` and `autoCapitalize="none"`. | Passed. Login email behavior is acceptable in the tested UI/source context. | Passed | Manual UI/source observation | N/A |
| FR22-MOB-002 | Login password is masked | Mobile app running | `Test1234!` | 1. Go to Login. 2. Type password. | Password is hidden using `secureTextEntry`; plaintext is not visible. | Passed. Password value is masked. | Passed | Manual UI observation | N/A |
| FR22-MOB-003 | Login required fields show `*` | Mobile app running | Login screen | 1. Go to Login. 2. Check email and password labels. | Required labels show `*` beside the label. | Failed. Login required labels do not show `*`. | Failed | Manual UI observation | BUG-FR22-002 |
| FR22-MOB-004 | Login error appears above submit button | Mobile app running | Wrong email/password | 1. Enter invalid credentials. 2. Tap Sign In. | Error message appears above the Sign In button and remains visible. | Passed. Login error placement is acceptable in the tested UI. | Passed | Manual UI observation | N/A |
| FR22-MOB-005 | Register required fields show `*` | Mobile app running | Register screen | 1. Go to Register. 2. Check name, email, and password labels. | Name, email, and password labels show `*`. | Failed. Register required labels do not show `*`. | Failed | Manual UI observation | BUG-FR22-002 |
| FR22-MOB-006 | Register email uses email keyboard behavior | Mobile app running | Register email field | 1. Go to Register. 2. Focus email field. 3. Inspect source/keyboard. | Email field uses `keyboardType="email-address"` and `autoCapitalize="none"`. | Failed by source inspection. Register email has `autoCapitalize="none"` but does not define `keyboardType="email-address"`. | Failed | Source inspection: `frontend-mobile/App.js` | BUG-FR22-001 |
| FR22-MOB-007 | Register password is masked | Mobile app running | `Aa12345!` | 1. Go to Register. 2. Type password. | Password field uses `secureTextEntry`. | Passed. Register password is masked. | Passed | Manual UI observation | N/A |
| FR22-MOB-008 | Register error appears above submit button | Mobile app running | Weak password `Aa1!` | 1. Enter valid name/email. 2. Enter weak password. 3. Tap Register. | Error appears above the Register button. | Passed. Weak password error appears above the Register button. | Passed | Manual UI observation | N/A |
| FR22-MOB-009 | Forgot Password step 1 has Step Indicator | Mobile app running | Forgot Password screen | 1. Go to Login. 2. Tap Forgot Password. 3. Observe screen. | Screen shows clear indicator such as `Buoc 1 / 2`. | Failed. Forgot Password step 1 does not show `Step 1 / 2` or equivalent indicator. | Failed | Manual UI observation | BUG-FR22-004 |
| FR22-MOB-010 | Forgot Password email uses email keyboard behavior | Mobile app running | Forgot email field | 1. Open Forgot Password step 1. 2. Focus email field. | Email field uses email-optimized keyboard and no auto-capitalization. | Failed by source inspection. Forgot Password email has `autoCapitalize="none"` but does not define `keyboardType="email-address"`. | Failed | Source inspection: `frontend-mobile/App.js` | BUG-FR22-001 |
| FR22-MOB-011 | Forgot Password step 1 required marker | Mobile app running | Forgot email field | 1. Open Forgot Password step 1. 2. Check email label. | Required email label shows `*`. | Failed. Forgot Password email label does not show `*`. | Failed | Manual UI observation | BUG-FR22-002 |
| FR22-MOB-012 | Forgot Password step 2 has Step Indicator | Backend running; test email exists | `test@eshop.com` | 1. Enter existing email. 2. Tap get OTP. 3. Observe reset screen. | Screen shows clear indicator such as `Buoc 2 / 2`. | Failed. Forgot Password step 2 does not show `Step 2 / 2` or equivalent indicator. | Failed | Manual UI observation | BUG-FR22-004 |
| FR22-MOB-013 | Forgot Password step 2 required markers | Forgot step 2 visible | OTP/new password fields | 1. Observe OTP and new password labels. | Required OTP and new password labels show `*`. | Failed. OTP/new password required labels do not show `*`. | Failed | Manual UI observation | BUG-FR22-002 |
| FR22-MOB-014 | Forgot Password new password is masked | Forgot step 2 visible | `Aa12345!` | 1. Type new password. | New password uses `secureTextEntry`. | Passed. New password is masked. | Passed | Manual UI observation | N/A |
| FR22-MOB-015 | Forgot Password error appears above submit button | Forgot step 2 visible | Wrong OTP or weak password | 1. Submit invalid OTP/weak password. | Error is shown inline above reset submit button, not only in `Alert.alert`. | Failed. Error is shown through an alert instead of inline above the submit button. | Failed | Manual UI observation | BUG-FR22-003 |
| FR22-MOB-016 | Profile required fields show `*` | User logged in | Profile screen | 1. Login. 2. Open Profile. 3. Check name, phone, and shipping address labels if required. | Required profile labels show `*`; optional fields are not falsely marked. | Failed. Profile required labels do not show `*`. | Failed | Manual UI observation | BUG-FR22-002 |
| FR22-MOB-017 | Profile phone uses phone keyboard | User logged in | Phone field | 1. Open Profile. 2. Focus phone field. | Phone field uses phone-optimized keyboard, e.g. `keyboardType="phone-pad"`. | Passed by source inspection. Profile phone field uses `keyboardType="phone-pad"`. | Passed | Source inspection: `frontend-mobile/App.js` | N/A |
| FR22-MOB-018 | Profile error appears above submit button | User logged in | Invalid phone `abc` or empty required name | 1. Enter invalid profile data. 2. Tap Update. | Error appears above Update button and remains visible. | Failed. UI/backend allowed profile update even with invalid data, so no inline error appeared above Update. | Failed | Manual UI observation | BUG-FR22-006 |
| FR22-MOB-019 | Product quantity numeric input behavior | Product exists | Quantity field | 1. Open any product detail. 2. Focus quantity field. | Quantity uses numeric keyboard and minimum valid value is clear. | Failed. Quantity field allows decimal input, while quantity should behave as a whole-number field with clear constraints. | Failed | Manual UI observation | BUG-FR22-005 |
| FR22-MOB-020 | Product quantity boundary at 0/1 | Product detail open | `0`, `1`, `2` | 1. Enter quantity `0`. 2. Add to cart. 3. Repeat with `1` and `2`. | `0` is rejected or corrected; `1` and `2` are accepted with clear behavior. | Failed. UI allows entering `0`; when adding to cart, quantity is silently corrected/incremented by 1. Values `1` and `2` are added/incremented in cart. | Failed | Manual UI observation | BUG-FR22-005 |
| FR22-MOB-021 | Checkout coupon input required behavior | User logged in; cart has item | Empty coupon | 1. Open Checkout. 2. Leave coupon empty. | Apply button is disabled or empty coupon is rejected with clear inline behavior. | Passed. Empty coupon cannot be applied. | Passed | Manual UI observation | N/A |
| FR22-MOB-022 | Checkout coupon error placement | User logged in; cart has item | Invalid coupon `NOTEXIST` | 1. Enter invalid coupon. 2. Tap Apply. | Coupon error appears above or immediately before the Apply button, not below it. | Passed. Invalid coupon error placement is acceptable in the tested UI. | Passed | Manual UI observation | N/A |

## 4. Boundary Coverage

| Boundary ID | Covered by | Values |
| --- | --- | --- |
| Required text empty/min | FR22-MOB-003, FR22-MOB-005, FR22-MOB-011, FR22-MOB-013, FR22-MOB-016 | empty, one visible char, normal text |
| Email format/input behavior | FR22-MOB-001, FR22-MOB-006, FR22-MOB-010 | invalid `abc`, minimal valid `a@b.c`, normal valid |
| Password visibility | FR22-MOB-002, FR22-MOB-007, FR22-MOB-014 | plaintext vs masked |
| Password strength | FR22-MOB-008, FR22-MOB-015 | weak below boundary, strong valid value |
| Step count | FR22-MOB-009, FR22-MOB-012 | 1-step form, 2-step form |
| Error position | FR22-MOB-004, FR22-MOB-008, FR22-MOB-015, FR22-MOB-018, FR22-MOB-022 | above submit, below submit, alert-only |
| Quantity boundary | FR22-MOB-019, FR22-MOB-020 | `0`, `1`, `2` |

## 5. Manual Test Notes

Use these notes while executing on Expo:

- React Native does not use HTML `type="email"` or `type="password"`.
- For email fields, check `keyboardType="email-address"` and `autoCapitalize="none"`.
- For password fields, check whether text is hidden while typing.
- For placement, screenshot the full form after triggering an error so the submit button position is visible.
- If the app uses `Alert.alert` only, mark the placement rule as failed because the error is not rendered above the submit button in the form.
- If a field has no visible label and only a placeholder, required `*` is considered missing.

## 6. Automation Plan

Recommended automation artifact:

| File | Purpose |
| --- | --- |
| `FR22/fr22-automation.mjs` | Static/source check for mobile-only FR22 rules in `frontend-mobile/App.js`; optionally writes `fr22-automation-report.md`. |
| `FR22/fr22-automation-report.md` | Markdown report with pass/fail results for mobile form properties. |

Automation sequence:

1. Read `eshop-sut/frontend-mobile/App.js`.
2. Check Login/Register/Forgot email inputs for `keyboardType="email-address"` and `autoCapitalize="none"`.
3. Check password inputs for `secureTextEntry`.
4. Check labels near required fields for `*`.
5. Check Forgot Password source for Step Indicator text such as `Buoc 1 / 2` and `Buoc 2 / 2`.
6. Check whether errors are rendered inline before submit buttons or only via `Alert.alert`.
7. Write results to `FR22/fr22-automation-report.md`.

## 7. Bug Report Template

```md
### BUG-FR22-XXX - <title>

| Field | Detail |
| --- | --- |
| Feature | FR22 - Mobile Form Requirements |
| Related test case | FR22-MOB-... |
| Severity | Critical / High / Medium / Low |
| Preconditions | <mobile app state before test> |
| Test data | <input> |
| Expected result | <from FR22 mobile rule> |
| Actual result | <observed behavior> |
| Evidence | <mobile screenshot/source/report> |
| Notes | <root cause or risk> |
```

## 8. Potential Bug Mapping

These are not confirmed until execution.

| Potential Bug ID | Related cases | Possible issue | Severity |
| --- | --- | --- | --- |
| BUG-FR22-001 | FR22-MOB-001, FR22-MOB-006, FR22-MOB-010 | Mobile email fields use generic keyboard instead of email-optimized input. | Medium |
| BUG-FR22-002 | FR22-MOB-003, FR22-MOB-005, FR22-MOB-011, FR22-MOB-013, FR22-MOB-016 | Required mobile fields do not show `*` beside labels. | Medium |
| BUG-FR22-003 | FR22-MOB-004, FR22-MOB-015, FR22-MOB-018, FR22-MOB-022 | Errors appear below submit button or only in alerts. | Medium |
| BUG-FR22-004 | FR22-MOB-009, FR22-MOB-012 | Forgot Password has 2 steps but no clear Step Indicator. | Medium |
| BUG-FR22-005 | FR22-MOB-019, FR22-MOB-020 | Quantity allows decimal input and silently corrects/increments `0` without clear UI feedback. | Medium |
| BUG-FR22-006 | FR22-MOB-018 | Profile form accepts invalid data instead of showing inline validation error above submit. | High |

## 9. AI Gap Analysis

Fill after execution.

| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | TBD | Manual execution / source review / automation | TBD | TBD | TBD |

Likely AI gaps to watch:

- AI may accidentally include Web/Admin because FR22 is written as a general form requirement.
- AI may look for HTML `type` instead of React Native equivalents.
- AI may miss visual error placement because source order is not always enough.
- AI may treat `Alert.alert` as acceptable, while FR22 requires error placement above submit button.
