# Project Conventions

## Purpose

Guide AI agents in applying consistent coding, documentation, and artifact conventions for this repository.

Use this skill to preserve existing repository style and choose reasonable defaults when no explicit convention exists.

---

## When to Use

Load this skill when the task involves:

- Creating or updating project files.
- Choosing documentation style.
- Naming artifacts.
- Deciding where new files should live.
- Reviewing consistency across repository artifacts.
- Filling gaps where the repository has no written convention.

Use `../naming` for file and folder names. Use `../folder-structure` for placement decisions.

---

## Scope

Included:

- General documentation conventions.
- Markdown conventions.
- Testing artifact conventions.
- Evidence and screenshot conventions.
- HW02 submission conventions.
- Default coding conventions when code exists.
- Rules for avoiding invented project-specific claims.

Excluded:

- External style guides unless explicitly adopted.
- Framework-specific coding rules not present in the repository.
- Personal preferences that conflict with existing files.
- Formatting binary spreadsheet templates.

---

## Inputs

Expected inputs:

- Existing repository files.
- Target artifact type.
- Assignment or project requirements.
- Existing naming and folder patterns.
- Any explicit style instructions from the user.

Useful optional inputs:

- Sample report sections.
- Existing screenshots.
- Existing spreadsheet columns.
- Course or team rubric.
- Target audience.

---

## Outputs

Produce:

- Consistent project files.
- Documentation following repository defaults.
- Clear assumptions when no convention exists.
- Recommendations that preserve existing structure.
- Review notes for inconsistent artifacts.

---

## Workflow

1. Inspect local conventions.
   - Check existing file names.
   - Check folder names.
   - Check Markdown style.
   - Check spreadsheet and screenshot naming if present.

2. Preserve explicit conventions.
   - Follow user instructions first.
   - Follow repository examples second.
   - Follow reasonable defaults only when no convention exists.

3. Avoid inventing facts.
   - Do not claim tools, languages, versions, or workflows unless visible in the repository or provided by the user.
   - Mark uncertain details as assumptions.
   - Treat the HW02 assignment file as the source of truth for deliverables.

4. Apply documentation defaults.
   - Use concise headings.
   - Use bullet lists for scannable content.
   - Use relative paths.
   - Keep examples implementation-independent unless the file is project-specific.
   - Keep `README.md` focused on submission summary, self-assessment, test counts, bug counts, and demo links.

5. Apply testing artifact defaults.
   - Use stable IDs for test cases and bugs.
   - Link evidence using relative paths.
   - Keep expected results observable.
   - Separate test design from bug evidence.

6. Apply coding defaults when code exists.
   - Match the language, framework, formatting, and naming already present.
   - Use existing helper functions and patterns.
   - Avoid broad refactors during narrow tasks.

7. Review consistency.
   - Check naming.
   - Check links.
   - Check section order.
   - Check duplicate or contradictory guidance.

---

## Best Practices

- Treat existing files as the source of truth.
- Keep documentation concise and technical.
- Use Markdown for text artifacts.
- Use relative links for repository files.
- Use stable IDs such as `TC-001` and `BUG-001`.
- Keep screenshots in screenshot-specific folders.
- Keep prompts, logs, reports, and bug records separate.
- Keep AI audit and AI critique in `appendix/`.
- Keep `commit_logs.txt` as a text-based Git history artifact.
- Include Markdown and PDF versions for required reports when preparing submission.
- Record assumptions instead of hiding uncertainty.
- Prefer simple defaults over elaborate structures.
- Do not modify unrelated folders or files.
- Do not overwrite existing content unless explicitly requested.

Recommended defaults when no convention exists:

- Markdown headings use title case or clear sentence case consistently within a file.
- Use `-` bullets for unordered lists.
- Use ordered lists for procedures.
- Use fenced code blocks for commands and examples.
- Use tables only for structured comparisons.
- Use lowercase kebab-case for new folders.
- Use lowercase snake_case or kebab-case for new files, matching nearby files.
- Use `YYYY-MM-DD` for dates.
- Use relative links for local artifacts.
- Use the assignment zip naming pattern `<StudentID>_HW02_AI_DomainTesting_<SelfAssessedGrade>.zip`.

---

## Common Mistakes

- Inventing project-specific rules without evidence.
- Changing unrelated files while applying conventions.
- Mixing naming styles in the same folder.
- Using absolute local machine paths.
- Copying long theory sections into project artifacts.
- Adding empty sections to appear complete.
- Duplicating the same guidance across multiple files.
- Reformatting binary files unnecessarily.
- Treating generated output as verified facts.

---

## Checklist

- [ ] Existing conventions were inspected.
- [ ] User instructions were followed.
- [ ] No unrelated folders were modified.
- [ ] New content uses Markdown when appropriate.
- [ ] README matches HW02 submission requirements.
- [ ] AI audit and critique requirements are represented.
- [ ] Commit log requirement is represented.
- [ ] Local links are relative.
- [ ] Names match nearby artifact style.
- [ ] Dates use `YYYY-MM-DD` when needed.
- [ ] Assumptions are explicit.
- [ ] No unverified project facts were added.
- [ ] Empty or placeholder sections are removed.
- [ ] Related skills are referenced instead of duplicated.

---

## Examples

### Example 1: Applying Defaults

No explicit report naming convention exists beyond `report.md`.

Use:

- `report.md` for the main report.
- `bug_report.md` for Markdown bug details.
- `bug_report.xlsx` for spreadsheet bug tracking.
- Relative screenshot links such as `bug_screenshots/BUG-001.png`.

Avoid:

- `C:\Users\...\BUG-001.png`
- `final_final_report_latest.md`
- Claims about tooling not visible in the repository.

### Example 2: Preserving Repository Style

If the repository already has:

```text
bug_screenshots/
github_issues_screenshots/
prompt_logs.md
commit_logs.txt
```

Then new related artifacts should use compatible names:

```text
bug_screenshots/BUG-001.png
github_issues_screenshots/ISSUE-001.png
```

Do not introduce unrelated naming schemes unless required by the user.

### Example 3: HW02 Submission Convention

Required submission-facing artifacts should be easy to locate:

```text
README.md
report.md
report.pdf
bug_report.md
bug_report.xlsx
commit_logs.txt
appendix/AI_audit_report.md
appendix/AI_audit_report.pdf
appendix/AI_critique.md
appendix/AI_critique.pdf
bug_screenshots/
github_issues_screenshots/
skills/
```

If a required artifact is not present yet, document it as pending instead of claiming it exists.

---

## Related Skills

- `../folder-structure` for folder placement.
- `../naming` for file, folder, image, and screenshot names.
- `../report-format` for report structure.
- `../../documentation/readme` for README conventions.
- `../../excel` for spreadsheet artifact conventions.
