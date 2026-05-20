import { motion } from 'framer-motion';

const Skills = () => {
  const skillsData = [
    {
      category: 'Programming Languages',
      skills: ['Python', 'C/C++', 'MATLAB', 'JavaScript', 'Verilog'],
    },
    {
      category: 'AI & ML',
      skills: ['TensorFlow', 'PyTorch', 'Neural Networks', 'Deep Learning', 'NLP Basics'],
    },
    {
      category: 'IC Design & Hardware',
      skills: ['Digital Design', 'Circuit Simulation', 'Signal Processing', 'FPGA', 'HDL'],
    },
    {
      category: 'Wireless & Communication',
      skills: ['SNR Analysis', 'Channel Capacity', 'Water-Filling Algorithm', 'Signal Diversity', 'Modulation'],
    },
    {
      category: 'Tools & Frameworks',
      skills: ['Git', 'Linux', 'Docker', 'Jupyter', 'VS Code', 'CAD Tools'],
    },
    {
      category: 'Frontend Development',
      skills: ['React', 'Tailwind CSS', 'HTML5', 'CSS3', 'Framer Motion'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">Skills & Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillsData.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="neon-border p-6 rounded-xl bg-light-surface"
            >
              <h3 className="text-xl font-semibold text-neon-blue mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 123, 255, 0.3)' }}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-light-subtext cursor-pointer transition-all duration-300 hover:border-neon-blue hover:text-neon-blue"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats/Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 p-8 neon-border rounded-xl bg-light-surface text-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
            <div>
              <p className="text-3xl font-bold text-neon-blue mb-2">15+</p>
              <p className="text-light-subtext">Technical Skills</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-neon-purple mb-2">5+</p>
              <p className="text-light-subtext">Research Projects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-neon-pink mb-2">100%</p>
              <p className="text-light-subtext">Passion for Learning</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;