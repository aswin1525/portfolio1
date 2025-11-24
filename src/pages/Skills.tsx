import { motion } from "framer-motion";
import { useState } from "react";
import { Code2, Database, Palette, Brain, Server, Wrench } from "lucide-react";
import { containerVariants, itemVariants } from "@/utils/animations";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const categories = [
    { id: "frontend", name: "Frontend", icon: Code2, color: "neon-green" },
    { id: "backend", name: "Backend", icon: Server, color: "ocean-blue" },
    { id: "database", name: "Database", icon: Database, color: "neon-green" },
    { id: "design", name: "Design", icon: Palette, color: "ocean-blue" },
    { id: "ai_data", name: "AI & Data", icon: Brain, color: "neon-green" },
    { id: "tools", name: "Tools", icon: Wrench, color: "ocean-blue" },
  ];

  const skills = {
    frontend: [
      { name: "React", level: 90, description: "Component-based UI development" },
      { name: "Tailwind CSS", level: 95, description: "Utility-first styling" },
      { name: "HTML/CSS", level: 95, description: "Semantic markup & styling" },
      { name: "JavaScript", level: 88, description: "ES6+ features & DOM manipulation" },
    ],
    backend: [
      { name: "Java", level: 85, description: "Core & Advanced Java programming" },
      { name: "Spring Boot", level: 80, description: "Enterprise application development" },
      { name: "Python", level: 85, description: "Scripting & backend logic" },
      { name: "REST APIs", level: 88, description: "API design & integration" },
      { name: "C/C++", level: 75, description: "System programming basics" },
    ],
    database: [
      { name: "Supabase", level: 90, description: "Open source Firebase alternative" },
      { name: "MySQL", level: 85, description: "Relational database management" },
      { name: "PostgreSQL", level: 82, description: "Advanced object-relational database" },
    ],
    design: [
      { name: "Figma", level: 85, description: "UI/UX design & prototyping" },
      { name: "Canva", level: 90, description: "Graphic design & visual content" },
      { name: "Graphic Design", level: 80, description: "Visual communication principles" },
    ],
    ai_data: [
      { name: "Stable Diffusion", level: 85, description: "AI image generation models" },
      { name: "Prompt Engineering", level: 90, description: "Optimizing AI model outputs" },
      { name: "Midjourney", level: 88, description: "Generative art creation" },
      { name: "ML Basics", level: 75, description: "Foundational machine learning concepts" },
    ],
    tools: [
      { name: "VS Code", level: 95, description: "Primary code editor" },
      { name: "IntelliJ IDEA", level: 90, description: "Java development IDE" },
      { name: "Git & GitHub", level: 88, description: "Version control & collaboration" },
      { name: "Postman", level: 85, description: "API testing & documentation" },
    ],
  };

  const getColor = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat?.color === "neon-green" ? "text-neon-green" : "text-ocean-blue";
  };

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
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-neon bg-clip-text text-transparent"
          >
            Technical Skills
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            A comprehensive toolkit of modern technologies and creative skills
          </motion.p>
        </motion.div>

        {/* Category Navigation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl border transition-all duration-300 ${activeCategory === category.id
                  ? `bg-gradient-to-r from-${category.color} to-${category.color}/60 text-black border-transparent`
                  : "bg-white/5 backdrop-blur-sm border-white/20 text-gray-300 hover:border-white/40"
                }`}
            >
              <category.icon className="h-5 w-5" />
              <span className="font-medium">{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {skills[activeCategory as keyof typeof skills]?.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300"
            >
              <div className="mb-3">
                <h3 className={`text-lg font-semibold ${getColor(activeCategory)}`}>
                  {skill.name}
                </h3>
              </div>

              <p className="text-sm text-gray-400">{skill.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { number: "20+", label: "Technologies", color: "neon-green" },
            { number: "4+", label: "Projects", color: "ocean-blue" },
            { number: "100%", label: "Creative", color: "neon-green" },
            { number: "100%", label: "Passion", color: "ocean-blue" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className={`text-center p-6 bg-gradient-to-br from-card/60 to-card/40 backdrop-blur-sm border border-white/10 rounded-xl hover:border-${stat.color}/30 transition-all duration-300`}
            >
              <div className={`text-3xl font-bold text-${stat.color} mb-2 animate-glow-pulse`}>
                {stat.number}
              </div>
              <div className="text-gray-400 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Terminal-style Code Section */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="mt-16 bg-pure-black/80 backdrop-blur-sm border border-neon-green/30 rounded-xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-neon-green/20 to-ocean-blue/20 p-4 border-b border-white/10 flex items-center space-x-2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            <div className="text-sm text-gray-400 font-mono">skills.config.js</div>
          </div>
          <div className="p-6 font-mono text-sm">
            <div className="text-neon-green">const developer = {`{`}</div>
            <div className="ml-4 text-gray-300">name: <span className="text-ocean-blue">"Aswin M"</span>,</div>
            <div className="ml-4 text-gray-300">role: <span className="text-ocean-blue">"Developer | Creative Designer"</span>,</div>
            <div className="ml-4 text-gray-300">passionate_about: [</div>
            <div className="ml-8 text-ocean-blue">"Building scalable solutions",</div>
            <div className="ml-8 text-ocean-blue">"Creative problem solving",</div>
            <div className="ml-8 text-ocean-blue">"Modern web technologies",</div>
            <div className="ml-8 text-ocean-blue">"User experience design"</div>
            <div className="ml-4 text-gray-300">],</div>
            <div className="ml-4 text-gray-300">currently_learning: <span className="text-ocean-blue">"Always something new!"</span></div>
            <div className="text-neon-green">{`};`}</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;