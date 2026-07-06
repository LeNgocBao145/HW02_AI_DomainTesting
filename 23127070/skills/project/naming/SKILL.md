# Project Naming

## Purpose

Guide AI agents in choosing consistent names for folders, files, Markdown documents, images, and screenshots.

Names should be predictable, readable, and stable across reports, test artifacts, and references.

---

## When to Use

Load this skill when the task involves:

- Creating new files or folders.
- Renaming artifacts.
- Naming screenshots.
- Naming Markdown reports.
- Naming images used as evidence.
- Reviewing inconsistent names.

Use `../folder-structure` to decide placement before naming.

---

## Scope

Included:

- Folder names.
- File names.
- Markdown file names.
- Image names.
- Screenshot names.
- ID-based artifact naming.
- HW02 submission zip naming.

Excluded:

- Programming language symbol naming unless code exists.
- Database naming.
- API endpoint naming.
- Generated dependency lockfile naming.
- External repository naming policies.

---

## Inputs

Expected inputs:

- Artifact purpose.
- Artifact type.
- Existing nearby names.
- Related test case ID, bug ID, or issue ID.
- Target folder.

Useful optional inputs:

- Date.
- Version.
- Feature name.
- Screenshot sequence.
- Environment name.

---

## Outputs

Produce:

- Recommended folder name.
- Recommended file name.
- Screenshot or image naming pattern.
- Renaming notes when existing names are inconsistent.
- Relative reference examples.

---

## Workflow

1. Inspect nearby names.
   - Match the style already used in the target folder.
   - Preserve established assignment artifact names.
   - Avoid renaming unless necessary.

2. Choose the naming style.
   - Use lowercase kebab-case for new folders by default.
   - Use lowercase snake_case for files when nearby files use it.
   - Use stable uppercase IDs for test, bug, and issue evidence.

3. Include meaningful identifiers.
   - Use `TC-001` for test cases.
   - Use `BUG-001` for bugs.
   - Use `ISSUE-001` for issue screenshots when needed.
   - Include feature names only when they improve clarity.

4. Avoid unstable words.
   - Do not use `final`, `latest`, `new`, or `copy`.
   - Do not include local user names.
   - Do not include timestamps unless versioning is required.

5. Choose extensions.
   - Use `.md` for Markdown.
   - Use `.png` for screenshots unless another format is required.
   - Use `.xlsx` for modern spreadsheet artifacts.
   - Preserve existing `.xls` templates when already provided.
   - Use `.pdf` for exported report and appendix versions.
   - Use `.zip` for the final Moodle submission package.

6. Verify references.
   - Check that names are easy to type.
   - Check links after renaming.
   - Keep names stable once referenced.

---

## Best Practices

- Prefer short descriptive names.
- Use consistent separators.
- Avoid spaces in new file names unless preserving existing files.
- Use lowercase for ordinary files.
- Use uppercase stable IDs for bug and test evidence.
- Keep extension lowercase.
- Include zero-padded numeric IDs: `001`, `002`, `003`.
- Keep screenshot names tied to bug or issue IDs.
- Use relative paths in documentation.
- Do not rename existing artifacts without checking references.
- Use the assignment zip pattern `<StudentID>_HW02_AI_DomainTesting_<SelfAssessedGrade>.zip`.
- Use a 3-digit self-assessed grade from `000` to `100`.

### Folders

Recommended:

- `bug_screenshots`
- `github_issues_screenshots`
- `appendix`
- `skills`
- `domain-testing`

Avoid:

- `New Folder`
- `screens`
- `misc`
- `final files`

### Files

Recommended:

- `README.md`
- `report.md`
- `bug_report.md`
- `bug_report.xlsx`
- `commit_logs.txt`
- `prompt_logs.md`
- `report.pdf`
- `AI_audit_report.md`
- `AI_critique.md`

Avoid:

- `report-final-latest.md`
- `bugs2.xlsx`
- `notes random.md`

### Markdown Files

Use:

- `.md` extension.
- Clear lowercase names for project artifacts.
- `README.md` uppercase by convention.
- `SKILL.md` uppercase for skill entry points.

### Images

Use:

- `.png` for screenshots.
- `.jpg` only for photos when size matters.
- Descriptive names tied to the artifact.

Examples:

- `BUG-001-login-empty-email.png`
- `BUG-002-quantity-stock.png`
- `ISSUE-001-created.png`

### Screenshots

Use screenshot names that encode:

- ID.
- Short feature or failure.
- Optional sequence if multiple images exist.

Examples:

- `BUG-001-whitespace-email.png`
- `BUG-001-whitespace-email-02.png`
- `ISSUE-001-github-created.png`

### Submission Zip

Use:

```text
23127070_HW02_AI_DomainTesting_090.zip
```

Replace `090` with the student's 3-digit self-assessed grade.

Avoid:

```text
homework.zip
HW02_final.zip
23127070.zip
```

---

## Common Mistakes

- Mixing kebab-case, snake_case, spaces, and camelCase in the same folder.
- Using `final`, `latest`, or `copy` in names.
- Renaming files without updating links.
- Using screenshots with generic names such as `image.png`.
- Using absolute local paths as references.
- Creating duplicate IDs.
- Making names too long to scan.
- Changing assignment-required file names.
- Lowercasing `README.md` or `SKILL.md` when the repository expects uppercase names.

---

## Checklist

- [ ] Existing naming style was inspected.
- [ ] Name is descriptive.
- [ ] Name is stable.
- [ ] Name avoids spaces unless preserving an existing artifact.
- [ ] Name avoids `final`, `latest`, and `copy`.
- [ ] Extension is correct.
- [ ] IDs are zero-padded when used.
- [ ] Screenshots map to bugs or issues.
- [ ] Submission zip follows the assignment format.
- [ ] Self-assessed grade is 3 digits.
- [ ] Links are updated after renaming.
- [ ] Assignment-required names are preserved.

---

## Examples

### Example 1: Bug Screenshot

For bug `BUG-003` about checkout stock validation:

```text
bug_screenshots/BUG-003-checkout-stock.png
```

Reference:

```md
[BUG-003 evidence](bug_screenshots/BUG-003-checkout-stock.png)
```

### Example 2: Skill File

For a reusable Markdown table skill:

```text
skills/markdown/tables/SKILL.md
```

The folder is lowercase and descriptive. The skill entry file is exactly `SKILL.md`.

### Example 3: Final Submission Package

For student `23127070` with self-assessed grade `085`:

```text
23127070_HW02_AI_DomainTesting_085.zip
```

---

## Related Skills

- `../folder-structure` for artifact placement.
- `../conventions` for repository-wide defaults.
- `../../markdown/references` for linking named files.
- `../../bug` for bug ID usage.
