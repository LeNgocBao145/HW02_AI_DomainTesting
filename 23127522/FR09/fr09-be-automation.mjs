#!/usr/bin/env node

/**
 * FR09 backend automation for Discount Coupons.
 *
 * Prerequisite:
 * - Start backend first: cd eshop-sut/backend && node server.js
 * - Prefer a freshly seeded DB before running because usage-limit tests create coupon_usage rows.
 *
 * Run:
 *   node FR09/fr09-be-automation.mjs
 *
 * Optional env:
 *   BASE_URL=http://localhost:3000
 *   TEST_EMAIL=test@eshop.com
 *   TEST_PASSWORD=Test1234!
 */

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const TEST_EMAIL = process.env.TEST_EMAIL || "test@eshop.com";
const TEST_PASSWORD = process.env.TEST_PASSWORD || "Test1234!";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const reportPath = path.join(__dirname, "fr09-be-automation-report.md");

const results = [];

function money(value) {
  return typeof value === "number" ? value.toLocaleString("vi-VN") : String(value);
}

async function request(method, urlPath, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${urlPath}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  let data = null;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }

  return { status: res.status, ok: res.ok, data };
}

function expectStatus(...allowed) {
  return (res) => allowed.includes(res.status);
}

function expectDiscount({ discount, final }) {
  return (res) =>
    res.ok &&
    res.data &&
    res.data.discount_amount === discount &&
    res.data.final_amount === final;
}

function expectReject(res) {
  return res.status >= 400;
}

async function runCase(tc) {
  try {
    const res = await tc.run();
    const passed = tc.expect(res);
    results.push({
      id: tc.id,
      title: tc.title,
      expected: tc.expected,
      passed,
      status: res.status,
      response: res.data,
      notes: tc.notes || "",
    });
  } catch (error) {
    results.push({
      id: tc.id,
      title: tc.title,
      expected: tc.expected,
      passed: false,
      status: "ERROR",
      response: { error: error.message },
      notes: tc.notes || "",
    });
  }
}

async function login() {
  const res = await request("POST", "/api/login", {
    email: TEST_EMAIL,
    password: TEST_PASSWORD,
  });

  if (!res.ok || !res.data?.token) {
    throw new Error(
      `Login failed for ${TEST_EMAIL}. Status=${res.status}, response=${JSON.stringify(res.data)}`,
    );
  }

  return { token: res.data.token, user: res.data.user };
}

async function getCoupons(token) {
  const res = await request("GET", "/api/coupons", undefined, token);
  if (!res.ok || !Array.isArray(res.data)) {
    throw new Error(`Cannot fetch coupons. Status=${res.status}, response=${JSON.stringify(res.data)}`);
  }
  return Object.fromEntries(res.data.map((coupon) => [coupon.code, coupon]));
}

async function recordUsage(token, couponId) {
  return request("POST", "/api/coupon-usage", { coupon_id: couponId }, token);
}

function applyCoupon(body, token) {
  return request("POST", "/api/apply-coupon", body, token);
}

function responseSnippet(response) {
  const json = JSON.stringify(response);
  return json.length > 220 ? `${json.slice(0, 220)}...` : json;
}

async function main() {
  console.log(`FR09 BE automation against ${BASE_URL}`);
  console.log("Logging in test user...");

  const { token, user } = await login();
  const coupons = await getCoupons(token);
  const testUserId = user.id;
  const otherUserId = testUserId === 1 ? 2 : 1;

  const SAVE10 = coupons.SAVE10;
  const BIGBUY = coupons.BIGBUY;
  const VIP100 = coupons.VIP100;

  if (!SAVE10 || !BIGBUY || !VIP100) {
    throw new Error("Missing expected seed coupons SAVE10/BIGBUY/VIP100. Reset database first.");
  }

  const casesBeforeUsageMutation = [
    {
      id: "FR09-BE-001",
      title: "Reject missing coupon code",
      expected: "400 error for empty coupon code",
      run: () => applyCoupon({ code: "", total_amount: 500000, user_id: testUserId }, token),
      expect: expectStatus(400),
    },
    {
      id: "FR09-BE-002",
      title: "Reject non-existent coupon",
      expected: "404 error for unknown coupon code",
      run: () => applyCoupon({ code: "NOPE", total_amount: 500000, user_id: testUserId }, token),
      expect: expectStatus(404),
    },
    {
      id: "FR09-BE-003",
      title: "Reject expired coupon",
      expected: "400 error for expired coupon",
      run: () => applyCoupon({ code: "EXPIRED", total_amount: 500000, user_id: testUserId }, token),
      expect: expectStatus(400),
    },
    {
      id: "FR09-BE-004",
      title: "Apply valid percent coupon SAVE10",
      expected: "discount_amount=50000, final_amount=450000",
      run: () => applyCoupon({ code: "SAVE10", total_amount: 500000, user_id: testUserId }, token),
      expect: expectDiscount({ discount: 50000, final: 450000 }),
      notes: "Detects percent formula defects.",
    },
    {
      id: "FR09-BE-005",
      title: "Apply valid fixed coupon BIGBUY at min order",
      expected: "discount_amount=50000, final_amount=450000",
      run: () => applyCoupon({ code: "BIGBUY", total_amount: 500000, user_id: testUserId }, token),
      expect: expectDiscount({ discount: 50000, final: 450000 }),
      notes: "Also detects >= min-order boundary defects.",
    },
    {
      id: "FR09-BE-006",
      title: "Apply valid fixed coupon VIP100 above min order",
      expected: "discount_amount=100000, final_amount=200001",
      run: () => applyCoupon({ code: "VIP100", total_amount: 300001, user_id: testUserId }, token),
      expect: expectDiscount({ discount: 100000, final: 200001 }),
    },
    {
      id: "FR09-BE-007",
      title: "Reject total below min order",
      expected: "400 error because 299999 < 300000",
      run: () => applyCoupon({ code: "SAVE10", total_amount: 299999, user_id: testUserId }, token),
      expect: expectStatus(400),
    },
    {
      id: "FR09-BE-008",
      title: "Accept total equal min order",
      expected: "SAVE10 accepted at 300000; discount=30000, final=270000",
      run: () => applyCoupon({ code: "SAVE10", total_amount: 300000, user_id: testUserId }, token),
      expect: expectDiscount({ discount: 30000, final: 270000 }),
      notes: "Spec says total >= min_order_amount.",
    },
    {
      id: "FR09-BE-009",
      title: "Accept total just above min order",
      expected: "SAVE10 accepted at 300001 with approximately 10% discount",
      run: () => applyCoupon({ code: "SAVE10", total_amount: 300001, user_id: testUserId }, token),
      expect: expectDiscount({ discount: 30000, final: 270001 }),
      notes: "Expected rounds/floors 10% discount to 30000.",
    },
    {
      id: "FR09-BE-010",
      title: "Reject missing authentication",
      expected: "401/403 because logged-in user is required",
      run: () => applyCoupon({ code: "SAVE10", total_amount: 500000, user_id: testUserId }),
      expect: expectReject,
      notes: "Detects whether apply-coupon is missing authenticateToken.",
    },
    {
      id: "FR09-BE-011",
      title: "Reject invalid token",
      expected: "401/403 because token is invalid",
      run: () =>
        request(
          "POST",
          "/api/apply-coupon",
          { code: "SAVE10", total_amount: 500000, user_id: testUserId },
          "invalid-token",
        ),
      expect: expectReject,
    },
    {
      id: "FR09-BE-016",
      title: "Reject negative total",
      expected: "400 error because total is invalid",
      run: () => applyCoupon({ code: "SAVE10", total_amount: -1, user_id: testUserId }, token),
      expect: expectReject,
    },
    {
      id: "FR09-BE-017",
      title: "Reject zero total",
      expected: "400 error because total is insufficient/invalid",
      run: () => applyCoupon({ code: "SAVE10", total_amount: 0, user_id: testUserId }, token),
      expect: expectReject,
    },
    {
      id: "FR09-BE-018",
      title: "Reject wrong total type",
      expected: "400 error or strict validation failure for string total_amount",
      run: () => applyCoupon({ code: "SAVE10", total_amount: "500000", user_id: testUserId }, token),
      expect: expectReject,
      notes: "If backend coerces string and succeeds, record as validation weakness.",
    },
    {
      id: "FR09-BE-019",
      title: "Reject null user_id when login is required",
      expected: "401/403 or validation error because user identity is required",
      run: () => applyCoupon({ code: "SAVE10", total_amount: 500000, user_id: null }),
      expect: expectReject,
    },
    {
      id: "FR09-BE-020",
      title: "Coupon usage requires auth",
      expected: "401/403 without token",
      run: () => request("POST", "/api/coupon-usage", { coupon_id: SAVE10.id }),
      expect: expectReject,
    },
    {
      id: "FR09-BE-021",
      title: "Coupon usage rejects invalid coupon id",
      expected: "400/404 for invalid coupon_id",
      run: () => recordUsage(token, 99999),
      expect: expectStatus(400, 404),
      notes: "401 means the request failed authentication before coupon_id validation; rerun with a valid Bearer token.",
    },
    {
      id: "FR09-BE-022",
      title: "Reject BIGBUY below min order",
      expected: "400 error because 499999 < 500000",
      run: () => applyCoupon({ code: "BIGBUY", total_amount: 499999, user_id: testUserId }, token),
      expect: expectStatus(400),
    },
    {
      id: "FR09-BE-023",
      title: "Accept BIGBUY just above min order",
      expected: "discount_amount=50000, final_amount=450001",
      run: () => applyCoupon({ code: "BIGBUY", total_amount: 500001, user_id: testUserId }, token),
      expect: expectDiscount({ discount: 50000, final: 450001 }),
    },
  ];

  for (const tc of casesBeforeUsageMutation) {
    await runCase(tc);
  }

  console.log("Creating coupon usage rows for usage-limit tests...");

  await recordUsage(token, VIP100.id);
  await runCase({
    id: "FR09-BE-015",
    title: "Accept VIP100 below usage limit",
    expected: "Accepted because usage count 1 < max 2",
    run: () => applyCoupon({ code: "VIP100", total_amount: 500000, user_id: testUserId }, token),
    expect: expectDiscount({ discount: 100000, final: 400000 }),
  });

  await recordUsage(token, VIP100.id);
  await runCase({
    id: "FR09-BE-014",
    title: "Enforce VIP100 usage at limit",
    expected: "400 error because usage count = max 2",
    run: () => applyCoupon({ code: "VIP100", total_amount: 500000, user_id: testUserId }, token),
    expect: expectStatus(400),
  });

  await recordUsage(token, SAVE10.id);
  await runCase({
    id: "FR09-BE-013",
    title: "Enforce SAVE10 usage limit",
    expected: "400 error because SAVE10 max uses/user = 1",
    run: () => applyCoupon({ code: "SAVE10", total_amount: 500000, user_id: testUserId }, token),
    expect: expectStatus(400),
  });

  await runCase({
    id: "FR09-BE-012",
    title: "Ignore or reject spoofed user_id",
    expected: "Backend uses authenticated user id, not body user_id",
    run: () => applyCoupon({ code: "SAVE10", total_amount: 500000, user_id: otherUserId }, token),
    expect: expectStatus(400),
    notes:
      "This runs after creating SAVE10 usage for the authenticated user. If it succeeds with other user_id, backend trusts body user_id.",
  });

  const passed = results.filter((r) => r.passed).length;
  const failed = results.length - passed;

  const lines = [
    "# FR09 Backend Automation Report",
    "",
    `- Backend URL: \`${BASE_URL}\``,
    `- Test user: \`${TEST_EMAIL}\``,
    `- User id: \`${testUserId}\``,
    `- Generated at: ${new Date().toISOString()}`,
    `- Total: ${results.length}`,
    `- Passed: ${passed}`,
    `- Failed: ${failed}`,
    "",
    "> Note: usage-limit tests mutate `coupon_usage`. For repeatable results, reset/seed the database before running again.",
    "",
    "| TC ID | Result | HTTP Status | Expected | Response | Notes |",
    "| --- | --- | --- | --- | --- | --- |",
    ...results.map((r) => {
      const result = r.passed ? "Passed" : "Failed";
      return `| ${r.id} | ${result} | ${r.status} | ${r.expected} | \`${responseSnippet(r.response).replaceAll("|", "\\|")}\` | ${r.notes} |`;
    }),
    "",
    "## Suggested Bug Mapping",
    "",
    "- Percent formula failures: `BUG-FR09-003`.",
    "- Min-order equality failures: `BUG-FR09-002`.",
    "- Missing/invalid auth accepted by `POST /api/apply-coupon`: `BUG-FR09-001`.",
    "- Spoofed `user_id` accepted: `BUG-FR09-004`.",
    "- Invalid coupon usage accepted: create a backend data-integrity bug.",
  ];

  await writeFile(reportPath, `${lines.join("\n")}\n`, "utf8");

  console.log(`Done. Passed=${passed}, Failed=${failed}`);
  console.log(`Report written to ${reportPath}`);

  if (failed > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
