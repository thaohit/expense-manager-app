/**
 * @file auth.validation.ts
 * @description Đây là một module tiện ích để định nghĩa các schema xác thực dữ liệu cho các endpoint liên quan đến xác thực người dùng trong ứng dụng. Nó sử dụng thư viện `zod` để tạo ra các schema cho việc đăng ký và đăng nhập, giúp đảm bảo rằng dữ liệu đầu vào từ client tuân thủ các quy tắc đã định nghĩa.
 * @author Anh Hit
 * @module validations/auth.validation
 */
import { z } from "zod";

// z.object() tạo ra một schema object, trong đó mỗi key là một field của object và value là một schema của field đó.
// Định nghĩa shape JSON request.
// z.infer là một utility type của zod, nó sẽ infer type từ schema object. Nó sẽ tạo ra một type tương ứng với shape của schema object đó.
// Rất mạnh trong TypeScript:

/**
 * @description Schema xác thực dữ liệu cho endpoint đăng ký người dùng mới.
 * @property {string} name - Tên của người dùng, phải có ít nhất 2 ký tự và tối đa 50 ký tự.
 * @property {string} email - Email của người dùng, phải là một email hợp lệ.
 * @property {string} password - Mật khẩu của người dùng, phải có ít nhất 6 ký tự và tối đa 100 ký tự.
 */
export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50),
  email: z.email("Invalid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
});

/**
 * @description Schema xác thực dữ liệu cho endpoint đăng nhập người dùng.
 * @property {string} email - Email của người dùng, phải là một email hợp lệ.
 * @property {string} password - Mật khẩu của người dùng, phải có ít nhất 1 ký tự.
 */
export const loginSchema = z.object({
  email: z.email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
