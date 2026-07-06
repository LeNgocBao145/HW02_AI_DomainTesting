# Changelog Documentation

## Purpose

Guide AI agents in writing clear changelogs that follow Keep a Changelog principles.

A changelog should explain meaningful project changes in a human-readable history.

---

## When to Use

Load this skill when the task involves:

- Creating or updating `CHANGELOG.md`.
- Summarizing changes between versions.
- Converting commit history into release notes.
- Grouping project changes for review.
- Recording added, changed, fixed, or removed items.

Use `../../git/commit` for individual commit messages.

---

## Scope

Included:

- Keep a Changelog structure.
- Version sections.
- Unreleased section.
- Change categories.
- Concise change entries.
- Release dates.

Excluded:

- Git commit writing.
- Full migration guides.
- Bug report details.
- Marketing announcements.
- Generated dependency logs unless they matter to users or maintainers.

---

## Inputs

Expected inputs:

- Existing changelog, if any.
- Version number or release name.
- Release date.
- List of changes.
- Commit history or pull request summaries.
- Known bug fixes and breaking changes.

Useful optional inputs:

- Issue IDs.
- Pull request IDs.
- Migration notes.
- Deprecation information.
- Security advisories.

---

## Outputs

Produce changelog content with:

- Title.
- Short statement of format.
- `Unreleased` section when ongoing work exists.
- Version sections in reverse chronological order.
- Grouped change categories.
- Concise bullets.

---

## Workflow

1. Inspect the current changelog.
   - Preserve existing style if it already follows a reasonable structure.
   - Do not reorder historical entries unless asked.
   - Do not delete entries.

2. Identify release scope.
   - Determine whether changes belong under `Unreleased` or a released version.
   - Use `YYYY-MM-DD` dates for released versions.
   - Avoid guessing dates.

3. Group changes by category.
   - Use Keep a Changelog categories.
   - Merge duplicate entries.
   - Keep each bullet focused on one change.

4. Write user-facing entries.
   - Explain what changed, not how the code was edited.
   - Prefer active voice.
   - Mention affected area when useful.

5. Record breaking or security changes clearly.
   - Put breaking changes under `Changed`, `Removed`, or a dedicated note.
   - Put security fixes under `Security`.
   - Include migration notes only when necessary.

6. Review ordering.
   - Keep latest versions first.
   - Keep categories in a consistent order.
   - Keep bullets concise.

---

## Best Practices

- Follow Keep a Changelog.
- Use reverse chronological order.
- Keep an `Unreleased` section for pending work.
- Use semantic version tags when the project has versions.
- Use dates in `YYYY-MM-DD` format.
- Write for humans, not only maintainers.
- Group related entries.
- Avoid copying raw commit messages.
- Avoid noisy internal details.
- Include issue or PR references only when helpful.

Recommended category order:

- `Added`
- `Changed`
- `Deprecated`
- `Removed`
- `Fixed`
- `Security`

Optional category:

- `Docs` when documentation changes are tracked separately.

Recommended skeleton:

```md
# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- Add reusable domain testing skill documentation.

## 1.0.0 - 2026-07-06

### Added

- Add initial project artifacts.
```

---

## Common Mistakes

- Dumping raw commit logs into the changelog.
- Omitting release dates.
- Mixing unreleased and released changes.
- Using vague entries such as "update files".
- Including implementation-only details that do not matter to readers.
- Repeating the same change in multiple categories.
- Sorting oldest first when the project expects newest first.
- Inventing version numbers.
- Claiming fixes without evidence.

---

## Checklist

- [ ] Keep a Changelog structure is used.
- [ ] `Unreleased` section exists when needed.
- [ ] Released versions have dates.
- [ ] Entries are grouped by category.
- [ ] Entries are concise and user-facing.
- [ ] Breaking changes are visible.
- [ ] Security changes are visible.
- [ ] Duplicate entries are removed.
- [ ] Raw commit messages are rewritten.
- [ ] Version order is reverse chronological.

---

## Examples

### Example 1: Unreleased Changes

```md
# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- Add AI audit skill for reviewing generated content.
- Add Markdown table conventions for readable reports.

### Fixed

- Correct missing references in report artifacts.
```

### Example 2: Released Version

```md
## 1.1.0 - 2026-07-06

### Added

- Add domain testing workflow with valid, invalid, missing, and boundary domains.

### Changed

- Clarify report artifact naming conventions.

### Fixed

- Fix broken relative link to bug screenshots.
```

---

## Related Skills

- `../../git/commit` for Conventional Commit messages.
- `../readme` for project overview documentation.
- `../../markdown/references` for source and issue references.
- `../../project/conventions` for repository documentation defaults.
