# Git Commit Messages

## Purpose

Guide AI agents in creating HW02 commit messages and commit logs using Conventional Commits.

HW02 requires a new Git commit for each step of the testing procedure of each selected feature, and a text-based Git commit log must be submitted.

---

## When to Use

Load this skill when the task involves:

- Writing commit messages.
- Planning commits per testing step.
- Creating or updating `commit_logs.txt`.
- Reviewing whether each feature step has a commit.
- Summarizing Git history for submission.

Use `../../documentation/changelog` only for release history, not the HW02 commit log.

---

## Scope

Included:

- Conventional Commits.
- Commit types.
- Per-feature testing step commits.
- Commit log requirements.
- Commit message examples.

Excluded:

- Executing Git commands without user intent.
- Pull request descriptions.
- Changelog generation.
- Branch management policy.

---

## Inputs

Expected inputs:

- Feature ID.
- Testing step name.
- Files changed.
- Purpose of the change.
- Whether the change is documentation, test design, bug reporting, or artifact update.
- Git history when generating `commit_logs.txt`.

Useful optional inputs:

- Feature name.
- Step number.
- Commit hash.
- Date.
- Related bug ID.
- Related test case ID.

---

## Outputs

Produce:

- Conventional Commit message.
- Per-feature step commit plan.
- `commit_logs.txt` content.
- Review notes for missing required commits.

Commit format:

```text
type(optional-scope): short imperative summary

optional body

optional footer
```

---

## Workflow

1. Identify the artifact change.
   - Domain Testing step.
   - BVA step.
   - Bug report.
   - GitHub Issue evidence.
   - AI audit or critique.
   - README summary.
   - Agent Skill update.

2. Map the change to the feature and step.
   - Include feature ID when the commit is feature-specific.
   - Include the testing step when applicable.
   - Use a concise scope such as `FR-08` or `skills`.

3. Choose Conventional Commit type.
   - Use `test` for test design and test execution artifacts.
   - Use `docs` for reports, README, audit, critique, and commit logs.
   - Use `fix` for correcting wrong report/test content.
   - Use `chore` for maintenance artifacts.

4. Write the subject.
   - Use imperative mood.
   - Keep it concise.
   - Avoid a trailing period.
   - Include enough context to identify the testing step.

5. Add body when useful.
   - Summarize counts or affected artifacts.
   - Mention related bug IDs.
   - Mention corrections after human review.

6. Generate commit log.
   - Extract commit hash, date, author, and subject.
   - Store in `commit_logs.txt`.
   - Keep it text-based.
   - Do not edit history output to hide mistakes.

7. Check HW02 compliance.
   - Confirm each testing step of each feature has a commit.
   - Note missing commits when history cannot be changed.

---

## Best Practices

- Make one commit per testing step per feature.
- Use feature IDs in scopes for feature-specific work.
- Keep report edits and skill edits in separate commits when practical.
- Use `test(FR-XX)` for Domain Testing and BVA steps.
- Use `docs(readme)` for README submission summary.
- Use `docs(ai-audit)` for audit updates.
- Use `docs(ai-critique)` for critique updates.
- Generate `commit_logs.txt` from actual Git history.
- Do not invent commit hashes.
- Keep commit messages aligned with the files changed.

### Conventional Commit Types

Use these types:

- `feat`: Add a new feature or capability.
- `fix`: Fix a bug or incorrect behavior.
- `docs`: Change documentation only.
- `style`: Change formatting, whitespace, or style without behavior changes.
- `refactor`: Restructure code without changing behavior.
- `perf`: Improve performance.
- `test`: Add or update tests or testing artifacts.
- `build`: Change build system, dependencies, packaging, or generated build artifacts.
- `ci`: Change continuous integration configuration.
- `chore`: Change maintenance tasks that do not affect source or tests.
- `revert`: Revert a previous commit.

### HW02 Step Commit Pattern

Use messages like:

```text
test(FR-08): identify input and output variables
test(FR-08): identify equivalence classes
test(FR-08): select domain test cases
test(FR-08): add boundary value analysis
test(FR-08): record execution results
docs(FR-08): add AI gap analysis
```

---

## Common Mistakes

- Creating one large final commit for all features.
- Omitting commits for intermediate testing steps.
- Using vague subjects such as `update report`.
- Using `feat` for report-only changes.
- Inventing commit logs manually.
- Forgetting `commit_logs.txt`.
- Mixing unrelated features in one step commit.
- Claiming a step is committed when it is only written in the report.
- Omitting feature IDs from feature-specific commits.
- Using non-Conventional Commit types.

---

## Checklist

- [ ] Commit has one logical purpose.
- [ ] Conventional Commit type is valid.
- [ ] Scope is useful.
- [ ] Feature ID is included for feature-specific work.
- [ ] Testing step is clear.
- [ ] Summary is imperative.
- [ ] Message matches changed files.
- [ ] Each feature step has a commit or missing commit is noted.
- [ ] `commit_logs.txt` is generated from actual history.
- [ ] Commit log is text-based.

---

## Examples

### Example 1: Domain Testing Step

```text
test(FR-01): identify registration equivalence classes
```

### Example 2: BVA Step

```text
test(FR-08): add checkout boundary value cases
```

### Example 3: Bug Report

```text
docs(bugs): add GitHub issue evidence for checkout defects
```

### Example 4: README

```text
docs(readme): add HW02 self-assessment and test summary
```

### Example 5: AI Audit

```text
docs(ai-audit): record AI interactions for skill generation
```

### Example 6: All Conventional Types

```text
feat(skills): add reusable domain testing agent skill
fix(report): correct FR-08 invalid class coverage
docs(readme): update demo video links
style(markdown): normalize table alignment
refactor(report): split feature summaries into sections
perf(import): reduce CSV validation test runtime
test(FR-16): add CSV import BVA cases
build(pdf): generate report PDF artifact
ci: check Markdown links on submission
chore: remove temporary screenshots
revert: revert "docs(readme): update demo video links"
```

---

## Related Skills

- `../../project/report-format` for feature step sections.
- `../../documentation/readme` for commit log artifact references.
- `../../testing/domain-testing` for Domain Testing step names.
- `../../testing/boundary-value-analysis` for BVA step names.
- `../../ai/audit` for AI-assisted commit traceability.
