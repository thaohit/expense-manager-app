# API Documentation

Base URL:

```text
/api
```

---

# Standard Success Response

```json
{
  "success": true,
  "data": {}
}
```

---

# Standard Error Response

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

---

# Auth APIs

## Register

POST /auth/register

Request:

```json
{
  "name": "Thao",
  "email": "test@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "user": {},
    "token": "jwt"
  }
}
```

---

## Login

POST /auth/login

Request:

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "user": {},
    "token": "jwt"
  }
}
```

---

## Me

GET /auth/me

Headers:

Authorization: Bearer TOKEN

---

# Category APIs

## Create Category
POST /categories

## List Categories
GET /categories

## Update Category
PUT /categories/:id

## Delete Category
DELETE /categories/:id

---

# Payment APIs

## Create Payment
POST /payments

## List Payments
GET /payments

## Update Payment
PUT /payments/:id

## Delete Payment
DELETE /payments/:id

---

# Expense APIs

## Create Expense
POST /expenses

Request:

```json
{
  "date": "2026-06-01",
  "categoryId": 1,
  "amount": 5000,
  "paymentId": 1,
  "note": "Lunch"
}
```

---

## List Expenses

GET /expenses?page=1&limit=20&year=2026&month=6

Response:

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 120
  }
}
```

---

## Update Expense
PUT /expenses/:id

## Delete Expense
DELETE /expenses/:id

---

# Analytics APIs

## Monthly Summary
GET /analytics/monthly?year=2026&month=6

## Category Breakdown
GET /analytics/category?year=2026&month=6

## Income vs Expense
GET /analytics/overview?year=2026