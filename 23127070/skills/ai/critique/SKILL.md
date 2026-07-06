# AI Output Critique

## Purpose

Guide AI agents in writing the mandatory HW02 AI Critique appendix.

The critique must be a 200-300 word paragraph explaining where AI was wrong, biased, or incomplete, why it failed, and what principle was learned about collaborating with AI.

---

## When to Use

Load this skill when the task involves:

- Creating or updating `appendix/AI_critique.md`.
- Reviewing AI performance during HW02.
- Writing the required 200-300 word critique.
- Explaining AI-missed test cases or bugs.
- Turning AI gap analysis into a reflective paragraph.

Use `../audit` for the separate interaction log with tool, date/time, prompt, and output.

---

## Scope

Included:

- 200-300 word critique.
- AI mistakes.
- Biases or incomplete output.
- Failure causes.
- Collaboration lessons.
- Concrete examples from the assignment.

Excluded:

- Full AI interaction log.
- Full testing report.
- Generic praise of AI tools.
- Long theory about AI.
- Unverified claims about model internals.

---

## Inputs

Expected inputs:

- AI-generated outputs used in the assignment.
- Human corrections.
- AI-missed test cases or bugs.
- Prompt limitations.
- Feature complexity notes.
- Final lesson learned.

Useful optional inputs:

- AI audit report.
- Main report AI gap analysis.
- Bug list.
- Test case changes after review.
- Tool names.

---

## Outputs

Produce:

- A Markdown appendix section.
- One focused critique paragraph of 200-300 words.
- Optional word count note.

The paragraph must address:

- Where AI got something wrong, biased, or incomplete.
- Why AI failed to catch the issue.
- What principle was learned about collaborating with AI.

---

## Workflow

1. Review AI-assisted work.
   - Check generated test cases.
   - Check generated bug reports.
   - Check generated skills.
   - Check report summaries.

2. Select concrete examples.
   - Choose one or two meaningful AI mistakes.
   - Prefer examples that affected test coverage, bug discovery, or reporting quality.
   - Avoid vague claims.

3. Explain the failure cause.
   - Prompt lacked constraints.
   - Requirement source was incomplete.
   - AI generalized from common patterns.
   - AI missed business-rule interaction.
   - AI failed to isolate invalid ECs.
   - AI overlooked assignment deliverables.

4. State the human correction.
   - Explain what was added, removed, or revised.
   - Link the correction to better coverage or compliance.

5. State the collaboration principle.
   - AI must be guided step by step.
   - Human review is required.
   - Requirements must be treated as source of truth.
   - AI output must be audited before submission.

6. Check word count.
   - Keep the critique between 200 and 300 words.
   - Prefer one paragraph unless the instructor allows more.

---

## Best Practices

- Use first-person reflection when appropriate.
- Be specific about the AI failure.
- Mention the assignment technique when relevant.
- Connect the mistake to a correction.
- Keep the tone critical but fair.
- Avoid blaming AI without explaining context.
- Avoid unsupported claims about model training or intent.
- Do not duplicate the AI audit log.
- Do not exceed 300 words.
- Do not submit fewer than 200 words.

Useful structure:

- Sentence 1-2: State the AI task and main limitation.
- Sentence 3-5: Give concrete error or missed case.
- Sentence 6-8: Explain why it happened.
- Sentence 9-10: State human correction and lesson learned.

---

## Common Mistakes

- Writing fewer than 200 words.
- Writing more than 300 words.
- Listing prompts instead of critiquing AI behavior.
- Saying "AI was helpful" without identifying limitations.
- Making generic claims with no HW02 example.
- Omitting why the AI failed.
- Omitting what principle was learned.
- Duplicating the AI Audit Report.
- Claiming AI found all bugs without evidence.
- Critiquing the SUT instead of the AI collaboration.

---

## Checklist

- [ ] Critique is 200-300 words.
- [ ] It mentions where AI was wrong, biased, or incomplete.
- [ ] It explains why the failure happened.
- [ ] It states what human correction was made.
- [ ] It states a collaboration principle learned.
- [ ] It uses concrete HW02 examples.
- [ ] It avoids raw interaction logs.
- [ ] It avoids unsupported claims about the model.
- [ ] It is stored or intended for `appendix/AI_critique.md`.

---

## Examples

### Example 1: Critique Planning Notes

```md
Issue: AI generated a generic README with setup commands.
Cause: Prompt did not emphasize the HW02 submission requirement.
Correction: Replaced setup sections with self-assessment, test summary, bug count, and demo links.
Lesson: Assignment requirements must be checked before accepting AI-generated structure.
```

### Example 2: Critique Paragraph Skeleton

```md
During HW02, the AI helped draft Domain Testing and BVA artifacts, but it was incomplete when requirements were not made explicit. For example, it initially treated the README as a generic software project README and included setup and usage instructions, while the assignment requires a self-assessment table, test summary counts, bug count, and demo video links. This happened because the prompt described "README" without anchoring the AI to the HW02 submission regulations. The same risk appeared in test design: when business rules were not stated, the AI tended to generate common validation cases instead of feature-specific EShop cases. I corrected this by comparing the output against the assignment file and adding missing deliverable requirements. The lesson is that AI should be used as a disciplined assistant, not as the source of truth; every output must be checked against requirements and revised by the student.
```

---

## Related Skills

- `../audit` for the mandatory AI interaction log.
- `../hallucination` for unsupported claim detection.
- `../../project/report-format` for AI gap analysis in the main report.
- `../../documentation/readme` for the README mismatch example.
- `../../testing/domain-testing` for AI-missed test cases.
