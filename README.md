# AeroTOEIC AI – Frontend

Giao diện đã được chuyển từ các trang HTML tĩnh do Stitch tạo sang ứng dụng React + Vite.

## Chạy dự án

```bash
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal. Điều hướng trong giao diện sử dụng hash URL, ví dụ `#/dashboard` và `#/admin`, nên không cần cấu hình router phía máy chủ khi deploy bản đầu tiên.

## Các màn hình

- `/`, `/login`, `/signup`
- `/dashboard`, `/tests`, `/exam`, `/results`, `/profile`
- `/admin`, `/users`, `/questions`, `/ai-settings`, `/settings`

## Điểm nối backend đề xuất

Hiện dữ liệu mẫu nằm trong các component của `src/main.jsx`. Khi backend sẵn sàng, thay chúng bằng một lớp API riêng (ví dụ `src/services/api.js`) theo các nhóm endpoint:

- `POST /auth/login`, `POST /auth/register`, `GET /me`
- `GET /dashboard`, `GET /tests`, `GET /tests/:id`
- `POST /attempts`, `PATCH /attempts/:id/answers`, `POST /attempts/:id/submit`
- `GET /results`, `GET /profile`, `PATCH /profile`
- Nhóm `/admin/users`, `/admin/tests`, `/admin/ai-settings` cho quản trị viên.

Không lưu token hay gọi API trực tiếp từ component trước khi thống nhất cơ chế xác thực với backend.
