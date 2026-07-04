# Validation Rules

## Register

name:
- required
- min 2
- max 50

email:
- required
- valid email

password:
- required
- min 6
- max 50

---

## Category

categoryName:
- required
- min 1
- max 50

categoryType:
- enum
- expense | income

color:
- optional
- hex color

Regex:

^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$

---

## Payment

paymentMethod:
- required
- min 1
- max 50

---

## Expense

amount:
- required
- integer
- > 0
- max 999999999

date:
- required
- valid date

categoryId:
- required
- integer

paymentId:
- required
- integer

note:
- optional
- max 255