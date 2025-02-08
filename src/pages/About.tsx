
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-16">
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-8 gradient-text">About CoEfficient</h1>
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-xl service-card-gradient hover-card"
            >
              <p className="text-gray-700 leading-relaxed">
                CoEfficient is a leading technology solutions provider dedicated to transforming businesses through innovative digital solutions. With years of experience and a team of skilled professionals, we help organizations navigate the complex landscape of digital transformation.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-xl bg-gradient-to-r from-[#D3E4FD] to-[#F1F0FB] hover-card"
            >
              <p className="text-gray-700 leading-relaxed">
                Our commitment to excellence and customer satisfaction has made us a trusted partner for businesses across various industries. We combine cutting-edge technology with industry best practices to deliver solutions that drive growth and efficiency.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="p-8 rounded-xl bg-gradient-to-br from-[#FDE1D3] to-[#E5DEFF] hover-card"
              >
                <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Mission</h2>
                <p className="text-gray-700">
                  To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital age.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="p-8 rounded-xl bg-gradient-to-br from-[#E5DEFF] to-[#FFDEE2] hover-card"
              >
                <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Vision</h2>
                <p className="text-gray-700">
                  To be the leading technology partner for businesses worldwide, known for our innovation, reliability, and commitment to customer success.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;

