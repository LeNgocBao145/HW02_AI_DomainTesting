#!/usr/bin/env node

/**
 * FR17 backend automation for Coupon Management CRUD.
 *
 * Prerequisite:
 * - Start backend first: cd eshop-sut/backend && node server.js
 * - Prefer a freshly seeded DB before running.
 *
 * Run from HW02 root or repo root:
 *   node HW02_AI_DomainTesting/23127522/FR17/fr17-be-automation.mjs
 *
 * Optional env:
 *   BASE_URL=http://localhost:3000
 *   ADMIN_EMAIL=admin@eshop.com
 *   ADMIN_PASSWORD=Admin123!
 *   USER_EMAIL=test@eshop.com
 *   USER_PASSWORD=Test1234!
 */

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@eshop.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin123!";
const USER_EMAIL = process.env.USER_EMAIL || "test@eshop.com";
const USER_PASSWORD = process.env.USER_PASSWORD || "Test1234!";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const reportPath = path.join(__dirname, "fr17-be-automation-report.md");

const runTag = `FR17A${Date.now().toString(36).toUpperCase()}`;
const results = [];
const createdIds = new Set();

async function request(method, urlPath, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${urlPath}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }

  return { status: res.status, ok: res.ok, data };
}

async function login(email, password) {
  const res = await request("POST", "/api/login", { email, password });
  if (!res.ok || !res.data?.token) {
    throw new Error(`Login failed for ${email}. Status=${res.status}, response=${JSON.stringify(res.data)}`);
  }
  return { token: res.data.token, user: res.data.user };
}

async function getCoupons(token) {
  return request("GET", "/api/coupons", undefined, token);
}

async function couponByCode(token, code) {
  const res = await getCoupons(token);
  if (!res.ok || !Array.isArray(res.data)) return { listStatus: res.status, coupon: null, list: null };
  return {
    listStatus: res.status,
    coupon: res.data.find((coupon) => coupon.code === code) || null,
    list: res.data,
  };
}

function validCoupon(code, overrides = {}) {
  return {
    code,
    type: "percent",
    discount_value: 10,
    min_order_amount: 0,
    expired_at: "2099-12-31",
    max_uses_per_user: 1,
    ...overrides,
  };
}

async function createCoupon(token, body) {
  const res = await request("POST", "/api/admin/coupons", body, token);
  if (res.ok && Number.isInteger(res.data?.id)) createdIds.add(res.data.id);
  return res;
}

async function deleteCoupon(token, id) {
  return request("DELETE", `/api/admin/coupons/${id}`, undefined, token);
}

function expectStatus(...allowed) {
  return (res) => allowed.includes(res.status);
}

function expectReject(res) {
  return res.status >= 400;
}

function expectArrayWithSeedCoupons(res) {
  return (
    res.ok &&
    Array.isArray(res.data) &&
    ["SAVE10", "BIGBUY", "VIP100", "EXPIRED"].every((code) => res.data.some((coupon) => coupon.code === code))
  );
}

function couponMatches(coupon, expected) {
  return (
    coupon &&
    coupon.code === expected.code &&
    coupon.type === expected.type &&
    coupon.discount_value === expected.discount_value &&
    coupon.min_order_amount === expected.min_order_amount &&
    String(coupon.expired_at).startsWith(expected.expired_at) &&
    coupon.max_uses_per_user === expected.max_uses_per_user
  );
}

function responseSnippet(response) {
  const json = JSON.stringify(response);
  return json.length > 260 ? `${json.slice(0, 260)}...` : json;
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

async function runCreateAndVerify({ token, body }) {
  const res = await createCoupon(token, body);
  const verification = body.code === undefined ? null : await couponByCode(token, body.code);
  return {
    ...res,
    data: {
      response: res.data,
      verification: verification
        ? {
            listStatus: verification.listStatus,
            found: Boolean(verification.coupon),
            coupon: verification.coupon,
          }
        : "code is missing/undefined; verify by response id",
    },
  };
}

async function runDeleteAndVerify({ token, id, verifyToken }) {
  const before = await getCoupons(verifyToken);
  const beforeCount = Array.isArray(before.data) ? before.data.length : null;
  const res = await deleteCoupon(token, id);
  const after = await getCoupons(verifyToken);
  const afterList = Array.isArray(after.data) ? after.data : [];
  return {
    ...res,
    data: {
      response: res.data,
      beforeCount,
      afterCount: Array.isArray(after.data) ? after.data.length : null,
      stillExists: afterList.some((coupon) => coupon.id === id),
    },
  };
}

async function bestEffortCleanup(token) {
  const coupons = await getCoupons(token);
  if (Array.isArray(coupons.data)) {
    for (const coupon of coupons.data) {
      if (typeof coupon.code === "string" && coupon.code.startsWith(runTag)) {
        createdIds.add(coupon.id);
      }
    }
  }

  for (const id of createdIds) {
    await deleteCoupon(token, id).catch(() => {});
  }
}

async function main() {
  console.log(`FR17 BE automation against ${BASE_URL}`);
  console.log("Logging in admin and normal user...");

  const { token: adminToken, user: adminUser } = await login(ADMIN_EMAIL, ADMIN_PASSWORD);
  const { token: userToken, user: normalUser } = await login(USER_EMAIL, USER_PASSWORD);

  const deleteFixture = async (suffix) => {
    const body = validCoupon(`${runTag}${suffix}`);
    const createRes = await createCoupon(adminToken, body);
    if (!createRes.ok || !createRes.data?.id) {
      throw new Error(`Cannot create delete fixture ${body.code}: ${JSON.stringify(createRes.data)}`);
    }
    return createRes.data.id;
  };

  const cases = [
    {
      id: "FR17-BE-001",
      title: "Reject list coupons without token",
      expected: "401/403 without Authorization",
      run: () => getCoupons(),
      expect: expectStatus(401, 403),
    },
    {
      id: "FR17-BE-002",
      title: "Reject list coupons with invalid token",
      expected: "401/403 with invalid token",
      run: () => getCoupons("invalid-token"),
      expect: expectStatus(401, 403),
    },
    {
      id: "FR17-BE-003",
      title: "Reject list coupons with normal user token",
      expected: "401/403 because coupon management listing should require admin role",
      run: () => getCoupons(userToken),
      expect: expectStatus(401, 403),
      notes: "If this returns 200, backend authenticates but does not authorize admin role.",
    },
    {
      id: "FR17-BE-004",
      title: "Admin can list coupons",
      expected: "200 coupon array with seed coupons",
      run: () => getCoupons(adminToken),
      expect: expectArrayWithSeedCoupons,
    },
    {
      id: "FR17-BE-005",
      title: "Reject create coupon without token",
      expected: "401/403 and no coupon is created",
      run: () => createCoupon(undefined, validCoupon(`${runTag}005`)),
      expect: expectStatus(401, 403),
    },
    {
      id: "FR17-BE-006",
      title: "Reject create coupon with invalid token",
      expected: "401/403 and no coupon is created",
      run: () => createCoupon("invalid-token", validCoupon(`${runTag}006`)),
      expect: expectStatus(401, 403),
    },
    {
      id: "FR17-BE-007",
      title: "Reject create coupon with normal user token",
      expected: "401/403 because only admin may create coupons",
      run: () => runCreateAndVerify({ token: userToken, body: validCoupon(`${runTag}007`) }),
      expect: expectStatus(401, 403),
      notes: "If created, backend checks token only and misses role authorization.",
    },
    {
      id: "FR17-BE-008",
      title: "Create valid percent coupon",
      expected: "200 success and created coupon has exact percent values",
      run: () => {
        const body = validCoupon(`${runTag}P01`, { discount_value: 10 });
        return runCreateAndVerify({ token: adminToken, body });
      },
      expect: (res) => res.ok && couponMatches(res.data.verification?.coupon, validCoupon(`${runTag}P01`)),
    },
    {
      id: "FR17-BE-009",
      title: "Create valid fixed coupon",
      expected: "200 success and created coupon has exact fixed values",
      run: () => {
        const body = validCoupon(`${runTag}F01`, {
          type: "fixed",
          discount_value: 50000,
          min_order_amount: 100000,
          max_uses_per_user: 2,
        });
        return runCreateAndVerify({ token: adminToken, body });
      },
      expect: (res) =>
        res.ok &&
        couponMatches(
          res.data.verification?.coupon,
          validCoupon(`${runTag}F01`, {
            type: "fixed",
            discount_value: 50000,
            min_order_amount: 100000,
            max_uses_per_user: 2,
          }),
        ),
    },
    {
      id: "FR17-BE-010",
      title: "Reject duplicate code",
      expected: "Reject duplicate SAVE10",
      run: () => createCoupon(adminToken, validCoupon("SAVE10")),
      expect: expectReject,
      notes: "A 500 SQL UNIQUE error still means duplicate was rejected, but message quality should be reviewed manually.",
    },
    {
      id: "FR17-BE-011",
      title: "Reject empty code",
      expected: "Reject empty code",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon("", { discount_value: 10 }) }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-012",
      title: "Reject whitespace-only code",
      expected: "Reject or trim whitespace-only code",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon("   ") }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-013",
      title: "Reject missing code field",
      expected: "Reject missing required code",
      run: () => {
        const { code, ...body } = validCoupon(`${runTag}013`);
        return runCreateAndVerify({ token: adminToken, body });
      },
      expect: expectReject,
    },
    {
      id: "FR17-BE-014",
      title: "Reject invalid type enum",
      expected: "Reject type outside percent/fixed",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}014`, { type: "percentage" }) }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-015",
      title: "Reject missing type",
      expected: "Reject missing required type",
      run: () => {
        const { type, ...body } = validCoupon(`${runTag}015`);
        return runCreateAndVerify({ token: adminToken, body });
      },
      expect: expectReject,
    },
    {
      id: "FR17-BE-016",
      title: "Reject zero discount value boundary",
      expected: "Reject discount_value=0",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}016`, { discount_value: 0 }) }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-017",
      title: "Accept minimum positive discount value",
      expected: "Accept discount_value=1",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}017`, { discount_value: 1 }) }),
      expect: (res) => res.ok && res.data.verification?.found,
    },
    {
      id: "FR17-BE-018",
      title: "Reject negative discount value",
      expected: "Reject discount_value=-1",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}018`, { discount_value: -1 }) }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-019",
      title: "Reject non-numeric discount value",
      expected: "Reject discount_value with wrong type",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}019`, { discount_value: "abc" }) }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-020",
      title: "Reject negative min order amount boundary",
      expected: "Reject min_order_amount=-1",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}020`, { min_order_amount: -1 }) }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-021",
      title: "Accept min order amount at boundary 0",
      expected: "Accept min_order_amount=0",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}021`, { min_order_amount: 0 }) }),
      expect: (res) => res.ok && res.data.verification?.found,
    },
    {
      id: "FR17-BE-022",
      title: "Accept min order amount above boundary",
      expected: "Accept min_order_amount=1",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}022`, { min_order_amount: 1 }) }),
      expect: (res) => res.ok && res.data.verification?.found,
    },
    {
      id: "FR17-BE-023",
      title: "Reject missing expiry date",
      expected: "Reject missing expired_at",
      run: () => {
        const { expired_at, ...body } = validCoupon(`${runTag}023`);
        return runCreateAndVerify({ token: adminToken, body });
      },
      expect: expectReject,
    },
    {
      id: "FR17-BE-024",
      title: "Reject invalid expiry date format",
      expected: "Reject expired_at=not-a-date",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}024`, { expired_at: "not-a-date" }) }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-025",
      title: "Clarify past expiry date behavior",
      expected: "Record whether past expiry date is accepted or rejected",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}025`, { expired_at: "2020-01-01" }) }),
      expect: (res) => res.status >= 200 && res.status < 500,
      notes: "Spec is unclear; this case records behavior and should be interpreted manually.",
    },
    {
      id: "FR17-BE-026",
      title: "Reject max uses below boundary",
      expected: "Reject max_uses_per_user=0",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}026`, { max_uses_per_user: 0 }) }),
      expect: expectReject,
      notes: "Backend may coerce 0 to default 1; that still violates explicit boundary validation.",
    },
    {
      id: "FR17-BE-027",
      title: "Accept max uses at boundary 1",
      expected: "Accept max_uses_per_user=1",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}027`, { max_uses_per_user: 1 }) }),
      expect: (res) => res.ok && res.data.verification?.found,
    },
    {
      id: "FR17-BE-028",
      title: "Accept max uses above boundary 2",
      expected: "Accept max_uses_per_user=2",
      run: () => runCreateAndVerify({ token: adminToken, body: validCoupon(`${runTag}028`, { max_uses_per_user: 2 }) }),
      expect: (res) => res.ok && res.data.verification?.found,
    },
    {
      id: "FR17-BE-029",
      title: "Reject wrong JSON types",
      expected: "Reject wrong JSON data types",
      run: () =>
        runCreateAndVerify({
          token: adminToken,
          body: {
            code: `${runTag}029`,
            type: true,
            discount_value: "ten",
            min_order_amount: [],
            expired_at: {},
            max_uses_per_user: "one",
          },
        }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-030",
      title: "Extra field injection should be ignored or rejected",
      expected: "Reject protected fields or ignore id/is_active override",
      run: () =>
        runCreateAndVerify({
          token: adminToken,
          body: { ...validCoupon(`${runTag}030`), id: 1, is_active: 0 },
        }),
      expect: (res) =>
        expectReject(res) ||
        (res.ok &&
          res.data.verification?.coupon &&
          res.data.verification.coupon.id !== 1 &&
          res.data.verification.coupon.is_active === 1),
      notes: "Accepted is OK only if protected fields are ignored.",
    },
    {
      id: "FR17-BE-031",
      title: "Reject delete without token",
      expected: "401/403 and coupon remains",
      run: async () => runDeleteAndVerify({ token: undefined, id: await deleteFixture("D31"), verifyToken: adminToken }),
      expect: (res) => expectStatus(401, 403)(res) && res.data.stillExists === true,
    },
    {
      id: "FR17-BE-032",
      title: "Reject delete with invalid token",
      expected: "401/403 and coupon remains",
      run: async () => runDeleteAndVerify({ token: "invalid-token", id: await deleteFixture("D32"), verifyToken: adminToken }),
      expect: (res) => expectStatus(401, 403)(res) && res.data.stillExists === true,
    },
    {
      id: "FR17-BE-033",
      title: "Reject delete with normal user token",
      expected: "401/403 and coupon remains because only admin may delete coupons",
      run: async () => runDeleteAndVerify({ token: userToken, id: await deleteFixture("D33"), verifyToken: adminToken }),
      expect: (res) => expectStatus(401, 403)(res) && res.data.stillExists === true,
      notes: "If deleted, backend checks token only and misses role authorization.",
    },
    {
      id: "FR17-BE-034",
      title: "Delete existing coupon as admin",
      expected: "200 success and target coupon no longer exists",
      run: async () => runDeleteAndVerify({ token: adminToken, id: await deleteFixture("D34"), verifyToken: adminToken }),
      expect: (res) => res.ok && res.data.stillExists === false,
    },
    {
      id: "FR17-BE-035",
      title: "Delete non-existing coupon id",
      expected: "404 or clear not-found error; list remains unchanged",
      run: async () => runDeleteAndVerify({ token: adminToken, id: 999999, verifyToken: adminToken }),
      expect: (res) => expectStatus(404)(res) || (expectReject(res) && res.data.beforeCount === res.data.afterCount),
    },
    {
      id: "FR17-BE-036",
      title: "Delete invalid id format",
      expected: "Reject invalid id format",
      run: async () => runDeleteAndVerify({ token: adminToken, id: "abc", verifyToken: adminToken }),
      expect: expectReject,
    },
    {
      id: "FR17-BE-037",
      title: "Update endpoint support check",
      expected: "PUT /api/admin/coupons/:id supports valid update if full CRUD is required",
      run: async () => {
        const id = await deleteFixture("U37");
        return request(
          "PUT",
          `/api/admin/coupons/${id}`,
          validCoupon(`${runTag}U37NEW`, { discount_value: 15 }),
          adminToken,
        );
      },
      expect: expectStatus(200),
      notes: "If this returns 404, update/edit is missing for full CRUD interpretation.",
    },
  ];

  for (const tc of cases) {
    await runCase(tc);
  }

  await bestEffortCleanup(adminToken);

  const passed = results.filter((r) => r.passed).length;
  const failed = results.length - passed;

  const lines = [
    "# FR17 Backend Automation Report",
    "",
    `- Backend URL: \`${BASE_URL}\``,
    `- Admin account: \`${ADMIN_EMAIL}\` (id: ${adminUser?.id ?? "unknown"})`,
    `- Normal user account: \`${USER_EMAIL}\` (id: ${normalUser?.id ?? "unknown"})`,
    `- Generated at: ${new Date().toISOString()}`,
    `- Run tag: \`${runTag}\``,
    `- Total: ${results.length}`,
    `- Passed: ${passed}`,
    `- Failed: ${failed}`,
    "",
    "> Note: this script creates temporary coupons whose codes start with the run tag, then attempts best-effort cleanup.",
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
    "- Role authorization failures: `BUG-FR17-001`.",
    "- Missing/empty/invalid `code` or `type`: `BUG-FR17-002`.",
    "- Invalid `discount_value`: `BUG-FR17-003`.",
    "- Negative `min_order_amount`: `BUG-FR17-004`.",
    "- Missing/invalid `expired_at`: `BUG-FR17-005`.",
    "- Invalid `max_uses_per_user` or wrong JSON types: `BUG-FR17-006`.",
    "- Invalid/non-existing delete id accepted: `BUG-FR17-007`.",
    "- Missing update endpoint: `BUG-FR17-008`.",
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
