import { motion } from 'framer-motion';
import { Code, Database, Globe, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored software solutions designed to meet your specific business needs and challenges.",
      gradient: "from-[#09649c20] to-[#09649c10]"
    },
    {
      icon: Database,
      title: "Data Analytics & AI",
      description: "Transform your data into actionable insights with our advanced analytics and AI solutions.",
      gradient: "from-[#09649c10] to-[#09649c20]"
    },
    {
      icon: Globe,
      title: "Digital Transformation",
      description: "Comprehensive digital transformation strategies to modernize your business operations.",
      gradient: "from-[#09649c20] to-[#09649c10]"
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Protect your digital assets with our comprehensive security solutions and best practices.",
      gradient: "from-[#09649c10] to-[#09649c20]"
    }
  ];

  return (
    <div className="pt-16">
      <div className="container mx-auto px-4 py-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-16 gradient-text"
        >
          Our Services
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-8 rounded-xl bg-gradient-to-br ${service.gradient} hover-card hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
            >
              <div className="relative z-10">
                <service.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;

