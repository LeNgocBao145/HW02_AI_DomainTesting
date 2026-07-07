# Domain Testing Workflow

## Purpose

Domain Testing checks whether each input variable behaves correctly across valid and invalid domains. Use it to design systematic test cases, not random examples.

## Steps

1. Identify the feature goal and actor.
2. Identify entry points:
   - UI page/component
   - API endpoint
   - Background job/import flow if any
3. Extract business rules from the spec.
4. Identify domain variables:
   - Authentication state
   - User role/authorization
   - Editable input fields
   - Hidden/protected fields
   - Request source: UI vs direct API
   - State variables such as coupon active/expired/usage count
5. For each variable, define valid and invalid domains.
6. Build partitions for each domain.
7. Create test cases:
   - One happy path per major workflow.
   - One negative case per invalid partition.
   - Keep other variables valid when testing one invalid variable.
8. Add bypass cases:
   - Send disabled UI fields directly through API.
   - Send role/admin/user_id fields if the feature must protect them.
   - Send invalid types and `null`.
9. Add verification:
   - For valid updates, read back data through UI/API.
   - For invalid updates, confirm old data is unchanged.

## Frontend vs Backend Split

Use frontend/UI tests for:

- Visible fields
- Disabled/read-only fields
- Required markers
- Browser validation
- Client-side regex validation
- Alerts and visible error placement
- Navigation and access control behavior

Use backend/API tests for:

- Authentication and token handling
- Server-side validation
- Protected fields
- Role escalation
- Direct request bypass
- Data type validation
- Database persistence

## Expected Result Rules

- Expected results come from requirements, not from implementation.
- If implementation contradicts the spec, mark failed and write a bug.
- If the spec is unclear, mark the expected result as "Needs confirmation" and record it in AI gap/spec gap analysis.

## Useful Domains for EShop

- Auth: no token, invalid token, valid user token, admin token.
- Identity: current user, other user, injected `user_id`.
- Text fields: normal, Vietnamese accents, empty, whitespace-only, `null`, wrong type.
- Phone: valid length, below min, above max, wrong prefix, letters, symbols, empty.
- Protected fields: absent, `email`, `role`, both.
- Coupon fields: existing/non-existing code, active/inactive, expired/not expired, min amount boundary, usage count boundary, percent/fixed.
