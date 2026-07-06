# Bug Reporting

## Purpose

Guide AI agents in reporting HW02 bugs discovered during Domain Testing and Boundary Value Analysis.

Every discovered bug must be documented in the Markdown bug report and reported on the group's GitHub Issues page with screenshots attached.

---

## When to Use

Load this skill when the task involves:

- Writing `bug_report.md`.
- Updating `bug_report.xlsx`.
- Converting failed test cases into bugs.
- Linking bug screenshots.
- Preparing GitHub Issue evidence.
- Summarizing bugs for `report.md` or `README.md`.

Use `../github/issue` when writing the actual GitHub Issue content.

---

## Scope

Included:

- Bug IDs.
- Feature and test case traceability.
- Reproduction steps.
- Expected result.
- Actual result.
- Severity and priority.
- Environment.
- Markdown bug report.
- Screenshot evidence.
- GitHub Issue linkage.

Excluded:

- Root-cause analysis unless confirmed.
- Code fix implementation.
- Domain Testing design before a failure is observed.
- AI audit logs.
- README summary totals beyond bug count.

---

## Inputs

Expected inputs:

- Failed test case ID.
- Feature ID and name.
- Observed incorrect behavior.
- Test data.
- Reproduction steps.
- Expected result.
- Actual result.
- Environment.
- Screenshot path.
- GitHub Issue link or screenshot.

Useful optional inputs:

- Severity.
- Priority.
- Frequency.
- Workaround.
- Related requirement.
- Related commit.
- Browser or device details.

---

## Outputs

Produce bug records containing:

- Bug ID.
- Feature ID.
- Related test case ID.
- Title.
- Summary.
- Preconditions.
- Steps to reproduce.
- Test data.
- Expected result.
- Actual result.
- Environment.
- Severity.
- Priority.
- Evidence screenshot.
- GitHub Issue reference.
- Status.
- Notes.

---

## Workflow

1. Confirm the bug.
   - Tie the failure to a requirement, EC, BVA point, or expected result.
   - Reproduce the issue when possible.
   - Do not report test setup mistakes as product bugs.

2. Assign a stable ID.
   - Use `BUG-001`, `BUG-002`, and so on.
   - Keep the same ID in Markdown, spreadsheet, screenshots, and GitHub Issues.

3. Trace the bug to testing work.
   - Record feature ID.
   - Record related test case ID.
   - Record Domain Testing EC or BVA point when relevant.

4. Write the Markdown bug report entry.
   - Use clear title.
   - Include reproduction steps.
   - Include exact test data.
   - Separate expected and actual result.
   - Include severity and priority.

5. Add screenshot evidence.
   - Store bug screenshots in `bug_screenshots/`.
   - Use relative links.
   - Ensure screenshots show the defect clearly.

6. Create or document GitHub Issue.
   - Use `../github/issue` for title, labels, environment, and reproduction format.
   - Attach the bug screenshot to the issue.
   - Store GitHub Issue screenshots in `github_issues_screenshots/`.
   - Link the issue from the bug report when available.

7. Update spreadsheet if used.
   - Keep `bug_report.xlsx` consistent with `bug_report.md`.
   - Use the same bug IDs, severity, priority, and status.

8. Update summaries.
   - Count the bug in `README.md`.
   - Reference it in `report.md`.
   - Add AI gap notes if AI missed the bug.

---

## Best Practices

- Report one defect per bug.
- Keep IDs stable across all artifacts.
- Make titles specific and searchable.
- Use exact test data.
- Keep reproduction steps minimal.
- Use relative evidence links.
- Attach screenshots to GitHub Issues.
- Keep severity and priority separate.
- Link the failed test case.
- Do not speculate about root cause unless confirmed.
- Redact accounts, tokens, and private data.
- Keep bug counts consistent across README, report, and bug artifacts.

Severity guide:

- `Critical`: Blocks core workflow, causes data loss, or creates severe security risk.
- `Major`: Breaks important functionality with limited workaround.
- `Minor`: Causes incorrect behavior with low impact or clear workaround.
- `Trivial`: Cosmetic or low-risk issue.

Priority guide:

- `High`: Should be fixed soon.
- `Medium`: Should be scheduled.
- `Low`: Can wait.

Recommended Markdown fields:

```md
## BUG-001: Title

- Feature: `FR-XX`
- Related test case: `TC-FRXX-DT-001`
- Severity: Major
- Priority: High
- Status: Open
- Evidence: [screenshot](bug_screenshots/BUG-001.png)
- GitHub Issue: [link or screenshot reference](github_issues_screenshots/BUG-001.png)
```

---

## Common Mistakes

- Reporting a bug without a failed test case or requirement link.
- Omitting GitHub Issue evidence.
- Forgetting to attach screenshots to GitHub Issues.
- Using different IDs in Markdown and spreadsheet files.
- Combining multiple defects in one bug.
- Omitting exact input data.
- Omitting expected result.
- Using absolute local paths.
- Confusing severity and priority.
- Counting the same bug twice.
- Reporting AI assumptions as confirmed defects.

---

## Checklist

- [ ] Bug ID is assigned.
- [ ] Feature ID is recorded.
- [ ] Related test case ID is recorded.
- [ ] Title is specific.
- [ ] Preconditions are included when needed.
- [ ] Reproduction steps are ordered.
- [ ] Test data is exact.
- [ ] Expected result is observable.
- [ ] Actual result is observable.
- [ ] Environment is included.
- [ ] Severity is assigned.
- [ ] Priority is assigned.
- [ ] Bug screenshot is linked.
- [ ] GitHub Issue is created or explicitly pending.
- [ ] GitHub Issue screenshot is linked when available.
- [ ] Markdown and spreadsheet records match.

---

## Examples

### Example 1: Markdown Bug Entry

```md
## BUG-001: Checkout accepts quantity above stock

- Feature: `FR-08: Checkout`
- Related test case: `TC-FR08-DT-006`
- Severity: Major
- Priority: High
- Status: Open
- Evidence: [BUG-001 screenshot](bug_screenshots/BUG-001-checkout-stock.png)
- GitHub Issue: [BUG-001 issue screenshot](github_issues_screenshots/BUG-001-github-issue.png)

### Steps to Reproduce

1. Open a product with stock `5`.
2. Enter quantity `6`.
3. Add the product to the cart.

### Expected Result

The system rejects the quantity and shows a stock limit message.

### Actual Result

The product is added to the cart with quantity `6`.
```

### Example 2: Bug Summary Row

| Bug ID | Feature | Test Case | Severity | Evidence | GitHub Issue | Status |
|---|---|---|---|---|---|---|
| BUG-001 | FR-08 | TC-FR08-DT-006 | Major | `bug_screenshots/BUG-001-checkout-stock.png` | `github_issues_screenshots/BUG-001-github-issue.png` | Open |

---

## Related Skills

- `../github/issue` for GitHub Issue formatting.
- `../testing/domain-testing` for failed EC test cases.
- `../testing/boundary-value-analysis` for failed BVA cases.
- `../excel` for spreadsheet bug reports.
- `../markdown/references` for evidence links.
- `../documentation/readme` for bug count summary.
