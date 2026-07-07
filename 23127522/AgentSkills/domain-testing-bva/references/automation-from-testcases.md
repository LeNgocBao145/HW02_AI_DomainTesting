# Automation From Markdown Test Cases

## Purpose

Use this workflow when a feature already has a Markdown test case file and the user asks to generate automated tests from it.

## Required Final Feature Files

After automation is complete, the feature folder must contain 4 main files:

```text
FRxx/
├── FRxx Preparation.md
├── FRxx Test Cases.md
├── frxx-be-automation.mjs
└── frxx-be-automation-report.md
```

Use the feature ID in lowercase for script/report names. If generating frontend automation instead of backend automation, use `frxx-fe-automation.*` consistently.

## Step-by-Step Workflow

1. **Read the existing Markdown test case file**
   - Locate `<FEATURE>/<FEATURE> Test Cases.md`.
   - Extract `BE-*` cases first.
   - Preserve case IDs exactly.
   - Identify request method, endpoint, body, token requirements, and expected result.

2. **Classify automation candidates**
   - Automate deterministic backend/API cases first.
   - Skip or mark manual-only for cases requiring visual judgement, screenshots, QR/device setup, or complex UI state.
   - For usage/stateful cases, plan setup and teardown or clearly warn that the script mutates state.

3. **Read implementation context**
   - Read backend routes, seed data, auth/login behavior, and database assumptions.
   - Identify seeded users and credentials.
   - Identify whether test order matters.

4. **Design the script**
   - Use Node.js with built-in `fetch` when Node >= 18 is available.
   - Avoid external dependencies unless the project already uses them or the user approves installation.
   - Login automatically if seeded credentials exist.
   - Store token internally; never ask the user to paste Bearer token unless login is impossible.
   - Keep expected results based on the spec, not on implementation.

5. **Implement the script**
   - Use `assets/be-automation-template.mjs` as the base pattern.
   - Include:
     - Base URL config
     - Login helper
     - Request helper
     - Test case list
     - Assertion functions
     - Markdown report writer
     - Non-zero exit code when failures are detected

6. **Validate**
   - Run syntax validation, for example `node --check <script>`.
   - If backend is running and the user asked to run tests, execute the script.
   - If backend is not running, do not fake results; state how to run it.

7. **Generate the report**
   - The script must write `<feature-lower>-be-automation-report.md`.
   - Report must include:
     - Backend URL
     - Test account
     - Timestamp
     - Total, passed, failed
     - Table of case ID, result, HTTP status, expected result, response, notes
     - Suggested bug mapping

8. **Update test cases only when results are known**
   - If script has been executed, copy meaningful results back into `<FEATURE> Test Cases.md`.
   - Group repeated failed cases under root-cause bug IDs.
   - If script is only created but not run, leave `Actual result` as `TBD`.

## Good Automation Targets

- Auth missing/invalid token
- Invalid input domains
- Boundary values
- Formula calculations
- Protected fields
- User identity spoofing
- Usage limits
- CRUD validation

## Usually Manual-Only Targets

- Layout and visual alignment
- Exact screenshot appearance
- Mobile gestures
- Browser-specific rendering
- Oral-defense/demo-only behavior

## Report Quality Rules

- Do not mark a case passed just because the backend returns 200. Compare response body to expected behavior.
- Include surprising successful responses as failures when spec says they should be rejected.
- Add notes when tests mutate database state.
- Recommend resetting/seed database before rerunning stateful tests.
