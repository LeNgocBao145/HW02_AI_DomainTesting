# Bug Reporting and AI Gap Analysis

## Bug Reporting Rules

Write one bug per root cause, not one bug per failed row, unless failures are meaningfully different.

Examples:

- UI rejects valid phone starting with `0`: one frontend validation bug.
- Backend accepts all invalid phone formats: one backend phone validation bug.
- Backend allows `role=admin`: one critical security bug.

## Severity Guidance

- **Critical**: privilege escalation, authentication bypass, data loss, cross-user access.
- **High**: core feature cannot be used correctly, server accepts clearly invalid data, important business rule broken.
- **Medium**: validation weakness with limited direct harm, unclear spec but likely wrong.
- **Low**: copy, minor UI issue, weak message.

## Bug Entry Template

```md
### BUG-<FEATURE>-<NNN> - <title>

| Field | Detail |
| --- | --- |
| Feature | <feature id and name> |
| Related test case | <test case ids> |
| Severity | Critical / High / Medium / Low |
| Preconditions | <state before test> |
| Test data | <input/request> |
| Expected result | <from spec> |
| Actual result | <observed behavior> |
| Evidence | <screenshot/request/response> |
| Notes | <root cause or risk> |
```

## AI Gap Analysis

Use AI gap analysis after execution to explain what AI missed and why.

Common causes:

- Prompt did not include implementation files.
- AI relied only on UI and missed backend bypass cases.
- AI trusted client-side validation.
- AI missed hidden/protected fields.
- Requirement was ambiguous.
- Feature had cross-layer behavior that needed execution.

## AI Gap Table

```md
| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | Backend role escalation | Manual API test | Initial prompt focused on UI and did not include backend `PUT /api/users/me` code | Critical security issue | FR04-BE-018 / BUG-FR04-008 |
```

## Good Critique Sentence Pattern

Use clear accountability:

> The AI initially identified the visible UI fields but did not fully separate client-side validation from server-side validation. As a result, it needed human review and API-level testing to reveal backend bypass bugs such as role escalation and invalid phone persistence.
