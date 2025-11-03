import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Briefcase, ExternalLink } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
  role: "Freelance Developer",
  company: "Nirvaan Services",
  period: "June 2025 - July 2025",
  description:
    "Developed a complete, responsive, and SEO-optimized website for a service-based company using React, Vite, Firebase, and EmailJS. Designed interactive layouts with animations, implemented reusable components, and integrated dynamic content for scalability. Collaborated directly with the client to transform business requirements into an engaging digital experience, improving performance, accessibility, and overall user engagement.",
  link: "https://nirvaanservices.in/",
  technologies: ["React", "Vite", "Firebase", "EmailJS", "Tailwind CSS"],
},
{
  role: "MERN Stack Intern",
  company: "Takmon Boost",
  period: "September 2024 - December 2024",
  description:
    "Contributed to the development and optimization of responsive web applications using React, Vite, and Tailwind CSS. Enhanced UI/UX through clean component architecture and pixel-perfect design implementations. Collaborated within an Agile environment, utilizing Git/GitHub for version control and delivering SEO-friendly, high-performance websites that improved client visibility and engagement metrics.",
  technologies: ["React", "Vite", "Tailwind CSS", "SEO", "UI/UX Design"],
},
     
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Work <span className="text-primary">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12" />
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg w-fit">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-xl font-semibold">{exp.role}</h3>
                      <span className="text-sm text-muted-foreground">{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <p className="text-primary font-medium">{exp.company}</p>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary/80 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-md text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
