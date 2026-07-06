# AI Content Audit

## Purpose

Guide AI agents in creating and auditing the mandatory HW02 AI Audit Report appendix.

The audit report must declare AI usage and record each AI interaction with tool name, date and time, prompt, and AI output.

---

## When to Use

Load this skill when the task involves:

- Creating or updating `appendix/AI_audit_report.md`.
- Auditing whether AI usage was documented.
- Extracting AI interaction logs.
- Checking that prompt logs are complete.
- Preparing the mandatory AI Audit Report for submission.
- Verifying that generated content was reviewed by a human.

Use `../critique` for the separate mandatory 200-300 word AI critique.

---

## Scope

Included:

- AI usage declaration.
- AI interaction log format.
- Tool name recording.
- Date and time recording.
- Prompt recording.
- AI output recording.
- Human review notes.
- Audit completeness checks.

Excluded:

- The 200-300 word AI critique paragraph.
- Full testing report content.
- Git commit log generation.
- Automated plagiarism detection.
- Legal or privacy review beyond safe redaction.

---

## Inputs

Expected inputs:

- AI tool name.
- Date and time of each interaction.
- User prompt.
- AI output.
- Task supported by the interaction.
- Human review or correction notes.

Useful optional inputs:

- Conversation export.
- `prompt_logs.md`.
- Generated artifacts.
- Corrections made after review.
- Related feature ID.
- Related commit hash.

---

## Outputs

Produce an AI Audit Report appendix containing:

- Declaration of AI use or no AI use.
- Interaction table or structured log.
- Prompt and output records.
- Human review notes.
- Corrections or rejected AI suggestions.
- Completeness checklist.

If no AI was used, include the required declaration:

```md
I do not use any AI help in this exercise.
```

If AI was used, include the required declaration:

```md
I use AI tools for the following tasks.
```

---

## Workflow

1. Determine AI usage.
   - If no AI was used, write the no-AI declaration.
   - If AI was used, write the AI-use declaration and continue.

2. Collect interaction records.
   - Tool name.
   - Date and time.
   - Prompt.
   - AI output.
   - Task or feature supported.
   - Human review outcome.

3. Normalize records.
   - Use one interaction per row or subsection.
   - Keep prompts and outputs traceable.
   - Use stable interaction IDs such as `AI-001`.

4. Link generated artifacts.
   - Link report sections, test cases, bug reports, or skill files affected by the interaction.
   - Use relative paths.

5. Record human review.
   - State whether the output was accepted, corrected, or rejected.
   - Summarize corrections.
   - Note AI-missed test cases or bugs.

6. Redact sensitive data.
   - Remove secrets, passwords, tokens, private accounts, and personal data.
   - Replace sensitive values with safe placeholders.

7. Check completeness.
   - Confirm every AI-assisted task is represented.
   - Confirm date and time are present.
   - Confirm prompts and outputs are included.
   - Confirm missing logs are explicitly noted.

---

## Best Practices

- Record AI interactions during the work, not after memory fades.
- Keep the audit appendix separate from the main report.
- Use exact prompts when possible.
- Summarize long outputs only when the full output is stored elsewhere and referenced.
- Record human corrections, not only raw AI output.
- Use local time consistently.
- Use relative links to artifacts created from AI output.
- Do not hide failed or rejected AI suggestions.
- Do not include private credentials.
- Keep the audit report readable enough for grading.

Recommended table:

```md
| ID | Tool | Date/Time | Task | Prompt | AI Output | Human Review |
|---|---|---|---|---|---|---|
| AI-001 | Codex | 2026-07-06 21:00 | Generate Domain Testing ECs for FR-08 | ... | ... | Corrected missing invalid stock case |
```

---

## Common Mistakes

- Omitting the AI usage declaration.
- Listing tools without prompts.
- Listing prompts without AI outputs.
- Omitting date and time.
- Submitting raw AI output without human review notes.
- Forgetting interactions used to create Agent Skills.
- Hiding AI mistakes that were later corrected.
- Including sensitive data in prompts or outputs.
- Using vague task descriptions such as "helped with report".
- Duplicating the AI critique instead of writing an audit log.

---

## Checklist

- [ ] AI use or no-AI declaration is present.
- [ ] Each AI interaction has an ID.
- [ ] Tool name is recorded.
- [ ] Date and time are recorded.
- [ ] Prompt is recorded.
- [ ] AI output is recorded.
- [ ] Task or feature is identified.
- [ ] Human review outcome is recorded.
- [ ] Corrections are documented.
- [ ] Sensitive data is redacted.
- [ ] Related artifacts are linked.
- [ ] Missing logs are explained.
- [ ] Appendix path is `appendix/AI_audit_report.md` when following this repository layout.

---

## Examples

### Example 1: AI Use Declaration

```md
# AI Audit Report

I use AI tools for the following tasks.

| ID | Tool | Date/Time | Task | Prompt | AI Output | Human Review |
|---|---|---|---|---|---|---|
| AI-001 | Codex | 2026-07-06 21:15 | Build Agent Skills | Create reusable SKILL.md files for HW02 | Generated draft skill files | Reviewed and corrected README mismatch |
```

### Example 2: No AI Declaration

```md
# AI Audit Report

I do not use any AI help in this exercise.
```

---

## Related Skills

- `../critique` for the mandatory AI critique paragraph.
- `../hallucination` for checking unsupported AI claims.
- `../../project/report-format` for AI gap analysis in the main report.
- `../../testing/domain-testing` for AI-assisted test design records.
- `../../git/commit` for linking commits to AI-assisted steps.
