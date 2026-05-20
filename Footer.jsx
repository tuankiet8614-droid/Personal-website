import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'; // Social icons and a heart icon

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FiLinkedin, url: 'https://www.linkedin.com/in/tuankiet8614/', label: 'LinkedIn' },
    { icon: FiGithub, url: 'https://github.com/tuankiet8614-droid', label: 'GitHub' },
    { icon: FiMail, url: 'mailto:tuankiet8614@gmail.com', label: 'Email' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="border-t border-gray-200 bg-light-surface"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand/About */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-2">Đoàn Tuấn Kiệt</h3>
            <p className="text-light-subtext text-sm">Sinh viên Đại học Giao thông Vận tải</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-light-text font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-light-subtext text-sm">
              <li><a href="#about" className="hover:text-neon-blue transition-colors">About Me</a></li>
              <li><a href="#skills" className="hover:text-neon-blue transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-neon-blue transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-neon-blue transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-light-text font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 border border-gray-300 rounded-lg text-light-subtext hover:border-neon-blue hover:text-neon-blue hover:bg-neon-blue/10 transition-colors"
                    aria-label={link.label}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-light-subtext">
            <div className="flex items-center gap-1">
              Made with <FiHeart size={16} className="text-neon-pink" /> by Đoàn Tuấn Kiệt
            </div>
            <p>&copy; {currentYear} All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-neon-blue transition-colors">Privacy</a>
              <a href="#" className="hover:text-neon-blue transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;