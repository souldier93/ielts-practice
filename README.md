# IELTS Practice — Website Luyện Thi IELTS Academic 4 Kỹ Năng

**IELTS Practice** là ứng dụng web luyện thi **IELTS Academic** toàn diện cho 4 kỹ năng **Listening, Speaking, Reading và Writing**, thiết kế theo hướng **mobile-first**, đồng bộ bản nháp, lịch sử làm bài và bản ghi âm theo tài khoản giúp người học bắt đầu trên điện thoại và tiếp tục liền mạch trên máy tính.

---

## 1. Tính năng nổi bật

### Luồng học tập & Tài khoản
- **Học thử ngay không cần đăng nhập**: Người mới vào trang chủ có thể mở ngay các bài mẫu miễn phí của cả 4 kỹ năng.
- **Tài khoản đầy đủ (Supabase Auth)**: Đăng ký bằng email/mật khẩu, đăng nhập, đăng xuất và khôi phục mật khẩu qua email (`/auth/forgot-password` → `/auth/reset-password`).
- **Trang Tổng quan (`/dashboard`)**: Ưu tiên thẻ **“Tiếp tục học”** (mở lại ngay bài đang làm dở gần nhất), theo sau là 4 thẻ kỹ năng ghi rõ tên, số lượng bài và tiến độ hoàn thành.
- **Bảo mật dữ liệu đa lớp (Row Level Security - RLS)**: Áp dụng RLS trực tiếp trên PostgreSQL (`profiles`, `attempts`, `speaking_recordings`) và Supabase Storage (`speaking-recordings`). Mỗi học viên chỉ đọc/ghi được lịch sử, bản nháp và tệp ghi âm của chính mình.

### Chi tiết 4 kỹ năng IELTS Academic
1. **Listening (Nghe hiểu)**
   - Trình phát audio tiếng Anh thực tế khớp 100% với transcript, có thanh tua thời gian, nút tua nhanh `-10s / +10s` và chỉnh tốc độ phát (`0.75x`, `1x`, `1.25x`, `1.5x`).
   - Hỗ trợ câu hỏi trắc nghiệm (Multiple Choice) và điền từ/số (Fill in the Blank) với bộ chuẩn hóa khoảng trắng, chữ hoa/thường và danh sách đáp án tương đương (`18` / `eighteen`, `9:30` / `9.30 am` / `nine thirty`...).
   - Sau khi nộp: Hiển thị số câu đúng, câu trả lời của học viên, đáp án chuẩn, lời giải và **Transcript tương tác** (bấm mốc thời gian để nghe lại đúng câu thoại).
2. **Speaking (Nói 3 phần)**
   - Tổ chức chuẩn **Part 1**, **Part 2 (Cue Card)** và **Part 3** kèm bộ đếm thời gian chuẩn bị (`prep`) và thời gian nói (`speak`) riêng cho từng phần.
   - Hỗ trợ thu âm bằng micro (`MediaRecorder`), dừng, nghe lại, hủy/thu lại trước khi lưu lên kho lưu trữ riêng tư Supabase Storage.
   - **Hỗ trợ luyện không cần micro**: Nếu người dùng từ chối quyền micro hoặc thiết bị không có micro, giao diện vẫn cho phép luyện trọn vẹn với đề bài, Cue Card và bộ đếm giờ.
   - Sau bài tập: Nghe lại các phần đã thu và tự rà soát theo 4 tiêu chí IELTS Speaking chính thức.
3. **Reading (Đọc học thuật)**
   - Hỗ trợ các dạng câu hỏi **Multiple Choice**, **True / False / Not Given** và **Điền từ (Sentence Completion)**.
   - Cho phép **đánh dấu câu cần xem lại** và hiển thị trực quan số câu chưa trả lời.
   - Giao diện thích ứng: **2 cột song song** trên máy tính; **2 tab “Bài đọc” và “Câu hỏi”** trên điện thoại giữ nguyên vị trí cuộn và đáp án khi chuyển tab.
   - Sau khi nộp: Hiển thị đáp án, lời giải ngắn và **đoạn văn làm căn cứ** (kèm nút nhảy tới và tô sáng đoạn tương ứng trong bài đọc).
4. **Writing (Viết học thuật)**
   - **Task 1**: Hiển thị trực quan **biểu đồ cột (SVG) và bảng thống kê số liệu thực tế** (tối thiểu 150 từ, gợi ý 20 phút).
   - **Task 2**: Đề nghị luận học thuật (tối thiểu 250 từ, gợi ý 40 phút).
   - Khung soạn thảo tích hợp bộ đếm từ theo thời gian thực, đồng hồ bấm giờ và **tự động lưu nháp** với trạng thái rõ ràng (`Đang lưu...`, `Đã lưu`, `Lưu thất bại`). Trên điện thoại có nút đóng/mở lại đề bài ngay trong lúc viết mà không che ô nhập hay nút nộp bài.
   - Sau khi nộp: Đối chiếu bài viết của học viên với **bài mẫu Band 8.0** và bảng tiêu chí tự đánh giá.
5. **Từ vựng IELTS kiểu Quizlet (`/vocab`)**
   - **Thẻ ghi nhớ (Flashcards)**: Lật thẻ (`Phím cách` / nhấp thẻ), `Hiển thị gợi ý`, đọc phát âm tiếng Anh, gắn sao từ khó (`⭐`), bật/tắt `Theo dõi tiến độ` (`Đang học` / `Đã biết`), hoàn tác (`↩`) và trộn thẻ (`🔀`).
   - **Chế độ Học (Learn)**: Học chia vòng kèm thanh tiến độ nhiều chặng, hỗ trợ **Trắc nghiệm**, **Tự luận** (nhận diện đồng nghĩa phân tách bởi `;` hoặc `,`, cho phép ghi đè) và **Thẻ ghi nhớ**, chọn hướng trả lời Tiếng Anh / Tiếng Việt, hộp thoại **Tùy chọn** (`Trộn thẻ`, `Học thuật ngữ có gắn sao`, `Hiệu ứng âm thanh`, `Khởi động lại Học`) và màn hình tổng kết vòng học.
   - **Nhập từ file & Quản lý bộ từ**: Tải lên file `.csv`, `.tsv`, `.txt` hoặc dán hàng loạt (tự nhận diện Tab / `,` / `;` / `-` kèm bảng xem trước), xuất CSV và đồng bộ tiến độ riêng từng tài khoản bằng RLS.
6. **Thi thử Full Test & Giải đề chi tiết (`/mock-tests`)**
   - **Phòng thi tính giờ liên tục** (`Listening 30p → Reading 60p → Writing 60p`) với 40 câu Listening (4 file audio Part 1–4 thực tế), 40 câu Reading (3 Passages đầy đủ dạng câu hỏi) và 2 Task Writing, tự động lưu nháp & quy đổi Band IELTS Academic.
   - **Trang Giải đề chi tiết**: Bảng điểm Overall Band (kèm tự chấm Band Writing Task 1/2), lọc câu sai/bỏ trống, giải thích từng câu, bảng Paraphrase, cảnh báo Bẫy thường gặp, mẹo làm dạng bài, tô sáng trực tiếp vị trí căn cứ trong bài đọc / transcript (bấm nghe đúng mốc giây) và lưu nhanh từ vựng hay sang mục Từ vựng.

---

## 2. Công nghệ sử dụng

- **Frontend & Backend**: Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Cơ sở dữ liệu, Xác thực & Lưu trữ**: Supabase (`@supabase/supabase-js`, `@supabase/ssr` — PostgreSQL 17, GoTrue Auth, Supabase Storage)
- **Kiểm thử**: Vitest (Unit test chấm điểm & Integration test kiểm chứng RLS đa tài khoản)

---

## 3. Hướng dẫn cài đặt và chạy dự án

### Yêu cầu hệ thống
- **Node.js** >= 20 (khuyến nghị Node.js 22/24) và `npm`
- Một dự án **Supabase Cloud** hoặc **Docker Desktop** (nếu chạy Supabase cục bộ bằng Supabase CLI)

### Bước 1: Cài đặt gói phụ thuộc

```bash
npm install
```

### Bước 2: Khởi tạo cơ sở dữ liệu Supabase (Chọn 1 trong 2 cách)

#### Cách A — Chạy Supabase cục bộ bằng Docker (Nhanh để thử nghiệm đầy đủ)
1. Đảm bảo Docker Desktop đang chạy.
2. Khởi động Supabase cục bộ (tự động chạy cả migration và nạp dữ liệu mẫu `supabase/seed.sql`):
   ```bash
   npx supabase start
   ```
   *(Nếu muốn làm mới lại toàn bộ DB và dữ liệu mẫu bất kỳ lúc nào, chạy `npx supabase db reset`).*
3. Xem thông tin `API URL` và `anon key` vừa khởi tạo:
   ```bash
   npx supabase status
   ```
   *(Mặc định trong `supabase/config.jsonc`: API chạy ở `http://127.0.0.1:55321`, Supabase Studio ở `http://127.0.0.1:55323` và hộp thư test khôi phục mật khẩu Mailpit ở `http://127.0.0.1:55324`).*

#### Cách B — Dùng Supabase Cloud
1. Tạo project mới trên [https://supabase.com/dashboard](https://supabase.com/dashboard).
2. Mở **SQL Editor**, sao chép và chạy lần lượt các tệp:
   - Bước 2.1: `supabase/migrations/20261127000000_initial_schema.sql` (4 kỹ năng IELTS, Storage & RLS)
   - Bước 2.2: `supabase/migrations/20261127010000_vocabulary_module.sql` (Kho từ vựng, Thẻ ghi nhớ, gắn sao & RLS)
   - Bước 2.3: `supabase/migrations/20261127020000_mock_tests.sql` (Lưu tiến độ & điểm Band Full Mock Test + RLS)
   - Bước 2.4: `supabase/seed.sql` (Nạp 8 bài luyện mẫu 4 kỹ năng + 2 bộ từ IELTS Academic mẫu)
3. Trong mục **Authentication → URL Configuration**:
   - Đặt **Site URL**: `http://localhost:3000` (hoặc domain triển khai thật)
   - Thêm vào **Redirect URLs**: `http://localhost:3000/auth/callback`
4. Lấy `Project URL` và `anon / publishable key` tại **Project Settings → API**.

### Bước 3: Cấu hình biến môi trường

Sao chép tệp `.env.example` sang `.env.local` và điền thông tin kết nối Supabase của bạn:

```bash
cp .env.example .env.local
```

Nội dung `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:55321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-or-publishable-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

*(Lưu ý: `.env.local` đã được loại trừ trong `.gitignore` để không đưa khóa bí mật lên Git).*

### Bước 4: Khởi động ứng dụng

Chạy môi trường phát triển:

```bash
npm run dev
```

Mở trình duyệt tại [http://localhost:3000](http://localhost:3000).

Để kiểm tra bản build production:

```bash
npm run build
npm start
```

---

## 4. Các lệnh kiểm tra chất lượng mã nguồn

```bash
# Chạy unit test & integration test (RLS isolation khi Supabase local đang bật)
npm test

# Kiểm tra kiểu TypeScript
npm run typecheck

# Kiểm tra ESLint
npm run lint

# Build production
npm run build
```

---

## 5. Cấu trúc thư mục chính

```text
├── public/
│   └── audio/                     # Tệp audio bài nghe tiếng Anh mẫu (.wav) khớp transcript
├── supabase/
│   ├── config.jsonc               # Cấu hình Supabase CLI cục bộ
│   ├── migrations/
│   │   └── 20261127000000_initial_schema.sql  # Schema PostgreSQL, Storage bucket & RLS
│   └── seed.sql                   # Dữ liệu mẫu 8 bài luyện IELTS Academic (4 kỹ năng)
├── src/
│   ├── app/
│   │   ├── api/attempts/          # Route Handlers lưu nháp, nộp bài, tải bản thu âm
│   │   ├── attempts/[id]/         # Màn hình xem lại kết quả chi tiết
│   │   ├── auth/                  # Đăng nhập, Đăng ký, Quên/Đặt lại mật khẩu, Callback
│   │   ├── dashboard/             # Trang Tổng quan ("Tiếp tục học" + 4 thẻ kỹ năng)
│   │   ├── history/               # Lịch sử luyện tập cá nhân
│   │   ├── practice/[skill]/[slug]/ # Màn hình làm bài theo từng kỹ năng
│   │   └── skills/[skill]/        # Danh sách bài theo từng kỹ năng
│   ├── components/
│   │   ├── practice/              # Workspace chuyên biệt cho Listening, Reading, Speaking, Writing
│   │   ├── AppHeader.tsx          # Thanh điều hướng thích ứng Mobile/Desktop
│   │   ├── AudioPlayer.tsx        # Trình phát audio có tua & chỉnh tốc độ
│   │   ├── SaveStatusBadge.tsx    # Hiển thị trạng thái Đang lưu / Đã lưu / Lưu thất bại
│   │   ├── SelfRubricPanel.tsx    # Bảng tiêu chí tự đánh giá Speaking & Writing
│   │   └── WritingChart.tsx       # Biểu đồ cột SVG & bảng số liệu thực cho Task 1
│   ├── hooks/
│   │   └── useDraftAutoSave.ts    # Hook tự động lưu nháp chống ghi đè kết quả cũ
│   └── lib/
│       ├── supabase/              # Khởi tạo Supabase Browser & Server Client (@supabase/ssr)
│       ├── data.ts                # Truy vấn dữ liệu phía Server
│       ├── grading.ts             # Thuật toán chuẩn hóa & chấm điểm điền từ / trắc nghiệm
│       ├── sample-exercises.ts    # Bộ đề mẫu tự biên soạn cho 4 kỹ năng
│       └── types.ts               # Định nghĩa kiểu TypeScript toàn dự án
└── .env.example                   # Mẫu biến môi trường không chứa khóa bí mật
```
