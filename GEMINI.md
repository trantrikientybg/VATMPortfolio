# GEMINI.md — Editorial Anti-Slop Design System ("LEMON SUMMER")

Dự án: Digital Portfolio cá nhân cho **Vũ Anh Tuệ Mai** (MSSV: `26040742` • Ngành Ngôn ngữ Anh • ULIS – ĐHQGHN).
Phong cách mục tiêu: **Modern Editorial / Korean Lifestyle Brand** — tươi mát, sáng sạch, nhiều khoảng trắng, tinh tế như landing page thương hiệu đồ uống cao cấp.

---

## 1. LUẬT BẤT DI BẤT DỊCH (ANTI-SLOP RULES)

1. **TUYỆT ĐỐI CẤM EMOJI UNICODE:** Không dùng bất kỳ emoji nào (`🍋`, `✨`, `🧊`, `🌿`, `📌`...) trong UI, tiêu đề hay nút bấm. Mọi icon phải là **SVG nét mảnh đồng nhất (`strokeWidth={1.5}`, `strokeLinecap="round"`)** từ `lucide-react` hoặc custom botanical SVG line-art.
2. **CẤM ĐỒ HỌA HOẠT HÌNH TRẺ CON & PIXEL ART:** Không vẽ trái cây bằng hình tròn/nét viền đen dày kiểu clip-art mầm non; không dùng pixel art; không dùng nền tối/neon lấy từ repo tham khảo (`react-bits`, `magicui` chỉ được mượn logic animation và layout, TUYỆT ĐỐI không bê màu dark-mode sang).
3. **KHÓA BẢNG MÀU + CHỐNG CHÓI TƯƠNG PHẢN (WCAG AA):**
   - Nền chính: Vàng kem `#FFF8D9` chuyển sắc cực nhẹ sang trắng kem `#FFFDF4`.
   - Màu chủ đạo / Nhấn sáng: Vàng chanh pastel `#F7E96B`.
   - Thẻ nội dung: Trắng tinh khôi `#FFFFFF` (hoặc `rgba(255,255,255,0.88)` + `backdrop-filter: blur(12px)`).
   - Màu phụ trợ: Xanh lá bạc hà `#B9D9A7`, Xanh lá chanh đậm `#789B55`, Nâu nhạt `#9B7955`.
   - **Màu mực chữ bắt buộc (chống mờ trên nền sáng):** Xanh rêu than đậm `#24331B` cho tiêu đề/văn bản chính và `#4F5E45` cho văn bản phụ. Không bao giờ viết chữ màu vàng chanh lên nền trắng hoặc vàng kem.
4. **TYPOGRAPHY TẠP CHÍ CHUẨN TIẾNG VIỆT:**
   - Tiêu đề Display / Serif: `Fraunces` (soft optical serif) hoặc `Cormorant Garamond`, hỗ trợ đầy đủ dấu tiếng Việt không bị lệch độ dày nét.
   - Nội dung & UI: `Be Vietnam Pro` — khoảng cách dòng thoáng (`leading-relaxed`), giới hạn độ rộng đoạn văn (`max-w-prose`) để dễ đọc.
   - **Điểm nhấn Display Typography:** Cách điệu tối đa 1–2 ký tự trong tiêu đề trang trí lớn (ví dụ chữ **`Y`** trong cụm tiêu đề biến thành dáng ly nước chanh tối giản có lát chanh cài miệng ly và viên đá trong suốt bằng SVG tinh xảo, hoặc chữ **`O`** biến thành lát chanh botanical line-art xoay rất chậm khi cuộn).
5. **BÁM SÁT 100% BỐ CỤC CỦA KHÁCH:**
   - Website một trang, **cuộn dọc tự nhiên** (dùng `Lenis` cho độ mượt, tự động tắt hoàn toàn khi hệ thống bật `prefers-reduced-motion`).
   - **Giữ nguyên Thanh điều hướng cố định trên cùng (`position: fixed; top: 0`)**: nền trắng bán trong suốt + blur, bên trái là icon lát chanh trong vòng tròn vàng kem + `"Tuệ Mai"` màu xanh lá đậm; bên phải là 5 mục (`Mở đầu`, `Mình là ai`, `Hành trình`, `Nhìn lại`, `Liên hệ`) có highlight nền vàng chanh pastel + viền xanh lá nhạt trượt mượt bằng `Motion` (`layoutId`).
   - Không gian thoáng, phân cấp rõ ràng; mọi hiệu ứng nền (bóng nắng xuyên kẽ lá *Komorebi*, giọt nước/bọt khí cực mảnh, vệt sáng lướt thẻ) chỉ giữ ở mức độ mờ tinh tế để tôn chữ lên hàng đầu.
   - Tôn trọng tuyệt đối `@media (prefers-reduced-motion: reduce)` cho cả CSS lẫn JS animation.

---

## 2. QUY TRÌNH DÙNG MCP & AGENT SKILLS BẮT BUỘC

- **Agent Skills (`.agent/skills/`):** Luôn đọc và tuân theo `frontend-design`, `web-design-guidelines`, và `react-best-practices` trước khi thiết kế layout, bảng biểu và component React.
- **Context7 MCP:** Tra cứu API mới nhất của `tailwindcss`, `motion` (`motion/react`), `lenis`, `gsap` trước khi viết code để tránh dùng cú pháp cũ.
- **Playwright MCP (Microsoft Edge):** Sau mỗi chặng hoàn thiện giao diện, BẮT BUỘC tự mở dev server qua Playwright MCP (Edge) và thực hiện vòng kiểm định trực quan (tối thiểu 2 vòng sửa):
  1. Chụp ảnh kiểm tra ở **Desktop (`1440×900`)** và **Mobile (`390×844`)** xuyên suốt cả 5 phần.
  2. Tự kiểm tra các lỗi slop thường gặp: dấu tiếng Việt bị vỡ font, chữ khó đọc trên nền vàng/xanh, khoảng cách thẻ quá chật, hình minh họa bị méo tỷ lệ, tràn ngang (`horizontal overflow`) trên mobile.
  3. Test tương tác thật: bấm chuyển đủ **6 chặng** ở Phần 3, mở và đóng **Modal "Xem chi tiết báo cáo"**, kiểm tra Navbar tự highlight đúng mục khi cuộn.
  4. Kiểm tra Console trình duyệt đạt **0 lỗi JS / 0 lỗi 404 asset**.

---

## 3. QUẢN LÝ TÀI NGUYÊN & GIT HYGIENE

- Toàn bộ file gốc của khách nằm trong `_raw_assets/tue-mai-files/`, repo mẫu nằm trong `_raw_assets/repos/`. TUYỆT ĐỐI KHÔNG sửa hay xóa trong `_raw_assets/`.
- Trích xuất dữ liệu `.docx` bằng script Python chuẩn (`zipfile` + `xml.etree.ElementTree`), sau khi tạo xong `src/data/portfolioData.ts` phải xóa script tạm.
- Cấu hình `.gitignore` luôn loại trừ `_raw_assets/`, `.agent/`, `node_modules/`, `dist/`.
- Đặt `base: './'` (hoặc tên repo GitHub Pages) trong `vite.config.ts` và dùng đường dẫn tương đối an toàn cho mọi ảnh trong `public/images/`.