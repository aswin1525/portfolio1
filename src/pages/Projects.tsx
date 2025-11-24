import { motion } from "framer-motion";
import { ExternalLink, Github, Database, BarChart3, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { containerVariants, itemVariants } from "@/utils/animations";

const Projects = () => {

  const projects = [
    {
      title: "Attendance & CAT Marks Portal",
      description: "Student–staff portal with login, attendance dashboard, CAT marks analytics, and staff data-entry system.",
      tech: ["React", "Supabase", "Tailwind CSS"],
      icon: Database,
      gradient: "neon",
      features: [
        "Student/Staff Login",
        "Attendance Dashboard",
        "Marks Analytics",
        "Data Entry System"
      ],
    },
    {
      title: "AI Image Generation System",
      description: "Implemented AI-driven image generation workflows using Stable Diffusion and prompt engineering for creative outputs.",
      tech: ["Stable Diffusion", "Python", "Prompt Engineering"],
      icon: Palette,
      gradient: "neon-reverse",
      features: [
        "Text-to-Image Generation",
        "Creative Automation",
        "Prompt Engineering",
        "High Quality Outputs"
      ],
    },
    {
      title: "Sentiment Analyzer",
      description: "Python-based sentiment analysis using VADER, word clouds, charts, and CSV dataset handling.",
      tech: ["Python", "VADER", "Data Visualization"],
      icon: BarChart3,
      gradient: "neon",
      features: [
        "Sentiment Analysis",
        "Word Clouds",
        "Chart Visualization",
        "CSV Handling"
      ],
    },
    {
      title: "Personal Portfolio",
      description: "Responsive personal portfolio showcasing projects and artwork.",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      icon: ExternalLink,
      gradient: "neon-reverse",
      features: [
        "Responsive Design",
        "Project Showcase",
        "Interactive UI",
        "Modern Aesthetics"
      ],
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
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-neon bg-clip-text text-transparent"
          >
            Featured Projects
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            A collection of innovative solutions that showcase my passion for technology and design
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
            >
              {/* Project Info */}
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg bg-gradient-${project.gradient}`}>
                      <project.icon className="h-6 w-6 text-black" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                  </div>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-neon-green">Key Features</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-gray-400">
                        <div className="w-1.5 h-1.5 bg-ocean-blue rounded-full" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-neon-green">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button
                    variant="default"
                    className="bg-gradient-neon text-black hover:opacity-90 transition-opacity duration-300"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Project
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 transition-colors duration-300"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>

              {/* Project Visual */}
              <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <motion.div
                  whileHover={{ rotateY: 5, rotateX: 5 }}
                  className="relative group perspective-1000"
                >
                  <div className={`absolute inset-0 bg-gradient-${project.gradient} rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />
                  <div className="relative bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 aspect-video flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <project.icon className="h-16 w-16 mx-auto text-white/60" />
                      <div className="space-y-2">
                        <div className="h-2 bg-white/20 rounded-full" />
                        <div className="h-2 bg-white/10 rounded-full w-3/4 mx-auto" />
                        <div className="h-2 bg-white/10 rounded-full w-1/2 mx-auto" />
                      </div>
                      <div className={`text-xs text-white/60 bg-gradient-${project.gradient} bg-clip-text text-transparent font-mono`}>
                        PROJECT PREVIEW
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="text-center mt-16 p-8 bg-gradient-to-r from-card/60 to-card/40 backdrop-blur-sm border border-white/10 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Start Your Project?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Let's collaborate to bring your ideas to life with cutting-edge technology and creative design.
          </p>
          <Button
            size="lg"
            className="bg-gradient-neon text-black hover:opacity-90 transition-opacity duration-300"
          >
            Get In Touch
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;