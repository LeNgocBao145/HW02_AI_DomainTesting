# Report Format

## Purpose

Guide AI agents in structuring the main HW02 Domain Testing report for the EShop SUT.

The report must show, feature by feature, how Domain Testing and Boundary Value Analysis were applied, what test cases were produced, what bugs were found, and where evidence is stored.

---

## When to Use

Load this skill when the task involves:

- Creating or updating `report.md`.
- Writing the main Domain Testing and BVA report.
- Organizing results for four selected EShop features.
- Adding AI gap analysis findings.
- Summarizing bugs found during testing.
- Linking evidence, GitHub Issues, and screenshots.

Use `../../documentation/readme` for the submission README and `../../ai/audit` for the AI Audit Report appendix.

---

## Scope

Included:

- Main report structure.
- Feature selection summary.
- Domain Testing sections.
- Boundary Value Analysis sections.
- AI gap analysis.
- Bug reporting summary.
- Evidence and reference links.

Excluded:

- README self-assessment table.
- Full AI audit interaction logs.
- Full AI critique paragraph.
- Git commit log content.
- Spreadsheet formatting.
- Generic project setup instructions.

---

## Inputs

Expected inputs:

- Selected four EShop features.
- Feature pool for each selected feature.
- Requirement source for each feature.
- Domain Testing equivalence classes.
- Domain Testing representative test cases.
- BVA test cases.
- Test execution results.
- Discovered bugs.
- GitHub Issue links or screenshots.
- AI gap analysis notes.

Useful optional inputs:

- Environment details.
- SUT commit or version.
- Test data.
- Screenshots.
- Video links.
- Known limitations.

---

## Outputs

Produce `report.md` with:

- Title and summary.
- Selected feature table.
- Scope and environment.
- One report section per selected feature.
- Domain Testing explanation and tables.
- BVA explanation and tables.
- AI gap analysis.
- Bug summary.
- Limitations.
- References and evidence links.

When required by submission rules, also export a PDF version from the Markdown report.

---

## Workflow

1. Confirm selected features.
   - List four features.
   - Ensure one feature is from Pool A, one from Pool B, one from Pool C, and one from Pool D.
   - Mark unknown selections as `TBD`; do not invent them.

2. Establish report scope.
   - State the SUT: EShop.
   - State the selected feature IDs and names.
   - State the testing techniques: Domain Testing and Boundary Value Analysis.
   - Include environment details when available.

3. Create the feature structure.
   - Use one main section per feature.
   - Keep feature IDs visible, such as `FR-01`.
   - Keep Domain Testing and BVA subsections separate.

4. Write Domain Testing content.
   - Identify input and output variables.
   - Identify equivalence classes.
   - Select representative test cases.
   - Explain how valid and invalid classes were covered.
   - Use `../../testing/domain-testing` for the detailed procedure.

5. Write BVA content.
   - Identify ordered variables.
   - Identify lower and upper boundaries.
   - Select boundary values.
   - Explain why selected values are meaningful.
   - Use `../../testing/boundary-value-analysis` for detailed value selection.

6. Add execution and bug results.
   - Record designed, executed, passed, failed, and not-yet-executed cases.
   - Link failed cases to bug reports.
   - Link GitHub Issue screenshots when available.

7. Add AI gap analysis.
   - Identify test cases or bugs that AI missed.
   - Explain why the AI missed them.
   - Classify causes such as weak prompt, model limitation, missing context, or feature complexity.
   - State human corrections.

8. Add limitations.
   - Note unavailable requirements.
   - Note unexecuted test cases.
   - Note missing screenshots, issues, PDFs, or videos.
   - Avoid hiding incomplete work.

9. Add references.
   - Link local artifacts with relative paths.
   - Link GitHub Issues or screenshots.
   - Link supporting appendices.

10. Review report readiness.
    - Ensure each selected feature has Domain Testing and BVA.
    - Ensure bugs are traceable to evidence.
    - Ensure the README summary can be derived from report totals.

---

## Best Practices

- Make the feature ID visible in every feature section.
- Keep each testing technique step-by-step.
- Use tables for equivalence classes, test cases, and bug summaries.
- Separate designed test cases from executed results.
- Use stable IDs such as `TC-FR01-001` and `BUG-001`.
- Link screenshots with relative paths.
- Link GitHub Issue evidence when available.
- Keep AI gap analysis honest and specific.
- Do not claim full coverage when cases are not executed.
- Do not include raw AI conversation logs in the main report; place them in the audit appendix.
- Keep the report concise but complete enough for grading.
- Export PDF only after Markdown content is final.

Recommended structure:

```md
# HW02 Domain Testing on EShop

## Summary

## Selected Features

## Scope and Environment

## FR-XX: Feature Name

### Domain Testing

### Boundary Value Analysis

### Execution Result

### Bugs Found

### AI Gap Analysis

## Overall Bug Summary

## Limitations

## References
```

---

## Common Mistakes

- Reporting fewer than four selected features without explanation.
- Mixing Domain Testing and BVA in one unclear section.
- Omitting the step-by-step explanation of the technique.
- Listing test cases without equivalence classes.
- Listing BVA values without boundaries.
- Omitting AI gap analysis.
- Reporting bugs only in Markdown but not as GitHub Issues.
- Linking screenshots with absolute local paths.
- Claiming execution totals that disagree with the README.
- Forgetting the PDF version required for submission.
- Copying raw AI output without human review.

---

## Checklist

- [ ] Report identifies HW02 and EShop.
- [ ] Four selected features are listed.
- [ ] One feature from each pool is represented or marked `TBD`.
- [ ] Each feature has Domain Testing.
- [ ] Each feature has BVA.
- [ ] Domain Testing includes input and output variables.
- [ ] Domain Testing includes equivalence classes.
- [ ] Domain Testing includes representative test cases.
- [ ] BVA includes ordered variables and boundaries.
- [ ] BVA includes boundary test cases.
- [ ] Execution status is summarized.
- [ ] Bugs are linked to evidence.
- [ ] GitHub Issue evidence is linked when available.
- [ ] AI gap analysis is included.
- [ ] Limitations are explicit.
- [ ] PDF export status is known.

---

## Examples

### Example 1: Selected Features Table

```md
## Selected Features

| Pool | Feature ID | Feature Name | Status |
|---|---|---|---|
| A | FR-01 | Account registration | Tested |
| B | FR-08 | Checkout | Tested |
| C | FR-16 | Product import from CSV | Tested |
| D | TBD | Mobile feature | TBD |
```

### Example 2: Feature Section Skeleton

```md
## FR-08: Checkout

### Domain Testing

#### Step 1: Input and Output Variables

#### Step 2: Equivalence Classes

#### Step 3: Representative Test Cases

### Boundary Value Analysis

#### Ordered Variables and Boundaries

#### Boundary Test Cases

### AI Gap Analysis

The AI missed `TC-FR08-012` because the prompt did not provide the coupon interaction rule.
The case was added after human review.
```

---

## Related Skills

- `../../testing/domain-testing` for the course Domain Testing procedure.
- `../../testing/boundary-value-analysis` for BVA test selection.
- `../../bug` for bug report details.
- `../../github/issue` for GitHub Issue formatting.
- `../../ai/audit` for mandatory AI interaction logs.
- `../../ai/critique` for the mandatory critique paragraph.
- `../../documentation/readme` for submission summary.
- `../../markdown/references` for artifact links.
