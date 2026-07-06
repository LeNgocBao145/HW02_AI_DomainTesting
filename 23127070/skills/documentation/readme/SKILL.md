# README Documentation

## Purpose

Guide AI agents in writing the `README.md` required for HW02 Domain Testing on EShop.

The README is a submission index. It must summarize self-assessment, testing totals, bug totals, demo videos, and the location of required artifacts.

---

## When to Use

Load this skill when the task involves:

- Creating or updating `README.md` for the HW02 submission.
- Adding the required self-assessment table.
- Summarizing selected features and test execution totals.
- Listing demo video links for Agent Skills.
- Pointing evaluators to reports, bug evidence, AI audit, critique, and commit logs.

Do not use this skill to write generic software setup, installation, or deployment instructions unless the assignment explicitly asks for them.

---

## Scope

Included:

- HW02 submission overview.
- Student and assignment metadata.
- Selected EShop feature list.
- Self-assessment table.
- Test summary report.
- Bug summary counts.
- Demo video links.
- Required artifact index.

Excluded:

- Generic application installation instructions.
- Full Domain Testing and BVA report content.
- Full bug reproduction details.
- Full AI audit log.
- Full AI critique paragraph.
- Changelog or release notes.

---

## Inputs

Expected inputs:

- Student ID.
- Selected four EShop features, one from each pool.
- Self-assessed grades for assessment criteria.
- Number of features tested.
- Number of test cases designed.
- Number of test cases executed.
- Number of test cases passed.
- Number of test cases failed.
- Number of test cases not yet executed.
- Number of discovered bugs.
- Demo video links.
- Paths to required artifacts.

Useful optional inputs:

- Student name.
- Group identifier.
- Self-assessed total grade.
- Notes on incomplete or blocked work.
- PDF artifact paths.
- GitHub Issues link.
- Submission zip filename.

---

## Outputs

Produce a concise `README.md` containing:

- Project title.
- Assignment metadata.
- Selected feature summary.
- Self-assessment table matching the assignment template.
- Test summary report with required counts.
- Bug and issue summary.
- Demo video links.
- Artifact checklist or index.
- Notes about missing or pending items, if any.

---

## Workflow

1. Read the assignment requirements.
   - Confirm this is HW02 Domain Testing on EShop.
   - Confirm the README must contain self-assessment, test summary, bug count, and demo videos.

2. Inspect project artifacts.
   - Check `report.md`.
   - Check `bug_report.md` and `bug_report.xlsx`.
   - Check `appendix/AI_audit_report.md`.
   - Check `appendix/AI_critique.md`.
   - Check `commit_logs.txt`.
   - Check screenshot folders.
   - Check `skills/`.

3. List selected features.
   - Include exactly four features when available.
   - Include one feature from each pool: A, B, C, and D.
   - Mark unknown selections as `TBD` instead of inventing them.

4. Add the self-assessment table.
   - Use the assignment criteria.
   - Preserve grade weights.
   - Fill self-assessed grade only when provided or calculated by the student.

5. Add the test summary report.
   - Include number of features.
   - Include test cases designed.
   - Include test cases executed.
   - Include test cases passed.
   - Include test cases failed.
   - Include test cases not yet executed.
   - Include number of bugs.

6. Add demo video links.
   - Include YouTube links for Agent Skill demonstration videos when available.
   - Mark missing links as `TBD`.
   - Do not invent links.

7. Add artifact index.
   - Link to Markdown and PDF reports when present.
   - Link bug reports and screenshots.
   - Link AI audit and critique.
   - Link commit log.
   - Link skill directory.

8. Review for submission readiness.
   - Remove generic setup instructions.
   - Remove unsupported claims.
   - Ensure local links are relative.
   - Note missing required artifacts.

---

## Best Practices

- Treat README as the evaluator's entry point.
- Keep the file concise and submission-focused.
- Use tables for assessment and summary counts.
- Use relative paths for local artifacts.
- Use `TBD` only for genuinely missing information.
- Do not claim a PDF exists unless the file exists.
- Do not claim demo videos exist unless links are provided.
- Keep selected features visible near the top.
- Keep counts consistent with `report.md` and `bug_report.xlsx`.
- Keep bug counts consistent with GitHub Issues and screenshots.
- Mention missing required artifacts explicitly.
- Avoid generic software installation sections unless required by the SUT deliverable.

Recommended README structure:

```md
# HW02 Domain Testing on EShop

## Submission Information

## Selected Features

## Self-Assessment

## Test Summary Report

## Bug Summary

## Demo Videos

## Required Artifacts

## Notes
```

Use only sections that have real content.

---

## Common Mistakes

- Writing a generic project README with setup commands.
- Omitting the self-assessment table.
- Omitting test summary counts.
- Omitting demo video links.
- Reporting feature count without listing selected features.
- Claiming four features were tested when selections are unknown.
- Duplicating the full testing report inside the README.
- Using absolute local machine paths.
- Linking to PDFs that do not exist.
- Leaving empty artifact links.
- Inventing grades, bug counts, or video links.

---

## Checklist

- [ ] README is submission-focused.
- [ ] Student or submission metadata is included.
- [ ] Four selected features are listed or marked `TBD`.
- [ ] One feature from each required pool is represented.
- [ ] Self-assessment table is included.
- [ ] Test summary report includes all required counts.
- [ ] Bug count is included.
- [ ] Demo video links are included or marked `TBD`.
- [ ] Required artifact links are relative.
- [ ] Missing artifacts are noted.
- [ ] Generic setup instructions are removed.
- [ ] Counts match report and bug artifacts.

---

## Examples

### Example 1: Self-Assessment Table

```md
## Self-Assessment

| No. | Criteria | Grade | Self-Assessed Grade |
|---:|---|---:|---:|
| 1 | Feature A (Domain + Boundary) | 25 | TBD |
| 2 | Feature B (Domain + Boundary) | 25 | TBD |
| 3 | Feature C (Domain + Boundary) | 25 | TBD |
| 4 | Feature D (Mobile, Domain + Boundary) | 15 | TBD |
| 5 | Agent Skills | 10 | TBD |
|  | Total | 100 | TBD |
```

### Example 2: Test Summary Report

```md
## Test Summary Report

| Metric | Count |
|---|---:|
| Features tested | 4 |
| Test cases designed | 96 |
| Test cases executed | 80 |
| Test cases passed | 70 |
| Test cases failed | 10 |
| Test cases not yet executed | 16 |
| Bugs discovered | 10 |
```

### Example 3: Required Artifacts

```md
## Required Artifacts

| Artifact | Path |
|---|---|
| Main report | [report.md](report.md) |
| Bug report | [bug_report.md](bug_report.md) |
| Bug spreadsheet | [bug_report.xlsx](bug_report.xlsx) |
| AI audit report | [appendix/AI_audit_report.md](appendix/AI_audit_report.md) |
| AI critique | [appendix/AI_critique.md](appendix/AI_critique.md) |
| Git commit log | [commit_logs.txt](commit_logs.txt) |
| Agent skills | [skills/](skills/) |
```

---

## Related Skills

- `../../project/report-format` for the main testing report.
- `../../ai/audit` for the mandatory AI Audit Report.
- `../../ai/critique` for the mandatory 200-300 word AI critique.
- `../../git/commit` for commit and commit log requirements.
- `../../markdown/tables` for summary tables.
- `../../markdown/references` for relative artifact links.
