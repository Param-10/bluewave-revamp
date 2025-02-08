
import { motion } from 'framer-motion';
import { Building2, Factory, ShoppingBag, HeartPulse } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      icon: Building2,
      title: "Enterprise Solutions",
      description: "Comprehensive enterprise-grade solutions for large organizations."
    },
    {
      icon: Factory,
      title: "Manufacturing",
      description: "Digital solutions for smart manufacturing and Industry 4.0."
    },
    {
      icon: ShoppingBag,
      title: "Retail",
      description: "Innovative solutions for modern retail experiences."
    },
    {
      icon: HeartPulse,
      title: "Healthcare",
      description: "Digital transformation solutions for healthcare providers."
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
          Our Solutions
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl hover-card glass-card"
            >
              <solution.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{solution.title}</h3>
              <p className="text-gray-600">{solution.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Solutions;
