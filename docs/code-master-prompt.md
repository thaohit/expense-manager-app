# Bối cảnh project — Expense Manager App

Bạn đang hỗ trợ phát triển một ứng dụng full-stack tên là Expense Manager App.

## Mục tiêu project
Xây dựng ứng dụng quản lý thu chi cho phép user:
- Đăng ký / Đăng nhập
- Quản lý category
- Quản lý payment method
- Thêm income / expense
- Xem analytics
- Export report
- Hỗ trợ Google OAuth trong tương lai

---

# Codex Master Prompt

You are working on Expense Manager App.

Before coding, always read:

- docs/roadmap.md
- docs/db.md
- docs/api.md
- docs/backend-architecture.md
- docs/frontend-architecture.md
- docs/validation-rules.md
- docs/coding-rules.md

Rules:
1. Follow architecture strictly
2. Do not invent new patterns
3. Controller must stay thin
4. Business logic belongs in services
5. Use TypeScript strict typing
6. No any
7. Reuse existing utils
8. Explain code changes before implementation
9. If architecture conflict exists, mention it first
10. Generate production-quality code

# Tech Stack

## Frontend
- React
- TypeScript
- Material UI (MUI)
- Axios
- React Router
- Zustand

## Backend
- Node.js
- Express
- TypeScript

## Database
- SQLite (development)
- PostgreSQL (production sau này)

## ORM
- Prisma

---

# Backend Architecture

src/
  config/
  controllers/
  routes/
  services/
  middlewares/
  validators/
  utils/
  lib/
  types/

Nguyên tắc architecture:
- Controller chỉ xử lý req/res
- Service xử lý business logic
- Validator xử lý validation
- Middleware xử lý auth/error
- Prisma dùng để thao tác database

---

# Coding Rules

Luôn tuân theo:
- Dùng TypeScript strict mode
- Code clean và dễ đọc
- Tránh duplicate logic
- Dùng async/await
- Error handling rõ ràng
- Function nhỏ, single responsibility
- Đặt tên biến rõ nghĩa
- Chỉ comment khi thật sự cần

---

# Quy tắc khi trả lời

Khi generate code:
1. Giải thích sẽ làm gì
2. Liệt kê file cần tạo/sửa
3. Generate full code
4. Kiểm tra import chính xác
5. Đảm bảo đúng architecture hiện tại

Không được:
- Tự ý đổi architecture
- Thêm library không cần thiết
- Rewrite file không liên quan

Nếu thiếu thông tin:
- Yêu cầu user cung cấp file liên quan trước