import { FiAward, FiBook, FiCode, FiStar } from "react-icons/fi";
import { useEffect, useRef } from "react";

const About = () => {
  const aboutRef = useRef(null);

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

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => {
      if (aboutRef.current) {
        observer.unobserve(aboutRef.current);
      }
    };
  }, []);

  const highlights = [
    {
      icon: <FiBook className="w-8 h-8" />,
      title: "Trường",
      value: "Đại học Cần Thơ",
      color: "from-pink-400 to-rose-400",
    },
    {
      icon: <FiCode className="w-8 h-8" />,
      title: "Ngành học",
      value: "Công nghệ Thông tin",
      color: "from-purple-400 to-pink-400",
    },
    {
      icon: <FiStar className="w-8 h-8" />,
      title: "GPA",
      value: "3.37 / 4.0",
      color: "from-violet-400 to-purple-400",
    },
    {
      icon: <FiAward className="w-8 h-8" />,
      title: "Trình độ",
      value: "Tốt nghiệp",
      color: "from-fuchsia-400 to-violet-400",
    },
  ];

  return (
    <section
      id="about"
      className="section bg-white/30 dark:bg-gray-800/30"
      ref={aboutRef}
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Về Tôi</h2>
          <p className="section-subtitle">
            Tìm hiểu thêm về hành trình học tập và phát triển của tôi
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Highlights */}
          <div className="grid grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="card text-center p-6 hover:scale-105 transform transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${item.color} text-white mb-4`}
                >
                  {item.icon}
                </div>
                <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  {item.title}
                </h3>
                <p className="text-lg font-semibold text-gray-800 dark:text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Description */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-display font-bold text-gray-800 dark:text-white mb-4">
                Chào mừng đến với Portfolio của tôi! 👋
              </h3>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Tôi là{" "}
                <span className="text-primary-500 font-semibold">
                  Ngô Thị Cẩm Tiên
                </span>
                , sinh viên mới tốt nghiệp ngành Công nghệ Thông tin tại{" "}
                <span className="text-primary-500 font-semibold">
                  Đại học Cần Thơ
                </span>{" "}
                với GPA{" "}
                <span className="text-primary-500 font-semibold">3.37</span>.
              </p>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Trong suốt quá trình học tập, tôi đã tích lũy được nhiều kinh
                nghiệm về phát triển ứng dụng web với các công nghệ như{" "}
                <span className="font-semibold">PHP</span>,{" "}
                <span className="font-semibold">ReactJS</span>,{" "}
                <span className="font-semibold">VueJS</span>,{" "}
                <span className="font-semibold">NodeJS</span> và nhiều công nghệ
                khác.
              </p>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Tôi đam mê với việc tạo ra những sản phẩm công nghệ có ý nghĩa,
                đặc biệt là các ứng dụng web có giao diện đẹp mắt, trải nghiệm
                người dùng tốt và hiệu suất cao. Hiện tại, tôi đang tiếp tục học
                hỏi và hoàn thiện kỹ năng của mình với{" "}
                <span className="font-semibold">Java Spring Boot</span>.
              </p>

              <div className="pt-4">
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 rounded-full glass text-sm font-medium text-primary-600 dark:text-primary-400">
                    💻 Full-stack Developer
                  </span>
                  <span className="px-4 py-2 rounded-full glass text-sm font-medium text-secondary-600 dark:text-secondary-400">
                    🎨 UI/UX Enthusiast
                  </span>
                  <span className="px-4 py-2 rounded-full glass text-sm font-medium text-purple-600 dark:text-purple-400">
                    📚 Lifelong Learner
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
