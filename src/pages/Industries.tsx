
import { motion } from 'framer-motion';
import { Building, Briefcase, Bus, Lightbulb } from 'lucide-react';

const Industries = () => {
  const industries = [
    {
      icon: Building,
      title: "Banking & Finance",
      description: "Digital solutions for modern banking and financial services.",
      gradient: "from-[#FDE1D3] to-[#FEF7CD]"
    },
    {
      icon: Briefcase,
      title: "Insurance",
      description: "Technology solutions for the insurance sector.",
      gradient: "from-[#E5DEFF] to-[#D3E4FD]"
    },
    {
      icon: Bus,
      title: "Transportation",
      description: "Smart solutions for transportation and logistics.",
      gradient: "from-[#F2FCE2] to-[#FEC6A1]"
    },
    {
      icon: Lightbulb,
      title: "Energy & Utilities",
      description: "Digital transformation for energy and utility companies.",
      gradient: "from-[#FFDEE2] to-[#E5DEFF]"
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
          Industries We Serve
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-8 rounded-xl bg-gradient-to-br ${industry.gradient} hover-card hover:shadow-xl transition-all duration-300`}
            >
              <industry.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">{industry.title}</h3>
              <p className="text-gray-700">{industry.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Industries;

