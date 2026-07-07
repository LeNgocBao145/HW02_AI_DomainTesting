# [FR-14]

Source: `features/fr-14/domain_analysis.md`

Scope: category management only.

FR-14 contains ordered-looking values such as category name length and category ID. However, the approved specification does not define complete ordered boundaries such as maximum category-name length, allowed ID range, category count limit, request-size limit, token length, or retry/time limits.

The only explicit name rule is "required, not empty." This defines a required-value domain, not a full BVA range, because no approved upper boundary exists.

Because no approved lower and upper boundary pair exists, no executable BVA values are generated. The cases remain Domain Testing and business-rule cases.

| Input | Min-1 | Min | Min+1 | Max-1 | Max | Max+1 | Reason |
|---|---|---|---|---|---|---|---|
| Admin session and auth token | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Auth validity and role are categorical: admin, non-admin, missing token, invalid token, unexpected token. No token length or expiration boundary is approved. |
| Category name | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. The requirement defines required/non-empty and trimming behavior, but no ordered lower and upper character-count range is approved. Empty, whitespace, null, missing, invalid type, and leading/trailing whitespace remain Domain Testing classes. |
| Category ID | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. A category ID must identify an existing category, but no approved numeric ID range, first/last ID boundary, or maximum ID value exists. Missing, malformed, nonexistent, zero, and negative IDs remain Domain Testing classes. |
| Category list state | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. List state is categorical: existing list, after create, after delete, after update, missing list, stale list, or wrong-row mutation. No list-size boundary is approved. |
| Category action | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Actions are categorical: view, create, UI/API update, delete, delete confirmation, and unavailable/invalid actions. |
| Cross-input business rules | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Authorization, valid name, valid ID, and selected-row behavior are business-rule combinations, not ordered ranges. |

## Coverage Notes

- No BVA test cases are generated for FR-14 because no approved ordered lower and upper boundary exists.
- Category-name empty, whitespace-only, null, missing, unexpected type, leading/trailing whitespace, and very long non-empty values are covered as Domain Testing classes.
- Category ID missing, empty/null, nonexistent, malformed, zero, and negative values are Domain Testing classes.
- Authorization and role checks are categorical security/business-rule classes.
- If later requirements define category-name length, category-count limits, ID numeric range, request-size limits, or token expiration boundaries, generate BVA only from those approved boundaries.
