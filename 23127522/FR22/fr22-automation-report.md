# FR22 Mobile Automation Report

- Scope: Mobile app only
- Source: `D:\2025-2026 HK9\Test\HW02\eshop-sut\frontend-mobile\App.js`
- Generated at: 2026-07-07T19:59:47.565Z
- Total: 22
- Passed: 6
- Failed: 16

> This report is a source/static check. Manual screenshots are still required for visual placement evidence.

## Results

| TC ID | Result | Expected | Evidence | Notes |
| --- | --- | --- | --- | --- |
| FR22-MOB-001 | Failed | Login email uses email keyboard behavior | `renderLogin` | Expo web cannot show mobile keyboard; this is source inspection. |
| FR22-MOB-002 | Passed | Login password uses secureTextEntry | `renderLogin` |  |
| FR22-MOB-003 | Failed | Login required labels show * | `renderLogin` |  |
| FR22-MOB-004 | Failed | Login error appears above submit button | `renderLogin` |  |
| FR22-MOB-005 | Failed | Register required labels show * | `renderRegister` |  |
| FR22-MOB-006 | Failed | Register email uses keyboardType=email-address and autoCapitalize=none | `renderRegister` | Expo web cannot show mobile keyboard; this is source inspection. |
| FR22-MOB-007 | Passed | Register password uses secureTextEntry | `renderRegister` |  |
| FR22-MOB-008 | Failed | Register error appears above submit button | `renderRegister` |  |
| FR22-MOB-009 | Failed | Forgot Password step 1 shows Step Indicator | `renderForgotPassword` |  |
| FR22-MOB-010 | Failed | Forgot Password email uses keyboardType=email-address and autoCapitalize=none | `renderForgotPassword` | Expo web cannot show mobile keyboard; this is source inspection. |
| FR22-MOB-011 | Failed | Forgot Password email required label shows * | `renderForgotPassword` |  |
| FR22-MOB-012 | Failed | Forgot Password step 2 shows Step Indicator | `renderForgotPassword` |  |
| FR22-MOB-013 | Failed | Forgot Password OTP/new password labels show * | `renderForgotPassword` |  |
| FR22-MOB-014 | Passed | Forgot Password new password uses secureTextEntry | `renderForgotPassword` |  |
| FR22-MOB-015 | Failed | Forgot Password errors are inline, not alert-only | `forgot password handlers` |  |
| FR22-MOB-016 | Failed | Profile required labels show * | `renderProfile` |  |
| FR22-MOB-017 | Passed | Profile phone uses keyboardType=phone-pad | `renderProfile` |  |
| FR22-MOB-018 | Failed | Profile invalid data shows inline error above update | `renderProfile` |  |
| FR22-MOB-019 | Failed | Quantity accepts only integer-style numeric input | `renderProductDetail` |  |
| FR22-MOB-020 | Failed | Quantity boundary 0 is rejected with clear UI | `renderProductDetail` |  |
| FR22-MOB-021 | Passed | Empty coupon cannot be applied | `renderCheckout` |  |
| FR22-MOB-022 | Passed | Coupon error appears near apply action | `renderCheckout` |  |

## Suggested Bug Mapping

- `BUG-FR22-001`: Email fields do not use `keyboardType="email-address"`.
- `BUG-FR22-002`: Required labels do not show `*`.
- `BUG-FR22-003`: Errors use alerts or are not rendered inline above submit.
- `BUG-FR22-004`: Forgot Password flow has no clear step indicator.
- `BUG-FR22-005`: Quantity input accepts unclear invalid boundaries.
- `BUG-FR22-006`: Profile invalid data handling does not satisfy inline form validation.
