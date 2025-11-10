import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiDocker,
  SiKubernetes,
  SiAmazon,
  SiMongodb,
  SiPytorch,
  SiTensorflow,
} from 'react-icons/si';
import { HiCode, HiChip, HiCloud, HiDatabase, HiBeaker } from 'react-icons/hi';
import skillsData from '../data/skills.json';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categoryIcons = {
    'Programming': HiCode,
    'Data Science & ML': HiChip,
    'Development & DevOps': HiCloud,
    'Databases & Operating Systems': HiDatabase,
    'Testing & Automation': HiBeaker,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="min-h-screen flex items-center py-20 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
          >
            A comprehensive toolkit spanning multiple domains of software engineering
          </motion.p>

          {/* Skills Categories */}
          <div className="space-y-12">
            {skillsData.categories.map((category, catIndex) => {
              const Icon = categoryIcons[category.name] || HiCode;
              return (
                <motion.div
                  key={catIndex}
                  variants={itemVariants}
                  className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-purple-500/20"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-purple-500/20 rounded-lg">
                      <Icon className="text-purple-400 text-2xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {category.name}
                    </h3>
                  </div>

                  {/* Skills Grid */}
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={
                          isInView
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0 }
                        }
                        transition={{
                          delay: catIndex * 0.2 + skillIndex * 0.05,
                          duration: 0.3,
                        }}
                        whileHover={{ scale: 1.1, y: -5 }}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm rounded-lg border border-purple-500/30 hover:border-purple-400 transition-all cursor-pointer"
                      >
                        <span className="text-gray-200 font-medium text-sm md:text-base">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Featured Skills Icons */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap justify-center gap-8 items-center"
          >
            {[
              { Icon: SiPython, color: 'text-blue-400' },
              { Icon: SiJavascript, color: 'text-yellow-400' },
              { Icon: SiReact, color: 'text-cyan-400' },
              { Icon: SiNodedotjs, color: 'text-green-400' },
              { Icon: SiDocker, color: 'text-blue-500' },
              { Icon: SiKubernetes, color: 'text-blue-600' },
              { Icon: SiAmazon, color: 'text-orange-400' },
              { Icon: SiMongodb, color: 'text-green-500' },
              { Icon: SiPytorch, color: 'text-red-500' },
              { Icon: SiTensorflow, color: 'text-orange-500' },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="opacity-50 hover:opacity-100 transition-opacity"
              >
                <item.Icon className={`text-4xl ${item.color}`} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
