---
name: domain-testing-bva
description: Generate Domain Testing, Boundary Value Analysis, frontend/backend test cases, automation scripts from Markdown test cases, bug reports, and AI gap analysis artifacts for software testing homework or feature-based SUT testing. Use when Codex is asked to prepare, execute, automate, review, or document domain testing/BVA for a feature such as FR04, FR09, FR17, or similar functional requirements.
---

# Domain Testing BVA

## Overview

Use this skill to turn a feature requirement into a complete testing package:

- Feature preparation
- Domain variables and partitions
- Boundary value candidates
- Frontend/UI and backend/API test cases
- Automation scripts from existing Markdown test cases
- Automation execution reports
- Bug report entries
- AI gap analysis

Default to Markdown outputs. Preserve existing user results when updating test files.

## Workflow

1. **Collect context**
   - Read the homework requirement, selected feature spec, API spec, UI implementation, backend implementation, setup guide, and any existing test files.
   - Identify SUT URLs, actors, endpoints, UI pages, database assumptions, and auth/token behavior.
   - If a feature has both frontend and backend surfaces, test both separately.

2. **Create or update preparation**
   - Use `assets/feature-preparation-template.md`.
   - Define scope, out-of-scope behavior, business rules, domain variables, domain partitions, boundary candidates, and risk notes.
   - Mark unclear spec points explicitly instead of guessing silently.

3. **Create or update test cases**
   - Use `assets/test-cases-template.md`.
   - Split test cases into:
     - `FE-*`: frontend/UI validation and interaction tests.
     - `BE-*`: backend/API validation, authorization, protected-field, and bypass tests.
     - Optional `E2E-*`: cross-layer flows when needed.
   - Keep `Actual result`, `Status`, `Evidence`, and `Bug ID` columns for execution.

4. **Apply Domain Testing**
   - Follow `references/domain-testing-workflow.md`.
   - Test one invalid domain at a time while keeping other inputs valid.
   - Add security and bypass-oriented domains for fields hidden or disabled in UI.

5. **Apply Boundary Value Analysis**
   - Follow `references/boundary-value-analysis-workflow.md`.
   - Prefer backend/API boundary tests when UI validation is known to be buggy, so frontend bugs do not hide server behavior.

6. **Record bugs and AI gaps**
   - Follow `references/bug-reporting-and-ai-gap.md`.
   - Group repeated failures under one bug when they share the same root cause.
   - Record whether AI missed issues because of prompt quality, tool limitation, missing code context, or feature complexity.

7. **Generate automation from Markdown test cases when requested**
   - Follow `references/automation-from-testcases.md`.
   - Read the existing `<FEATURE> Test Cases.md`.
   - Select backend/API cases first unless the user explicitly asks for frontend automation.
   - Generate a deterministic automation script from the Markdown test plan.
   - The script must write an automation report Markdown file.
   - Validate script syntax before claiming it is ready.

## Test Design Rules

- Separate **expected result** from **actual result**. Expected comes from the spec; actual comes from execution.
- Treat UI validation and backend validation as separate responsibilities.
- If UI blocks a valid input, create a frontend bug and retest the same domain through API.
- If backend accepts invalid data, create a backend validation bug.
- If backend accepts protected fields such as `role`, classify as a security/authorization bug.
- If actual behavior matches expected behavior, mark the case `Passed`, even if the user initially calls it failed.
- Use `N/A` for `Bug ID` when no bug is found.

## Output Convention

For each feature, create a folder named after the feature ID.

When only manual test design is requested, create at least:

```text
FR04/
├── FR04 Preparation.md
└── FR04 Test Cases.md
```

When automation from Markdown test cases is requested, the feature folder must contain these 4 main files before completion:

```text
FR04/
├── FR04 Preparation.md
├── FR04 Test Cases.md
├── fr04-be-automation.mjs
└── fr04-be-automation-report.md
```

For a different feature, replace `FR04` with the selected feature ID and use lowercase for script/report names.

## Evidence Guidance

Use concise evidence descriptions:

- `Manual UI observation`
- `Screenshot: <filename>`
- `Backend response: Unauthorized`
- `API response and GET verification`
- `Postman request/response`
- `Automation report: <path>`

When exact screenshots or logs exist, reference their path.

## Resources

- Read `references/domain-testing-workflow.md` for domain variable and partition design.
- Read `references/boundary-value-analysis-workflow.md` for BVA test design.
- Read `references/automation-from-testcases.md` when generating automation from an existing Markdown test case file.
- Read `references/bug-reporting-and-ai-gap.md` when writing confirmed bug entries or AI gap analysis.
- Use templates in `assets/` for output files.
- Use `assets/be-automation-template.mjs` as a starting point for backend automation scripts.
