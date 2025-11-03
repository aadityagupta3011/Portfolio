import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Award, ExternalLink, Trophy } from "lucide-react";

const Certificates = () => {
  const certificates = [
    {
      title: "Foundations of User Experience (UX) Design",
      issuer: "Google",
      icon: Award,
      link: "https://www.coursera.org/account/accomplishments/verify/0M09NURK9THX"
    },
    {
      title: "Scaling with Google Cloud Operations",
      issuer: "Google Cloud Skills Boost",
      icon: Award,
      link: "https://www.skills.google/public_profiles/17f206f7-dd13-4f62-bf6f-16764dd73097/badges/18223903" 
    },
    {
      title: "Web Development Certificate",
      issuer: "Professional Certification",
      icon: Award,
      link: "/Web_Development_certificate.pdf",
    },
  ];

  const achievements = [
    {
      title: "Finalist - Inter-College Ideathon",
      organization: "JECRC Jaipur",
      year: "2024",
      description: "Secured finalist position in competitive ideathon among multiple colleges",
    },
    {
  title: "Finalist - Hackathon",
  organization: "LPU University",
  year: "2025",
  description:
    "My team was in the finalist round of the hackathon, where we presented an innovative tech solution to a real-world problem, showcasing teamwork, creativity, and technical excellence.",
},
  ];

  return (
    <section id="certificates" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Certificates & <span className="text-primary">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12" />
        </motion.div>

        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Award className="text-primary" />
            Certifications
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certificates.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 group cursor-pointer">
                    <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">{cert.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{cert.issuer}</p>
                      {cert.link && (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary text-sm flex items-center gap-1 hover:underline"
                        >
                          View Certificate
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Trophy className="text-primary" />
            Achievements
          </h3>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Trophy className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">{achievement.title}</h4>
                      <p className="text-muted-foreground text-sm mb-2">
                        {achievement.organization} • {achievement.year}
                      </p>
                      <p className="text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
