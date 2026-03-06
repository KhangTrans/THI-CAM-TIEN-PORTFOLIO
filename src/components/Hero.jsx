import { FiGithub, FiMail, FiDownload, FiHeart } from "react-icons/fi";
import { useEffect, useRef } from "react";
import avatarImg from "../assets/camtien.jpg";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 section"
      ref={heroRef}
    >
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 space-y-6 animate-slide-up">
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full glass text-primary-600 dark:text-primary-400 text-sm font-semibold">
                ✨ Xin chào! Tôi là
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold">
              <span className="block text-gray-800 dark:text-white">
                Ngô Thị
              </span>
              <span className="block text-gradient">Cẩm Tiên</span>
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300">
              Sinh viên Công nghệ Thông tin
            </h2>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
              Tốt nghiệp từ{" "}
              <span className="text-primary-500 font-semibold">
                Đại học Cần Thơ
              </span>{" "}
              với GPA{" "}
              <span className="text-primary-500 font-semibold">3.37</span>. Đam
              mê phát triển ứng dụng web và mobile, luôn học hỏi và cập nhật
              công nghệ mới.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2"
              >
                <FiMail className="w-5 h-5" />
                Liên hệ với tôi
              </a>
              <a
                href="#projects"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <FiHeart className="w-5 h-5" />
                Xem dự án
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/sCamTiens"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-full hover:scale-110 transform transition-all duration-300 hover:text-primary-500"
                aria-label="GitHub"
              >
                <FiGithub className="w-6 h-6" />
              </a>
              <a
                href="mailto:thicamtien2003@gmail.com"
                className="p-3 glass rounded-full hover:scale-110 transform transition-all duration-300 hover:text-primary-500"
                aria-label="Email"
              >
                <FiMail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="flex-1 flex justify-center animate-scale-in">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-primary-200 dark:bg-primary-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-float"></div>
              <div
                className="absolute -bottom-8 -right-4 w-72 h-72 bg-secondary-200 dark:bg-secondary-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-float"
                style={{ animationDelay: "1s" }}
              ></div>

              {/* Profile Image Container */}
              <div className="relative glass rounded-3xl p-4 md:p-8 flex items-center justify-center">
                <div className="text-center space-y-4 md:space-y-6">
                  {/* Avatar with gradient border and effects */}
                  <div className="relative group mx-auto w-fit">
                    {/* Gradient ring background */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>

                    {/* Avatar container */}
                    <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl transform group-hover:scale-105 transition-all duration-300">
                      <img
                        src={avatarImg}
                        alt="Cẩm Tiên"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Subtle overlay gradient on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>

                  {/* Role labels */}
                  <div className="space-y-1 md:space-y-2">
                    <p className="text-lg md:text-xl font-display font-semibold text-gray-800 dark:text-white">
                      Web Developer
                    </p>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300">
                      Full-stack Developer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
