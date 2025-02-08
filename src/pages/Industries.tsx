
import { motion } from 'framer-motion';
import { Building, Briefcase, Bus, Lightbulb } from 'lucide-react';

const Industries = () => {
  const industries = [
    {
      icon: Building,
      title: "Banking & Finance",
      description: "Digital solutions for modern banking and financial services."
    },
    {
      icon: Briefcase,
      title: "Insurance",
      description: "Technology solutions for the insurance sector."
    },
    {
      icon: Bus,
      title: "Transportation",
      description: "Smart solutions for transportation and logistics."
    },
    {
      icon: Lightbulb,
      title: "Energy & Utilities",
      description: "Digital transformation for energy and utility companies."
    }
  ];

  return (
    <div className="pt-16">
      <div className="container mx-auto px-4 py-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Industries We Serve
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl hover-card glass-card"
            >
              <industry.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{industry.title}</h3>
              <p className="text-gray-600">{industry.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Industries;
