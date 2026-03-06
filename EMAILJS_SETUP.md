# 📧 Hướng dẫn thiết lập EmailJS cho Contact Form

## Bước 1: Đăng ký tài khoản EmailJS

1. Truy cập: https://www.emailjs.com/
2. Click **Sign Up** và đăng ký (miễn phí 200 email/tháng)
3. Xác nhận email

## Bước 2: Tạo Email Service

1. Vào **Email Services** trong dashboard
2. Click **Add New Service**
3. Chọn **Gmail** (hoặc email provider bạn muốn)
4. Click **Connect Account** và đăng nhập Gmail của bạn
5. Copy **Service ID** (ví dụ: `service_3y7gyr7`)

## Bước 3: Tạo Email Template

1. Vào **Email Templates** trong dashboard
2. Click **Create New Template**
3. Thiết lập template như sau:

### **Settings:**

- **Template Name:** Contact Us
- **To Email:** `thicamtien2003@gmail.com`
- **From Name:** `{{from_name}}`
- **Reply To:** `{{from_email}}`

### **Subject:**

```
📩 Tin nhắn mới từ Portfolio - {{from_name}}
```

### **Content (Tab Desktop):**

```
Xin chào Cẩm Tiên,

Bạn nhận được tin nhắn mới từ website Portfolio!

---
👤 Người gửi: {{from_name}}
📧 Email: {{from_email}}

💬 Nội dung:
{{message}}

---
Portfolio Website | Ngô Thị Cẩm Tiên
```

4. Click **Save** và copy **Template ID** (ví dụ: `template_abc123`)

## Bước 4: Lấy Public Key

1. Vào **Account** → **General**
2. Tìm phần **API Keys**
3. Copy **Public Key** (ví dụ: `YOUR_PUBLIC_KEY_HERE`)

## Bước 5: Cập nhật code

Mở file `/src/components/Contact.jsx` và thay thế 3 giá trị:

```javascript
const result = await emailjs.send(
  "service_3y7gyr7", // ✅ Bạn đã có - Service ID
  "template_xxxxxxx", // ❌ THAY BẰNG Template ID của bạn
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
    to_email: "thicamtien2003@gmail.com",
  },
  "YOUR_PUBLIC_KEY" // ❌ THAY BẰNG Public Key của bạn
);
```

**Ví dụ sau khi thay:**

```javascript
const result = await emailjs.send(
  "service_3y7gyr7",
  "template_abc123",
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
    to_email: "thicamtien2003@gmail.com",
  },
  "xJ8Dk3LpQ9aBcDeFg"
);
```

## Bước 6: Test

1. Lưu file
2. Vite sẽ tự động reload
3. Vào phần **Contact** trên website
4. Điền form và nhấn **Gửi tin nhắn**
5. Kiểm tra email `thicamtien2003@gmail.com`

## Template Variables

Các biến bạn có thể dùng trong email template:

- `{{from_name}}` - Tên người gửi
- `{{from_email}}` - Email người gửi
- `{{message}}` - Nội dung tin nhắn
- `{{to_email}}` - Email người nhận (của bạn)

## Tùy chỉnh Template (Nâng cao)

### Template HTML đẹp hơn:

```html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: Arial, sans-serif;
      }
      .container {
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
      }
      .header {
        background: linear-gradient(135deg, #f472b6, #c084fc);
        padding: 20px;
        color: white;
        border-radius: 10px 10px 0 0;
      }
      .content {
        background: #f9fafb;
        padding: 20px;
        border-radius: 0 0 10px 10px;
      }
      .field {
        margin: 15px 0;
      }
      .label {
        font-weight: bold;
        color: #ec4899;
      }
      .value {
        margin-top: 5px;
        padding: 10px;
        background: white;
        border-left: 3px solid #ec4899;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h2>📩 Tin nhắn mới từ Portfolio</h2>
      </div>
      <div class="content">
        <div class="field">
          <div class="label">👤 Người gửi:</div>
          <div class="value">{{from_name}}</div>
        </div>
        <div class="field">
          <div class="label">📧 Email:</div>
          <div class="value">{{from_email}}</div>
        </div>
        <div class="field">
          <div class="label">💬 Nội dung:</div>
          <div class="value">{{message}}</div>
        </div>
        <hr
          style="margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;"
        />
        <p style="color: #6b7280; font-size: 12px;">
          Tin nhắn này được gửi từ form liên hệ trên website portfolio của bạn.
        </p>
      </div>
    </div>
  </body>
</html>
```

## Auto-Reply (Tùy chọn)

Tạo template thứ 2 để tự động reply người gửi:

**Subject:** `Cảm ơn bạn đã liên hệ! - Ngô Thị Cẩm Tiên`

**Body:**

```
Xin chào {{from_name}},

Cảm ơn bạn đã liên hệ với tôi qua website portfolio!

Tôi đã nhận được tin nhắn của bạn và sẽ phản hồi trong thời gian sớm nhất.

Nội dung bạn đã gửi:
{{message}}

---
Trân trọng,
Ngô Thị Cẩm Tiên
Web Developer
📧 thicamtien2003@gmail.com
🔗 https://github.com/sCamTiens
```

Sau đó trong code, gửi thêm 1 email nữa:

```javascript
// Email cho bạn
await emailjs.send('service_3y7gyr7', 'template_main', {...});

// Auto-reply cho người gửi
await emailjs.send('service_3y7gyr7', 'template_autoreply', {...});
```

## Troubleshooting

### Lỗi: "User ID is not valid"

- Kiểm tra lại Public Key

### Lỗi: "Service ID is not valid"

- Kiểm tra Service ID trong dashboard

### Lỗi: "Template ID is not valid"

- Kiểm tra Template ID trong dashboard

### Không nhận được email

1. Kiểm tra spam folder
2. Xác nhận email trong EmailJS settings
3. Kiểm tra console.log để xem có lỗi không

## Giới hạn Free Plan

- 200 emails/tháng
- 2 email templates
- 1 email service

Nếu cần nhiều hơn, upgrade lên paid plan ($15/tháng cho 10,000 emails)

---

🎉 Xong! Giờ form contact của bạn đã có thể gửi email thật sự!
