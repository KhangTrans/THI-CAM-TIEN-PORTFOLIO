# 🔒 Hướng dẫn thiết lập Google reCAPTCHA v2

## Bước 1: Đăng ký reCAPTCHA

1. Truy cập: https://www.google.com/recaptcha/admin/create
2. Đăng nhập bằng Google Account

## Bước 2: Tạo reCAPTCHA Site

### Label (Tên):

```
Portfolio Contact Form
```

### reCAPTCHA type:

Chọn: **reCAPTCHA v2** → **"I'm not a robot" Checkbox**

### Domains:

Thêm các domain (mỗi domain 1 dòng):

```
localhost
127.0.0.1
your-portfolio-domain.vercel.app
```

_(Thay your-portfolio-domain bằng domain Vercel của bạn)_

### Owners:

Email của bạn sẽ tự động được thêm

### Accept reCAPTCHA Terms of Service:

✓ Tick checkbox

## Bước 3: Lấy Keys

Sau khi submit, bạn sẽ nhận được 2 keys:

### Site Key (Public):

```
6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI
```

_(Đây là test key, bạn sẽ có key riêng)_

### Secret Key (Private):

```
6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe
```

_(Không cần dùng vì chúng ta validate client-side)_

## Bước 4: Cập nhật Code

Mở file `/src/components/Contact.jsx` và tìm dòng:

```javascript
sitekey = "YOUR_RECAPTCHA_SITE_KEY";
```

Thay bằng Site Key của bạn:

```javascript
sitekey = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";
```

## Test Keys (Cho Development)

Google cung cấp test keys luôn pass:

**Site Key:**

```
6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI
```

**Ưu điểm:**

- Không cần đăng ký
- Dùng ngay được
- Luôn pass validation

**Nhược điểm:**

- Chỉ dùng cho test
- Production phải dùng key thật

## reCAPTCHA Settings (Tùy chỉnh)

### Theme:

- `light` - Nền trắng (default)
- `dark` - Nền đen

### Size:

- `normal` - Kích thước bình thường
- `compact` - Nhỏ hơn

### Badge Position:

- `bottomright` - Góc dưới phải (default)
- `bottomleft` - Góc dưới trái
- `inline` - Ngay trong form

## Troubleshooting

### Error: "Invalid site key"

→ Kiểm tra lại Site Key đã copy đúng chưa

### Error: "This site key is not for this domain"

→ Thêm domain vào danh sách Domains trong reCAPTCHA Admin

### reCAPTCHA không hiển thị

→ Kiểm tra internet connection
→ Kiểm tra console log có lỗi không

## Security Best Practices

✅ **Nên:**

- Dùng reCAPTCHA v2 cho user-friendly
- Thêm localhost cho development
- Thêm production domain

❌ **Không nên:**

- Share Secret Key publicly
- Dùng test key cho production
- Skip validation

---

🎉 Xong! Giờ form contact của bạn đã được bảo vệ khỏi spam bots!
