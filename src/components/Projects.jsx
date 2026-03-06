import {
  FiGithub,
  FiExternalLink,
  FiCode,
  FiDatabase,
  FiShoppingCart,
  FiLock,
  FiCreditCard,
} from "react-icons/fi";
import { useEffect, useRef } from "react";

const Projects = () => {
  const projectsRef = useRef(null);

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

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => {
      if (projectsRef.current) {
        observer.unobserve(projectsRef.current);
      }
    };
  }, []);

  const projects = [
    {
      title: "Website Quản Lý Siêu Thị Mini",
      description:
        "Hệ thống quản lý siêu thị mini kết hợp bán hàng và quản trị nội bộ. Dự án bao gồm quản lý sản phẩm, xuất/nhập kho, bán hàng, quản lý người dùng với phân quyền theo vai trò (RBAC).",
      features: [
        { icon: <FiShoppingCart />, text: "Quản lý sản phẩm & bán hàng" },
        { icon: <FiDatabase />, text: "Xuất / nhập kho hàng" },
        { icon: <FiLock />, text: "JWT Authentication & RBAC" },
        { icon: <FiCreditCard />, text: "Thanh toán ZaloPay & VNPay" },
      ],
      technologies: ["PHP", "MySQL", "HTML", "CSS", "AlpineJS", "JWT"],
      github: "https://github.com/sCamTiens/CT550",
      demo: "#",
      image: "🏪",
      color: "from-pink-400 to-rose-400",
    },
  ];

  return (
    <section
      id="projects"
      className="section bg-white/30 dark:bg-gray-800/30"
      ref={projectsRef}
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Dự Án</h2>
          <p className="section-subtitle">
            Các dự án cá nhân tôi đã thực hiện trong quá trình học tập
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Image/Icon */}
                <div className="lg:col-span-1">
                  <div
                    className={`h-full min-h-[250px] rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center`}
                  >
                    <span className="text-9xl">{project.image}</span>
                  </div>
                </div>

                {/* Right: Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Title */}
                  <div>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-gray-800 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                      ✨ Chức năng chính:
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {project.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                        >
                          <div className="text-primary-500 text-xl">
                            {feature.icon}
                          </div>
                          <span className="text-sm">{feature.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                      🛠 Công nghệ sử dụng:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 rounded-full glass text-sm font-medium text-primary-600 dark:text-primary-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-400 to-secondary-400 text-white font-medium hover:scale-105 transform transition-all duration-300 shadow-lg"
                    >
                      <FiGithub className="w-5 h-5" />
                      Xem Source Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
