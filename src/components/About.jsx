import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import personalInfo from '../data/personal-info.json';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen flex items-center py-20 bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-12"
          >
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              About Me
            </span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20">
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {personalInfo.bio}
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-purple-400 font-semibold mb-2">Current Role</h3>
                    <p className="text-gray-300">
                      Research Assistant at Sozzani Lab, NC State University
                    </p>
                  </div>

                  <div>
                    <h3 className="text-purple-400 font-semibold mb-2">Education</h3>
                    <p className="text-gray-300">
                      Master's in Computer Science @ NC State University
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interests/Focus Areas */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">
                Areas of Interest
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {personalInfo.interests.map((interest, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm p-4 rounded-xl border border-purple-500/30 cursor-pointer"
                  >
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-4"></div>
                      <span className="text-gray-200 font-medium">{interest}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 1 }}
                className="mt-8 p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/20"
              >
                <p className="text-gray-300 italic">
                  "Passionate about leveraging technology to solve complex problems
                  and create meaningful impact through innovative solutions."
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
