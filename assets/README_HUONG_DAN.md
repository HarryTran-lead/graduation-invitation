# Bộ Asset & Prompt Web Thiệp Mời Tốt Nghiệp (Graduation Invitation Kit)

Chào bạn! Đây là trọn bộ tài nguyên đã được đóng gói gọn gàng theo đúng mẫu 6 trang tối giản (Minimalist Romantic Editorial) bạn đã chốt.

## Cấu trúc thư mục trong file ZIP

1. **`01_backgrounds/`** — 4 ảnh nền độ phân giải Full HD dọc (1080×1920, không chữ) + 1 lớp hạt giấy trong suốt (`bg_paper_grain_overlay.png`).
2. **`02_covers_and_references/`** — 6 ảnh mẫu chuẩn từng trang đã chốt để đối chiếu layout + 1 ảnh bìa chia sẻ link `og_share_cover_1200x630.png` (chuẩn tỷ lệ khi gửi link qua Zalo/Facebook/Messenger).
3. **`03_2.5d_elements_png_and_svg/`** — Toàn bộ vật thể nổi 2.5D tách nền trong suốt (PNG alpha thật + file vector SVG sắc nét):
   - Kẹp giấy đồng cổ (`binder_clip_antique_bronze_25d.png`)
   - Con dấu sáp vàng champagne hoa lily (`wax_seal_champagne_lily_25d.png`)
   - Phong bì xanh rêu đóng nắp, mở nắp & nắp rời để chạy animation 3D (`envelope_sage_closed_25d.png`, `envelope_sage_open_25d.png`, `envelope_flap_top_25d.png`)
   - Hoa lily đơn & hoa mini (`lily_blossom_single_25d.png`, `lily_blossom_mini_25d.png`)
   - Ghim bản đồ 3D đỏ + bản đồ pastel (`map_pin_red_3d.png/.svg`, `map_preview_hub_pastel.png`)
   - Khung giấy viền lượn sóng xanh sage ngang & dọc, thiệp mini trắng, vòng tròn ngày, khung Polaroid & photobooth 2 lỗ trong suốt, sao lấp lánh & đốm sáng bokeh.
4. **`04_icons_svg_and_png/`** — 15 icon nét mảnh đồng bộ màu nâu ấm `#5A4640` (có đủ cả bản `svg/` cho web và `png_256/` trong suốt).
5. **`05_graduation_photos/`** — 10 ảnh tốt nghiệp của bạn đã tối ưu dung lượng và đặt tên gọn gàng để code gọi trực tiếp.
6. **`06_prompts_and_tokens/`** —
   - `MASTER_PROMPT_WEB_INVITATION.md`: Prompt chi tiết đầy đủ nhất để dán vào Gemini / Cursor / Lovable / Bolt / v0.
   - `DESIGN_TOKENS.json`: Bảng mã màu HEX, font Google Fonts, bóng đổ và thông số tốc độ hiệu ứng.
   - `CSS_EFFECTS_SNIPPET.css`: Đoạn CSS hiệu ứng viết sẵn (mở phong bì 3D, pulse dấu sáp, bounce ghim bản đồ, sao lấp lánh, scroll reveal).

## Cách sử dụng nhanh
- **Cách 1 (Dùng Cursor / Windsurf / Antigravity / VS Code):** Giải nén file ZIP vào thư mục dự án, copy toàn bộ nội dung trong `06_prompts_and_tokens/MASTER_PROMPT_WEB_INVITATION.md` gửi cho AI kèm lệnh *"Hãy tạo file `index.html` hoàn chỉnh sử dụng đúng các file ảnh trong thư mục hiện tại"*.
- **Cách 2 (Dùng Lovable / Bolt / v0):** Dán nội dung `MASTER_PROMPT_WEB_INVITATION.md`, sau đó upload các thư mục ảnh vào `public/assets/`.
