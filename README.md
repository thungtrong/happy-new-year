# Happy New Year 2027 · Gửi em yêu

Tấm thiệp năm mới 2027, cũng là quà kỷ niệm 7 tháng yêu nhau (từ 01.06.2026). Đây là web tĩnh thuần HTML/CSS/JS, không cần build, chạy miễn phí trên GitHub Pages.

## Trang web có gì

1. **Mở thư**: phong bì có con dấu trái tim, chạm vào thì thư mở ra và nhạc nền bắt đầu phát.
2. **Happy New Year 2027**: đếm ngược tới giao thừa. Khi về 0 sẽ có 10 giây đếm số lớn, rồi màn pháo hoa kéo dài 30 giây bung lên cùng dòng chữ *"kỷ niệm 7 tháng yêu nhau"*. Chạm vào bầu trời để tự bắn pháo hoa (có pháo hoa hình trái tim, cầu tròn, vòng tròn và liễu vàng rủ xuống).
3. **Chúng mình đã bên nhau**: "6 tháng 30 ngày", tức là đã được "213 ngày 11 giờ 37 phút 34 giây" (chạy từng giây), kèm số ngày còn lại tới mốc kỷ niệm tháng tiếp theo.
4. **Hành trình của chúng mình**: các mốc theo từng tháng, mỗi mốc có ảnh và lời kể.
5. **Lá thư anh viết cho em**: lời chúc hiện ra như đang được gõ tay. Bấm nút "Đọc nhanh" để hiện hết.
6. **Những khoảnh khắc**: album ảnh kiểu polaroid, chạm vào để xem ảnh to (vuốt hoặc dùng phím mũi tên để chuyển ảnh).
7. **Năm 2027, anh hứa...**: các thẻ lời hứa, chạm vào thì thẻ lật lại.
8. **Câu hỏi cuối**: *"Em có muốn tiếp tục yêu anh không?"*. Nút "Không" sẽ chạy trốn, còn nút "Có" thì to dần ra.

## Cấu trúc thư mục

```
index.html              Khung trang
css/
  base.css              Màu sắc, font, bầu trời sao, tim bay, nút nhạc
  intro.css             Phong bì mở thư
  sections.css          Các phần nội dung + giao diện điện thoại
js/
  config.js             TOÀN BỘ NỘI DUNG: tên, ngày, lời chúc, ảnh, lời hứa (chỉ cần sửa file này)
  utils.js              Hàm dùng chung (tính tháng/ngày, tạo ảnh...)
  effects/fireworks.js  Pháo hoa (canvas)
  effects/hearts.js     Trái tim bay
  sections/*.js         Mỗi phần của trang là một file riêng
  main.js               Gắn các phần lại với nhau
assets/
  photos/               Ảnh của hai đứa
  music/                Nhạc nền (tuỳ chọn)
  favicon.svg
```

## 1. Thêm ảnh, nhạc và sửa nội dung

1. Thư mục `assets/photos/` đang có sẵn **ảnh mẫu** (hình trái tim, hoa, trăng... có ghi "Ảnh mẫu"). Copy ảnh thật đè lên đúng tên file đó:
   - `journey-01.jpg` đến `journey-08.jpg`: ảnh cho từng mốc trong phần *Hành trình*.
   - `moment-01.jpg` đến `moment-08.jpg`: ảnh cho album polaroid.
   - Muốn dùng tên file khác hoặc thêm/bớt ảnh thì sửa danh sách `journey` và `photos` trong `js/config.js`.
   - Nếu xoá một ảnh mẫu mà không thay, web tự ẩn khung ảnh đó, không bị lỗi vỡ hình.
   - Riêng `journey-08.jpg` và `moment-08.jpg` (giao thừa đầu tiên) chưa có ảnh nên đang hiện lời nhắn "khung ảnh này đang đợi hai đứa mình". Chụp xong chỉ cần lưu ảnh đúng tên đó rồi `git push`, ảnh sẽ tự hiện thay cho lời nhắn (lời nhắn nằm ở mục `waiting` trong config).
   - Nhớ thay hoặc xoá hết ảnh mẫu trước khi gửi link cho em.
2. **Sau khi thêm ảnh thật, luôn chạy lệnh nén ảnh** (cần Pillow: `pip install pillow`):
   ```bash
   python3 tools/optimize_photos.py
   ```
   Lệnh này xoay ảnh đúng chiều, thu nhỏ còn khoảng 300KB/ảnh, và **xoá thông tin GPS/EXIF** mà điện thoại gắn vào ảnh (repo public nên ai cũng tải được ảnh). Ảnh gốc được sao lưu sang thư mục `../happy-new-year-originals`, nằm ngoài repo.
   Lưu ý tên file phân biệt chữ hoa/thường trên GitHub Pages: `Moment-01.JPG` khác `moment-01.jpg`.
   Nếu đã thay ảnh mà trình duyệt vẫn hiện ảnh cũ, tải lại trang bằng **Ctrl+Shift+R** (trình duyệt đang dùng ảnh cũ đã lưu tạm).
3. Nhạc nền: copy bài hát vào `assets/music/our-song.mp3`. Không muốn dùng nhạc thì để `music: ""` trong config. Nút nhạc ở góc phải dưới chỉ hiện khi có file nhạc.
   - Muốn vào thẳng điệp khúc thì đặt `musicStart` (tính bằng giây), ví dụ `musicStart: 45`.
   - Nên dùng file mp3 128kbps (khoảng 3–5MB) để tải nhanh.
   - Gợi ý bài hát: *Ngày Đầu Tiên* (Đức Phúc), *Nơi Này Có Anh* (Sơn Tùng M-TP), *Thích Em Hơi Nhiều* (Wren Evans), *Perfect* (Ed Sheeran), *A Thousand Years* (Christina Perri), *Until I Found You* (Stephen Sanchez), *Happy New Year* (ABBA). Bài nào gắn với kỷ niệm của hai đứa thì vẫn là hay nhất.
   - Lưu ý bản quyền: repo là public nên ai cũng tải được file nhạc. Nếu muốn an toàn, có thể dùng bản không lời miễn phí bản quyền (ví dụ trên Pixabay Music).
4. Sửa lời kể từng tháng, chú thích ảnh và lời hứa trong `js/config.js` thành kỷ niệm thật của hai người.

## 2. Chạy thử trên máy

Mở terminal trong thư mục dự án rồi chạy:

```bash
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000

- Thử cảnh giao thừa ngay lập tức: http://localhost:8000/?countdown=15 (giả lập còn 15 giây là tới giao thừa).
- Xem như đã qua giao thừa: http://localhost:8000/?countdown=0
- Xem giao diện điện thoại: trong Chrome nhấn F12 rồi bấm biểu tượng điện thoại (Toggle device toolbar).

## 3. Deploy lên GitHub Pages (miễn phí)

### Bước 1: Tạo repository trên GitHub

1. Đăng nhập https://github.com, bấm **New repository** (dấu `+` ở góc phải trên).
2. Đặt tên repo, ví dụ `happy-new-year`. Tên này sẽ nằm trong đường link.
3. Chọn **Public**. GitHub Pages miễn phí chỉ dùng được với repo public.
4. Không tick thêm README/.gitignore, rồi bấm **Create repository**.

> Repo public nghĩa là ai có link repo đều xem được code và ảnh. Nếu ảnh riêng tư, nên đặt tên repo khó đoán và chỉ chọn những ảnh hai đứa thoải mái chia sẻ.

### Bước 2: Đẩy code lên

Trong thư mục dự án, chạy lần lượt (thay `<username>` bằng tên tài khoản GitHub của anh):

```bash
git init
git add .
git commit -m "Thiệp năm mới 2027 cho em yêu"
git branch -M main
git remote add origin https://github.com/<username>/happy-new-year.git
git push -u origin main
```

Nếu GitHub hỏi mật khẩu khi push, hãy dùng **Personal Access Token** thay cho mật khẩu (GitHub → Settings → Developer settings → Personal access tokens), hoặc đăng nhập bằng `gh auth login` nếu đã cài GitHub CLI.

### Bước 3: Bật GitHub Pages

1. Vào repo trên GitHub, chọn **Settings** rồi **Pages** (menu bên trái).
2. Ở mục **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`, thư mục `/ (root)`, rồi bấm **Save**.
3. Chờ khoảng 1–3 phút (theo dõi ở tab **Actions**). Link của trang sẽ là:

```
https://thungtrong.github.io/happy-new-year/
```

### Bước 4: Cập nhật sau này

Mỗi lần sửa nội dung hoặc thêm ảnh, chỉ cần:

```bash
git add .
git commit -m "Thêm ảnh"
git push
```

GitHub Pages sẽ tự cập nhật sau 1–2 phút. Nếu trình duyệt vẫn hiện bản cũ, tải lại trang bằng Ctrl+F5 (trên điện thoại thì mở tab ẩn danh).

## 4. Gửi cho em

- Gửi link trước 0h ngày 01.01.2027 để hai đứa cùng xem đồng hồ đếm ngược. Đúng 0h pháo hoa sẽ tự bung.
- Mở sau 0h thì trang hiện thẳng "Happy New Year 2027" kèm pháo hoa.
- Có thể tạo mã QR từ link (trên Chrome: nút Chia sẻ → Tạo mã QR) rồi in ra kẹp vào thiệp giấy hoặc bó hoa.
