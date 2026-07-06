# Boundary Value Analysis

## Purpose

Guide AI agents in applying Boundary Value Analysis (BVA) for HW02 EShop features after Domain Testing equivalence classes are identified.

BVA focuses on ordered variables and selects values at, just inside, and just outside boundaries where defects are likely.

---

## When to Use

Load this skill when the task involves:

- Applying BVA to a selected EShop feature.
- Finding boundary values for ordered inputs.
- Producing the BVA section of `report.md`.
- Reviewing AI-generated boundary cases.
- Extending Domain Testing with boundary-focused test cases.

Use `../domain-testing` first when variables and equivalence classes have not been identified.

---

## Scope

Included:

- Boundary Types.
- Ordered variable identification.
- Lower and upper boundary selection.
- Course BVA point model.
- Robust Boundary.
- Worst Case Boundary.
- Boundary Selection Strategy.
- Common Boundary Mistakes.
- BVA coverage notes.

Excluded:

- Full equivalence class partitioning.
- Test automation implementation.
- GitHub Issue writing.
- README summary counts.
- Raw AI prompt logging.

---

## Inputs

Expected inputs:

- Selected feature ID and name.
- Domain Testing variables and ECs.
- Ordered input variables.
- Lower boundary (LB) and upper boundary (UB).
- Units and step size.
- Expected output for valid and invalid boundary values.

Useful optional inputs:

- UI minimum and maximum allowed values.
- API or backend validation limits.
- Database limits.
- Business-rule limits.
- Existing BVA draft from an AI tool.
- Execution results.

---

## Outputs

Produce:

- Ordered variable table.
- Boundary value list.
- BVA test case table.
- BVA coverage summary.
- Notes about AI-missed boundaries and human corrections.

Recommended table:

`#TC | Partition | [Input columns...] | Expected Output | BVA Point`

---

## Workflow

1. Start from Domain Testing results.
   - Read the input and output variables.
   - Read the equivalence classes.
   - Identify ordered classes that have meaningful boundaries.

2. Identify boundary types.
   - Numeric ranges.
   - String lengths.
   - Dates and times.
   - Counts and quantities.
   - File sizes.
   - CSV row, column, or field limits.
   - State transition thresholds when ordered behavior exists.

3. Record LB and UB.
   - Define lower boundary.
   - Define upper boundary.
   - Record whether each boundary is inclusive or exclusive.
   - Record units and step size.
   - Stop and ask when boundaries are unclear.

4. Select course BVA points.
   - Interior valid value.
   - `LB + 1` or the smallest valid step above LB.
   - `LB`.
   - `LB - 1` or the smallest invalid step below LB.
   - `UB + 1` or the smallest invalid step above UB.
   - `UB`.
   - `UB - 1` or the smallest valid step below UB.
   - UI minimum allowed value, if different from the spec boundary.
   - UI maximum allowed value, if different from the spec boundary.

5. Hold other inputs constant.
   - When testing one variable's boundary, keep other variables valid and nominal.
   - Change only the boundary-focused variable unless testing interaction risk.

6. Write BVA test cases.
   - Use concrete executable values.
   - Use expected output from the specification.
   - Label the BVA point.
   - Link invalid outcomes to bug reports when execution fails unexpectedly.

7. Add robust or worst-case boundaries only when justified.
   - Use robust boundaries for explicit invalid outside values.
   - Use worst-case combinations only when variables interact or risk is high.
   - Avoid unnecessary combinatorial explosion.

8. Check coverage.
   - Confirm each ordered variable has boundary coverage.
   - Confirm lower and upper sides are covered.
   - Confirm UI minimum and maximum are considered when available.
   - Record missing or ambiguous boundaries.

9. Add AI gap notes.
   - Identify boundary cases AI missed.
   - Explain whether the miss came from prompt quality, missing context, model limitation, or feature complexity.
   - State the human correction.

---

## Best Practices

- Run BVA after Domain Testing, not before it.
- Select values closest to each boundary.
- Keep non-focused inputs valid.
- Use exact values and exact units.
- Include both valid and invalid boundary-near values.
- Consider UI limits separately from specification limits.
- Do not guess hidden boundaries.
- Use one BVA table per feature or per ordered variable when clearer.
- Keep boundary cases traceable to feature IDs.
- Use stable IDs such as `TC-FR08-BVA-001`.
- Record AI-missed boundary cases in the report.

### Boundary Types

Common boundary types:

- Numeric: quantity `1..99`.
- Length: coupon code length `3..20`.
- Date: coupon valid until a date.
- Time: reset token expires after a time limit.
- Count: cart item count.
- File size: CSV import file limit.
- CSV rows: minimum and maximum row count.
- Price or currency: minimum and maximum product price.
- State order: allowed transitions in an order state machine.

### Course BVA Points

For each ordered partition with lower boundary `LB` and upper boundary `UB`, select up to nine points:

| Point | Meaning |
|---:|---|
| 1 | Interior valid value |
| 2 | `LB + 1` or just inside lower boundary |
| 3 | `LB` |
| 4 | `LB - 1` or just outside lower boundary |
| 5 | `UB + 1` or just outside upper boundary |
| 6 | `UB` |
| 7 | `UB - 1` or just inside upper boundary |
| 8 | UI minimum allowed value, if relevant |
| 9 | UI maximum allowed value, if relevant |

Use the smallest meaningful step:

- Integer: `1`.
- Character length: `1` character.
- Date: `1` day unless time precision matters.
- Currency: smallest supported currency unit.
- File size: smallest measurable unit available to the system.

### Robust Boundary

Robust boundary testing explicitly includes invalid values just outside the valid range:

- `LB - step`
- `LB`
- `LB + step`
- nominal interior value
- `UB - step`
- `UB`
- `UB + step`

Use robust testing when validation behavior matters or when the assignment asks for comprehensive boundary coverage.

### Worst Case Boundary

Worst-case boundary testing combines boundary values across multiple variables.

Use it only when:

- Inputs interact.
- Calculations depend on multiple constrained variables.
- Business rules depend on combinations.
- The risk justifies the number of cases.

Avoid full worst-case BVA for independent variables. It can produce many redundant cases.

### Boundary Selection Strategy

Select boundaries in this priority:

1. Explicit specification boundaries.
2. Business-rule thresholds.
3. API or backend validation limits.
4. UI input limits.
5. File, database, or storage limits.
6. Historical bug boundaries.
7. Human-confirmed assumptions.

If spec and UI boundaries differ:

- Report both.
- Test the specification boundary as expected behavior.
- Test UI minimum and maximum as separate BVA points.

---

## Common Mistakes

- Running BVA without first identifying ECs.
- Testing only `LB` and `UB`.
- Omitting `LB - 1`, `LB + 1`, `UB - 1`, or `UB + 1`.
- Ignoring UI minimum and maximum values.
- Using arbitrary extreme values instead of boundary-near values.
- Using the wrong step size.
- Changing multiple variables at once without interaction justification.
- Assuming inclusive boundaries without evidence.
- Missing string length boundaries.
- Missing date and time precision.
- Omitting AI gap notes when the AI misses a boundary.

### Common Boundary Mistakes

Correct these patterns:

- Test `99` for max `99` but skip `98` and `100`.
- Test a long password but not exactly max length and max + 1.
- Test "today" without fixing the date and time zone.
- Test CSV import with a large file but not exact row or size limit.
- Test quantity boundary while also changing stock, coupon, or user role.

---

## Checklist

- [ ] Domain Testing results are available.
- [ ] Ordered variables are identified.
- [ ] LB is recorded.
- [ ] UB is recorded.
- [ ] Units and step size are recorded.
- [ ] Inclusivity is known or marked as an assumption.
- [ ] Interior point is selected.
- [ ] `LB - 1`, `LB`, and `LB + 1` are selected where meaningful.
- [ ] `UB - 1`, `UB`, and `UB + 1` are selected where meaningful.
- [ ] UI minimum is considered.
- [ ] UI maximum is considered.
- [ ] Other inputs stay valid and nominal.
- [ ] Expected outputs are observable.
- [ ] AI-missed boundaries are recorded.
- [ ] Coverage gaps are noted.

---

## Examples

### Example 1: Quantity Range

Requirement:

- Quantity must be an integer from `1` to `99`.

BVA cases:

| #TC | Partition | Quantity | Expected Output | BVA Point |
|---|---|---:|---|---|
| TC1 | `quantity < 1` | `0` | Invalid input | `LB - 1` |
| TC2 | `1 <= quantity <= 99` | `1` | Accepted | `LB` |
| TC3 | `1 <= quantity <= 99` | `2` | Accepted | `LB + 1` |
| TC4 | `1 <= quantity <= 99` | `50` | Accepted | Interior |
| TC5 | `1 <= quantity <= 99` | `98` | Accepted | `UB - 1` |
| TC6 | `1 <= quantity <= 99` | `99` | Accepted | `UB` |
| TC7 | `quantity > 99` | `100` | Invalid input | `UB + 1` |

### Example 2: Addition Program Pattern

Requirement:

- Integer `A` and integer `B` must each be in `-99..99`.

When testing `A` boundaries, hold `B` constant at a valid nominal value:

| #TC | Partition | A | B | Expected Output | BVA Point |
|---|---|---:|---:|---|---|
| TC1 | `A < -99` | `-100` | `9` | Invalid input | `LB - 1` |
| TC2 | `-99 <= A <= 99` | `-99` | `9` | `-90` | `LB` |
| TC3 | `-99 <= A <= 99` | `-98` | `9` | `-89` | `LB + 1` |
| TC4 | `-99 <= A <= 99` | `98` | `9` | `107` | `UB - 1` |
| TC5 | `-99 <= A <= 99` | `99` | `9` | `108` | `UB` |
| TC6 | `A > 99` | `100` | `9` | Invalid input | `UB + 1` |

Repeat the same pattern for `B` while holding `A` valid and nominal.

---

## Related Skills

- `../domain-testing` for variables, ECs, and representative test cases.
- `../../project/report-format` for placing BVA in `report.md`.
- `../../bug` for reporting failed boundary cases.
- `../../ai/audit` for logging AI use.
- `../../ai/critique` for explaining AI limitations.
- `../../excel` for spreadsheet test case artifacts.
