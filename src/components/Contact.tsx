import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, Github, Linkedin, Mail, Phone } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Contact = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });

  // Two-way binding handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string,
      );

      setSuccess(true);
      setFormData({
        user_name: "",
        user_email: "",
        message: "",
      });
    } catch (error) {
      console.error("Email failed:", error);
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Auto hide success message
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [success]);

  return (
    <section
      id="contact"
      className="py-24 bg-[#161513] text-[#efe9de] border-t border-[#efe9de]/8"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mb-12"
        >
          <p className="font-mono-meta text-xs text-[#8a847a]">
            <span className="text-[#e29443]">03</span> / Contact
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.15] text-[#efe9de]">
            Get in touch
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: contact form */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-7 rounded-2xl bg-[#1c1a18] border border-[#efe9de]/8 p-6 sm:p-8"
          >
            <h3 className="font-heading text-lg font-medium text-[#efe9de] mb-6">
              Send a message
            </h3>

            <form onSubmit={sendEmail} className="space-y-5">
              <div>
                <label
                  htmlFor="user_name"
                  className="block text-sm text-[#aaa398] mb-2"
                >
                  Name
                </label>
                <input
                  id="user_name"
                  type="text"
                  name="user_name"
                  required
                  value={formData.user_name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#262421] border border-[#efe9de]/10 text-sm text-[#efe9de] placeholder:text-[#8a847a] transition-colors duration-150 focus:border-[#e29443]"
                />
              </div>

              <div>
                <label
                  htmlFor="user_email"
                  className="block text-sm text-[#aaa398] mb-2"
                >
                  Email
                </label>
                <input
                  id="user_email"
                  type="email"
                  name="user_email"
                  required
                  value={formData.user_email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#262421] border border-[#efe9de]/10 text-sm text-[#efe9de] placeholder:text-[#8a847a] transition-colors duration-150 focus:border-[#e29443]"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-[#aaa398] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or role"
                  className="w-full px-3.5 py-3 rounded-lg bg-[#262421] border border-[#efe9de]/10 text-sm text-[#efe9de] placeholder:text-[#8a847a] resize-y transition-colors duration-150 focus:border-[#e29443]"
                />
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#efe9de] text-[#161513] text-sm font-medium transition-[background-color,transform,opacity] duration-150 hover:bg-[#ffffff] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? "Sending..." : "Send message"}
                </button>

                {success && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-2 text-sm text-[#4cc38a]"
                  >
                    <Check className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    <span>Message sent</span>
                  </p>
                )}

                {errorMsg && (
                  <p role="alert" className="text-sm text-[#e5484d]">
                    {errorMsg}
                  </p>
                )}
              </div>
            </form>
          </motion.div>

          {/* Right: direct contact channels */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
            className="lg:col-span-5 rounded-2xl bg-[#1c1a18] border border-[#efe9de]/8 divide-y divide-[#efe9de]/8 overflow-hidden"
          >
            <a
              href="mailto:tonmoy.a009@gmail.com"
              className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-150 hover:bg-[#262421]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-5 flex items-center justify-center shrink-0">
                  <Mail
                    className="w-4 h-4 text-[#8a847a] transition-colors duration-150 group-hover:text-[#e29443]"
                    strokeWidth={1.5}
                  />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-meta text-xs text-[#8a847a]">Email</p>
                  <p className="mt-0.5 text-sm text-[#efe9de] truncate">
                    tonmoy.a009@gmail.com
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#8a847a] shrink-0 transition-colors duration-150 group-hover:text-[#efe9de]"
                strokeWidth={1.5}
              />
            </a>

            <div className="flex items-center gap-3.5 px-6 py-5">
              <span className="w-5 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[#8a847a]" strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-mono-meta text-xs text-[#8a847a]">Phone</p>
                <p className="mt-0.5 font-mono-meta text-sm text-[#efe9de]">
                  +880 1700-962184
                </p>
              </div>
            </div>

            <a
              href="https://github.com/tonmoystark"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-150 hover:bg-[#262421]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-5 flex items-center justify-center shrink-0">
                  <Github
                    className="w-4 h-4 text-[#8a847a] transition-colors duration-150 group-hover:text-[#e29443]"
                    strokeWidth={1.5}
                  />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-meta text-xs text-[#8a847a]">GitHub</p>
                  <p className="mt-0.5 text-sm text-[#efe9de] truncate">
                    github.com/tonmoystark
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#8a847a] shrink-0 transition-colors duration-150 group-hover:text-[#efe9de]"
                strokeWidth={1.5}
              />
            </a>

            <a
              href="https://www.linkedin.com/in/md-hafizur-rahman-69b723258/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-150 hover:bg-[#262421]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-5 flex items-center justify-center shrink-0">
                  <Linkedin
                    className="w-4 h-4 text-[#8a847a] transition-colors duration-150 group-hover:text-[#e29443]"
                    strokeWidth={1.5}
                  />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-meta text-xs text-[#8a847a]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm text-[#efe9de] truncate">
                    Md. Hafizur Rahman
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#8a847a] shrink-0 transition-colors duration-150 group-hover:text-[#efe9de]"
                strokeWidth={1.5}
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
