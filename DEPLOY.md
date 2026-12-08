# Hướng dẫn đưa Web Portfolio lên GitHub Pages (5 phút)

Thư mục `portfolio/` này là web tĩnh hoàn chỉnh (chỉ gồm `index.html`, `styles.css`, `script.js` và `cv.pdf`), không cần cài build tool nào thêm.

## Cách 1: Tạo repo `thuanhuy2006.github.io` (Link đẹp nhất)

1. Vào GitHub tạo repository mới tên **`thuanhuy2006.github.io`** (chế độ **Public**).
2. Mở PowerShell tại thư mục `c:\Github\Job-seeker\portfolio` và chạy:
   ```powershell
   git init
   git add .
   git commit -m "Add Game Builder portfolio"
   git branch -M main
   git remote add origin https://github.com/thuanhuy2006/thuanhuy2006.github.io.git
   git push -u origin main
   ```
3. Đợi 1–2 phút, mở trình duyệt vào: **`https://thuanhuy2006.github.io/`**
   - Link tải CV PDF trực tiếp cũng hoạt động tại `https://thuanhuy2006.github.io/cv.pdf`.

## Cách 2: Tạo repo phụ (ví dụ `game-portfolio`)

1. Tạo repo Public tên `game-portfolio` trên GitHub.
2. Push toàn bộ thư mục `portfolio/` lên nhánh `main` như trên.
3. Vào **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / folder **`/ (root)`** → bấm **Save**.
4. Đợi 1–2 phút, link sẽ là: `https://thuanhuy2006.github.io/game-portfolio/`

## Nâng cấp thêm nếu còn thời gian (khuyên làm trước 11/12)

- **Thay ảnh bìa bằng GIF gameplay (10–15 giây):** Quay màn hình gameplay *Hải Cẩu Cưng Đụng Độ* và *Foxy: The Last Guardian*, chuyển sang `.gif` nhẹ (< 5 MB), lưu vào `portfolio/assets/` rồi đổi đường dẫn `src="..."` trong `index.html`.
- **Cập nhật link Portfolio vào CV PDF:** Sau khi có link GitHub Pages live, mở `config/profile.yml` đổi `portfolio_url:` sang link mới và chạy lại `career-ops` để CV có link dẫn thẳng về Web Portfolio thay vì chỉ `itch.io`.
