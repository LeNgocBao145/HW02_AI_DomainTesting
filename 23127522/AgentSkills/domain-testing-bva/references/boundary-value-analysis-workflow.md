# Boundary Value Analysis Workflow

## Purpose

Boundary Value Analysis checks values at and around edges where defects commonly occur.

## Steps

1. Identify variables with numeric, length, date, count, or state boundaries.
2. For each boundary, select:
   - Below boundary
   - At boundary
   - Above boundary
3. Keep unrelated variables valid.
4. Prefer backend/API tests when the UI has known validation bugs.
5. After execution, map failed boundary cases to confirmed bugs.

## Common Boundary Types

### Length

For length range `[min, max]`, test:

- `min - 1`
- `min`
- `min + 1`
- `max - 1`
- `max`
- `max + 1`

When the range is small, remove duplicates.

### Numeric Amount

For amount rule such as `total >= min_order_amount`, test:

- `min_order_amount - 1`
- `min_order_amount`
- `min_order_amount + 1`

### Count/Usage

For rule such as `used_count < max_uses_per_user`, test:

- `max_uses_per_user - 1`
- `max_uses_per_user`
- `max_uses_per_user + 1`

### Date

For expiry rule such as `today < expired_at`, test:

- Date before expiry
- Date equal expiry
- Date after expiry

Always write the exact date used during execution.

### Enum/State

For enum fields:

- Each valid enum value
- Invalid enum value
- Empty value
- Wrong type

## Reporting BVA

Add a compact BVA coverage table:

| Boundary ID | Covered by | Values |
| --- | --- | --- |
| Phone lower length | FR04-BE-010, FR04-BE-008 | 9, 10 |

Do not duplicate every BVA case if it already exists in the FE/BE test table; map it instead.
