# Sprint 2 — Authentication Module

## Mục tiêu
Xây dựng hệ thống authentication an toàn.

## Deliverables
- Register API
- Login API
- JWT auth
- Protected routes

## APIs
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me

## Requirements

Register:
- User đăng ký bằng email/password
- Password phải hash bằng bcrypt
- Validate duplicate email

Login:
- Login bằng email/password
- Generate JWT token

Auth:
- Middleware verify JWT
- Protected route lấy được current user

## Validation

Register:
- name bắt buộc
- email hợp lệ
- password tối thiểu 6 ký tự

Login:
- email bắt buộc
- password bắt buộc

## Security Rules
- Không return passwordHash
- JWT secret lấy từ env