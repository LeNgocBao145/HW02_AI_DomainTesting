# Markdown References

## Purpose

Guide AI agents in formatting citations, links, evidence references, and source lists in Markdown.

References should make claims traceable without overwhelming the main document.

---

## When to Use

Load this skill when the task involves:

- Adding citations to a Markdown report.
- Linking screenshots, files, issues, or external sources.
- Creating a references section.
- Cleaning inconsistent links.
- Citing evidence for bugs or test results.

Use `../../bug` for bug evidence details and `../../github/issue` for GitHub issue evidence formatting.

---

## Scope

Included:

- Inline links.
- Reference-style links.
- Local file references.
- Screenshot references.
- Citation formatting.
- References sections.

Excluded:

- Academic citation style enforcement beyond simple Markdown.
- Bibliography manager formats.
- Legal citation rules.
- Long quoted passages.
- Secret or private data handling beyond redaction reminders.

---

## Inputs

Expected inputs:

- Claim or artifact needing support.
- Source title or description.
- URL or relative file path.
- Access date when required.
- Screenshot or issue ID when relevant.

Useful optional inputs:

- Author or organization.
- Publication date.
- Version.
- Section title.
- Line number.

---

## Outputs

Produce Markdown references such as:

```md
See [bug screenshot](../bug_screenshots/BUG-001.png).
```

or:

```md
The validation rule follows the project requirement.[^email-rule]

[^email-rule]: Requirement note in `report.md`, section "Email Validation".
```

Outputs may include:

- Inline links.
- Reference-style links.
- Footnotes.
- References section.
- Evidence table.

---

## Workflow

1. Identify what needs a reference.
   - Claims based on requirements.
   - Screenshots or evidence.
   - External documentation.
   - Issue or commit references.

2. Choose reference style.
   - Use inline links for simple references.
   - Use reference-style links when the same source appears repeatedly.
   - Use footnotes for explanatory citations.
   - Use a references section for formal reports.

3. Format the link.
   - Use descriptive link text.
   - Prefer relative paths for repository files.
   - Avoid raw URLs in prose unless necessary.

4. Add source details.
   - Include title or artifact name.
   - Include date or version when relevant.
   - Include access date only when required by the assignment or report.

5. Verify references.
   - Check paths and anchors.
   - Confirm the source supports the claim.
   - Remove unused reference definitions.

6. Redact sensitive data.
   - Remove secrets, tokens, passwords, and private personal data.
   - Replace sensitive values with safe placeholders.

---

## Best Practices

- Use descriptive link text.
- Prefer relative links for repository files.
- Link to the most specific useful artifact.
- Keep references near the related claim when practical.
- Use a final `References` section for formal reports.
- Use consistent citation format throughout a document.
- Avoid over-citing obvious local structure.
- Verify every reference before finalizing.
- Keep quote excerpts short.
- Redact sensitive data.

Good link text:

- `[checkout bug screenshot](../bug_screenshots/BUG-002.png)`
- `[GitHub issue](../github_issues_screenshots/BUG-002.png)`
- `[test report](../report.md)`

Weak link text:

- `[click here](../report.md)`
- `[link](../bug_screenshots/BUG-002.png)`
- Raw pasted URL without context.

---

## Common Mistakes

- Using absolute local paths.
- Linking to a folder when a specific file is needed.
- Leaving broken relative links.
- Citing a source that does not support the claim.
- Mixing footnotes, inline links, and raw URLs inconsistently.
- Including long copied passages instead of concise summaries.
- Forgetting to update references after renaming files.
- Exposing private credentials or personal data.

---

## Checklist

- [ ] Every non-obvious claim has support.
- [ ] Link text is descriptive.
- [ ] Repository references use relative paths.
- [ ] External references include enough context.
- [ ] Screenshot links point to the correct evidence.
- [ ] Footnotes are used consistently.
- [ ] Broken links are fixed.
- [ ] Unused reference definitions are removed.
- [ ] Sensitive data is redacted.
- [ ] References are not excessive.

---

## Examples

### Example 1: Evidence Link

```md
The system accepts a whitespace-only email value. Evidence is available in
[BUG-001 screenshot](../bug_screenshots/BUG-001.png).
```

### Example 2: References Section

```md
## References

- Project requirement: `README.md`, section "Validation Rules".
- Evidence: [BUG-001 screenshot](../bug_screenshots/BUG-001.png).
- Issue record: [BUG-001 GitHub issue](../github_issues_screenshots/BUG-001.png).
```

---

## Related Skills

- `../../bug` for bug evidence references.
- `../../github/issue` for issue evidence formatting.
- `../../project/report-format` for report references sections.
- `../toc` for linking headings.
- `../tables` for evidence tables.
