# 🌸 Portfolio Cá Nhân - Ngô Thị Cẩm Tiên

Portfolio cá nhân được thiết kế với phong cách hiện đại, nữ tính, sử dụng ReactJS và TailwindCSS.

## ✨ Tính năng

- 🎨 **Giao diện đẹp mắt**: Thiết kế hiện đại với màu pastel (hồng, tím, lavender)
- 🌓 **Dark Mode**: Chế độ tối/sáng có thể chuyển đổi
- 📱 **Responsive 100%**: Hoạt động mượt mà trên mọi thiết bị (Desktop, Tablet, Mobile)
- ✨ **Animations**: Hiệu ứng chuyển động mượt mà (hover, fade-in, scroll animations)
- 🎯 **SEO Optimized**: Meta tags và semantic HTML
- ⚡ **Performance**: Tối ưu hiệu suất cao

## 🛠️ Công nghệ sử dụng

- **React 18** - UI Library
- **Vite** - Build tool
- **TailwindCSS** - CSS Framework
- **React Icons** - Icon library
- **Framer Motion** - Animation library (tùy chọn)

## 📂 Cấu trúc dự án

```
camtien_profolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Navigation & Dark mode toggle
│   │   ├── Hero.jsx         # Hero section
│   │   ├── About.jsx        # Về tôi
│   │   ├── Skills.jsx       # Kỹ năng
│   │   ├── Projects.jsx     # Dự án
│   │   ├── Contact.jsx      # Liên hệ
│   │   └── Footer.jsx       # Footer
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 🚀 Cài đặt và chạy

### Yêu cầu

- Node.js >= 14.0.0
- npm hoặc yarn

### Cài đặt dependencies

```bash
npm install
```

### Chạy development server

```bash
npm run dev
```

Website sẽ chạy tại: `http://localhost:5173`

### Build cho production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## 🌐 Deploy lên Vercel

### Cách 1: Deploy qua Vercel CLI

```bash
# Cài đặt Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel
```

### Cách 2: Deploy qua Vercel Dashboard

1. Đăng nhập vào [Vercel](https://vercel.com)
2. Click "New Project"
3. Import repository từ GitHub
4. Cấu hình:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click "Deploy"

## 📋 Sections trong Portfolio

### 1. **Hero Section**

- Giới thiệu ngắn gọn
- Call-to-action buttons
- Social links

### 2. **About Me**

- Thông tin cá nhân
- Trình độ học vấn
- GPA và trường học

### 3. **Skills**

- Ngôn ngữ lập trình & Framework
- Cơ sở dữ liệu
- Công cụ & Version Control
- Progress bars với animation

### 4. **Projects**

- Website Quản Lý Siêu Thị Mini
- Mô tả chi tiết dự án
- Công nghệ sử dụng
- Links đến source code và demo

### 5. **Contact**

- Form liên hệ
- Email, GitHub, LinkedIn
- Trạng thái sẵn sàng làm việc

### 6. **Footer**

- Quick links
- Social media
- Copyright

## 🎨 Tùy chỉnh

### Màu sắc

Chỉnh sửa `tailwind.config.js` để thay đổi bảng màu:

```javascript
colors: {
  primary: { /* Màu hồng */ },
  secondary: { /* Màu tím */ },
  accent: { /* Màu lavender */ },
}
```

### Thông tin cá nhân

Cập nhật thông tin trong các file component:

- `Hero.jsx` - Tên, mô tả
- `About.jsx` - Thông tin chi tiết
- `Skills.jsx` - Danh sách kỹ năng
- `Projects.jsx` - Danh sách dự án
- `Contact.jsx` - Thông tin liên hệ

## 📝 To-do List

- [ ] Thêm blog section
- [ ] Tích hợp Google Analytics
- [ ] Thêm animation nâng cao với Framer Motion
- [ ] Đa ngôn ngữ (Tiếng Việt / English)
- [ ] Certificate section
- [ ] Timeline/Experience section

## 👤 Thông tin

**Họ và tên:** Ngô Thị Cẩm Tiên  
**Trường:** Đại học Cần Thơ  
**Ngành:** Công nghệ Thông tin  
**GPA:** 3.37/4.0

## 📄 License

MIT License - Tự do sử dụng và chỉnh sửa cho mục đích cá nhân.

---

Made with 💖 and ReactJS
