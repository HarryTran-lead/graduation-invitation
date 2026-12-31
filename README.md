# Graduation Invitation — Hồ Quỳnh Hương (HUB)

Website thiệp mời tốt nghiệp 6 trang phong cách **Minimalist Romantic Editorial** (HTML + CSS + Vanilla JS thuần, Mobile-first `max-width: 460px`), dùng đường dẫn tương đối (`./assets/...`) nên tương thích trực tiếp với cả **GitHub Pages** và **Vercel**.

## 1. Thêm nhạc nền *Hampstead* — Ariana Grande
Đặt file MP3 vào đúng đường dẫn:

```text
assets/audio/hampstead.mp3
```

Khi chưa có file `hampstead.mp3`, nút nhạc vẫn hoạt động bình thường với âm thanh piano nền dịu nhẹ (Web Audio API). Ngay khi bạn thêm file `hampstead.mp3`, web sẽ tự động phát bài hát thật khi khách chạm vào con dấu sáp mở phong bì hoặc bấm nút nhạc góc trên phải.

## 2. Chỉnh sửa thông tin sự kiện & nhận RSVP online
Mở [app.js](./app.js) và chỉnh khối `INVITATION_CONFIG` ở đầu file:
- Tên, trường, ngày giờ, địa chỉ, link Google Maps
- SĐT / Zalo, Facebook, Instagram
- `rsvpWebhookUrl`: dán URL Google Apps Script (lưu về Google Sheets) hoặc Web3Forms (gửi về email). Khi để trống `""`, RSVP vẫn được lưu vào `localStorage` của trình duyệt.

Sau khi có link deploy chính thức (ví dụ `https://ten-web.vercel.app`), bạn có thể cập nhật thẻ `<meta property="og:image">` trong `index.html` thành URL đầy đủ để Zalo/Messenger/Facebook hiện ảnh bìa đẹp nhất khi chia sẻ.

## 3. Deploy lên GitHub Pages & Vercel
```bash
# 1. Đẩy lên GitHub
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main

# 2. Bật GitHub Pages: Repo Settings -> Pages -> Deploy from branch `main` / `(root)`

# 3. Deploy trực tiếp lên tài khoản Vercel riêng (không cần nối tài khoản GitHub):
npx vercel login
npx vercel --prod
```
