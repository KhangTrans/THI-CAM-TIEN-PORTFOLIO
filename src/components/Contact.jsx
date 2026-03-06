import { useState, useRef } from "react";
import {
  FiMail,
  FiGithub,
  FiSend,
  FiCheck,
  FiAlertCircle,
} from "react-icons/fi";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";

// Initialize EmailJS with your Public Key
emailjs.init("YWHwHqaw639SV4vQA");

const Contact = () => {
  const recaptchaRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate reCAPTCHA
    const recaptchaValue = recaptchaRef.current.getValue();
    if (!recaptchaValue) {
      setError("Vui lòng xác nhận bạn không phải là robot!");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // Try to send via EmailJS
      const result = await emailjs.send(
        "service_3y7gyr7", // Your Service ID
        "template_yexogfm", // Your Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "thicamtien2003@gmail.com",
        },
        "YWHwHqaw639SV4vQA" // Your Public Key from EmailJS
      );

      console.log("Email sent successfully:", result);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });

      // Reset reCAPTCHA
      recaptchaRef.current.reset();

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error("Error sending email:", error);

      // Fallback: Open mailto link
      const subject = encodeURIComponent(
        `Tin nhắn từ Portfolio - ${formData.name}`
      );
      const body = encodeURIComponent(
        `From: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      const mailtoLink = `mailto:thicamtien2003@gmail.com?subject=${subject}&body=${body}`;

      // Open email client
      window.location.href = mailtoLink;

      // Show success message anyway
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });

      // Reset reCAPTCHA
      recaptchaRef.current.reset();

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <FiMail className="w-6 h-6" />,
      label: "Email",
      value: "thicamtien2003@gmail.com",
      href: "mailto:thicamtien2003@gmail.com",
      color: "from-pink-400 to-rose-400",
    },
    {
      icon: <FiGithub className="w-6 h-6" />,
      label: "GitHub",
      value: "github.com/sCamTiens",
      href: "https://github.com/sCamTiens",
      color: "from-purple-400 to-pink-400",
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Liên Hệ</h2>
          <p className="section-subtitle">
            Hãy liên hệ với tôi để cùng nhau tạo ra những điều tuyệt vời!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Form */}
          <div className="card">
            <h3 className="text-2xl font-display font-bold text-gray-800 dark:text-white mb-6">
              Gửi tin nhắn cho tôi 💌
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Tên của bạn
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input"
                  placeholder="Nhập tên của bạn"
                />
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input"
                  placeholder="email@example.com"
                />
              </div>

              {/* Message Input */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Tin nhắn
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="textarea"
                  placeholder="Nội dung tin nhắn..."
                ></textarea>
              </div>

              {/* reCAPTCHA */}
              <div className="flex justify-center">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey="6LfKATssAAAAAA4y_fsZc4flai6UH2OzPZtprJwn"
                  theme="light"
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 rounded-lg bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 flex items-start gap-3">
                  <FiAlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700 dark:text-red-300">
                    {error}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitted || isLoading}
                className={`btn-primary w-full inline-flex items-center justify-center gap-2 ${
                  isSubmitted || isLoading
                    ? "opacity-75 cursor-not-allowed"
                    : ""
                }`}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Đang gửi...
                  </>
                ) : isSubmitted ? (
                  <>
                    <FiCheck className="w-5 h-5" />
                    Đã gửi thành công!
                  </>
                ) : (
                  <>
                    <FiSend className="w-5 h-5" />
                    Gửi tin nhắn
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right: Contact Information */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-8 space-y-6">
              <h3 className="text-2xl font-display font-bold text-gray-800 dark:text-white">
                Thông tin liên hệ 📞
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Tôi luôn sẵn sàng lắng nghe những ý tưởng mới và cơ hội hợp tác.
                Đừng ngần ngại liên hệ với tôi qua bất kỳ kênh nào dưới đây!
              </p>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 rounded-xl bg-white/50 dark:bg-gray-700/50 hover:scale-105 transform transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-full bg-gradient-to-br ${info.color} text-white group-hover:scale-110 transform transition-all duration-300`}
                      >
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {info.label}
                        </p>
                        <p className="font-semibold text-gray-800 dark:text-white">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Additional Info Card */}
            <div className="glass rounded-2xl p-8 text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white text-4xl">
                👩‍💻
              </div>
              <h4 className="text-xl font-display font-bold text-gray-800 dark:text-white">
                Sẵn sàng làm việc!
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Tôi đang tìm kiếm cơ hội thực tập và làm việc trong lĩnh vực
                phát triển web.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <span className="px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 text-sm font-medium">
                  Full-time
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary-100 dark:bg-secondary-900 text-secondary-600 dark:text-secondary-400 text-sm font-medium">
                  Part-time
                </span>
                <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 text-sm font-medium">
                  Freelance
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
