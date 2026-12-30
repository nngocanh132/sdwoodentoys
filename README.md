# SD Educational Toy Store (INE3060 MVP)

Website thương mại điện tử trình diễn mô hình **Direct-to-Consumer (D2C)** cho **SD Wooden Toys** — đồ án học phần INE3060.

## Giai đoạn hiện tại: Stage A — Trình diễn tương tác (Browser-based Demo)

Ứng dụng chạy ngay không cần cấu hình dịch vụ bên ngoài. Toàn bộ giỏ hàng, đơn hàng minh họa, bài viết, chỉnh sửa chiến dịch MG026, đăng ký bản tin và sự kiện phân tích được lưu trong `localStorage` của trình duyệt hiện tại (chưa đồng bộ giữa nhiều thiết bị).

## Các đường dẫn chính

| Trang | Route |
|---|---|
| Trang chủ | `/` |
| Danh mục sản phẩm | `/shop` |
| Theo độ tuổi | `/shop/age` |
| Theo mục tiêu học tập | `/shop/categories` |
| Chi tiết sản phẩm | `/products/[slug]` |
| SD Toy Finder (Gợi ý theo quy tắc) | `/toy-finder` |
| Giỏ hàng | `/cart` |
| Thanh toán minh họa | `/checkout` |
| Xác nhận đơn hàng | `/order-confirmation` |
| Chiến dịch MG026 | `/campaign/mg026` |
| Góc học tập (5 bài viết) | `/blog`, `/blog/[slug]` |
| Bộ nhận diện & Sơ đồ hệ thống (Phần 3.1) | `/brand-kit` |
| Về SD / Liên hệ / FAQ | `/about`, `/contact`, `/faq` |
| Tài khoản & Lịch sử đơn | `/account`, `/account/orders` |
| Chính sách đề xuất | `/privacy`, `/returns`, `/dispute-resolution`, `/shipping` |
| Đăng nhập Quản trị (Mô phỏng) | `/admin/login` |
| Bảng điều khiển Quản trị (Mô phỏng) | `/admin` |

## Thuật toán SD Toy Finder

- **Bước 1 (Lọc cứng):** Loại bỏ sản phẩm không khớp độ tuổi hoặc thiếu metadata độ tuổi.
- **Bước 2 (Ngân sách tối đa):** Loại bỏ sản phẩm vượt ngân sách khách chọn.
- **Bước 3 (Xếp hạng theo trọng số có thể chỉnh trong Admin):**
  - Mục tiêu học tập: **45%**
  - Hình thức chơi yêu thích: **30%**
  - Độ khớp khoảng ngân sách: **25%**
- Trả về tối đa **3** sản phẩm phù hợp nhất kèm giải thích rõ lý do. Không sử dụng AI hộp đen và không thu thập tên/ngày sinh/hình ảnh trẻ em.

## Mã giảm giá minh họa

- `SDCHAO10`: Giảm 10% cho đơn từ 300.000đ.
- `MG026DEMO`: Giảm 50.000đ cho đơn từ 450.000đ.

## Nâng cấp sang Stage B (Full-stack Supabase / PostgreSQL)

1. Tạo dự án Supabase và chạy tệp [`supabase/schema.sql`](./supabase/schema.sql).
2. Cấu hình biến môi trường (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, v.v.).
3. Thay thế lớp lưu trữ `localStorage` trong `src/context/StoreContext.tsx` bằng API gọi Supabase Auth, PostgreSQL và Storage.
4. Cập nhật dữ liệu chính thức (giá bán, chất liệu, kích thước, chứng nhận an toàn, ảnh chụp thật) và chính sách đã được doanh nghiệp phê duyệt trước khi phát hành công khai.

## Lưu ý học thuật

- Không sử dụng đánh giá sao giả, chứng nhận chưa xác minh hay doanh thu ảo.
- Thanh toán COD, chuyển khoản mô phỏng và Sandbox đều là bước minh họa, không thu tiền thật.
- Môi trường `/admin` hiện là **quản trị mô phỏng** trên trình duyệt.
