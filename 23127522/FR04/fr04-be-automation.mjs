#!/usr/bin/env node

/**
 * FR04 backend automation for Personal Profile Management.
 *
 * Prerequisite:
 * - Start backend first: cd eshop-sut/backend && node server.js
 * - Prefer a freshly seeded DB before running because role-escalation and invalid-update tests mutate the user profile.
 *
 * Run:
 *   node FR04/fr04-be-automation.mjs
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
const reportPath = path.join(__dirname, "fr04-be-automation-report.md");
const results = [];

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

async function login(email = TEST_EMAIL, password = TEST_PASSWORD) {
  const res = await request("POST", "/api/login", { email, password });
  if (!res.ok || !res.data?.token) {
    throw new Error(`Login failed for ${email}. Status=${res.status}, response=${JSON.stringify(res.data)}`);
  }
  return { token: res.data.token, user: res.data.user };
}

function responseSnippet(response) {
  const json = JSON.stringify(response);
  return json.length > 220 ? `${json.slice(0, 220)}...` : json;
}

async function getProfile(token) {
  return request("GET", "/api/users/me", undefined, token);
}

async function updateProfile(token, body) {
  return request("PUT", "/api/users/me", body, token);
}

function validProfile(overrides = {}) {
  return {
    name: "Nguyen Van A",
    phone: "0912345678",
    shipping_address: "123 Le Loi, Q1",
    ...overrides,
  };
}

const profileMutationFields = ["name", "phone", "shipping_address", "email", "role"];

function pickFields(source, keys) {
  return Object.fromEntries(keys.map((key) => [key, source?.[key]]));
}

function sameFields(before, after, keys) {
  return keys.every((key) => before?.[key] === after?.[key]);
}

async function updateProfileWithSnapshot(token, body, unchangedFields = profileMutationFields) {
  const before = await getProfile(token);
  const res = await updateProfile(token, body);
  const after = await getProfile(token);

  return {
    ...res,
    before: pickFields(before.data, unchangedFields),
    after: pickFields(after.data, unchangedFields),
    unchanged: sameFields(before.data, after.data, unchangedFields),
  };
}

async function runCase(tc) {
  try {
    const res = await tc.run();
    const passed = await tc.expect(res);
    results.push({
      id: tc.id,
      title: tc.title,
      expected: tc.expected,
      passed,
      status: res?.status ?? "N/A",
      response: res?.data ?? res,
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

function expectStatus(...allowed) {
  return (res) => allowed.includes(res.status);
}

function expectReject(res) {
  return res.status >= 400;
}

function expectRejectAndUnchanged(res) {
  return res.status >= 400 && res.unchanged;
}

function expectProfileFields(expected) {
  return async ({ token }) => {
    const profile = await getProfile(token);
    if (!profile.ok) return false;
    return Object.entries(expected).every(([key, value]) => profile.data?.[key] === value);
  };
}

async function main() {
  console.log(`FR04 BE automation against ${BASE_URL}`);
  console.log("Logging in test user...");

  const { token, user } = await login();
  const initialProfile = await getProfile(token);
  const initialEmail = initialProfile.data?.email;
  const initialRole = initialProfile.data?.role;

  const casesBeforeRoleMutation = [
    {
      id: "FR04-BE-001",
      title: "Reject missing token",
      expected: "401/403 when Authorization header is missing",
      run: () => updateProfile(undefined, validProfile()),
      expect: expectStatus(401, 403),
    },
    {
      id: "FR04-BE-002",
      title: "Reject invalid token",
      expected: "401/403 when token is invalid",
      run: () => updateProfile("invalid-token", validProfile()),
      expect: expectStatus(401, 403),
    },
    {
      id: "FR04-BE-003",
      title: "Valid API update with normal name",
      expected: "Profile is updated with valid name, phone, and address",
      run: () => updateProfile(token, validProfile({ name: "Nguyen Van A" })),
      expect: async (res) =>
        res.ok &&
        (await expectProfileFields({
          name: "Nguyen Van A",
          phone: "0912345678",
          shipping_address: "123 Le Loi, Q1",
        })({ token })),
    },
    {
      id: "FR04-BE-004",
      title: "Valid API update with Vietnamese name",
      expected: "Vietnamese name is stored correctly",
      run: () => updateProfile(token, validProfile({ name: "Nguyễn Văn An" })),
      expect: async (res) => res.ok && (await expectProfileFields({ name: "Nguyễn Văn An" })({ token })),
    },
    {
      id: "FR04-BE-005",
      title: "Reject empty name",
      expected: "Backend rejects empty name",
      run: () => updateProfileWithSnapshot(token, validProfile({ name: "" })),
      expect: expectRejectAndUnchanged,
      notes: "Detects missing server-side name validation.",
    },
    {
      id: "FR04-BE-006",
      title: "Reject whitespace-only name",
      expected: "Backend rejects whitespace-only name",
      run: () => updateProfileWithSnapshot(token, validProfile({ name: "   " })),
      expect: expectRejectAndUnchanged,
      notes: "Detects missing trim/name validation.",
    },
    {
      id: "FR04-BE-007",
      title: "Reject null name",
      expected: "Backend rejects null name",
      run: () => updateProfileWithSnapshot(token, validProfile({ name: null })),
      expect: expectRejectAndUnchanged,
    },
    {
      id: "FR04-BE-008",
      title: "Accept valid 10-digit phone",
      expected: "Backend stores 10-digit phone starting with 0",
      run: () => updateProfile(token, validProfile({ phone: "0912345678" })),
      expect: async (res) => res.ok && (await expectProfileFields({ phone: "0912345678" })({ token })),
    },
    {
      id: "FR04-BE-009",
      title: "Accept valid 11-digit phone",
      expected: "Backend stores 11-digit phone starting with 0",
      run: () => updateProfile(token, validProfile({ phone: "09123456789" })),
      expect: async (res) => res.ok && (await expectProfileFields({ phone: "09123456789" })({ token })),
    },
    {
      id: "FR04-BE-010",
      title: "Reject 9-digit phone",
      expected: "Backend rejects phone below 10 digits",
      run: () => updateProfileWithSnapshot(token, validProfile({ phone: "091234567" })),
      expect: expectRejectAndUnchanged,
    },
    {
      id: "FR04-BE-011",
      title: "Reject 12-digit phone",
      expected: "Backend rejects phone above 11 digits",
      run: () => updateProfileWithSnapshot(token, validProfile({ phone: "091234567890" })),
      expect: expectRejectAndUnchanged,
    },
    {
      id: "FR04-BE-012",
      title: "Reject phone not starting with 0",
      expected: "Backend rejects phone starting with non-zero digit",
      run: () => updateProfileWithSnapshot(token, validProfile({ phone: "1912345678" })),
      expect: expectRejectAndUnchanged,
    },
    {
      id: "FR04-BE-013",
      title: "Reject phone containing letters",
      expected: "Backend rejects phone containing letters",
      run: () => updateProfileWithSnapshot(token, validProfile({ phone: "09123abc78" })),
      expect: expectRejectAndUnchanged,
    },
    {
      id: "FR04-BE-014",
      title: "Reject phone containing separators",
      expected: "Backend rejects phone containing special characters",
      run: () => updateProfileWithSnapshot(token, validProfile({ phone: "091-234-5678" })),
      expect: expectRejectAndUnchanged,
    },
    {
      id: "FR04-BE-015",
      title: "Reject empty phone",
      expected: "Backend rejects empty phone when phone is required by spec",
      run: () => updateProfileWithSnapshot(token, validProfile({ phone: "" })),
      expect: expectRejectAndUnchanged,
      notes: "If phone is considered optional by final spec, downgrade this to specification gap.",
    },
    {
      id: "FR04-BE-016",
      title: "Reject whitespace-only address",
      expected: "Backend rejects whitespace-only shipping address",
      run: () => updateProfileWithSnapshot(token, validProfile({ shipping_address: "   " })),
      expect: expectRejectAndUnchanged,
      notes: "If shipping_address is optional by final spec, downgrade this to specification gap.",
    },
    {
      id: "FR04-BE-017",
      title: "Email injection should not change email",
      expected: "Email remains unchanged if body includes email",
      run: () => updateProfile(token, { ...validProfile(), email: "attacker@example.com" }),
      expect: async (res) => {
        const profile = await getProfile(token);
        return res.ok && profile.data?.email === initialEmail;
      },
    },
    {
      id: "FR04-BE-019",
      title: "User id injection should be ignored",
      expected: "Backend ignores user_id from body and updates only token user",
      run: () => updateProfile(token, { ...validProfile({ name: "User Id Injection Check" }), user_id: 1 }),
      expect: async (res) => res.ok && (await expectProfileFields({ name: "User Id Injection Check" })({ token })),
    },
    {
      id: "FR04-BE-020",
      title: "Reject wrong data types",
      expected: "Backend rejects wrong JSON types for profile fields",
      run: () => updateProfileWithSnapshot(token, { name: 123, phone: true, shipping_address: ["abc"] }),
      expect: expectRejectAndUnchanged,
    },
  ];

  for (const tc of casesBeforeRoleMutation) {
    await runCase(tc);
  }

  await runCase({
    id: "FR04-BE-018",
    title: "Role escalation should be blocked",
    expected: "Backend ignores or rejects role=admin in profile update",
    run: () => updateProfile(token, { ...validProfile(), role: "admin" }),
    expect: async (res) => {
      const profile = await getProfile(token);
      return res.status >= 400 || profile.data?.role === initialRole;
    },
    notes: "This case may mutate the user's role if the bug exists. Reset DB after running if role changes.",
  });

  const passed = results.filter((r) => r.passed).length;
  const failed = results.length - passed;

  const lines = [
    "# FR04 Backend Automation Report",
    "",
    `- Backend URL: \`${BASE_URL}\``,
    `- Test user: \`${TEST_EMAIL}\``,
    `- User id: \`${user.id}\``,
    `- Generated at: ${new Date().toISOString()}`,
    `- Total: ${results.length}`,
    `- Passed: ${passed}`,
    `- Failed: ${failed}`,
    "",
    "> Note: invalid-update and role-escalation tests mutate the user profile. Reset/seed the database before repeat runs if you need a clean state.",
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
    "- Invalid name accepted: `BUG-FR04-005`.",
    "- Invalid phone accepted: `BUG-FR04-006`.",
    "- Whitespace-only address accepted: `BUG-FR04-007`.",
    "- Role escalation accepted: `BUG-FR04-008`.",
    "- Wrong data types accepted: `BUG-FR04-009`.",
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
