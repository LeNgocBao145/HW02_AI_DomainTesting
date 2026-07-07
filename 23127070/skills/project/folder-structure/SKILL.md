# Folder Structure

## Purpose

Guide AI agents in organizing repository folders so artifacts are easy to find, review, and maintain.

Use this skill to decide where project files, reports, screenshots, skills, and supporting artifacts should live.

---

## When to Use

Load this skill when the task involves:

- Creating new folders.
- Moving or referencing project artifacts.
- Explaining repository organization.
- Adding files to an existing project.
- Reviewing whether files are in the correct location.

Use `../naming` for folder and file names.

---

## Scope

Included:

- Repository folder organization.
- Artifact placement.
- Screenshot and evidence folders.
- Skill library organization.
- HW02 required submission artifact placement.
- Default structure when no convention exists.

Excluded:

- Framework-specific source layout unless already present.
- Package manager workspaces.
- Build output management.
- Deployment directory design.
- Binary template creation.

---

## Inputs

Expected inputs:

- Current repository tree.
- Artifact type.
- User or assignment requirements.
- Existing folder names.
- Related files and references.

Useful optional inputs:

- Target review workflow.
- File ownership.
- Generated artifact status.
- Expected future additions.

---

## Outputs

Produce:

- Recommended folder placement.
- Folder tree summary.
- New folder path when needed.
- Notes on files that are misplaced or duplicated.
- Relative links between related artifacts.

---

## Workflow

1. Inspect current structure.
   - List top-level folders.
   - Identify established artifact categories.
   - Identify existing naming patterns.

2. Classify the artifact.
   - Report.
   - Bug evidence.
   - GitHub issue evidence.
   - Skill documentation.
   - Spreadsheet.
   - Appendix.
   - Demo video reference.
   - Commit log.
   - PDF export.
   - Source code.
   - Generated output.

3. Choose the nearest existing folder.
   - Reuse established folders before creating new ones.
   - Keep related files together.
   - Keep evidence separate from report text.

4. Create folders only when needed.
   - Avoid empty folders.
   - Avoid one-off folders for a single file unless the file category will grow.
   - Use descriptive names.

5. Preserve skill hierarchy.
   - Keep reusable skills under `skills/<category>/<skill>/`.
   - Put each skill's `SKILL.md` in the leaf folder.
   - Keep each skill self-contained.

6. Verify references.
   - Update relative links when moving files.
   - Avoid absolute local paths.
   - Confirm screenshots and evidence remain reachable.

---

## Best Practices

- Keep top-level folders few and meaningful.
- Keep reports at the project root when they are primary artifacts.
- Keep screenshots in dedicated screenshot folders.
- Keep appendix material in `appendix/` when it supports the main report.
- Keep AI audit and AI critique appendices in `appendix/`.
- Keep `commit_logs.txt` at the project root.
- Keep PDF counterparts near their Markdown source unless a rubric says otherwise.
- Keep reusable AI skills under `skills/`.
- Keep binary templates in a clear template or artifact folder only when provided.
- Avoid duplicating the same artifact in multiple folders.
- Avoid mixing raw evidence with final reports.
- Use relative paths in documentation.
- Do not reorganize existing folders without a clear reason.

Reasonable default structure:

```text
.
|-- README.md
|-- report.md
|-- report.pdf
|-- bug_report.md
|-- bug_report.xlsx
|-- commit_logs.txt
|-- prompt_logs.md
|-- appendix/
|   |-- AI_audit_report.md
|   |-- AI_audit_report.pdf
|   |-- AI_critique.md
|   `-- AI_critique.pdf
`-- skills/
    `-- <category>/
        `-- <skill>/
            `-- SKILL.md
```

Use this as a default only when it matches the repository's purpose.

---

## Common Mistakes

- Creating duplicate screenshot folders.
- Placing reusable skills directly under `skills/` when categories exist.
- Putting screenshots inside report folders without a clear reason.
- Putting AI audit or critique at the root when the appendix folder is used.
- Forgetting PDF counterparts required by the submission.
- Moving files without updating links.
- Creating deeply nested folders for simple artifacts.
- Mixing temporary files with final deliverables.
- Storing generated build outputs with source artifacts.
- Using local absolute paths in documentation.
- Renaming established folders without updating references.

---

## Checklist

- [ ] Existing folder structure was inspected.
- [ ] Artifact type is clear.
- [ ] Existing folder is reused when appropriate.
- [ ] New folder is necessary.
- [ ] Folder name follows project naming conventions.
- [ ] Skill files are in leaf skill folders.
- [ ] Evidence files are separate from report text.
- [ ] AI audit and critique are placed under `appendix/`.
- [ ] Commit log is at the root.
- [ ] Required PDF artifacts are accounted for.
- [ ] Relative links are updated.
- [ ] Empty folders are avoided.
- [ ] Unrelated folders are untouched.

---

## Examples

### Example 1: Adding Bug Evidence Status

Record screenshot evidence as not retained when the submission does not keep image files:

```text
N/A - screenshot not retained
```

Reference the GitHub Issue URL from the report:

```md
[BUG-001](https://github.com/group/eshop-sut/issues/1)
```

### Example 2: Adding a Skill

Place a reusable skill for GitHub issue writing in:

```text
skills/github/issue/SKILL.md
```

Do not place it in:

```text
skills/github_issue.md
skills/issue/SKILL.md
```

unless the repository already uses that structure.

### Example 3: Appendix Artifacts

Place mandatory AI appendices in:

```text
appendix/AI_audit_report.md
appendix/AI_critique.md
```

When PDF exports are produced, keep them next to the Markdown sources:

```text
appendix/AI_audit_report.pdf
appendix/AI_critique.pdf
```

---

## Related Skills

- `../naming` for naming folders and files.
- `../conventions` for repository-wide defaults.
- `../report-format` for report artifact placement.
- `../../markdown/references` for relative links.
