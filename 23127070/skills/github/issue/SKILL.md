# GitHub Issue Writing

## Purpose

Guide AI agents in writing GitHub Issues for HW02 bugs found in the EShop SUT.

Each discovered bug must be reported on the group's GitHub Issues page and include attached screenshot evidence.

---

## When to Use

Load this skill when the task involves:

- Converting a bug report into a GitHub Issue.
- Writing an issue title and description.
- Adding reproduction steps.
- Selecting labels.
- Attaching bug screenshots.
- Capturing GitHub Issue screenshots for submission evidence.

Use `../../bug` first when the bug report details are not yet complete.

---

## Scope

Included:

- GitHub Issue title.
- Description.
- Reproduction steps.
- Expected result.
- Actual result.
- Environment.
- Labels.
- Screenshot attachment.
- Issue evidence screenshot.

Excluded:

- Pull request descriptions.
- Commit messages.
- Changelog entries.
- Root-cause analysis unless confirmed.
- Private credentials or sensitive data.

---

## Inputs

Expected inputs:

- Bug ID.
- Feature ID and name.
- Related test case ID.
- Bug title.
- Reproduction steps.
- Test data.
- Expected result.
- Actual result.
- Environment.
- Bug screenshot path.

Useful optional inputs:

- Severity.
- Priority.
- Frequency.
- Workaround.
- Related requirement.
- Browser or device.
- Existing GitHub Issue URL.

---

## Outputs

Produce a GitHub Issue body containing:

- Title.
- Summary.
- Related feature.
- Related test case.
- Reproduction steps.
- Expected result.
- Actual result.
- Environment.
- Screenshot attachment note.
- Suggested labels.

Also produce a submission evidence note:

- GitHub Issue URL, if available.
- Screenshot path under `github_issues_screenshots/`, if captured.

---

## Workflow

1. Validate bug details.
   - Confirm the bug has a stable ID.
   - Confirm expected and actual results are different.
   - Confirm screenshot evidence exists or is pending.

2. Write the title.
   - Include affected feature or behavior.
   - Keep it specific.
   - Avoid generic titles such as `Bug`.

3. Write the issue body.
   - Start with summary and impact.
   - Include feature ID.
   - Include related test case ID.
   - Add ordered reproduction steps.
   - Add expected and actual results.
   - Add environment details.

4. Attach screenshot.
   - Attach the bug screenshot to the GitHub Issue.
   - Reference the attachment in the body.
   - Do not paste local absolute paths into the issue.

5. Add labels.
   - Use repository labels when known.
   - Suggest `bug`, severity, priority, or feature labels when available.
   - Avoid excessive labels.

6. Capture issue evidence.
   - After creating the issue, save a screenshot showing the created issue and attachment.
   - Store it in `github_issues_screenshots/`.
   - Reference it from `bug_report.md` and `README.md` if needed.

7. Review for privacy.
   - Redact secrets, tokens, private accounts, and personal data.

---

## Best Practices

- Create one GitHub Issue per bug.
- Keep the bug ID visible in the issue body.
- Keep the related feature and test case visible.
- Attach screenshot evidence to the issue.
- Use exact reproduction steps.
- Use exact test data.
- Keep expected and actual results separate.
- Include browser, OS, role, or environment details when relevant.
- Use neutral technical language.
- Store issue screenshots with stable filenames.
- Keep GitHub Issue links consistent with local bug reports.

### Title

Good titles:

- `Checkout accepts quantity above available stock`
- `Registration allows whitespace-only email`
- `CSV import accepts product rows missing required price`

Weak titles:

- `Bug`
- `Issue in checkout`
- `Validation problem`

### Labels

Common labels:

- `bug`
- `needs-triage`
- `priority: high`
- `priority: medium`
- `priority: low`
- `severity: critical`
- `severity: major`
- `severity: minor`
- Feature-specific labels when the repository defines them.

Do not invent labels if the repository has a fixed label set.

---

## Common Mistakes

- Creating a local bug report but no GitHub Issue.
- Forgetting screenshot attachment.
- Capturing no screenshot of the created GitHub Issue.
- Omitting feature ID or test case ID.
- Using local absolute screenshot paths in the issue.
- Combining multiple bugs in one issue.
- Omitting environment details.
- Posting sensitive data.
- Using expected and actual results interchangeably.
- Labeling every issue with too many labels.

---

## Checklist

- [ ] Bug ID is included.
- [ ] Feature ID is included.
- [ ] Related test case ID is included.
- [ ] Title is specific.
- [ ] Summary is concise.
- [ ] Reproduction steps are ordered.
- [ ] Test data is exact.
- [ ] Expected result is observable.
- [ ] Actual result is observable.
- [ ] Environment is included.
- [ ] Screenshot is attached to the GitHub Issue.
- [ ] Labels are selected or suggested.
- [ ] GitHub Issue URL is recorded when available.
- [ ] Issue screenshot is stored in `github_issues_screenshots/`.
- [ ] Sensitive data is removed.

---

## Examples

### Example 1: GitHub Issue Body

```md
## Summary

Checkout accepts a quantity greater than available stock.

## Related Testing Artifact

- Bug ID: `BUG-001`
- Feature: `FR-08: Checkout`
- Test case: `TC-FR08-DT-006`

## Steps to Reproduce

1. Open a product with stock `5`.
2. Enter quantity `6`.
3. Add the product to the cart.

## Expected Result

The system rejects the quantity and shows a stock limit message.

## Actual Result

The product is added to the cart with quantity `6`.

## Environment

- Browser: Chrome
- Role: Customer

## Evidence

Screenshot attached to this issue.
```

### Example 2: Local Evidence Reference

```md
- GitHub Issue: https://github.com/group/eshop-sut/issues/12
- Issue screenshot: `github_issues_screenshots/BUG-001-github-issue.png`
```

---

## Related Skills

- `../../bug` for local bug report records.
- `../../markdown/references` for evidence links.
- `../../project/naming` for screenshot naming.
- `../../documentation/readme` for bug and demo summary links.
- `../../testing/domain-testing` for failed EC test cases.
