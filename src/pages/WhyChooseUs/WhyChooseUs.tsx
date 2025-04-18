import { motion } from "framer-motion";
import { FaDollarSign, FaCar, FaHeadset } from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaDollarSign size={40} />,
      title: "Best Prices",
      description: "We offer the most competitive rates in the industry without hidden fees.",
    },
    {
      icon: <FaCar size={40}  className="text-green-600" />,
      title: "Wide Selection",
      description: "Choose from a vast collection of cars to suit every need and budget.",
    },
    {
      icon: <FaHeadset size={40} className="text-red-600" />,
      title: "24/7 Support",
      description: "Our customer support team is available round the clock to assist you.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-12 text-center">
      <h2 className="text-4xl font-bold text-gray-800 mb-8">Why Choose Us?</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center transition-all duration-300 hover:shadow-xl"
          >
            <div className="text-blue-600 mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
