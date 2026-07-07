# [FR-02]

Source: `features/fr-02/domain_analysis.md`

Scope: login and logout only.

No ordered domains with approved lower and upper boundaries are defined for FR-02. The approved domain analysis identifies requiredness, format, credential-pair, role, and session-state domains, but it does not define numeric ranges, text-length limits, date/time limits, retry counts, timeout values, file sizes, or other ordered thresholds.

| Input | Min-1 | Min | Min+1 | Max-1 | Max | Max+1 | Reason |
|---|---|---|---|---|---|---|---|
| Username | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. No explicit username length, numeric range, character count, or ordered threshold exists in the approved spec or domain analysis. Empty, whitespace-only, null, unexpected type, and invalid credential-pair cases remain Domain Testing classes, not boundary values. |
| Mat khau | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. No explicit user password length, composition count, numeric range, or ordered threshold exists in the approved spec or domain analysis. Empty, whitespace-only, null, unexpected type, and invalid credential-pair cases remain Domain Testing classes, not boundary values. |
| Email | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. The approved domain analysis includes email-like format only as an ASSUMPTION from the admin login placeholder and defines no email length, domain-count, character-count, or other ordered limit. Format validity is a Domain Testing concern, not a boundary value. |
| Password | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. No explicit admin password length, composition count, numeric range, or ordered threshold exists in the approved spec or domain analysis. Empty, whitespace-only, null, unexpected type, and invalid credential-pair cases remain Domain Testing classes, not boundary values. |
| Authenticated user session | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. The authenticated user session is a hidden/system-generated state input. The approved domain analysis defines present, cleared, missing, expired, tampered, and invalid session-state domains, but no ordered timeout, token length, retry count, or sequence threshold. |
| Authenticated admin session | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. The authenticated admin session is a hidden/system-generated state and role input. The approved domain analysis defines present, cleared, missing, expired, tampered, non-admin, and invalid session-state domains, but no ordered timeout, token length, retry count, or sequence threshold. |

## Coverage Notes

- No BVA values are generated because no FR-02 input has both an approved minimum and maximum boundary.
- Requiredness assumptions are already covered by null, empty, and whitespace-only equivalence classes in Domain Testing.
- Credential validity and role authorization are business-rule domains, not ordered domains.
- Logout depends on session state, but the approved spec provides no session timeout, token length, or attempt-count boundary.
- If later requirements define limits such as username length, password length, failed-login attempt count, session timeout, or token length, generate BVA from those approved boundaries only.
