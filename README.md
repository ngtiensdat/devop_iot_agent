# devop_iot_agent — Study Notes Portal

Ứng dụng web ghi chú và đọc tài liệu học tập cho 4 mảng: **Python · DevOps · AI Agent · IoT**, tối ưu cho cả máy tính và điện thoại.

## Tính năng chính
- **4 chuyên mục rõ ràng:** Python, DevOps, AI Agent, IoT (có sẵn bài mở đầu).
- **Ghi chú Markdown trực tiếp:** Tạo mới, chỉnh sửa bài giảng, xem trước (Split-pane trên máy tính / Tab trên điện thoại), tô sáng cú pháp code.
- **Theo dõi tiến độ & Tìm kiếm:** Đánh dấu `Đã học xong`, thanh tiến độ, tìm kiếm nhanh theo tiêu đề và nội dung.
- **Lưu trữ & Đồng bộ:** Tự động lưu vào `localStorage`, hỗ trợ **Xuất/Nhập `.json`** để đồng bộ giữa máy tính và điện thoại, và tải về từng bài dạng **`.md`**.
- **Giao diện Sáng / Tối:** Tự động nhớ lựa chọn giao diện.

## Chạy thử trên máy (Local)
```bash
python -m http.server 8080
```
Sau đó mở `http://localhost:8080`.

## Deploy lên Web (truy cập mọi lúc trên điện thoại & máy tính)
- **GitHub Pages:** Đã tích hợp sẵn `.github/workflows/deploy-pages.yml`. Chỉ cần vào **Settings → Pages → Source: GitHub Actions** trên repo GitHub (lưu ý: tài khoản GitHub Free yêu cầu repo ở chế độ **Public** để bật GitHub Pages).
- **Vercel / Cloudflare Pages / Netlify:** Nếu muốn giữ repo **Private**, bạn chỉ cần kết nối repo này trên Vercel/Cloudflare Pages (chọn framework: `Other` / static root `.`), deploy miễn phí trong ~30 giây.
