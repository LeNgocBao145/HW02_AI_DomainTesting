# Domain Testing

## Purpose

Guide AI agents through the HW02 Domain Testing technique for EShop features.

This skill identifies input and output variables, partitions them into equivalence classes, selects best representative test cases, and records traceable coverage for the main report.

---

## When to Use

Load this skill when the task involves:

- Applying Domain Testing to an EShop feature.
- Designing test cases for one selected feature.
- Identifying valid and invalid equivalence classes.
- Producing the Domain Testing section of `report.md`.
- Reviewing AI-generated Domain Testing cases.
- Preparing test cases before Boundary Value Analysis.

Use `../boundary-value-analysis` after equivalence classes are identified for ordered variables.

---

## Scope

Included:

- Domain Identification.
- Domain Partitioning.
- Input and output variables.
- Equivalence class rules.
- Valid Domains.
- Invalid Domains.
- Boundary Identification.
- Missing Value.
- Invalid Type.
- Business Rules.
- Domain Coverage.
- Test Case Generation Workflow.
- AI gap notes for missed cases.

Excluded:

- Full BVA value selection; use `../boundary-value-analysis`.
- Test automation implementation.
- GitHub Issue formatting.
- README self-assessment summaries.
- Raw AI prompt logging.

---

## Inputs

Expected inputs:

- Selected EShop feature ID and name, such as `FR-08: Checkout`.
- Requirement source for the feature.
- Feature inputs, outputs, constraints, and business rules.
- Valid and invalid behavior expectations.
- Error messages when specified.
- Existing test cases or bug reports when reviewing prior work.

Useful optional inputs:

- UI constraints.
- Backend API schema.
- CSV or file format rules.
- User role or permission model.
- Test data and environment.
- Known AI-generated draft to audit.

---

## Outputs

Produce:

- Input and output variable table.
- Equivalence class table.
- Minimum representative Domain Testing test cases.
- Coverage notes for valid and invalid classes.
- AI gap analysis notes when AI misses cases or bugs.
- Assumptions and open questions.

Recommended tables:

- `Variable | Type | Constraints | Optional | Notes`
- `EC | Variable | Class | Valid/Invalid`
- `#TC | Partitions Covered | [Input columns...] | Expected Output`

---

## Workflow

1. Confirm the feature.
   - Record feature ID and feature name.
   - Confirm the feature belongs to the selected HW02 feature set.
   - Do not invent selected features.

2. Read the specification.
   - Prefer written requirements, API specs, or confirmed user-provided rules.
   - Treat frontend behavior as implementation evidence, not the source of truth.
   - Stop and ask when a required constraint is missing.

3. Identify input and output variables.
   - List all input variables.
   - List all output variables, including success and failure outputs.
   - Record type, constraints, optionality, and business rules.
   - Include error outputs as output variables when they are specified.

4. Identify domains.
   - Define the possible values for each input and output.
   - Separate valid domains from invalid domains.
   - Include missing values and invalid types as separate domains when applicable.

5. Partition domains into equivalence classes.
   - For a range: create 1 valid EC and 2 invalid ECs.
   - For a set of distinct values handled differently: create 1 valid EC per value and 1 invalid EC for outside values.
   - For a "must be" condition: create 1 valid EC and 1 invalid EC.
   - Apply the split rule when values inside one EC may be handled differently.
   - Label classes as `EC1`, `EC2`, and so on.

6. Select representative test cases.
   - For valid ECs, combine as many valid ECs as possible in one test case.
   - For invalid ECs, each test case must cover exactly one invalid EC.
   - Use concrete, executable values.
   - Keep non-focused fields valid when testing an invalid EC.
   - Produce the minimum set that covers all ECs before adding extra cases.

7. Add targeted domain cases.
   - Add missing-value cases for required fields.
   - Add invalid-type cases for APIs, CSV imports, and loosely typed inputs.
   - Add business-rule cases where validity depends on state, role, stock, date, or ownership.
   - Add extra cases only when they increase meaningful coverage.

8. Check domain coverage.
   - Confirm every EC is covered by at least one test case.
   - Confirm invalid ECs are isolated.
   - Confirm output ECs are covered.
   - Record partial coverage and unresolved assumptions.

9. Prepare report content.
   - Place Step 1 output under the feature section.
   - Place equivalence classes and representative test cases under `Domain Testing`.
   - Link bugs or failed cases to bug reports.

10. Add AI gap analysis notes.
    - Record cases the AI missed.
    - Explain why the miss happened.
    - State the human correction.

---

## Best Practices

- Follow the course 4-step approach: variables, ECs, representatives, boundaries.
- Treat Domain Testing as stratified sampling.
- Use equivalence classes based on expected behavior.
- Avoid redundant cases from the same EC unless risk justifies them.
- Combine valid ECs efficiently.
- Isolate invalid ECs one per test case.
- Keep expected outputs observable.
- Keep test data realistic and executable.
- Use stable IDs tied to the feature, such as `TC-FR08-DT-001`.
- Include output variables, not only input variables.
- Capture assumptions instead of inventing requirements.
- Cross-check with BVA for ordered variables.

### Domain Identification

Identify domains from:

- Input fields.
- API parameters.
- CSV columns.
- User roles.
- Workflow states.
- File uploads.
- Date and time rules.
- Stock, coupon, order, and permission rules.
- Expected success outputs.
- Expected validation or error outputs.

For each variable, record:

- Name.
- Type.
- Required or optional status.
- Allowed range or set.
- Format.
- Business dependency.
- Expected output effect.

### Domain Partitioning

Partition by identical expected behavior.

Course rules:

| Condition Type | Valid ECs | Invalid ECs |
|---|---:|---:|
| Range of values | 1 | 2 |
| Set of values handled differently | 1 per valid value | 1 outside-set class |
| Must-be condition | 1 | 1 |

Apply the split rule:

- Split an EC when values inside it may be processed differently.
- Split role, state, file, and permission classes when behavior differs.
- Do not split solely because values look different.

### Valid Domains

Valid domains include:

- Values inside allowed ranges.
- Allowed enum or set values.
- Correctly formatted values.
- Required fields present.
- Optional fields omitted when omission is allowed.
- Existing referenced entities.
- Business-rule compliant states.
- Supported file types and valid file contents.

For valid ECs:

- Cover as many valid ECs as possible in one test case.
- Keep the expected output as a successful or valid behavior.
- Avoid unnecessary duplication.

### Invalid Domains

Invalid domains include:

- Values below minimum.
- Values above maximum.
- Values outside allowed sets.
- Values that violate must-be conditions.
- Missing required values.
- Invalid data types.
- Malformed formats.
- Nonexistent referenced entities.
- Business-rule violations.
- Unsupported file types or invalid file contents.

For invalid ECs:

- Use one and only one invalid EC per test case.
- Keep all other inputs valid.
- Expect the correct error or rejection behavior.
- Do not combine multiple invalid inputs unless explicitly testing error precedence.

### Boundary Identification

During Domain Testing, mark ordered variables for BVA:

- Numeric ranges.
- String lengths.
- Quantity and stock counts.
- Date and time limits.
- File size limits.
- Pagination limits.
- CSV row or column count limits.

Do not finish boundary selection inside this skill. Hand off to `../boundary-value-analysis`.

### Missing Value

Create missing-value ECs when a value may be:

- Omitted.
- Empty.
- Blank.
- Whitespace-only.
- Null.
- Empty file.
- Empty array or object.
- Not selected in a required control.

Treat missing values separately from malformed values.

### Invalid Type

Create invalid-type ECs when the interface can receive wrong types:

- String instead of number.
- Number instead of string.
- Decimal instead of integer.
- Boolean instead of text.
- Object instead of scalar.
- Array instead of object.
- File with wrong extension or content type.

Invalid-type cases are especially important for APIs, imports, and CSV processing.

### Business Rules

Model business rules as ECs when behavior depends on context.

Examples:

- Checkout quantity must not exceed stock.
- Coupon must be active and not expired.
- Admin action requires an authorized role.
- Order state transition must follow the allowed state machine.
- Product import row must satisfy required field rules.

For each business rule:

- Add at least one valid EC.
- Add at least one invalid EC.
- Add state transition classes when behavior changes by state.

### Domain Coverage

Use a compact coverage table:

| Feature | Input ECs | Output ECs | Valid ECs Covered | Invalid ECs Covered | Status |
|---|---:|---:|---:|---:|---|
| `FR-08` | 12 | 4 | 6/6 | 10/10 | Covered |

Coverage is partial when:

- A requirement is ambiguous.
- A feature is unavailable.
- A test cannot be executed.
- A required output is unspecified.

### Test Case Generation Workflow

Use this sequence:

1. Identify input and output variables.
2. Identify valid and invalid ECs.
3. Apply range, set, and must-be rules.
4. Apply the split rule.
5. Select one packed valid representative test case where possible.
6. Select one isolated invalid representative per invalid EC.
7. Add missing-value and invalid-type cases.
8. Add business-rule cases.
9. Confirm every EC is covered.
10. Write expected outputs.
11. Record AI gaps and human corrections.

---

## Common Mistakes

- Testing only input variables and ignoring output variables.
- Creating ECs by value appearance instead of expected behavior.
- Combining multiple invalid ECs in one test case.
- Creating one test per valid EC when valid ECs can be combined.
- Skipping output error classes.
- Treating missing values and malformed values as the same EC.
- Inventing constraints not present in the spec.
- Using frontend behavior as the source of truth for expected behavior.
- Omitting AI gap analysis when the AI misses cases.
- Moving to BVA before EC coverage is complete.

---

## Checklist

- [ ] Feature ID and name are recorded.
- [ ] Requirement source is identified.
- [ ] Input variables are listed.
- [ ] Output variables are listed.
- [ ] Range conditions use 1 valid EC and 2 invalid ECs.
- [ ] Set conditions use 1 valid EC per value and 1 invalid EC.
- [ ] Must-be conditions use 1 valid EC and 1 invalid EC.
- [ ] Split rule is applied.
- [ ] Missing-value ECs are included when relevant.
- [ ] Invalid-type ECs are included when relevant.
- [ ] Business-rule ECs are included.
- [ ] Valid ECs are combined where possible.
- [ ] Invalid ECs are isolated one per test case.
- [ ] Every EC is covered.
- [ ] Expected outputs are observable.
- [ ] AI gaps are recorded when found.

---

## Examples

### Example 1: Range Input

Requirement:

- Quantity must be an integer from `1` to `99`.

Equivalence classes:

| EC | Variable | Class | Valid/Invalid |
|---|---|---|---|
| EC1 | Quantity | `1 <= quantity <= 99` | Valid |
| EC2 | Quantity | `quantity < 1` | Invalid |
| EC3 | Quantity | `quantity > 99` | Invalid |
| EC4 | Quantity | Quantity is not an integer | Invalid |

Representative test cases:

| #TC | Partitions Covered | Quantity | Expected Output |
|---|---|---:|---|
| TC1 | EC1 | `5` | Quantity accepted |
| TC2 | EC2 | `0` | Invalid input error |
| TC3 | EC3 | `100` | Invalid input error |
| TC4 | EC4 | `1.5` | Invalid input error |

### Example 2: Set and Must-Be Conditions

Requirement:

- Coupon status must be one of `ACTIVE`, `EXPIRED`, or `DISABLED`.
- Coupon code must be present.

Equivalence classes:

| EC | Variable | Class | Valid/Invalid |
|---|---|---|---|
| EC1 | Status | `ACTIVE` | Valid |
| EC2 | Status | `EXPIRED` | Valid |
| EC3 | Status | `DISABLED` | Valid |
| EC4 | Status | Outside allowed set | Invalid |
| EC5 | Coupon code | Present | Valid |
| EC6 | Coupon code | Missing | Invalid |

Representative rule:

- One valid test can cover `EC1` and `EC5`.
- Separate invalid tests must cover `EC4` and `EC6` individually.

---

## Related Skills

- `../boundary-value-analysis` for BVA after ECs are identified.
- `../../project/report-format` for placing Domain Testing in `report.md`.
- `../../ai/audit` for logging AI interactions.
- `../../ai/critique` for reviewing AI limitations.
- `../../bug` for reporting failed Domain Testing cases.
- `../../excel` for spreadsheet test case artifacts.
