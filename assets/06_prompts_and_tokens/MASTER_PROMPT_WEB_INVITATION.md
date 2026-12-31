# MASTER PROMPT — WEB THIỆP MỜI TỐT NGHIỆP (MINIMALIST ROMANTIC EDITORIAL)

Hãy lập trình một website thiệp mời lễ tốt nghiệp trực tuyến hoàn chỉnh (1 trang cuộn dọc gồm 6 màn hình chuẩn Mobile-first, chạy mượt bằng HTML/CSS/JS thuần hoặc React + Tailwind CSS) dựa đúng 100% theo **bộ thiết kế 6 trang đã chốt** trong thư mục `02_covers_and_references/` và sử dụng trực tiếp các file ảnh/2.5D/icon đi kèm trong bộ asset này.

---

## 1. THÔNG TIN SỰ KIỆN (Tùy chỉnh nhanh trong khối CONFIG ở đầu code)
- **Tiêu đề chính:** `Graduation INVITATIONS`
- **Tên chủ nhân sự kiện:** `Hồ Quỳnh Hương`
- **Trường:** `ĐẠI HỌC NGÂN HÀNG TP.HCM (HUB)` (`HO CHI MINH UNIVERSITY OF BANKING`)
- **Ngày & Giờ:** `18 July 2026` | `09:00 AM - 11:30 AM`
- **Địa chỉ:** `56 Hoàng Diệu 2, Linh Chiểu, TP. Thủ Đức`
- **Link Google Maps:** `https://maps.google.com/?q=56+Hoang+Dieu+2+Thu+Duc+HCMC`
- **Lời ngỏ trang bìa (Mini Card):** `Thân mời bạn đến dự lễ tốt nghiệp — Hồ Quỳnh Hương`
- **Lời ngỏ thiệp chính (Trang 2):** `Thật hạnh phúc khi được mời bạn đến chung vui trong ngày lễ tốt nghiệp của mình. Sự hiện diện của bạn sẽ làm khoảnh khắc này thêm trọn vẹn.`
- **Thông tin liên hệ (Trang 4):**
  - Lời nhắn: `Liên hệ với mình khi tới nhé!`
  - SĐT / Zalo: `0909 123 456`
  - Facebook: `Hồ Quỳnh Hương`
  - Instagram: `@quynhhuong`
- **Lời kết (Trang 6):** `WITH LOVE` / `Thank you` / `THANK YOU FOR COMING`

---

## 2. PHONG CÁCH THỊ GIÁC & NGUYÊN TẮC BẮT BUỘC
- **Tinh thần thiết kế:** Tối giản, thoáng đãng, sang trọng kiểu tạp chí (Minimalist Romantic Editorial) kết hợp giấy thủ công tinh tế.
- **QUY TẮC TIẾT CHẾ HOA (Rất quan trọng):** KHÔNG rải nhiều hoa hay chèn hoa nở dày đặc. Toàn bộ 6 trang chỉ dùng hoa lily hồng nhạt làm điểm nhấn cực kỳ tiết chế:
  - Trang 1: Chỉ 1 bóng hoa lily mờ ảo tan trong sương hồng nền bìa.
  - Trang 2: Chỉ 2 bông hoa lily mini (`lily_blossom_mini_25d.png`) đặt chéo nhẹ ở viền vòng tròn ngày tháng.
  - Trang 3: Chỉ 1 bông hoa lily (`lily_blossom_single_25d.png`) đặt góc trên bên trái khung Location Guide.
  - Trang 4: Chỉ 1 bông hoa lily (`lily_blossom_single_25d.png`) đặt góc dưới bên trái khung ảnh Contact Me.
  - Trang 5 & Trang 6: **HOÀN TOÀN KHÔNG HOA**, tập trung tôn ảnh chân dung và typography tạp chí.
- **Bảng màu chuẩn (xem thêm `DESIGN_TOKENS.json`):**
  - Nền Trang 1: `#FAF1F2` (`01_backgrounds/bg_page1_cover_dreamy_blush.png`)
  - Nền Trang 2: `#F1DFDD` (`01_backgrounds/bg_page2_blush_paper.png`)
  - Nền Trang 3 & 4: `#F8F1ED` (`01_backgrounds/bg_page3_4_offwhite_paper.png`)
  - Nền Trang 5: `#FAF9F4` (`01_backgrounds/bg_page5_editorial_white.png`)
  - Xanh rêu phong bì: `#79856D` | Xanh sage khung viền sóng: `#C4CFBC` / `#B3C1A6`
  - Hồng đất tiêu đề script: `#8E5663` | Nâu ấm chữ chính: `#4A3C38`
  - Nút RSVP xanh sage: `#829172` | Vòng tròn ngày hồng phấn: `#F2D9DC`
- **Font chữ (Google Fonts hỗ trợ đầy đủ tiếng Việt):**
  - Script bay bổng (`Graduation`, `Hồ Quỳnh Hương`, `Location Guide`, `Contact me`, `Thank you`): `Style Script` hoặc `Great Vibes`
  - Serif tạp chí (`INVITATIONS`, `GRADUATION`, `PHOTO DIARY`, nội dung thư mời nghiêng): `Cormorant Garamond`
  - Thông tin nhỏ (SĐT, địa chỉ, nút bấm): `Be Vietnam Pro` cỡ nhỏ thanh mảnh.

---

## 3. CẤU TRÚC & HIỆU ỨNG CHI TIẾT 6 TRANG (Mapping đúng file trong ZIP)

Khung hiển thị **Mobile-first** căn giữa khổ dọc tối đa `460px` trên Desktop (nền ngoài màu `#EFE6E5` dịu mắt, bóng đổ mềm, phủ lớp hạt giấy `01_backgrounds/bg_paper_grain_overlay.png`).

### Trang 1: Bìa mở phong bì tương tác (`ref_page1_cover_envelope.png`)
- **Background:** `01_backgrounds/bg_page1_cover_dreamy_blush.png` kết hợp 5–7 ngôi sao `03_2.5d_elements_png_and_svg/sparkle_star_4point.svg` và đốm sáng `bokeh_glow_orb.png` nhấp nháy chậm (`starTwinkle`).
- **Tiêu đề trên cùng:** Chữ script lớn `Graduation` màu `#8E5663` hơi đè nhẹ lên dòng serif in hoa giãn chữ `INVITATIONS`.
- **Giữa màn hình (2.5D Envelope Stack):**
  - Trạng thái ban đầu (chưa mở): `envelope_sage_closed_25d.png` (hoặc ghép thân phong bì + `envelope_flap_top_25d.png`) với con dấu sáp nổi `wax_seal_champagne_lily_25d.png` ở chính giữa có hiệu ứng nhịp thở `sealPulse`.
  - Dòng hướng dẫn phía dưới: `CLICK THE SEAL TO OPEN` với hiệu ứng mờ sáng nhịp nhẹ.
  - **Tương tác khi bấm vào con dấu sáp:**
    1. Nắp phong bì mở mượt lên (`rotateX(180deg)`, `0.85s`) lộ túi trong (`envelope_sage_open_25d.png`).
    2. **Dải photobooth 2 ảnh** bên trái (khung `frame_photobooth_2slot.png` lồng `photo_02_hub_sunlit_profile.jpg` ở ô trên và `photo_08_hub_diploma_smile.jpg` ở ô dưới) trượt chéo nghiêng `-12°` lên trên.
    3. **Thiệp mini trắng viền lượn sóng** (`card_scalloped_mini_white.png`) bên phải nghiêng `+9°` ghi *"Thân mời bạn đến dự lễ tốt nghiệp — Hồ Quỳnh Hương"* trượt lên nối tiếp (`delay 0.12s`).
    4. Tự động bật nhạc nền nhẹ (nếu có file audio) và hiện mũi tên `icon_arrow_down.svg` mời cuộn xuống Trang 2.

### Trang 2: Thiệp mời chính kẹp đồng cổ (`ref_page2_main_invitation.png`)
- **Background:** `01_backgrounds/bg_page2_blush_paper.png` (hồng phấn trơn mịn, hoàn toàn không hoa nền).
- **Thẻ chính:** Tờ giấy hình chữ nhật màu kem `#F7F5F1` viền sắc nét có bóng đổ giấy 2.5D mềm.
- **Chi tiết 2.5D nổi:** Gắn `binder_clip_antique_bronze_25d.png` kẹp đúng đỉnh giữa mép trên của tờ thiệp (khi cuộn tới, thiệp trượt nhẹ lên và kẹp đồng "kẹp nhẹ" xuống `scale 1.06 → 1`).
- **Nội dung bên trong:**
  - `YOU ARE INVITED TO` (serif in hoa nhỏ giãn chữ).
  - `GRADUATION` (serif in hoa lớn) đè nhẹ lên chữ ký script `Hồ Quỳnh Hương` màu `#8E5663`.
  - Đoạn thư mời căn giữa bằng font `Cormorant Garamond` in nghiêng.
  - Vòng tròn ngày tháng `badge_date_circle_blush.png` hiển thị `18 / July / 2026` in nghiêng, chỉ điểm đúng **2 bông hoa nhỏ** `lily_blossom_mini_25d.png` ở góc trên-phải và dưới-trái viền tròn (xoay khẽ khi scroll tới).
  - Dưới cùng: Tên trường, địa chỉ, khung giờ; bấm vào ngày tháng sẽ tải file `.ics` để thêm lịch nhắc.

### Trang 3: Ảnh Hero chuyển tiếp + Hướng dẫn địa điểm (`ref_page3_hero_location.png`)
- **Nửa trên (42% chiều cao):** Ảnh chân dung tốt nghiệp tràn khung `05_graduation_photos/photo_05_corridor_diploma_wide.jpg`, góc trên bên trái đặt dòng chữ trắng mảnh `CELEBRATION OF` / `Hồ Quỳnh Hương` hiện êm kiểu tạp chí.
- **Nửa dưới (58% chiều cao):** Nền `01_backgrounds/bg_page3_4_offwhite_paper.png`.
  - Đặt khung ngang viền sóng xanh sage `frame_scalloped_sage_landscape.png` (hoặc `.svg`).
  - Góc trên bên trái khung gắn đúng **1 bông hoa lily** `lily_blossom_single_25d.png` có hiệu ứng parallax nhẹ khi cuộn.
  - Tiêu đề script `Location Guide`.
  - Chia 2 cột: Cột trái ghi thông tin địa điểm + khung giờ; Cột phải hiển thị khung bản đồ `map_preview_hub_pastel.png` với ghim đỏ nổi `map_pin_red_3d.png` có hiệu ứng nảy nhẹ (`pinBounce`). Nhấn vào bản đồ sẽ mở trực tiếp Google Maps.

### Trang 4: Thông tin liên hệ & Xác nhận tham dự (`ref_page4_contact_rsvp.png`)
- **Background:** `01_backgrounds/bg_page3_4_offwhite_paper.png`.
- **Khung chính:** Khung dọc viền lượn sóng xanh sage có viền mảnh hồng `frame_scalloped_sage_portrait.png`.
- **Bố cục 2 cột bất đối xứng:**
  - **Trái:** Ảnh `05_graduation_photos/photo_08_hub_diploma_smile.jpg` bo viền trắng mỏng, xoay nghiêng `-3°` chồm nhẹ ra mép khung trái; góc dưới-trái đè đúng **1 bông hoa lily** `lily_blossom_single_25d.png`.
  - **Phải:** Tiêu đề `Contact me`, lời nhắn nghiêng *"Liên hệ với mình khi tới nhé!"*, 3 dòng liên hệ dùng icon nét mảnh trong `04_icons_svg_and_png/svg/` (`icon_phone.svg`, `icon_user.svg`, `icon_at.svg` — bấm để gọi điện / mở link trực tiếp).
  - **Nút RSVP:** Nút bo tròn màu xanh sage `#829172`, bấm vào mở Modal Popup nền giấy kem để khách nhập tên, chọn *Sẽ tham dự / Tiếc quá không đến được*, số lượng người đi kèm và gửi lời chúc.

### Trang 5: Nhật ký ảnh phong cách tạp chí (`ref_page5_photo_diary.png`)
- **Background:** `01_backgrounds/bg_page5_editorial_white.png` — **TUYỆT ĐỐI KHÔNG HOA**, tối giản sạch sẽ chuẩn tạp chí thời trang.
- **Bố cục:**
  - Trên cùng: Ảnh ngang lớn `photo_04_seated_tulle_gown.jpg` căn giữa có lề trắng rộng.
  - Ở giữa: Tiêu đề `PHOTO DIARY` serif cỡ lớn, đè chữ script `Hồ Quỳnh Hương`, dưới là dòng nhỏ giãn chữ `HO CHI MINH UNIVERSITY OF BANKING`.
  - Nửa dưới (2 cột so le bất đối xứng):
    - Cột trái cao hơn: `photo_01_corridor_turn_smile.jpg`, ngay bên dưới là dòng chữ nhỏ `A CELEBRATION OF` / `Hồ Quỳnh Hương`.
    - Cột phải thấp hơn: `photo_07_golden_hour_full.jpg`.
  - **Tương tác:** Bấm vào bất kỳ tấm ảnh nào sẽ mở **Lightbox** phóng to toàn màn hình có thể vuốt xem thêm các ảnh còn lại trong `05_graduation_photos/` (`photo_03`, `photo_06`, `photo_09`).

### Trang 6: Màn hình Kết thúc & Lời cảm ơn (`ref_page6_thank_you.png`)
- **Ảnh tràn toàn màn hình:** `05_graduation_photos/photo_10_golden_hour_portrait.jpg` với hiệu ứng zoom cực chậm (`Ken Burns scale 1.0 → 1.05`).
- **Hiệu ứng ánh sáng:** Lớp phủ gradient ấm siêu nhẹ ở khoảng tường nắng trên đầu + vài đốm sáng `bokeh_glow_orb.png` trôi chậm lên trên.
- **Typography màu trắng kem tỏa sáng dịu:** `WITH LOVE` → `Thank you` (script lớn) → `THANK YOU FOR COMING`.
- **Nút phụ:** 1 nút tròn trong suốt nhỏ ở đáy phải chứa `icon_arrow_up.svg` để cuộn mượt về Trang 1.

---

## 4. TIỆN ÍCH BỔ SUNG & TỐI ƯU KỸ THUẬT
- Nút bật/tắt nhạc nền nổi cố định góc trên phải dùng `icon_music_on.svg` / `icon_music_off.svg`.
- Gắn sẵn thẻ Meta Open Graph (`og:image` trỏ tới `02_covers_and_references/og_share_cover_1200x630.png`) để khi gửi link thiệp qua Zalo / Messenger / Facebook hiện ảnh bìa cực đẹp.
- Tích hợp sẵn file `06_prompts_and_tokens/CSS_EFFECTS_SNIPPET.css` cho toàn bộ chuyển động mượt 60fps.
