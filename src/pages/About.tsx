import { motion } from "framer-motion";
import { Code2, Palette, Globe, Zap } from "lucide-react";
import { containerVariants, itemVariants } from "@/utils/animations";

const About = () => {

  const services = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building scalable web applications with modern technologies like React, Node.js, and cloud databases.",
    },
    {
      icon: Palette,
      title: "Creative Design",
      description: "Crafting stunning visual experiences that merge aesthetic appeal with functional usability.",
    },
    {
      icon: Globe,
      title: "Web Solutions",
      description: "Creating responsive, performant websites that deliver exceptional user experiences across all devices.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Pushing boundaries with cutting-edge technologies and creative problem-solving approaches.",
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-6 lg:px-8 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-16"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-neon-green to-ocean-blue bg-clip-text text-transparent"
          >
            About Me
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            A passionate developer who bridges the gap between code and creativity
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <div className="bg-gradient-to-r from-card/80 to-card/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-neon-green mb-4">My Story</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                I craft premium full-stack solutions with an eye for creative design. 
                From building scalable portals to designing posters that pop, I merge 
                code and creativity seamlessly.
              </p>
              <p className="text-gray-300 leading-relaxed">
                My journey began with a fascination for how technology can solve real-world 
                problems while looking absolutely stunning. Every project is an opportunity 
                to push boundaries and create something extraordinary.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-neon-green/20 to-ocean-blue/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 to-ocean-blue/5 rounded-3xl animate-pulse" />
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-4">Quick Facts</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                    <span>Full-Stack Developer & Creative Designer</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-ocean-blue rounded-full animate-pulse" />
                    <span>Passionate about scalable solutions</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                    <span>Expert in modern web technologies</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-ocean-blue rounded-full animate-pulse" />
                    <span>Creative problem solver</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-sm border border-white/10 rounded-xl p-6 group hover:border-neon-green/30 transition-all duration-300"
            >
              <div className="bg-gradient-to-r from-neon-green to-ocean-blue p-3 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default About;