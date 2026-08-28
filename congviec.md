# 🎀 Birthday Landing Page — Project Spec

## 1. Mục tiêu
Xây dựng một landing page bằng **Next.js** để chúc mừng sinh nhật một người bạn (nữ). Trang web cần **ấn tượng, animation mượt mà, đẹp mắt**, tông màu chủ đạo là **hồng**. Không cần âm thanh.

Trải nghiệm chính: người xem mở trang → thấy hiệu ứng chúc mừng sinh nhật đẹp mắt → bấm vào hộp quà → hiện ra lời chúc.

---

## 2. Tech Stack
- **Next.js** (App Router, TypeScript nếu có thể)
- **Tailwind CSS** — styling
- **Framer Motion** — animation chính (fade, stagger chữ, hover, gesture bấm hộp quà)
- **GSAP + ScrollTrigger** — hiệu ứng theo cuộn chuột, timeline mở quà đồng bộ
- **@tsparticles/react** — particle nền (hoa/tim/lấp lánh bay, confetti nổ khi mở quà)
- **lottie-react** — 1-2 animation vector nhỏ (bánh kem, pháo hoa) cho sinh động
- Không dùng âm thanh / audio

---

## 3. Bảng màu (Pink theme)
| Tên | Mã màu | Vai trò |
|---|---|---|
| Hồng pastel | `#FFD6E8` | Nền chính |
| Hồng đậm | `#FF6FA5` | Màu nhấn, nút, tiêu đề |
| Trắng kem | `#FFF5F8` | Nền phụ, card |
| Gold | `#F7C948` | Nhấn chữ, viền, chi tiết sang trọng |

## 4. Font chữ
- Chữ thường / UI: **Poppins** hoặc **Quicksand** (Google Fonts)
- Lời chúc (viết tay): **Dancing Script** hoặc **Great Vibes** (Google Fonts)

---

## 5. Cấu trúc & Flow trải nghiệm

### 5.1. Màn hình chờ (Intro Overlay)
- Overlay che toàn màn hình khi mới load, hiển thị nút/chữ dạng **"Chạm để mở quà 🎁"**.
- Khi bấm vào: overlay biến mất bằng hiệu ứng "xé màn" (fade + scale hoặc slide 2 nửa màn hình tách ra), để lộ trang chính bên dưới.

### 5.2. Hero Section
- Hiển thị tên người bạn + dòng chữ **"Happy Birthday"**.
- Chữ xuất hiện theo kiểu bay vào từng ký tự (Framer Motion `staggerChildren`) hoặc hiệu ứng typewriter.
- **Background**: 5 ảnh của người bạn (dùng ảnh placeholder tạm, sẽ thay ảnh thật sau).
  - Hiệu ứng floating: ảnh trôi nổi nhẹ nhàng lên xuống (loop `y: [0, -20, 0]`).
  - Đặt lệch layer (z-index khác nhau), độ mờ/blur khác nhau để tạo chiều sâu (parallax).
  - Ảnh có thể xoay nhẹ (rotate vài độ) để tự nhiên, không cứng nhắc.
- **Particle nền**: cánh hoa hoặc trái tim bay lên liên tục nhẹ nhàng, màu hồng - trắng - gold (dùng `@tsparticles/react`).

### 5.3. Section ảnh kỷ niệm
- Hiển thị lại 5 ảnh (hoặc thêm ảnh khác) dưới dạng **thẻ polaroid** hơi nghiêng ngẫu nhiên.
- Dùng GSAP ScrollTrigger: ảnh bay vào khi cuộn tới vị trí đó.
- Hover vào ảnh: ảnh thẳng lại (bỏ góc nghiêng) + phóng to nhẹ (scale).

### 5.4. Hộp quà (điểm nhấn chính)
- Hộp quà hiển thị ở giữa màn hình, có hiệu ứng "rung nhẹ" (wiggle animation) liên tục để gợi ý người xem bấm vào.
- Có thể làm hộp quà bằng CSS 3D transform đơn giản (không cần Three.js/3D model thật).
- Khi bấm vào hộp quà:
  1. Nắp hộp bật mở (animation xoay/bay nắp ra).
  2. Confetti nổ tung toàn màn hình (dùng `@tsparticles/react` cấu hình dạng burst, hoặc `canvas-confetti`).
  3. Lời chúc xuất hiện theo kiểu **thư viết tay**, dùng font `Dancing Script`/`Great Vibes`, hiện dần từng dòng (fade + slide up từng dòng, so le thời gian).
- Nội dung lời chúc: để dạng **biến/placeholder text** trong code (ví dụ biến `birthdayMessage` trong 1 file config), vì lời chúc thật sẽ được nhập sau khi web hoàn thành.

### 5.5. Kết (Outro)
- Một câu kết nhẹ nhàng bên dưới lời chúc.
- Nút **"🎂 Chúc lại lần nữa"** để replay lại hiệu ứng confetti (không cần load lại trang).

---

## 6. Yêu cầu kỹ thuật khác
- Responsive: chạy tốt trên điện thoại (ảnh, particle, animation không được giật/lag trên mobile).
- Ảnh: dùng ảnh placeholder tạm thời (đặt trong thư mục `/public/images/`, đặt tên rõ ràng như `photo-1.jpg` → `photo-5.jpg` để dễ thay sau).
- Lời chúc: tách riêng thành 1 biến/config dễ chỉnh sửa (không hardcode rải rác trong nhiều component).
- Không tích hợp âm thanh/nhạc nền.
- Code sạch, chia component rõ ràng (ví dụ: `IntroOverlay`, `Hero`, `Gallery`, `GiftBox`, `WishMessage`, `Outro`).

---

## 7. Việc cần làm sau khi code xong (không thuộc phạm vi AI code)
- Thay ảnh placeholder bằng ảnh thật của người bạn (5 ảnh).
- Nhập nội dung lời chúc thật vào biến/config đã tạo sẵn.