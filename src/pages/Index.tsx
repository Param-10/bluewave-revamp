
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, BarChart3, Laptop2, MessageSquare, ArrowDown } from 'lucide-react';

const Index = () => {
  const [isHovered, setIsHovered] = useState<number | null>(null);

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
    <div className="min-h-screen pt-16">
      <section className="relative h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 hero-gradient opacity-50" />
        <div className="container mx-auto px-4 z-10">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="text-5xl md:text-7xl font-bold mb-6 gradient-text"
            >
              CoEfficient
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-600 mb-8"
            >
              Transforming Ideas into Digital Reality
            </motion.p>
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-gradient-to-r from-[#1EAEDB] to-[#0EA5E9] text-white px-8 py-3 rounded-full transition-all duration-300 flex items-center gap-2 mx-auto shadow-lg hover:shadow-[#1EAEDB]/20"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-6 h-6 text-[#1EAEDB]" />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-20 bg-gradient-to-b from-[#D3E4FD]/50 to-white">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-16 gradient-text"
          >
            Our Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="p-6 rounded-xl service-card-gradient shadow-lg hover:shadow-xl transition-all duration-300 border border-[#D3E4FD] relative overflow-hidden group"
                onMouseEnter={() => setIsHovered(index)}
                onMouseLeave={() => setIsHovered(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#1EAEDB]/5 to-[#0EA5E9]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <service.icon 
                  className={`w-12 h-12 mb-4 text-[#1EAEDB] transition-all duration-300 ${
                    isHovered === index ? 'scale-110 rotate-6' : ''
                  }`}
                />
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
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

      <section className="py-20 bg-gradient-to-b from-white to-[#D3E4FD]/30">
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
              className="bg-white/80 backdrop-blur-sm rounded-xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300 gradient-border"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    placeholder="Name"
                    className="w-full px-4 py-3 rounded-lg border border-[#D3E4FD] focus:outline-none focus:ring-2 focus:ring-[#1EAEDB]/50 focus:border-transparent transition-all duration-300"
                  />
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 rounded-lg border border-[#D3E4FD] focus:outline-none focus:ring-2 focus:ring-[#1EAEDB]/50 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  placeholder="Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-[#D3E4FD] focus:outline-none focus:ring-2 focus:ring-[#1EAEDB]/50 focus:border-transparent transition-all duration-300"
                />
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-[#1EAEDB] to-[#0EA5E9] text-white py-3 rounded-lg hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-[#1EAEDB]/20"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

