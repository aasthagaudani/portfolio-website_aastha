import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiAcademicCap, HiLocationMarker, HiCalendar } from 'react-icons/hi';
import educationData from '../data/education.json';

const Education = () => {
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
      id="education"
      ref={ref}
      className="min-h-screen flex items-center py-20 bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Education
            </span>
          </motion.h2>

          {/* Education Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group"
              >
                <div className="h-full bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="inline-flex p-4 bg-purple-500/20 rounded-xl group-hover:scale-110 transition-transform">
                      <HiAcademicCap className="text-purple-400 text-4xl" />
                    </div>
                  </div>

                  {/* Degree */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                    {edu.degree}
                  </h3>

                  {/* School */}
                  <p className="text-purple-400 font-semibold mb-4 text-lg">
                    {edu.school}
                  </p>

                  {/* Location & Date */}
                  <div className="space-y-2 text-gray-400">
                    <div className="flex items-center gap-2">
                      <HiLocationMarker className="text-purple-400" />
                      <span>{edu.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <HiCalendar className="text-purple-400" />
                      <span>{edu.graduationDate}</span>
                    </div>
                  </div>

                  {/* GPA if available */}
                  {edu.gpa && (
                    <div className="mt-4 pt-4 border-t border-purple-500/20">
                      <p className="text-gray-300">
                        <span className="text-purple-400 font-semibold">GPA:</span>{' '}
                        {edu.gpa}
                      </p>
                    </div>
                  )}

                  {/* Relevant Courses if available */}
                  {edu.relevantCourses && edu.relevantCourses.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-purple-500/20">
                      <p className="text-purple-400 font-semibold mb-2">
                        Relevant Courses:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.relevantCourses.map((course, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
