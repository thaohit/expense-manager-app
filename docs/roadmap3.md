# Expense Manager App Roadmap 3

## Project Goal

Build a portfolio-ready full-stack expense management application where users can:

- Register, login, and access protected APIs with JWT
- Manage expense and income categories
- Manage payment methods
- Track income and expenses
- Filter and paginate records
- View monthly and yearly analytics
- Export reports
- Use a responsive React UI
- Support Google OAuth later
- Deploy frontend, backend, and production database

---

## Current Project Status

The project is currently at the end of Sprint 3.

Completed:

- Backend setup with Express, TypeScript, Prisma, and SQLite
- Core backend architecture
- Health API
- Error and not-found middleware
- Standard response helpers
- Authentication APIs
- JWT protected route middleware
- Category CRUD APIs

Next sprint:

- Sprint 4 — Payment Methods

---

## Architecture Rules

Backend flow:

```text
Route -> Validator -> Controller -> Service -> Prisma -> Response
```

Layer responsibilities:

- Route: define endpoint and attach middleware
- Validator: validate body, params, and query with Zod
- Controller: handle request, response, status code
- Service: business logic and Prisma queries
- Middleware: auth, errors, not found
- Utils: shared helpers such as JWT and response format

Coding rules:

- Use TypeScript strict mode
- Do not use `any`
- Use async/await
- Keep controllers thin
- Keep services responsible for business logic
- Always return standardized API responses
- Protect user-owned resources with `userId`

---

## Standard API Response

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
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

---

## Sprint 0 — Planning & System Design

Status: DONE

Goal:

- Define project direction and system design before implementation.

Deliverables:

- Functional requirements
- Database design
- API design
- Validation rules
- Backend architecture
- Frontend architecture
- Initial roadmap

Learning Goals:

- Understand system design
- Learn relational database planning
- Learn REST API conventions

=> OK

---

## Sprint 1 — Backend Setup & Core Foundation

Status: DONE

Goal:

- Prepare backend infrastructure and base architecture.

Deliverables:

- Node.js + TypeScript backend
- Express app and server
- Prisma setup
- SQLite development database
- Environment config
- Base folder structure
- Route index
- Health API
- Error middleware
- Not found middleware
- Response helpers

APIs:

```text
GET /api/health
```

Learning Goals:

- Express application structure
- Middleware flow
- Prisma basics
- Environment configuration

=> OK

---

## Sprint 2 — Authentication

Status: DONE

Goal:

- Allow users to register, login, and access protected endpoints.

Deliverables:

- Auth routes
- Auth controller
- Auth service
- Auth validator
- Auth middleware
- Password hashing with bcrypt
- JWT generation and verification
- Current user endpoint
- Duplicate email prevention

APIs:

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

Register request:

```json
{
  "name": "Thao",
  "email": "test@gmail.com",
  "password": "123456"
}
```

Login request:

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

Validation:

- name: required, min 2, max 50
- email: required, valid email
- password: required, min 6, max 50

Learning Goals:

- Authentication flow
- Password security
- JWT
- Protected route middleware

=> OK

---

## Sprint 3 — Category Management

Status: DONE

Goal:

- Allow authenticated users to manage their own expense and income categories.

Deliverables:

- Category routes
- Category controller
- Category service
- Category validator
- Protected category APIs
- Category ownership validation
- Sort by priority

APIs:

```text
GET    /api/categories
POST   /api/categories
PUT    /api/categories/:id
DELETE /api/categories/:id
```

Create or update request:

```json
{
  "categoryName": "Food",
  "categoryType": "expense",
  "icon": "utensils",
  "color": "#22c55e",
  "priority": 1,
  "note": "Daily food expenses"
}
```

Validation:

- categoryName: required, min 1, max 50
- categoryType: required, `expense` or `income`
- color: optional, hex color
- icon: optional
- priority: optional integer
- note: optional

Learning Goals:

- CRUD architecture
- Resource ownership
- Protected routes
- Zod validation for params and body

=> OK

---

## Sprint 4 — Payment Methods

Status: DONE

Goal:

- Allow authenticated users to manage payment methods.

Deliverables:

- Payment routes
- Payment controller
- Payment service
- Payment validator
- Protected payment APIs
- Payment ownership validation
- Duplicate payment method prevention per user

APIs:

```text
GET    /api/payments
POST   /api/payments
PUT    /api/payments/:id
DELETE /api/payments/:id
```

Create or update request:

```json
{
  "paymentMethod": "Cash"
}
```

Validation:

- paymentMethod: required, min 1, max 50

Learning Goals:

- Reusable CRUD patterns
- Unique constraints per user
- Resource ownership checks

---
=> OK
## Sprint 5 — Expense CRUD

Status: DONE

Goal:

- Allow authenticated users to track income and expenses.

Deliverables:

- Expense routes
- Expense controller
- Expense service
- Expense validator
- Create expense
- List expenses
- Update expense
- Delete expense
- Filtering
- Pagination
- Validate category and payment ownership

APIs:

```text
GET    /api/expenses?page=1&limit=20&year=2026&month=6
POST   /api/expenses
PUT    /api/expenses/:id
DELETE /api/expenses/:id
```

Create or update request:

```json
{
  "date": "2026-06-01",
  "categoryId": 1,
  "amount": 5000,
  "paymentId": 1,
  "note": "Lunch"
}
```

Validation:

- amount: required, integer, greater than 0, max 999999999
- date: required, valid date
- categoryId: required, integer
- paymentId: required, integer
- note: optional, max 255

Learning Goals:

- Relational validation
- Query params
- Pagination
- Filtering

---

## Sprint 6 — Backend Analytics

Status: DONE

Goal:

- Generate analytics from user expense and income data.

Deliverables:

- Monthly summary
- Yearly summary
- Category breakdown
- Income vs expense overview

APIs:

```text
GET /api/analytics/monthly?year=2026&month=6
GET /api/analytics/yearly?year=2026
GET /api/analytics/category?year=2026&month=6
GET /api/analytics/overview?year=2026
```

Features:

- Total income
- Total expense
- Balance
- Category breakdown
- Monthly trend

Learning Goals:

- Prisma aggregation
- SQL-style grouping
- Analytics logic

---

## Sprint 7 — Frontend Foundation

Status: DONE

Goal:

- Prepare frontend architecture for production UI work.

Current note:

- A Vite React frontend exists, but the app architecture and screens still need to be implemented.

Deliverables:

- React Router setup
- MUI theme
- Axios API client
- Auth token storage
- Zustand stores
- Shared layout
- Protected route component

Stack:

- React
- TypeScript
- Material UI
- Axios
- React Router
- Zustand

Learning Goals:

- Frontend architecture
- API client structure
- Auth state management

---
=> OK

## Sprint 8 — Authentication UI

Status: TODO

Goal:

- Build login and register screens connected to backend auth APIs.

Screens:

- Login
- Register

Features:

- Form validation
- Login request
- Register request
- JWT storage
- Redirect after login
- Logout
- Current user fetch

Learning Goals:

- Form handling
- Auth UX
- Frontend validation

---

## Sprint 9 — Dashboard UI

Status: TODO

Goal:

- Build the main dashboard experience.

Screens:

- Dashboard
- Summary cards
- Recent expenses
- Quick actions

Features:

- Display monthly summary
- Show income, expense, and balance
- Link to expense, category, and payment management

Learning Goals:

- UI composition
- Data fetching
- Layout design

---

## Sprint 10 — Category And Payment UI

Status: TODO

Goal:

- Manage master data from the frontend.

Screens:

- Category management
- Payment method management

Features:

- List items
- Add modal
- Edit modal
- Delete confirmation
- Color display for categories

Learning Goals:

- CRUD UI patterns
- Modal forms
- Optimistic or refreshed API state

---

## Sprint 11 — Expense UI

Status: TODO

Goal:

- Build expense and income management screens.

Screens:

- Expense list
- Expense form

Features:

- Add expense
- Edit expense
- Delete expense
- Filter by date
- Filter by category
- Filter by payment method
- Pagination

Learning Goals:

- Complex forms
- Filterable lists
- Relational selectors

---

## Sprint 12 — Analytics UI

Status: TODO

Goal:

- Visualize financial data.

Screens:

- Analytics dashboard

Charts:

- Pie chart for category breakdown
- Bar chart for income vs expense
- Line chart for monthly trend

Learning Goals:

- Data visualization
- Chart integration
- API-driven dashboard UI

---

## Sprint 13 — Testing And Refactor

Status: TODO

Goal:

- Improve reliability and code quality.

Tasks:

- Refactor duplicate validation helpers
- Improve naming consistency
- Add backend tests
- Add frontend tests
- Add API integration tests
- Review error codes

Learning Goals:

- Clean code
- Test strategy
- Regression prevention

---

## Sprint 14 — Production Features

Status: TODO

Goal:

- Add advanced features after the core product works end to end.

Features:

- Google OAuth
- CSV export
- Multi-currency improvements
- Avatar upload
- Dark mode

Learning Goals:

- OAuth integration
- Export workflows
- Production feature planning

---

## Sprint 15 — Deployment

Status: TODO

Goal:

- Deploy the app online.

Backend:

- Render, Railway, or Fly.io

Frontend:

- Vercel or Netlify

Database:

- PostgreSQL

Production stack:

```text
Frontend -> Vercel
Backend  -> Render
Database -> PostgreSQL
```

Learning Goals:

- CI/CD
- Production environment variables
- Deployment workflow
- Database migration workflow

---

## Final Completion Criteria

The project is complete when:

- Users can register, login, and logout
- Users can manage categories and payment methods
- Users can create, update, delete, filter, and list expenses
- Analytics dashboards show useful monthly and yearly insights
- Frontend and backend are connected end to end
- App is deployed with production environment config
- README explains setup, development, API testing, and deployment

Target skills:

- TypeScript
- React
- Express
- Prisma
- SQL
- Authentication
- REST API
- Analytics
- Deployment
