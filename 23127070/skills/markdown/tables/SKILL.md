# Markdown Tables

## Purpose

Guide AI agents in writing readable Markdown tables for reports, test cases, issue summaries, and reference data.

Tables should make structured information easier to compare, not harder to read.

---

## When to Use

Load this skill when the task involves:

- Creating Markdown tables.
- Cleaning unreadable table formatting.
- Presenting test cases.
- Comparing expected and actual results.
- Summarizing coverage, files, issues, or references.

Use `../../excel` when the artifact must be a spreadsheet.

---

## Scope

Included:

- Markdown table syntax.
- Column selection.
- Alignment conventions.
- Readability rules.
- Test and report table examples.

Excluded:

- Spreadsheet formulas.
- Complex data analysis.
- HTML table layout.
- Large data dumps.
- Tables that should be charts or spreadsheets.

---

## Inputs

Expected inputs:

- Data to present.
- Intended audience.
- Required columns.
- Sorting or grouping rules.
- Target Markdown file.

Useful optional inputs:

- Priority levels.
- IDs.
- Links.
- Status values.
- Numeric alignment preferences.

---

## Outputs

Produce Markdown tables such as:

```md
| ID | Description | Status |
|---|---|---|
| TC-001 | Reject empty email | Pass |
```

Outputs may include:

- Test case tables.
- Bug summary tables.
- Coverage matrices.
- Artifact indexes.
- Comparison tables.

---

## Workflow

1. Decide whether a table is appropriate.
   - Use a table for comparable records.
   - Use bullets for short unrelated points.
   - Use a spreadsheet for large or formula-heavy data.

2. Choose columns.
   - Include only fields needed for the decision or review.
   - Put identifiers first.
   - Put status or result near the end.
   - Keep evidence links in a dedicated column when needed.

3. Normalize row content.
   - Keep cells concise.
   - Use consistent terms.
   - Use relative links.
   - Avoid long paragraphs inside cells.

4. Align columns when useful.
   - Use left alignment by default.
   - Right-align numeric values when comparison matters.
   - Center-align short status symbols only if the document already does so.

5. Review readability.
   - Keep table width reasonable.
   - Split very wide tables.
   - Move details below the table when needed.

---

## Best Practices

- Keep column names short.
- Use one row per record.
- Use consistent IDs.
- Use consistent status values.
- Keep cell text brief.
- Escape pipe characters inside cells with `\|`.
- Use code formatting for literal values.
- Use relative links for files and screenshots.
- Split tables with more than about 6-8 wide columns.
- Avoid empty columns.
- Avoid repeating the same text in every row.

Alignment syntax:

```md
| Column | Number | Center |
|---|---:|:---:|
| A | 10 | Yes |
```

Readable status values:

- `Pass`
- `Fail`
- `Blocked`
- `Not Run`
- `Partial`
- `Covered`
- `Missing`

---

## Common Mistakes

- Creating a table for information that would be clearer as bullets.
- Adding too many columns.
- Writing multi-paragraph cells.
- Leaving placeholder cells.
- Mixing status terms such as `Pass`, `Passed`, and `OK`.
- Using absolute local paths.
- Forgetting to escape `|` in cell content.
- Duplicating the same evidence link across many rows.
- Using tables as page layout.

---

## Checklist

- [ ] Table is the right format.
- [ ] Columns are necessary.
- [ ] Header row is clear.
- [ ] Separator row is valid.
- [ ] Rows use consistent terms.
- [ ] Numeric columns are aligned when useful.
- [ ] Literal values use code formatting.
- [ ] Links are relative.
- [ ] Wide tables are split.
- [ ] Empty or duplicate columns are removed.

---

## Examples

### Example 1: Test Case Table

```md
| ID | Domain | Test Data | Expected Result | Status |
|---|---|---|---|---|
| TC-001 | Missing email | empty | Required error is shown | Pass |
| TC-002 | Invalid email | `user.example.com` | Format error is shown | Fail |
```

### Example 2: Bug Summary Table

```md
| Bug ID | Title | Severity | Evidence | Status |
|---|---|---|---|---|
| BUG-001 | Whitespace email accepted | Major | [screenshot](../bug_screenshots/BUG-001.png) | Open |
| BUG-002 | Quantity exceeds stock | Major | [screenshot](../bug_screenshots/BUG-002.png) | Open |
```

---

## Related Skills

- `../../excel` for spreadsheet artifacts.
- `../../testing/domain-testing` for test case tables.
- `../../bug` for bug summary tables.
- `../references` for links and citations.
