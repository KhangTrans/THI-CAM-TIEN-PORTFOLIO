import { FiHeart, FiGithub, FiMail } from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <FiGithub className="w-5 h-5" />,
      href: "https://github.com/sCamTiens",
      label: "GitHub",
    },
    {
      icon: <FiMail className="w-5 h-5" />,
      href: "mailto:thicamtien2003@gmail.com",
      label: "Email",
    },
  ];

  const quickLinks = [
    { name: "Trang chủ", href: "#home" },
    { name: "Về tôi", href: "#about" },
    { name: "Kỹ năng", href: "#skills" },
    { name: "Dự án", href: "#projects" },
    { name: "Liên hệ", href: "#contact" },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left: About */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold text-gradient">
              Cẩm Tiên
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Sinh viên Công nghệ Thông tin tại Đại học Cần Thơ. Đam mê phát
              triển web và luôn học hỏi những công nghệ mới.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-full hover:scale-110 transform transition-all duration-300 hover:text-primary-500"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Center: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-display font-bold text-gray-800 dark:text-white">
              Liên kết nhanh
            </h4>
            <nav className="flex flex-col space-y-2">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300"></span>
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-display font-bold text-gray-800 dark:text-white">
              Liên hệ
            </h4>
            <div className="space-y-3 text-gray-600 dark:text-gray-400">
              <p className="flex items-center gap-2">
                <FiMail className="w-4 h-4 text-primary-500" />
                thicamtien2003@gmail.com
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary-500 mt-1">📍</span>
                <span>
                  Đại học Cần Thơ
                  <br />
                  Cần Thơ, Việt Nam
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
