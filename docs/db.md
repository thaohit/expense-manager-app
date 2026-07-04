# Database Design

## Database
Development:
- SQLite

Production:
- PostgreSQL (optional)

ORM:
- Prisma

---

# Enums

## CategoryType
- expense
- income

## Currency
- JPY
- USD
- VND

## AuthProvider
- local
- google

---

# Tables

## User

Fields:
- id
- email
- passwordHash
- googleId
- authProvider
- name
- avatarUrl
- currency
- createdAt
- updatedAt

Rules:
- email unique
- local user requires passwordHash
- google user may not have passwordHash
- google user requires googleId

Relations:
- has many expenses
- has many categories
- has many payments

---

## Category

Fields:
- categoryId
- userId
- categoryName
- categoryType
- icon
- color
- priority
- note
- createdAt

Rules:
- category belongs to one user
- unique(userId, categoryName)

Examples:
Expense:
- Food
- Transport

Income:
- Salary
- Bonus

---

## Payment

Fields:
- paymentId
- userId
- paymentMethod
- createdAt

Examples:
- Cash
- Credit Card
- Bank

Rules:
- unique(userId, paymentMethod)

---

## Expense

Fields:
- expenseId
- userId
- date
- categoryId
- amount
- note
- paymentId
- createdAt
- updatedAt

Rules:
- belongs to one user
- belongs to one category
- belongs to one payment
- amount > 0
- integer only

Important:
Amount stored as Int to avoid floating point issues.