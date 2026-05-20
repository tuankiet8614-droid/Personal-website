import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: 'Wireless Communication System Simulation',
      description: 'Comprehensive MATLAB-based simulation of wireless communication systems implementing Water-Filling algorithm for power allocation and channel capacity analysis.',
      tags: ['MATLAB', 'Signal Processing', 'Wireless Systems', 'Water-Filling Algorithm'],
      image: '📡',
      longDescription: 'Developed a complete simulation framework for analyzing wireless communication channels using the Water-Filling algorithm. The project includes SNR analysis, power distribution optimization, and channel capacity calculations. Implemented comprehensive testing with various modulation schemes and fading conditions.',
      link: '#',
      github: '#',
    },
    {
      id: 2,
      title: 'Underwater Acoustic Communication Network',
      description: 'Research on underwater acoustic communication systems with focus on ocean monitoring and environmental surveillance applications.',
      tags: ['Acoustic Signal Processing', 'IoT', 'Python', 'Research'],
      image: '🌊',
      longDescription: 'Investigated underwater acoustic communication technologies for marine environmental monitoring. Analyzed signal propagation in complex ocean environments, implemented receiver algorithms, and designed a prototype IoT system for ocean sensor networks.',
      link: '#',
      github: '#',
    },
    {
      id: 3,
      title: 'Neural Network-Based Signal Detection',
      description: 'Implemented deep learning models for wireless signal detection and classification in challenging noise environments.',
      tags: ['Deep Learning', 'TensorFlow', 'Python', 'AI/ML'],
      image: '🧠',
      longDescription: 'Created convolutional neural networks for robust signal detection under various noise conditions. The system achieved 95%+ accuracy in detecting multiple signal types. Implemented real-time inference optimization for edge computing applications.',
      link: '#',
      github: '#',
    },
    {
      id: 4,
      title: 'Digital Circuit Design - ALU Implementation',
      description: 'Designed and implemented a 32-bit Arithmetic Logic Unit using Verilog with comprehensive testbenches.',
      tags: ['Verilog', 'Digital Design', 'FPGA', 'HDL'],
      image: '⚙️',
      longDescription: 'Developed a full 32-bit ALU supporting 16 different operations including arithmetic and logical functions. Implemented synthesis-ready Verilog code, comprehensive test suites, and timing analysis. Successfully simulated and verified on FPGA boards.',
      link: '#',
      github: '#',
    },
    {
      id: 5,
      title: 'Data Analysis & Visualization Dashboard',
      description: 'Built interactive web dashboard for analyzing signal processing results and wireless system performance metrics.',
      tags: ['React', 'Python', 'Data Visualization', 'Frontend'],
      image: '📊',
      longDescription: 'Created a responsive React dashboard for real-time visualization of signal processing experiments. Features include interactive charts, parameter adjustment controls, and data export functionality. Integrated with backend Python services for data analysis.',
      link: '#',
      github: '#',
    },
    {
      id: 6,
      title: 'Reinforcement Learning for Resource Allocation',
      description: 'Implemented RL algorithms for optimal resource allocation in wireless networks.',
      tags: ['Reinforcement Learning', 'PyTorch', 'Optimization', 'AI'],
      image: '🎯',
      longDescription: 'Developed Q-learning and policy gradient algorithms for solving wireless resource allocation problems. Achieved near-optimal solutions for complex multi-user scenarios, reducing computational overhead compared to traditional optimization methods.',
      link: '#',
      github: '#',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">Featured Projects & Research</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative neon-border rounded-xl overflow-hidden bg-light-surface transition-all duration-300"
            >
              {/* Image/Icon area */}
              <div className="h-40 bg-white flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                {project.image}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-light-text mb-2 line-clamp-2">{project.title}</h3>
                <p className="text-light-subtext text-sm mb-4 line-clamp-2">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 2).map((tag, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 bg-neon-blue/10 text-neon-blue rounded-full border border-neon-blue/30">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 2 && (
                    <span className="text-xs px-2 py-1 bg-neon-purple/10 text-neon-purple rounded-full border border-neon-purple/30">
                      +{project.tags.length - 2}
                    </span>
                  )}
                </div>

                {/* CTA Links */}
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue rounded-lg transition-colors text-sm"
                  >
                    <FiExternalLink size={16} />
                    View
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-neon-purple/20 hover:bg-neon-purple/30 text-neon-purple rounded-lg transition-colors text-sm"
                  >
                    <FiGithub size={16} />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
