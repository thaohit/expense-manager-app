# Coding Rules

## Naming

Variables:
- camelCase

Functions:
- camelCase

Types:
- PascalCase

Components:
- PascalCase

Constants:
- UPPER_SNAKE_CASE

---

# TypeScript Rules

- no any
- strict mode
- prefer explicit return type

---

# Backend Rules

- controller thin
- service fat
- use async/await
- always catch errors in middleware

---

# Error Handling

Use AppError

Example:

```ts
throw new AppError(401, "UNAUTHORIZED", "Invalid token");
```

---

# API Response

Always use standardized response.

Success:

```json
{
  "success": true,
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "error": {}
}
```