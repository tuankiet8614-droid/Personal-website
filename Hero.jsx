import { motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi'; // For scroll indicator
// 1. Import file ảnh của bạn (Giả định bạn đã bỏ vào src/assets/)
import chanDungImg from '../assets/chandung.png'; 

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  // Hiệu ứng hiện hình riêng cho phần ảnh
  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 1, ease: 'easeOut', delay: 0.6 } 
    }
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Background glowing blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-neon-blue/10 rounded-full filter blur-3xl opacity-70"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/10 rounded-full filter blur-3xl opacity-70"></div>
      </div>

      {/* Bố cục Grid chia 2 bên trên Desktop, xếp chồng trên Mobile */}
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10">
        
        {/* BÊN TRÁI: KHU VỰC TEXT (Chiếm 7 cột) */}
        <motion.div
          className="md:col-span-7 text-center md:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
              Hi, I'm Đoàn Tuấn Kiệt
            </h1>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <p className="text-xl sm:text-2xl text-neon-blue mb-6 font-light">
              <span>Aspiring IC Design & AI Engineer</span>
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <p className="text-base sm:text-lg text-light-subtext max-w-xl mx-auto md:mx-0 mb-10 leading-relaxed">
              Là sinh viên ngành Kỹ thuật Máy tính tại Đại học Giao thông Vận tải, tôi có niềm đam mê sâu sắc với Thiết kế Vi mạch (IC Design) và Trí tuệ Nhân tạo (AI). Tôi luôn tìm tòi, khám phá sự giao thoa giữa các hệ thống truyền thông không dây, xử lý tín hiệu và học máy để xây dựng các giải pháp thông minh cho những thách thức trong tương lai.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-3 text-center bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300 transform hover:scale-105"
            >
              Get In Touch
            </a>
            <a
              href="https://example.com/cv.pdf" // Placeholder CV link
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3 text-center border-2 border-neon-blue text-neon-blue font-semibold rounded-lg hover:bg-neon-blue hover:text-white transition-all duration-300"
            >
              Download CV
            </a>
          </motion.div>
        </motion.div>

        {/* BÊN PHẢI: KHU VỰC ẢNH CHÂN DUNG NEON (Chiếm 5 cột) */}
        <motion.div 
          className="md:col-span-5 flex justify-center"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 group">
            {/* Khung viền phát sáng Neon đa sắc bọc ngoài */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-500"></div>
            
            {/* Khung chứa ảnh chính */}
            <div className="relative w-full h-full bg-light-surface rounded-2xl overflow-hidden border border-gray-200">
              <img 
                src={chanDungImg} 
                alt="Đoàn Tuấn Kiệt - Chân dung" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Lớp phủ màu chuyển động nhẹ khi di chuột vào */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Mũi tên cuộn xuống dưới đáy trang */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center animate-bounce z-10">
        <FiChevronDown className="text-neon-blue" size={32} />
      </div>
    </section>
  );
};

export default Hero;