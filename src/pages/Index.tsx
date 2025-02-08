import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Code, BarChart3, Laptop2, MessageSquare, ArrowDown, Globe, Rocket, Shield, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const [isHovered, setIsHovered] = useState<number | null>(null);

  const navigate = useNavigate();

  const services = [
    {
      title: "Custom Software Development",
      icon: Code,
      description: "Tailored solutions to meet your unique business needs"
    },
    {
      title: "Data Analytics",
      icon: BarChart3,
      description: "Transform your data into actionable insights"
    },
    {
      title: "IT Consulting",
      icon: MessageSquare,
      description: "Expert guidance for your digital transformation"
    },
    {
      title: "Enterprise Solutions",
      icon: Laptop2,
      description: "Scalable solutions for growing businesses"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pb-24">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 bg-gradient-to-b from-[#09649c10] to-[#09649c01] z-0"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Transforming Business Through
              <span className="block mt-4">Innovation</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              End-to-end IT solutions partner for global enterprises and tech disruptors
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/contact')}
              className="bg-[#09649c] text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#085a8f] transition-colors duration-300"
            >
              Start Your Digital Journey
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 relative px-6">
        <motion.div 
          style={{ y: y2 }}
          className="absolute inset-0 bg-gradient-to-r from-[#09649c05] to-[#09649c15]"
        />
        
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-bold mb-6 gradient-text">
                Pioneering Technology Solutions Since 2013
              </h2>
              <p className="text-gray-600 text-lg">
                CoEfficient Software provides cutting-edge end-to-end IT solutions, 
                partnering with global clients to conceptualize and realize 
                technology-driven business transformations.
              </p>
              <div className="flex gap-4 mt-8 justify-center">
                <Rocket className="w-12 h-12 text-[#09649c]" />
                <Shield className="w-12 h-12 text-[#09649c]" />
                <Globe className="w-12 h-12 text-[#09649c]" />
                <Users className="w-12 h-12 text-[#09649c]" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value Proposition Section - only 3 cards remain */}
      <section className="py-24 bg-gradient-to-b from-white to-[#f8fafc] px-6">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-16 gradient-text"
          >
            Our Strategic Approach
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Digital Transformation",
                description: "Implementing future-ready technology strategies",
                icon: <Globe className="w-8 h-8" />
              },
              {
                title: "Innovation Partnership",
                description: "Co-creating disruptive technology solutions",
                icon: <Rocket className="w-8 h-8" />
              },
              {
                title: "Secure Ecosystems",
                description: "Building protected digital environments",
                icon: <Shield className="w-8 h-8" />
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="p-8 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-[#09649c] mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold mb-8 gradient-text"
            >
              Why Choose CoEfficient?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-600 mb-12"
            >
              We combine innovation with expertise to deliver solutions that drive your business forward. Our commitment to excellence and customer satisfaction sets us apart.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-b from-white to-[#f8fafc]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold text-center mb-12 gradient-text"
            >
              Get in Touch
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/80 backdrop-blur-sm rounded-xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300"
              style={{
                background: 'linear-gradient(white, white) padding-box, linear-gradient(to right, #09649c, #085a8f) border-box',
                border: '2px solid transparent'
              }}
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    placeholder="Name"
                    className="w-full px-4 py-3 rounded-lg border border-[#09649c] focus:outline-none focus:ring-2 focus:ring-[#09649c]/50 focus:border-transparent transition-all duration-300"
                  />
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 rounded-lg border border-[#09649c] focus:outline-none focus:ring-2 focus:ring-[#09649c]/50 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  placeholder="Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-[#09649c] focus:outline-none focus:ring-2 focus:ring-[#09649c]/50 focus:border-transparent transition-all duration-300"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-[#09649c] text-white py-3 rounded-lg font-medium hover:bg-[#085a8f] transition-colors duration-300"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* New Footer */}
      <footer className="bg-[#09649c] text-white py-8 mt-12 px-6">
        <div className="container mx-auto text-center">
          <p className="text-sm opacity-90">
            © {new Date().getFullYear()} CoEfficient Software. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

