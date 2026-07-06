# Spreadsheet Testing Artifacts

## Purpose

Guide AI agents in creating and maintaining spreadsheet-based testing artifacts such as test case matrices, bug reports, coverage sheets, and execution logs.

Spreadsheets should be structured, filterable, and consistent with Markdown reports.

---

## When to Use

Load this skill when the task involves:

- Creating or updating `.xlsx`, `.xls`, `.csv`, or `.tsv` testing artifacts.
- Designing test case spreadsheet columns.
- Recording bug reports in spreadsheet form.
- Building coverage matrices.
- Summarizing execution status.
- Preparing HW02 test case, bug, or test summary spreadsheet data.
- Working with provided spreadsheet templates.

Use `../markdown/tables` when the output should remain in Markdown.

---

## Scope

Included:

- Spreadsheet-based testing artifact conventions.
- Test case columns.
- Bug report columns.
- Coverage sheet columns.
- Status values.
- Data consistency rules.
- HW02 test summary counts.

Excluded:

- Advanced spreadsheet formulas unless required.
- Macro development.
- Visual dashboard design.
- Financial modeling.
- Binary template modification unless explicitly requested.

---

## Inputs

Expected inputs:

- Artifact purpose.
- Existing spreadsheet or template.
- Test cases, bugs, or coverage data.
- Required columns.
- Status values.
- Evidence paths.
- Feature IDs and test case IDs.

Useful optional inputs:

- Assignment rubric.
- Severity and priority scale.
- Test environment.
- Execution date.
- Tester name.
- Related requirement IDs.
- README test summary counts.

---

## Outputs

Produce or update spreadsheet content with:

- Clear sheet names.
- Header row.
- Consistent columns.
- Stable IDs.
- Filter-friendly values.
- Relative evidence paths.
- Status and result fields.
- Counts that can feed the README test summary.

---

## Workflow

1. Identify artifact type.
   - Test cases.
   - Bug report.
   - Coverage matrix.
   - Execution log.
   - Test summary.
   - Template reference.

2. Inspect existing workbook.
   - Preserve existing sheets and columns when useful.
   - Do not overwrite template structure unless requested.
   - Keep provided formulas and formatting when present.

3. Define columns.
   - Use stable IDs.
   - Use one concept per column.
   - Keep values filterable.
   - Avoid merged cells in data tables.

4. Normalize values.
   - Use consistent status values.
   - Use consistent severity and priority values.
   - Use exact test data.
   - Use relative paths for evidence.

5. Add rows.
   - Add one test case, bug, or coverage item per row.
   - Keep long explanations in notes columns.
   - Avoid blank rows inside data ranges.

6. Cross-check with reports.
   - Match bug IDs with `bug_report.md`.
   - Match evidence paths with screenshot folders.
   - Match test case IDs with coverage summaries.
   - Match designed, executed, passed, failed, and not-yet-executed counts with `README.md`.

7. Review usability.
   - Ensure headers are clear.
   - Ensure columns can be filtered.
   - Ensure statuses are consistent.
   - Ensure no sensitive data is included.

---

## Best Practices

- Use the first row for headers.
- Freeze or preserve header row when editing a formatted workbook.
- Use one record per row.
- Use one field per column.
- Avoid merged cells in data tables.
- Avoid color as the only status indicator.
- Use IDs such as `TC-001` and `BUG-001`.
- Keep expected and actual results separate.
- Keep severity and priority separate.
- Use relative paths for screenshots.
- Keep status values controlled and consistent.
- Preserve provided templates unless the task asks to modify them.
- Keep feature IDs visible for all HW02 test case rows.
- Keep execution totals derivable from spreadsheet rows.

Recommended test case columns:

- `Test Case ID`
- `Feature ID`
- `Feature`
- `Technique`
- `Partition or BVA Point`
- `Objective`
- `Preconditions`
- `Test Data`
- `Steps`
- `Expected Result`
- `Actual Result`
- `Status`
- `Notes`

Recommended bug report columns:

- `Bug ID`
- `Feature ID`
- `Test Case ID`
- `Title`
- `Severity`
- `Priority`
- `Preconditions`
- `Steps to Reproduce`
- `Expected Result`
- `Actual Result`
- `Environment`
- `Evidence`
- `Status`
- `Notes`

Recommended test summary columns:

- `Feature ID`
- `Feature Name`
- `Designed`
- `Executed`
- `Passed`
- `Failed`
- `Not Yet Executed`
- `Bugs`
- `Notes`

Recommended coverage columns:

- `Requirement ID`
- `Feature`
- `Domain`
- `Valid Cases`
- `Invalid Cases`
- `Boundary Cases`
- `Business Rules`
- `Coverage Status`
- `Notes`

Recommended status values:

- `Not Run`
- `Pass`
- `Fail`
- `Blocked`
- `Retest`
- `Closed`
- `Open`

---

## Common Mistakes

- Using merged cells in data tables.
- Mixing multiple records in one row.
- Using inconsistent status values.
- Putting screenshots directly into data cells when paths are better.
- Using absolute local paths.
- Combining severity and priority.
- Hiding key data in cell colors only.
- Leaving blank rows inside the data range.
- Renaming template sheets without a reason.
- Overwriting existing workbook structure unintentionally.
- Adding formulas that are not needed.
- Letting spreadsheet counts diverge from the README summary.
- Omitting feature IDs from HW02 rows.

---

## Checklist

- [ ] Artifact type is clear.
- [ ] Existing workbook structure is preserved when needed.
- [ ] Headers are present.
- [ ] One record is stored per row.
- [ ] IDs are stable.
- [ ] Status values are consistent.
- [ ] Severity and priority are separate.
- [ ] Expected and actual results are separate.
- [ ] Evidence paths are relative.
- [ ] Blank rows inside data ranges are removed.
- [ ] Sensitive data is removed.
- [ ] Spreadsheet matches Markdown report references.
- [ ] Test summary counts match `README.md`.
- [ ] Provided templates are preserved unless editing was requested.

---

## Examples

### Example 1: Test Case Row

| Test Case ID | Feature ID | Technique | Objective | Test Data | Expected Result | Status |
|---|---|---|---|---|---|---|
| TC-FR01-DT-001 | FR-01 | Domain Testing | Reject missing email | empty email | Required error is shown | Pass |

### Example 2: Bug Report Row

| Bug ID | Feature ID | Test Case ID | Title | Severity | Evidence | Status |
|---|---|---|---|---|---|---|
| BUG-001 | FR-01 | TC-FR01-DT-003 | Whitespace-only email accepted | Major | `bug_screenshots/BUG-001-whitespace-email.png` | Open |

### Example 3: Test Summary Row

| Feature ID | Designed | Executed | Passed | Failed | Not Yet Executed | Bugs |
|---|---:|---:|---:|---:|---:|---:|
| FR-08 | 24 | 20 | 18 | 2 | 4 | 2 |

---

## Related Skills

- `../testing/domain-testing` for test case generation.
- `../testing/boundary-value-analysis` for boundary case values.
- `../bug` for bug report content.
- `../markdown/tables` for Markdown table equivalents.
- `../project/report-format` for report summaries.
- `../templates` for using provided template workbooks.
