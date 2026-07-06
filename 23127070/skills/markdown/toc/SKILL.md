# Markdown Table of Contents

## Purpose

Guide AI agents in creating maintainable Markdown tables of contents for long documents.

A table of contents should help readers navigate without becoming harder to maintain than the document itself.

---

## When to Use

Load this skill when the task involves:

- Adding a table of contents to a long Markdown file.
- Updating heading links.
- Improving navigation in reports or README files.
- Converting heading lists into anchor links.

Do not add a table of contents to short documents that are already easy to scan.

---

## Scope

Included:

- Manual Markdown TOC structure.
- Heading selection.
- Anchor link conventions.
- Maintenance practices.

Excluded:

- Static site generator configuration.
- Custom HTML navigation.
- Automated documentation pipelines.
- Full document rewriting.

---

## Inputs

Expected inputs:

- Target Markdown document.
- Heading hierarchy.
- Desired TOC depth.
- Platform or renderer when known.

Useful optional inputs:

- Sections to exclude.
- Existing TOC.
- Preferred title.
- Generated anchor style.

---

## Outputs

Produce a Markdown table of contents such as:

```md
## Table of Contents

- [Overview](#overview)
- [Setup](#setup)
- [Testing](#testing)
- [References](#references)
```

Outputs may include:

- New TOC.
- Updated TOC.
- Heading link corrections.
- Notes about ambiguous duplicate headings.

---

## Workflow

1. Check document length.
   - Add a TOC only when it improves navigation.
   - Prefer no TOC for short files.

2. Inspect headings.
   - Use existing headings.
   - Do not invent sections solely for the TOC.
   - Fix heading hierarchy only when needed.

3. Choose depth.
   - Include level 2 headings by default.
   - Include level 3 headings only for long or complex documents.
   - Avoid deeper levels unless explicitly required.

4. Generate anchors.
   - Use lowercase heading text.
   - Replace spaces with hyphens.
   - Remove most punctuation.
   - Handle duplicate headings according to the renderer.

5. Insert or update TOC.
   - Place it after the title and short introduction.
   - Keep it close to the top.
   - Replace stale TOC entries.

6. Verify links.
   - Check every TOC link has a matching heading.
   - Check every important heading is included.
   - Remove links to deleted headings.

---

## Best Practices

- Use a TOC for long reports, long READMEs, and multi-section guides.
- Keep TOC depth shallow.
- Use exact heading text in link labels.
- Keep headings stable to avoid broken links.
- Prefer sentence-style or title-style headings consistently.
- Avoid duplicate heading names.
- Do not include the document title in the TOC.
- Do not include every small subsection unless navigation requires it.
- Update the TOC whenever headings change.

Common GitHub-style anchor rules:

- Convert text to lowercase.
- Replace spaces with hyphens.
- Remove punctuation such as `:`, `.`, `,`, `?`, `!`.
- Preserve numbers and letters.
- Append `-1`, `-2`, and so on for duplicate anchors.

Example:

- Heading: `## Test Case Generation Workflow`
- Anchor: `#test-case-generation-workflow`

---

## Common Mistakes

- Adding a TOC to a short document.
- Including too many heading levels.
- Leaving stale links after heading changes.
- Using link text that does not match headings.
- Forgetting duplicate heading anchors.
- Mixing manual and generated TOCs without clear ownership.
- Putting the TOC before the document title.
- Linking to headings that are inside code blocks.

---

## Checklist

- [ ] Document is long enough to need a TOC.
- [ ] Heading hierarchy is valid.
- [ ] TOC depth is appropriate.
- [ ] Link labels match headings.
- [ ] Anchors match the renderer.
- [ ] Duplicate headings are handled.
- [ ] Stale entries are removed.
- [ ] TOC appears near the top.
- [ ] Important sections are included.
- [ ] Minor sections are omitted when noisy.

---

## Examples

### Example 1: README TOC

```md
# Project Name

Short description.

## Table of Contents

- [Requirements](#requirements)
- [Setup](#setup)
- [Usage](#usage)
- [Testing](#testing)
- [Folder Structure](#folder-structure)
```

### Example 2: Report TOC With Level 3 Sections

```md
## Table of Contents

- [Introduction](#introduction)
- [Testing Approach](#testing-approach)
  - [Domain Testing](#domain-testing)
  - [Boundary Value Analysis](#boundary-value-analysis)
- [Bug Summary](#bug-summary)
- [Conclusion](#conclusion)
```

---

## Related Skills

- `../../documentation/readme` for README structure.
- `../../project/report-format` for report navigation.
- `../references` for reference sections.
- `../tables` for navigation-supporting summary tables.
