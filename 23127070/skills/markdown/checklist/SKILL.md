# Markdown Checklists

## Purpose

Guide AI agents in writing Markdown checklists that are clear, actionable, and easy to track.

Use checklists to represent tasks, review criteria, completion status, or validation steps.

---

## When to Use

Load this skill when the task involves:

- Creating a task checklist.
- Writing review criteria.
- Tracking testing progress.
- Adding completion boxes to Markdown files.
- Converting paragraphs into actionable items.

Use `../../project/report-format` for full report structure and `../../testing/domain-testing` for test case design.

---

## Scope

Included:

- Markdown checklist syntax.
- Task wording.
- Status conventions.
- Review checklists.
- Testing checklists.

Excluded:

- Project management systems.
- GitHub Actions task automation.
- Spreadsheet checkbox formatting.
- Long procedural tutorials.

---

## Inputs

Expected inputs:

- Task list or review criteria.
- Desired completion state.
- Target Markdown document.
- Audience or owner when relevant.

Useful optional inputs:

- Priority.
- Due date.
- Dependencies.
- Evidence links.
- Acceptance criteria.

---

## Outputs

Produce Markdown checklist items using:

```md
- [ ] Incomplete item
- [x] Completed item
```

Outputs may include:

- Task checklist.
- Review checklist.
- Test coverage checklist.
- Definition of done.
- Audit checklist.

---

## Workflow

1. Identify checklist purpose.
   - Task tracking.
   - Review validation.
   - Test coverage.
   - Submission readiness.

2. Convert each item into an action.
   - Start with an imperative verb.
   - Make completion observable.
   - Keep one action per item.

3. Choose status.
   - Use `[ ]` for incomplete.
   - Use `[x]` for complete.
   - Avoid custom symbols unless the document already uses them.

4. Group related items.
   - Use short section headings.
   - Avoid deeply nested checklists.
   - Keep the order logical.

5. Add evidence when useful.
   - Link to files, screenshots, issues, or test cases.
   - Use relative links.

6. Review for clarity.
   - Remove duplicate items.
   - Remove items that cannot be verified.
   - Split broad items into smaller actions.

---

## Best Practices

- Use `- [ ]` and `- [x]` exactly.
- Use imperative verbs such as `Verify`, `Add`, `Update`, `Review`.
- Keep items concise.
- Make every item independently checkable.
- Keep checklists close to the content they validate.
- Group long checklists under headings.
- Avoid more than one level of nesting.
- Include references only when they help verification.
- Use consistent capitalization.
- Update checked state only when the item is actually complete.

Recommended wording:

- `- [ ] Verify every required field has a missing-value test.`
- `- [ ] Add screenshots for confirmed UI defects.`
- `- [x] Create domain testing skill documentation.`

---

## Common Mistakes

- Writing vague items such as `- [ ] Fix stuff`.
- Combining multiple unrelated actions in one item.
- Using inconsistent syntax such as `[X]`, `[]`, or `[done]`.
- Marking items complete without evidence.
- Creating deep nested checklists that are hard to scan.
- Turning every paragraph into a checklist.
- Mixing checklist items with long explanations.
- Using absolute local paths.

---

## Checklist

- [ ] Purpose is clear.
- [ ] Items use valid Markdown checklist syntax.
- [ ] Each item has one action.
- [ ] Each item is verifiable.
- [ ] Items are grouped logically.
- [ ] Completed items use `[x]`.
- [ ] Incomplete items use `[ ]`.
- [ ] Duplicate items are removed.
- [ ] Evidence links are relative when present.
- [ ] Nesting is minimal.

---

## Examples

### Example 1: Submission Checklist

```md
## Submission Checklist

- [ ] Complete `report.md`.
- [ ] Document bug evidence status.
- [ ] Verify `bug_report.md` and GitHub Issue links.
- [ ] Review all relative links.
- [ ] Confirm no placeholder text remains.
```

### Example 2: Domain Testing Checklist

```md
## Domain Coverage

- [x] Identify all required fields.
- [x] Add valid domain cases.
- [ ] Add invalid type cases.
- [ ] Add lower and upper boundary cases.
- [ ] Record unresolved assumptions.
```

---

## Related Skills

- `../../testing/domain-testing` for test coverage checklists.
- `../../ai/audit` for AI-generated content audit checklists.
- `../../project/report-format` for report readiness checklists.
- `../tables` for tabular task tracking.
