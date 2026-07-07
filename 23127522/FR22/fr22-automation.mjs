#!/usr/bin/env node

/**
 * FR22 mobile-only automation for Form Requirements.
 *
 * Scope:
 * - Inspect React Native source in eshop-sut/frontend-mobile/App.js.
 * - Check mobile equivalents for FR22: required markers, email keyboard,
 *   password masking, step indicator, inline errors, phone/numeric inputs.
 *
 * Run from HW02 root:
 *   node HW02_AI_DomainTesting/23127522/FR22/fr22-automation.mjs
 */

import { access, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const reportPath = path.join(__dirname, "fr22-automation-report.md");

async function exists(candidate) {
  try {
    await access(candidate, constants.R_OK);
    return true;
  } catch {
    return false;
  }
}

async function resolveSutRoot() {
  const candidates = [
    path.resolve(process.cwd(), "eshop-sut"),
    path.resolve(__dirname, "../../../../eshop-sut"),
    path.resolve(__dirname, "../../../eshop-sut"),
  ];

  for (const candidate of candidates) {
    if (await exists(path.join(candidate, "frontend-mobile", "App.js"))) {
      return candidate;
    }
  }

  throw new Error("Cannot locate eshop-sut/frontend-mobile/App.js");
}

function sliceBetween(source, startPattern, endPattern) {
  const start = source.search(startPattern);
  if (start < 0) return "";
  const rest = source.slice(start);
  const end = rest.search(endPattern);
  return end < 0 ? rest : rest.slice(0, end);
}

function hasRequiredMarker(section, labels) {
  const normalized = section.replace(/\s+/g, " ");
  return labels.every((label) => {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const nearMarker = new RegExp(`${escaped}.{0,80}\\*|\\*.{0,80}${escaped}`, "i");
    return nearMarker.test(normalized);
  });
}

function hasEmailKeyboard(section) {
  return /keyboardType\s*=\s*["']email-address["']/.test(section);
}

function hasNoAutoCapitalize(section) {
  return /autoCapitalize\s*=\s*["']none["']/.test(section);
}

function hasSecureTextEntry(section) {
  return /\bsecureTextEntry\b/.test(section);
}

function hasStepText(section, stepText) {
  return section.includes(stepText) || section.includes(stepText.replace("Buoc", "Bước"));
}

function hasInlineErrorBeforeSubmit(section, errorPattern, submitPattern) {
  const errorIndex = section.search(errorPattern);
  const submitIndex = section.search(submitPattern);
  return errorIndex >= 0 && submitIndex >= 0 && errorIndex < submitIndex;
}

function addCase(results, id, expected, passed, evidence, notes = "") {
  results.push({ id, expected, passed, evidence, notes });
}

function markdownEscape(value) {
  return String(value).replaceAll("|", "\\|").replaceAll("\n", " ");
}

async function main() {
  const sutRoot = await resolveSutRoot();
  const appPath = path.join(sutRoot, "frontend-mobile", "App.js");
  const source = await readFile(appPath, "utf8");

  const login = sliceBetween(source, /const renderLogin\s*=/, /const renderRegister\s*=/);
  const register = sliceBetween(source, /const renderRegister\s*=/, /const renderForgotPassword\s*=/);
  const forgot = sliceBetween(source, /const renderForgotPassword\s*=/, /const renderProfile\s*=/);
  const profile = sliceBetween(source, /const renderProfile\s*=/, /if \(view ===/);
  const productDetail = sliceBetween(source, /const renderProductDetail\s*=/, /const renderCart\s*=/);
  const checkout = sliceBetween(source, /const renderCheckout\s*=/, /const renderLogin\s*=/);

  const results = [];

  addCase(
    results,
    "FR22-MOB-001",
    "Login email uses email keyboard behavior",
    hasEmailKeyboard(login) && hasNoAutoCapitalize(login),
    "renderLogin",
    "Expo web cannot show mobile keyboard; this is source inspection.",
  );
  addCase(results, "FR22-MOB-002", "Login password uses secureTextEntry", hasSecureTextEntry(login), "renderLogin");
  addCase(results, "FR22-MOB-003", "Login required labels show *", hasRequiredMarker(login, ["Username", "Mật khẩu"]), "renderLogin");
  addCase(results, "FR22-MOB-004", "Login error appears above submit button", hasInlineErrorBeforeSubmit(login, /loginError/, /Sign In/), "renderLogin");
  addCase(results, "FR22-MOB-005", "Register required labels show *", hasRequiredMarker(register, ["Họ Tên", "Email", "Mật khẩu"]), "renderRegister");
  addCase(
    results,
    "FR22-MOB-006",
    "Register email uses keyboardType=email-address and autoCapitalize=none",
    hasEmailKeyboard(register) && hasNoAutoCapitalize(register),
    "renderRegister",
    "Expo web cannot show mobile keyboard; this is source inspection.",
  );
  addCase(results, "FR22-MOB-007", "Register password uses secureTextEntry", hasSecureTextEntry(register), "renderRegister");
  addCase(results, "FR22-MOB-008", "Register error appears above submit button", hasInlineErrorBeforeSubmit(register, /registerError/, /Đăng Ký/), "renderRegister");
  addCase(results, "FR22-MOB-009", "Forgot Password step 1 shows Step Indicator", hasStepText(forgot, "Buoc 1 / 2"), "renderForgotPassword");
  addCase(
    results,
    "FR22-MOB-010",
    "Forgot Password email uses keyboardType=email-address and autoCapitalize=none",
    hasEmailKeyboard(forgot) && hasNoAutoCapitalize(forgot),
    "renderForgotPassword",
    "Expo web cannot show mobile keyboard; this is source inspection.",
  );
  addCase(results, "FR22-MOB-011", "Forgot Password email required label shows *", hasRequiredMarker(forgot, ["Nhập Email của bạn"]), "renderForgotPassword");
  addCase(results, "FR22-MOB-012", "Forgot Password step 2 shows Step Indicator", hasStepText(forgot, "Buoc 2 / 2"), "renderForgotPassword");
  addCase(results, "FR22-MOB-013", "Forgot Password OTP/new password labels show *", hasRequiredMarker(forgot, ["Mã OTP", "Mật khẩu mới"]), "renderForgotPassword");
  addCase(results, "FR22-MOB-014", "Forgot Password new password uses secureTextEntry", hasSecureTextEntry(forgot), "renderForgotPassword");
  addCase(results, "FR22-MOB-015", "Forgot Password errors are inline, not alert-only", !/Alert\.alert/.test(source.slice(source.search(/handleForgotPasswordRequest/), source.search(/handleUpdateProfile/))), "forgot password handlers");
  addCase(results, "FR22-MOB-016", "Profile required labels show *", hasRequiredMarker(profile, ["Họ Tên", "Số điện thoại", "Địa chỉ giao hàng"]), "renderProfile");
  addCase(results, "FR22-MOB-017", "Profile phone uses keyboardType=phone-pad", /keyboardType\s*=\s*["']phone-pad["']/.test(profile), "renderProfile");
  addCase(results, "FR22-MOB-018", "Profile invalid data shows inline error above update", !/Alert\.alert/.test(profile) && /error/i.test(profile), "renderProfile");
  addCase(results, "FR22-MOB-019", "Quantity accepts only integer-style numeric input", /keyboardType\s*=\s*["']numeric["']/.test(productDetail) && /replace\([^)]*[^0-9]/.test(productDetail), "renderProductDetail");
  addCase(results, "FR22-MOB-020", "Quantity boundary 0 is rejected with clear UI", /parsed\s*>\s*0/.test(source) && /Alert\.alert/.test(productDetail), "renderProductDetail");
  addCase(results, "FR22-MOB-021", "Empty coupon cannot be applied", /disabled=\{applyingCoupon \|\| !couponCode\.trim\(\)\}/.test(checkout), "renderCheckout");
  addCase(results, "FR22-MOB-022", "Coupon error appears near apply action", /couponError/.test(checkout) && /errorSmall/.test(checkout), "renderCheckout");

  const passed = results.filter((r) => r.passed).length;
  const failed = results.length - passed;
  const generatedAt = new Date().toISOString();

  const lines = [
    "# FR22 Mobile Automation Report",
    "",
    `- Scope: Mobile app only`,
    `- Source: \`${appPath}\``,
    `- Generated at: ${generatedAt}`,
    `- Total: ${results.length}`,
    `- Passed: ${passed}`,
    `- Failed: ${failed}`,
    "",
    "> This report is a source/static check. Manual screenshots are still required for visual placement evidence.",
    "",
    "## Results",
    "",
    "| TC ID | Result | Expected | Evidence | Notes |",
    "| --- | --- | --- | --- | --- |",
    ...results.map((r) => {
      const result = r.passed ? "Passed" : "Failed";
      return `| ${r.id} | ${result} | ${markdownEscape(r.expected)} | \`${markdownEscape(r.evidence)}\` | ${markdownEscape(r.notes)} |`;
    }),
    "",
    "## Suggested Bug Mapping",
    "",
    "- `BUG-FR22-001`: Email fields do not use `keyboardType=\"email-address\"`.",
    "- `BUG-FR22-002`: Required labels do not show `*`.",
    "- `BUG-FR22-003`: Errors use alerts or are not rendered inline above submit.",
    "- `BUG-FR22-004`: Forgot Password flow has no clear step indicator.",
    "- `BUG-FR22-005`: Quantity input accepts unclear invalid boundaries.",
    "- `BUG-FR22-006`: Profile invalid data handling does not satisfy inline form validation.",
  ];

  await writeFile(reportPath, `${lines.join("\n")}\n`, "utf8");
  console.log(`FR22 mobile automation complete. Passed=${passed}, Failed=${failed}`);
  console.log(`Report written to ${reportPath}`);

  if (failed > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
