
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
          <h1 className="text-4xl font-bold mb-8">About CoEfficient</h1>
          <div className="space-y-6 text-gray-600">
            <p>
              CoEfficient is a leading technology solutions provider dedicated to transforming businesses through innovative digital solutions. With years of experience and a team of skilled professionals, we help organizations navigate the complex landscape of digital transformation.
            </p>
            <p>
              Our commitment to excellence and customer satisfaction has made us a trusted partner for businesses across various industries. We combine cutting-edge technology with industry best practices to deliver solutions that drive growth and efficiency.
            </p>
            <h2 className="text-2xl font-semibold mt-12 mb-4">Our Mission</h2>
            <p>
              To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital age.
            </p>
            <h2 className="text-2xl font-semibold mt-12 mb-4">Our Vision</h2>
            <p>
              To be the leading technology partner for businesses worldwide, known for our innovation, reliability, and commitment to customer success.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
