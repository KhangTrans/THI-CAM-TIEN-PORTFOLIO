# Hướng dẫn Deploy Portfolio lên Vercel

## Bước 1: Chuẩn bị

Đảm bảo project đã được đẩy lên GitHub repository:

```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Bước 2: Deploy lên Vercel

### Cách 1: Sử dụng Vercel Dashboard (Đơn giản nhất)

1. Truy cập [https://vercel.com](https://vercel.com)
2. Đăng nhập bằng tài khoản GitHub
3. Click nút **"Add New Project"** hoặc **"Import Project"**
4. Chọn repository GitHub chứa portfolio của bạn
5. Vercel sẽ tự động phát hiện Vite framework
6. Kiểm tra các cấu hình sau:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
7. Click **"Deploy"**
8. Đợi vài phút để Vercel build và deploy
9. Bạn sẽ nhận được link website của mình (ví dụ: `https://your-portfolio.vercel.app`)

### Cách 2: Sử dụng Vercel CLI

```bash
# Cài đặt Vercel CLI globally
npm i -g vercel

# Đăng nhập vào Vercel
vercel login

# Deploy từ thư mục project
vercel

# Hoặc deploy trực tiếp production
vercel --prod
```

## Bước 3: Cấu hình Domain (Tùy chọn)

Nếu bạn có domain riêng:

1. Vào project settings trên Vercel Dashboard
2. Chọn tab **"Domains"**
3. Thêm custom domain của bạn
4. Cập nhật DNS records theo hướng dẫn của Vercel

## Bước 4: Cập nhật thông tin cá nhân

Trước khi deploy, nhớ cập nhật các thông tin sau:

### 1. Thông tin liên hệ trong `Contact.jsx`:

```javascript
{
  icon: <FiMail className="w-6 h-6" />,
  label: 'Email',
  value: 'your-real-email@example.com', // ← Thay đổi
  href: 'mailto:your-real-email@example.com', // ← Thay đổi
}
```

### 2. GitHub profile trong `Hero.jsx` và `Footer.jsx`:

```javascript
<a href="https://github.com/YOUR_USERNAME" // ← Thay đổi
```

### 3. LinkedIn profile trong `Contact.jsx`:

```javascript
{
  icon: <FiLinkedin className="w-6 h-6" />,
  label: 'LinkedIn',
  value: 'linkedin.com/in/YOUR_PROFILE', // ← Thay đổi
  href: 'https://linkedin.com/in/YOUR_PROFILE', // ← Thay đổi
}
```

### 4. Links dự án trong `Projects.jsx`:

```javascript
github: 'https://github.com/YOUR_USERNAME/project-repo', // ← Thay đổi
demo: 'https://your-project-demo.com', // ← Thay đổi
```

## Bước 5: Tối ưu hóa trước khi deploy

### Build local để kiểm tra lỗi:

```bash
npm run build
npm run preview
```

### Kiểm tra các file cần thiết:

- ✅ `index.html` - Có meta tags SEO
- ✅ `README.md` - Hướng dẫn đầy đủ
- ✅ `.gitignore` - Loại trừ `node_modules`, `dist`
- ✅ `package.json` - Có đầy đủ dependencies

## Bước 6: Cập nhật sau khi deploy

Mỗi khi bạn có thay đổi:

```bash
git add .
git commit -m "Update: mô tả thay đổi"
git push
```

Vercel sẽ tự động rebuild và deploy lại!

## Lưu ý quan trọng ⚠️

1. **Environment Variables**: Nếu cần sử dụng API keys, hãy thêm chúng vào Environment Variables trong Vercel Dashboard, KHÔNG commit vào code
2. **Performance**: Website đã được tối ưu với TailwindCSS và Vite
3. **Analytics**: Vercel cung cấp analytics miễn phí, bạn có thể bật trong project settings
4. **SSL**: Vercel tự động cung cấp SSL certificate cho website của bạn

## Kết quả mong đợi

Sau khi deploy thành công, bạn sẽ có:

- ✅ Website portfolio chuyên nghiệp
- ✅ HTTPS tự động
- ✅ Custom domain (nếu có)
- ✅ Auto-deployment khi push code mới
- ✅ Free hosting không giới hạn
- ✅ CDN toàn cầu để load nhanh

## Troubleshooting

### Lỗi build:

```
npm run build
```

Kiểm tra console log để tìm lỗi

### Lỗi import:

Đảm bảo tất cả dependencies đã được cài đặt trong `package.json`

### Website không hiển thị đúng:

Kiểm tra base path trong `vite.config.js` nếu deploy trên subdirectory

---

**Chúc bạn deploy thành công! 🚀**

Nếu cần hỗ trợ, tham khảo:

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
