# Template Artifacts

## Purpose

Guide AI agents in using provided project template artifacts without creating new templates or overwriting existing template files.

This skill is for recognizing, referencing, and preserving templates that already exist in the repository.

---

## When to Use

Load this skill when the task involves:

- Inspecting provided template files.
- Choosing a template for a testing artifact.
- Referencing existing test report or test case templates.
- Preserving binary template files.
- Explaining how templates relate to reports or spreadsheets.

Do not use this skill to create new template files.

---

## Scope

Included:

- Existing template discovery.
- Template selection.
- Template preservation.
- Safe references to template files.
- Notes for using templates as source artifacts.

Excluded:

- Creating new templates.
- Replacing existing templates.
- Editing binary templates unless explicitly requested.
- Generating project content from a template unless the task asks for it.
- Designing template layouts.

---

## Inputs

Expected inputs:

- Existing files in the template folder.
- Target artifact type.
- User instruction about whether templates may be edited.
- Related report or spreadsheet requirements.

Useful optional inputs:

- Template file descriptions.
- Required output format.
- Assignment rubric.
- Existing completed artifact.

---

## Outputs

Produce:

- Template inventory.
- Recommendation for which existing template to use.
- Relative references to template files.
- Preservation notes.
- Warnings when a requested template does not exist.

Do not output new template files unless the user explicitly changes the task.

---

## Workflow

1. Inspect existing templates.
   - List files in the template folder.
   - Identify file type from extension.
   - Do not infer detailed workbook content without opening it.

2. Match template to need.
   - Use test case templates for test case matrices.
   - Use test report templates for report or summary artifacts.
   - Use spreadsheet guidance from `../excel` when the template is workbook-based.

3. Preserve original files.
   - Do not overwrite templates.
   - Do not rename templates.
   - Do not modify binary templates unless explicitly requested.

4. Reference templates safely.
   - Use relative paths.
   - Quote file names with spaces when needed in prose.
   - Avoid absolute local paths.

5. Report limitations.
   - State when a template exists but has not been inspected internally.
   - State when no matching template is available.
   - Recommend creating a separate completed artifact instead of changing the source template.

---

## Best Practices

- Treat templates as source artifacts.
- Preserve original binary files.
- Create completed artifacts outside the template folder when asked to fill a template.
- Use relative references such as `skills/templates/Test Cases Template.xls`.
- Keep template names unchanged when already provided.
- Do not duplicate templates.
- Do not convert template formats unless requested.
- Do not create new templates for this repository task.
- Use spreadsheet conventions for workbook-based testing templates.
- Record which template was used when producing a derived artifact.

Safe reference examples:

- `skills/templates/Test Cases Template.xls`
- `skills/templates/Test report_Template_En.xlsx`

If a file name contains spaces, keep the exact file name in references.

---

## Common Mistakes

- Creating new template files when the task only asks for `SKILL.md`.
- Overwriting provided `.xls` or `.xlsx` templates.
- Renaming templates and breaking references.
- Assuming workbook columns without inspecting the file.
- Storing completed reports inside the template folder.
- Using absolute local paths.
- Treating a template as final evidence.
- Duplicating the same template under a new name.

---

## Checklist

- [ ] Existing templates were listed.
- [ ] Target artifact type is clear.
- [ ] Matching template was selected when available.
- [ ] Original template files are preserved.
- [ ] No new template files are created.
- [ ] No binary templates are overwritten.
- [ ] References use relative paths.
- [ ] File names are kept exact.
- [ ] Limitations are stated.
- [ ] Related spreadsheet or report skills are used when needed.

---

## Examples

### Example 1: Selecting a Test Case Template

Available file:

```text
skills/templates/Test Cases Template.xls
```

Use it when the requested artifact is a spreadsheet test case matrix.

Do not rename it to:

```text
skills/templates/test_cases_template_final.xls
```

### Example 2: Referencing a Test Report Template

Reference the existing workbook in documentation:

```md
The provided test report workbook is `skills/templates/Test report_Template_En.xlsx`.
```

If a completed report is required, create or update the requested report artifact outside the template folder unless instructed otherwise.

---

## Related Skills

- `../excel` for spreadsheet artifact conventions.
- `../project/folder-structure` for artifact placement.
- `../project/naming` for naming derived artifacts.
- `../project/report-format` for report structure.
- `../markdown/references` for relative file references.
