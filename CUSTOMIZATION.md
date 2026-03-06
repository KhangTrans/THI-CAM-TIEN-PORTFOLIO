# 🎨 Hướng dẫn Tùy chỉnh Portfolio

## 1. Thay đổi Màu sắc

### Palette màu hiện tại

Portfolio sử dụng 3 màu chính với phong cách pastel nữ tính:

- **Primary**: Pink/Rose (Hồng)
- **Secondary**: Purple (Tím)
- **Accent**: Lavender/Fuchsia (Tím lavender)

### Cách thay đổi màu

Mở file `tailwind.config.js` và chỉnh sửa:

```javascript
colors: {
  primary: {
    50: '#fdf2f8',   // Màu nhạt nhất
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',  // ← Màu chính được sử dụng nhiều nhất
    500: '#ec4899',
    600: '#db2777',
    700: '#be185d',
    800: '#9d174d',
    900: '#831843',  // Màu đậm nhất
  },
  // Tương tự cho secondary và accent
}
```

### Gợi ý palette khác:

**Blue/Cyan (Xanh dương)**:

```javascript
primary: {
  400: '#38bdf8', // Sky blue
  500: '#0ea5e9',
  600: '#0284c7',
}
```

**Green/Emerald (Xanh lá)**:

```javascript
primary: {
  400: '#34d399', // Emerald
  500: '#10b981',
  600: '#059669',
}
```

**Peach/Orange (Cam đào)**:

```javascript
primary: {
  400: '#fb923c', // Orange
  500: '#f97316',
  600: '#ea580c',
}
```

## 2. Thay đổi Font chữ

### Font hiện tại

- **Display**: Outfit (Tiêu đề lớn)
- **Sans**: Inter (Nội dung)

### Cách thay đổi font

1. Chọn font từ [Google Fonts](https://fonts.google.com)
2. Mở `src/index.css` và cập nhật import:

```css
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700;800&display=swap");
```

3. Cập nhật `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Poppins', 'system-ui', 'sans-serif'],
  display: ['Montserrat', 'sans-serif'],
}
```

### Gợi ý font combo:

- **Elegant**: Playfair Display + Lato
- **Modern**: Space Grotesk + Inter
- **Cute**: Quicksand + Nunito
- **Professional**: Roboto + Open Sans

## 3. Thêm/Sửa Kỹ năng

Mở `src/components/Skills.jsx`:

```javascript
const skillCategories = [
  {
    title: "Ngôn ngữ & Framework",
    skills: [
      {
        name: "TÊN KỸ NĂNG",
        level: 85, // 0-100
        icon: <SiReact />, // Icon từ react-icons
        color: "from-cyan-400 to-blue-400", // Gradient color
        badge: "Đang học", // (Tùy chọn) badge text
      },
      // Thêm kỹ năng khác...
    ],
  },
  // Thêm category khác...
];
```

### Tìm icons phù hợp

- Truy cập [react-icons.github.io/react-icons](https://react-icons.github.io/react-icons)
- Tìm kiếm icon (ví dụ: "Python", "Docker", "AWS")
- Copy tên icon (ví dụ: `SiPython`)
- Import vào file: `import { SiPython } from 'react-icons/si';`

## 4. Thêm Dự án mới

Mở `src/components/Projects.jsx`:

```javascript
const projects = [
  {
    title: "TÊN DỰ ÁN",
    description: "Mô tả ngắn gọn về dự án của bạn...",
    features: [
      { icon: <FiStar />, text: "Tính năng 1" },
      { icon: <FiCode />, text: "Tính năng 2" },
      // Thêm tính năng...
    ],
    technologies: ["React", "Node.js", "MongoDB"], // Danh sách tech stack
    github: "https://github.com/username/repo",
    demo: "https://project-demo.com",
    image: "🚀", // Emoji hoặc có thể thay bằng <img src="..." />
    color: "from-blue-400 to-cyan-400", // Màu gradient
  },
  // Thêm dự án khác...
];
```

## 5. Cập nhật Thông tin cá nhân

### Hero Section (`src/components/Hero.jsx`)

```javascript
<h1>
  <span>Họ và Tên</span>
  <span>CỦA BẠN</span>
</h1>

<h2>Chức danh / Vai trò</h2>

<p>
  Mô tả ngắn về bạn, học vấn, và mục tiêu nghề nghiệp...
</p>
```

### About Section (`src/components/About.jsx`)

```javascript
const highlights = [
  {
    icon: <FiBook />,
    title: "Trường",
    value: "TÊN TRƯỜNG",
    color: "from-pink-400 to-rose-400",
  },
  // Cập nhật các highlights khác...
];
```

### Contact Info (`src/components/Contact.jsx`)

```javascript
const contactInfo = [
  {
    icon: <FiMail />,
    label: "Email",
    value: "your-email@example.com", // ← Thay đổi
    href: "mailto:your-email@example.com",
  },
  // Cập nhật các thông tin khác...
];
```

## 6. Thêm Animation tùy chỉnh

### Thêm animation mới trong `tailwind.config.js`:

```javascript
extend: {
  animation: {
    'bounce-slow': 'bounce 3s infinite',
    'spin-slow': 'spin 3s linear infinite',
    'pulse-soft': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  }
}
```

### Sử dụng trong component:

```jsx
<div className="animate-bounce-slow">Nội dung với animation</div>
```

## 7. Tùy chỉnh Dark Mode

### Thay đổi màu dark mode trong `src/index.css`:

```css
@layer base {
  body {
    @apply bg-gradient-to-br 
      from-pink-50 via-purple-50 to-pink-100  /* Light mode */
      dark:from-gray-900 dark:via-purple-900 dark:to-gray-900; /* Dark mode */
  }
}
```

### Tùy chỉnh dark mode cho từng component:

```jsx
<div
  className="
  bg-white dark:bg-gray-800
  text-gray-900 dark:text-white
  border-gray-200 dark:border-gray-700
"
>
  Nội dung
</div>
```

## 8. Thêm Section mới

### Tạo file component mới:

`src/components/Experience.jsx`:

```javascript
const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container mx-auto">
        <h2 className="section-title">Kinh Nghiệm</h2>
        {/* Nội dung của bạn */}
      </div>
    </section>
  );
};

export default Experience;
```

### Import vào App.jsx:

```javascript
import Experience from "./components/Experience";

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Experience /> {/* ← Section mới */}
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
```

### Thêm vào navigation (`Header.jsx`):

```javascript
const navItems = [
  { name: "Trang chủ", href: "#home" },
  { name: "Về tôi", href: "#about" },
  { name: "Kinh nghiệm", href: "#experience" }, // ← Mới
  { name: "Kỹ năng", href: "#skills" },
  // ...
];
```

## 9. Responsive Design Tips

### Breakpoints trong Tailwind:

- `sm:` - ≥640px (Mobile landscape)
- `md:` - ≥768px (Tablet)
- `lg:` - ≥1024px (Desktop)
- `xl:` - ≥1280px (Large desktop)
- `2xl:` - ≥1536px (Extra large)

### Ví dụ sử dụng:

```jsx
<div className="
  text-2xl sm:text-3xl md:text-4xl lg:text-5xl  /* Font size */
  px-4 md:px-8 lg:px-16  /* Padding */
  grid-cols-1 md:grid-cols-2 lg:grid-cols-3  /* Columns */
">
```

## 10. Performance Tips

### 1. Optimize images:

```jsx
<img
  src="image.jpg"
  alt="Description"
  loading="lazy" // ← Lazy loading
  width="800" // ← Specify dimensions
  height="600"
/>
```

### 2. Code splitting (nếu cần):

```javascript
import { lazy, Suspense } from "react";

const Projects = lazy(() => import("./components/Projects"));

<Suspense fallback={<div>Loading...</div>}>
  <Projects />
</Suspense>;
```

### 3. Remove unused CSS:

TailwindCSS tự động loại bỏ CSS không sử dụng khi build!

---

## 📝 Checklist trước khi deploy

- [ ] Cập nhật email, social links
- [ ] Thay thế emoji profile bằng ảnh thật (nếu muốn)
- [ ] Kiểm tra responsive trên mobile
- [ ] Test dark mode
- [ ] Cập nhật meta tags trong `index.html`
- [ ] Thêm favicon
- [ ] Test form contact
- [ ] Kiểm tra tất cả các links
- [ ] Build local và kiểm tra lỗi
- [ ] Tối ưu hóa images

---

**Happy Coding! 💖**
