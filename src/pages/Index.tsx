import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, Palette, Zap, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { containerVariants, itemVariants } from "@/utils/animations";

const Index = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative z-20">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 via-transparent to-ocean-blue/5" />
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl mx-auto relative z-10"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <div className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/20 rounded-full text-sm text-foreground/60 mb-6">
              <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse mr-2" />
              Available for new projects
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            style={{ 
              background: 'linear-gradient(135deg, hsl(var(--neon-green)), hsl(var(--ocean-blue)))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 20px hsl(var(--neon-green) / 0.5))'
            }}
          >
            Aswin M
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-8"
            style={{ 
              color: 'hsl(var(--neon-green))',
              textShadow: '0 0 20px hsl(var(--neon-green) / 0.5)'
            }}
          >
            Full-Stack Developer
            <span className="mx-2" style={{ color: 'hsl(var(--ocean-blue))' }}>|</span>
            <span style={{ color: 'hsl(var(--ocean-blue))', textShadow: '0 0 20px hsl(var(--ocean-blue) / 0.5)' }}>Creative Designer</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed"
            style={{ 
              color: 'hsl(var(--ocean-blue))',
              textShadow: '0 0 10px hsl(var(--ocean-blue) / 0.2)'
            }}
          >
            I craft premium full-stack solutions with an eye for creative design. 
            From building scalable portals to designing posters that pop, 
            I merge code and creativity seamlessly.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to="/projects">
              <Button
                size="lg"
                className="bg-gradient-to-r from-neon-green to-ocean-blue text-black hover:opacity-90 transition-all duration-300 text-lg px-8 py-6 group"
              >
                View My Work
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-foreground hover:bg-white/10 hover:border-neon-green/50 transition-all duration-300 text-lg px-8 py-6"
              >
                Get In Touch
              </Button>
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
            >
              <div className="w-1 h-3 bg-neon-green rounded-full mt-2 animate-pulse" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { number: "15+", label: "Projects Completed", icon: Code2, color: "neon-green" },
              { number: "3+", label: "Years Experience", icon: Zap, color: "ocean-blue" },
              { number: "100%", label: "Passion Driven", icon: Palette, color: "neon-green" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 bg-gradient-to-br from-card/60 to-card/40 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${
                  stat.color === "neon-green" 
                    ? "from-neon-green to-neon-green/60" 
                    : "from-ocean-blue to-ocean-blue/60"
                } mb-4`}>
                  <stat.icon className="h-8 w-8 text-black" />
                </div>
                <div className="text-4xl font-bold mb-2 animate-glow-pulse" style={{
                  color: `hsl(var(--${stat.color}))`
                }}>
                  {stat.number}
                </div>
                <div className="font-medium" style={{
                  color: `hsl(var(--${stat.color}))`,
                  textShadow: `0 0 8px hsl(var(--${stat.color}) / 0.3)`
                }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ 
              background: 'linear-gradient(135deg, hsl(var(--neon-green)), hsl(var(--ocean-blue)))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 15px hsl(var(--neon-green) / 0.3))'
            }}>
              Featured Projects
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ 
              color: 'hsl(var(--neon-green))',
              textShadow: '0 0 10px hsl(var(--neon-green) / 0.3)'
            }}>
              A glimpse into my latest work combining technology and creativity
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "College Portal",
                description: "Attendance & marks management system",
                tech: "React • Supabase",
                gradient: "from-neon-green to-ocean-blue",
              },
              {
                title: "IPL Dashboard",
                description: "Interactive auction analytics",
                tech: "Power BI • React",
                gradient: "from-ocean-blue to-neon-green",
              },
              {
                title: "RDR2 Gallery",
                description: "Digital fan art showcase",
                tech: "React • Framer Motion",
                gradient: "from-neon-green/80 to-ocean-blue/80",
              },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group cursor-pointer"
              >
                <div className="relative bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                  <div className="relative z-10">
                    <div className={`w-full h-32 bg-gradient-to-r ${project.gradient} rounded-xl mb-4 opacity-20`} />
                    <h3 className="text-xl font-bold mb-2" style={{ 
                      color: 'hsl(var(--neon-green))',
                      textShadow: '0 0 10px hsl(var(--neon-green) / 0.3)'
                    }}>{project.title}</h3>
                    <p className="mb-4" style={{ 
                      color: 'hsl(var(--ocean-blue))',
                      textShadow: '0 0 8px hsl(var(--ocean-blue) / 0.2)'
                    }}>{project.description}</p>
                    <div className="text-sm font-mono" style={{ 
                      color: 'hsl(var(--neon-green))',
                      textShadow: '0 0 5px hsl(var(--neon-green) / 0.4)'
                    }}>{project.tech}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/projects">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-foreground hover:bg-white/10 hover:border-neon-green/50 transition-all duration-300"
              >
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-card/60 to-card/40 backdrop-blur-sm border border-white/10 rounded-3xl p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-green/5 to-ocean-blue/5 rounded-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ 
                background: 'linear-gradient(135deg, hsl(var(--neon-green)), hsl(var(--ocean-blue)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 15px hsl(var(--neon-green) / 0.3))'
              }}>
                Ready to bring your ideas to life?
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ 
                color: 'hsl(var(--neon-green))',
                textShadow: '0 0 10px hsl(var(--neon-green) / 0.2)'
              }}>
                Let's collaborate to create something extraordinary together. 
                From concept to deployment, I'll help you build the future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-neon-green to-ocean-blue text-black hover:opacity-90 transition-all duration-300 px-8 py-6"
                  >
                    Start a Project
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-foreground hover:bg-white/10 transition-all duration-300 px-8 py-6"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
