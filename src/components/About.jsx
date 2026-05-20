import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">About Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              Là sinh viên ngành Kỹ thuật Máy tính tại Đại học Giao thông Vận tải, tôi có niềm đam mê sâu sắc với các công nghệ mới nổi và ứng dụng thực tiễn của chúng. Hành trình học tập của tôi đã dẫn dắt tôi chuyên sâu vào hai lĩnh vực hấp dẫn: <span className="text-neon-blue font-semibold">Thiết kế Vi mạch (IC Design)</span> và <span className="text-neon-purple font-semibold">Trí tuệ Nhân tạo (AI)</span>.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              My research interests span across wireless communication systems, signal processing, and machine learning. I'm particularly fascinated by underwater acoustic communication networks and their applications in ocean monitoring and environmental sustainability.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              Beyond academics, I'm driven by the challenge of solving complex technical problems and continuous learning. I believe in bridging the gap between theoretical knowledge and practical innovation to create meaningful solutions.
            </p>

            <div className="pt-4">
              <p className="text-neon-blue font-semibold mb-4">Currently exploring:</p>
              <ul className="space-y-2 text-gray-400">
                <li>✦ Deep learning architectures for signal processing</li>
                <li>✦ Channel capacity optimization in wireless systems</li>
                <li>✦ IoT and edge computing applications</li>
              </ul>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 rounded-xl overflow-hidden neon-border"
          >
            <div className="w-full h-full bg-gradient-to-br from-neon-blue/10 via-neon-purple/5 to-dark-surface flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">💻</div>
                <p className="text-light-text font-semibold">IC Design & AI</p>
                <p className="text-light-subtext text-sm mt-2">Wireless Systems</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
