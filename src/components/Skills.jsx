import { useEffect, useRef, useState } from "react";
import {
  SiPhp,
  SiJavascript,
  SiReact,
  SiVuedotjs,
  SiDart,
  SiHtml5,
  SiCss3,
  SiMysql,
  SiGit,
  SiGithub,
  SiSpring,
  SiTailwindcss,
  SiBootstrap,
  SiLaravel,
  SiPostman,
} from "react-icons/si";
import { FiDatabase } from "react-icons/fi";

const Skills = () => {
  const skillsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  const skillCategories = [
    {
      title: "Ngôn ngữ & Framework",
      skills: [
        {
          name: "PHP",
          level: 90,
          icon: <SiPhp />,
          color: "from-indigo-400 to-purple-400",
        },
        {
          name: "JavaScript",
          level: 85,
          icon: <SiJavascript />,
          color: "from-yellow-400 to-orange-400",
        },
        {
          name: "ReactJS",
          level: 80,
          icon: <SiReact />,
          color: "from-cyan-400 to-blue-400",
        },
        {
          name: "VueJS",
          level: 75,
          icon: <SiVuedotjs />,
          color: "from-green-400 to-emerald-400",
        },
        {
          name: "Laravel",
          level: 85,
          icon: <SiLaravel />,
          color: "from-red-500 to-red-700",
        },
        {
          name: "Spring Boot",
          level: 60,
          icon: <SiSpring />,
          color: "from-green-500 to-green-700",
          badge: "Đang học",
        },
        {
          name: "Dart",
          level: 70,
          icon: <SiDart />,
          color: "from-blue-400 to-cyan-400",
        },
      ],
    },
    {
      title: "UI/CSS Framework",
      skills: [
        {
          name: "HTML5",
          level: 90,
          icon: <SiHtml5 />,
          color: "from-orange-400 to-red-400",
        },
        {
          name: "CSS3",
          level: 85,
          icon: <SiCss3 />,
          color: "from-blue-400 to-blue-600",
        },
        {
          name: "Tailwind CSS",
          level: 90,
          icon: <SiTailwindcss />,
          color: "from-cyan-400 to-blue-500",
        },
        {
          name: "Bootstrap",
          level: 85,
          icon: <SiBootstrap />,
          color: "from-purple-500 to-purple-700",
        },
      ],
    },
    {
      title: "Cơ sở dữ liệu",
      skills: [
        {
          name: "MySQL",
          level: 85,
          icon: <SiMysql />,
          color: "from-blue-400 to-blue-600",
        },
        {
          name: "SQL Server",
          level: 80,
          icon: <FiDatabase />,
          color: "from-red-400 to-red-600",
        },
      ],
    },
    {
      title: "Công cụ & DevOps",
      skills: [
        {
          name: "Git",
          level: 80,
          icon: <SiGit />,
          color: "from-orange-400 to-red-500",
        },
        {
          name: "GitHub",
          level: 80,
          icon: <SiGithub />,
          color: "from-gray-600 to-gray-800",
        },
        {
          name: "Postman",
          level: 80,
          icon: <SiPostman />,
          color: "from-orange-500 to-orange-700",
        },
      ],
    },
  ];

  return (
    <section id="skills" className="section" ref={skillsRef}>
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Kỹ Năng</h2>
          <p className="section-subtitle">
            Các công nghệ và công cụ tôi đã làm việc cùng
          </p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-gray-800 dark:text-white flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary-400 to-secondary-400 rounded-full"></span>
                {category.title}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="group relative card p-6 hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden border-2 border-transparent hover:border-primary-400/30 dark:hover:border-primary-500/30"
                    style={{ 
                      animationDelay: `${skillIndex * 0.1}s`,
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    {/* Animated Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-[0.15] transition-all duration-500`}></div>
                    
                    {/* Glow Effect */}
                    <div className={`absolute -inset-1 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 -z-10`}></div>
                    
                    {/* Corner Decorations */}
                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${skill.color} opacity-5 rounded-bl-full transition-all duration-300 group-hover:opacity-10`}></div>
                    <div className={`absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr ${skill.color} opacity-5 rounded-tr-full transition-all duration-300 group-hover:opacity-10`}></div>
                    
                    <div className="relative flex items-center gap-4">
                      {/* Icon Container with Background */}
                      <div className={`relative flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${skill.color} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                        <div className="text-4xl text-white drop-shadow-lg">
                          {skill.icon}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-gray-800 dark:text-white transition-all duration-300">
                          {skill.name}
                        </h4>
                        {skill.badge && (
                          <span className={`inline-block mt-2 text-xs px-3 py-1.5 rounded-full bg-gradient-to-r ${skill.color} text-white font-semibold shadow-lg`}>
                            {skill.badge}
                          </span>
                        )}
                      </div>
                      
                      {/* Sparkle Icon on Hover */}
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-12">
                        <svg className={`w-6 h-6 bg-gradient-to-br ${skill.color} bg-clip-text text-transparent`} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2L9 9L2 12L9 15L12 22L15 15L22 12L15 9L12 2Z" />
                        </svg>
                      </div>
                    </div>
                    
                    {/* Animated Border */}
                    <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${skill.color} transition-all duration-700 shadow-lg`}></div>
                    
                    {/* Side Accent */}
                    <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-3/4 bg-gradient-to-b ${skill.color} transition-all duration-500 rounded-r-full`}></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-16 glass rounded-2xl p-8">
          <h3 className="text-xl font-display font-bold text-gray-800 dark:text-white mb-6 text-center">
            Kỹ năng bổ sung
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Responsive Design",
              "RESTful API",
              "Authentication (JWT)",
              "Payment Integration (ZaloPay, VNPay)",
              "AlpineJS",
              "Agile/Scrum",
              "Problem Solving",
              "Team Collaboration",
            ].map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full glass text-sm font-medium text-gray-700 dark:text-gray-300 hover:scale-105 transform transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
