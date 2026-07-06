# Hallucination Detection

## Purpose

Guide AI agents in detecting and reducing hallucinations in AI-generated technical content.

A hallucination is a claim that is false, unsupported, over-specific, or presented with more certainty than the evidence allows.

---

## When to Use

Load this skill when the task involves:

- Verifying AI-generated claims.
- Reviewing summaries of repository content.
- Checking generated test cases or bug reports.
- Validating links, filenames, commands, versions, or counts.
- Detecting invented requirements.
- Reducing unsupported certainty.

Use `../audit` for a broader content audit.

---

## Scope

Included:

- Claim extraction.
- Source verification.
- Unsupported claim detection.
- Over-specificity checks.
- Confidence calibration.
- Correction strategies.

Excluded:

- General writing critique.
- Automated fact-checking guarantees.
- Legal or compliance verification.
- Security vulnerability validation.
- Internet research unless explicitly required.

---

## Inputs

Expected inputs:

- AI-generated content.
- Source documents or repository files.
- User instructions.
- Known facts.
- Target output format.

Useful optional inputs:

- Logs.
- Screenshots.
- Test results.
- External documentation.
- Version metadata.

---

## Outputs

Produce:

- List of claims checked.
- Verified claims.
- Unsupported or false claims.
- Corrections.
- Assumptions to state explicitly.
- Confidence notes.

---

## Workflow

1. Extract claims.
   - Identify filenames, paths, commands, versions, counts, dates, behavior, and requirements.
   - Include claims implied by examples.

2. Classify claims.
   - Directly supported.
   - Unsupported but plausible.
   - Contradicted by evidence.
   - Requires external verification.
   - Assumption.

3. Check local sources first.
   - Inspect repository files.
   - Check existing artifacts.
   - Verify links and paths.
   - Confirm counts and names.

4. Check external sources only when needed.
   - Use authoritative sources for changing facts.
   - Record the source.
   - Avoid relying on memory for unstable facts.

5. Correct unsupported claims.
   - Remove unnecessary claims.
   - Replace with evidence-backed wording.
   - Mark assumptions clearly.
   - Ask for missing information only when required.

6. Calibrate certainty.
   - Use "the repository shows" for verified local facts.
   - Use "assume" or "if" for defaults.
   - Avoid absolute wording without evidence.

7. Recheck final output.
   - Confirm no invented paths remain.
   - Confirm no invented features remain.
   - Confirm examples are consistent with the task.

---

## Best Practices

- Treat precise claims as verification targets.
- Verify file paths before referencing them.
- Verify command names before documenting them.
- Verify version numbers before stating them.
- Verify screenshots and evidence before citing them.
- Avoid invented requirements.
- Avoid invented project conventions.
- Prefer conditional wording for defaults.
- Keep a list of assumptions.
- Remove unsupported detail that is not needed.

Common hallucination targets:

- File paths.
- Folder names.
- Version numbers.
- Test results.
- Command output.
- Environment details.
- Feature behavior.
- Business rules.
- Error messages.
- Dates.
- Counts.
- External URLs.

---

## Common Mistakes

- Trusting generated paths without checking the tree.
- Inferring requirements from common practice.
- Inventing error messages.
- Claiming tests passed when they were not run.
- Adding fake version numbers.
- Confusing examples with actual project facts.
- Presenting assumptions as facts.
- Overstating coverage.
- Citing screenshots that do not exist.
- Forgetting that current-date and version facts may change.

---

## Checklist

- [ ] Claims were extracted.
- [ ] File paths were verified.
- [ ] Counts were verified.
- [ ] Commands were verified.
- [ ] Dates and versions were verified or removed.
- [ ] Requirements are source-backed.
- [ ] Behavior claims are evidence-backed.
- [ ] Assumptions are labeled.
- [ ] Unsupported claims are removed or softened.
- [ ] Final output avoids fake certainty.

---

## Examples

### Example 1: Invented Command

Generated claim:

- `Run npm test to execute the test suite.`

Check:

- No `package.json` exists.

Correction:

- `No automated test command is documented in the repository. Use manual verification unless a test command is added.`

### Example 2: Invented Requirement

Generated claim:

- `Passwords must contain at least one uppercase letter.`

Check:

- Requirement only states `8..64` characters.

Correction:

- Remove the uppercase-letter rule, or mark it as an assumption requiring confirmation.

---

## Related Skills

- `../audit` for full AI content audits.
- `../critique` for qualitative output review.
- `../../project/conventions` for avoiding invented project rules.
- `../../markdown/references` for source-backed claims.
