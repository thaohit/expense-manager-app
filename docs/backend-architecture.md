# Backend Architecture

Stack:
- Node.js
- Express
- TypeScript
- Prisma
- SQLite
- JWT
- Zod

---

# Folder Structure

src/
├── config/
├── controllers/
├── services/
├── routes/
├── middlewares/
├── validators/
├── utils/
├── lib/
├── app.ts
└── server.ts

---

# Responsibilities

## Controllers
Handle:
- req
- res
- status code

No business logic.

---

## Services
Handle:
- business logic
- DB queries
- validation after schema

Service should be fat.

---

## Validators
Use Zod schemas.

Validate:
- body
- params
- query

---

## Middlewares
Examples:
- auth middleware
- error middleware
- not found middleware

---

## Utils
Helpers:
- JWT
- response formatter
- password hashing

---

# Flow

Request
→ Route
→ Validator
→ Controller
→ Service
→ Prisma
→ Response