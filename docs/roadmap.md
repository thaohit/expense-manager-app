# Expense Manager App Roadmap

## Project Goal
Build a full-stack expense management application where users can:
- Register / Login
- Manage categories
- Manage payment methods
- Track income / expenses
- View analytics (monthly / yearly)
- Export reports
- Support Google login
- Deploy to production

---

# Sprint 0 — Planning & System Design
Status: DONE

Goal:
Define full project architecture before coding.

Deliverables:
- Functional requirements
- ER Diagram
- Database schema
- API design
- Validation rules
- Backend architecture
- Frontend architecture
- Wireframes

Learning Goals:
- Understand system design
- Learn relational DB design
- Learn REST API conventions

Done:
✅ Complete

---

# Sprint 1 — Backend Setup & Infrastructure
Status: DONE

Goal:
Prepare backend development environment.

Deliverables:
- Node + TypeScript setup
- Express setup
- Prisma setup
- SQLite setup
- Environment variables
- Health check API
- Error middleware
- Not found middleware
- Base folder structure

Tasks:
- Setup tsconfig
- Setup npm scripts
- Install dependencies
- Create prisma schema
- Run initial migration
- Setup app.ts
- Setup server.ts
- Setup routes/index.ts
- Create GET /api/health

Learning Goals:
- Understand backend architecture
- Learn Express middleware
- Learn Prisma basics

Done:
✅ Complete

---

# Sprint 2 — Authentication Module
Status: IN PROGRESS

Goal:
Allow users to register and login securely.

Deliverables:
- Register API
- Login API
- Password hashing
- JWT authentication
- Protected route middleware

Tasks:
- Create auth routes
- Create auth controller
- Create auth service
- Create auth validator
- Implement register
- Implement login
- Hash password with bcrypt
- Generate JWT token
- Create auth middleware
- Create current-user endpoint

APIs:
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me

Request Examples:

Register:
{
  "name": "Thao",
  "email": "test@gmail.com",
  "password": "123456"
}

Login:
{
  "email": "test@gmail.com",
  "password": "123456"
}

Learning Goals:
- Authentication flow
- Password security
- JWT
- Middleware patterns

Progress:
✅ Route scaffolding
⏳ Controller
⏳ Service
⏳ JWT middleware
⏳ Testing

---

# Sprint 3 — Category Module
Status: TODO

Goal:
Manage expense/income categories.

Deliverables:
- Category CRUD
- Sort by priority

Tasks:
- Create category validator
- Create category service
- Create category controller
- Protected routes
- Validate category ownership

APIs:
GET /api/categories
POST /api/categories
PATCH /api/categories/:id
DELETE /api/categories/:id

Features:
- Add category
- Update category
- Delete category
- Sort by priority
- Expense / Income category type

Learning Goals:
- CRUD architecture
- Resource authorization
- Validation

---

# Sprint 4 — Payment Module
Status: TODO

Goal:
Manage payment methods.

Deliverables:
- Payment CRUD

APIs:
GET /api/payments
POST /api/payments
PATCH /api/payments/:id
DELETE /api/payments/:id

Features:
- Cash
- Credit card
- Bank
- Wallet
- Others

Learning Goals:
- Reusable CRUD patterns

---

# Sprint 5 — Expense Module
Status: TODO

Goal:
Track expenses and income.

Deliverables:
- Expense CRUD
- Filtering
- Pagination

APIs:
GET /api/expenses
POST /api/expenses
PATCH /api/expenses/:id
DELETE /api/expenses/:id

Features:
- Add expense
- Add income
- Filter by date
- Filter by category
- Filter by payment

Learning Goals:
- Complex relational queries
- Query params
- Pagination

---

# Sprint 6 — Analytics Module
Status: TODO

Goal:
Generate charts and reports.

Deliverables:
- Monthly analytics
- Yearly analytics
- Summary cards

APIs:
GET /api/analytics/monthly?year=&month=
GET /api/analytics/yearly?year=

Features:
- Total income
- Total expense
- Balance
- Category breakdown
- Monthly trend

Learning Goals:
- SQL aggregation
- GroupBy
- Analytics logic

---

# Sprint 7 — Frontend Setup
Status: TODO

Goal:
Prepare frontend architecture.

Deliverables:
- React setup
- Routing
- MUI theme
- API client
- State management

Stack:
- React
- TypeScript
- MUI
- Axios
- React Router
- Zustand

Learning Goals:
- Frontend architecture
- Component design

---

# Sprint 8 — Auth UI
Status: TODO

Goal:
Build login/register pages.

Screens:
- Login
- Register

Features:
- Forms
- Validation
- JWT storage
- Redirect

Learning Goals:
- Forms
- State management

---

# Sprint 9 — Main Dashboard UI
Status: TODO

Goal:
Build dashboard.

Screens:
- Dashboard
- Summary cards
- Charts

Features:
- Monthly summary
- Charts
- Quick actions

Learning Goals:
- UI composition
- Chart libraries

---

# Sprint 10 — Category / Payment UI
Status: TODO

Goal:
Manage master data from UI.

Screens:
- Category management
- Payment management

Features:
- Add modal
- Edit modal
- Delete confirmation

---

# Sprint 11 — Expense UI
Status: TODO

Goal:
Manage expenses from UI.

Screens:
- Expense list
- Expense form

Features:
- Add
- Edit
- Delete
- Filter

---

# Sprint 12 — Analytics UI
Status: TODO

Goal:
Visual analytics.

Charts:
- Pie chart
- Bar chart
- Line chart

Learning Goals:
- Data visualization

---

# Sprint 13 — Testing & Refactor
Status: TODO

Goal:
Improve code quality.

Tasks:
- Refactor services
- Improve naming
- Add tests
- Reduce duplication

Optional:
- Unit test
- Integration test

Learning Goals:
- Clean code
- Testing

---

# Sprint 14 — Production Features
Status: TODO

Goal:
Production-ready app.

Features:
- Google OAuth
- CSV export
- Dark mode
- Multi-currency
- Avatar upload

---

# Sprint 15 — Deployment
Status: TODO

Goal:
Deploy app online.

Backend:
- Render / Railway / Fly.io

Frontend:
- Vercel / Netlify

Database:
- PostgreSQL

Production Stack:
Frontend → Vercel
Backend → Render
DB → PostgreSQL

Learning Goals:
- CI/CD
- Deployment
- Environment config

---

# Final Project Completion
Target Skills:
- TypeScript
- React
- Express
- Prisma
- SQL
- Authentication
- REST API
- Analytics
- Deployment

Outcome:
Portfolio-ready full-stack application