import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Lovely Professional University",
      period: "2025 - 2027",
      status: "Pursuing",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Mahatma Jyoti Rao Phule University",
      period: "2022 - 2025",
      grade: "72%",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm a web developer pursuing a Master's in Computer Applications at Lovely Professional University. 
              I specialize in <span className="text-primary font-semibold">React</span>, <span className="text-primary font-semibold">Node.js</span>, 
              and modern frontend frameworks to craft responsive, scalable, and creative digital solutions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With a passion for clean code and elegant user interfaces, I strive to build applications 
              that not only work flawlessly but also provide an exceptional user experience.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="text-primary" />
              Education
            </h3>
            {education.map((edu, index) => (
              <Card key={index} className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
                <h4 className="font-semibold text-lg mb-2">{edu.degree}</h4>
                <p className="text-muted-foreground mb-1">{edu.institution}</p>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{edu.period}</span>
                  {edu.grade && (
                    <span className="text-primary font-medium">{edu.grade}</span>
                  )}
                  {edu.status && (
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {edu.status}
                    </span>
                  )}
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
