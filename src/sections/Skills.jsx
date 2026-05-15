import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';
import skillsData from '../data/skills.json';
import * as SiIcons from 'react-icons/si';
import { motion } from 'framer-motion';

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading title="Keahlian" subtitle="Teknologi dan alat yang sering saya gunakan." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillsData.map((skill, index) => {
          const IconComponent = SiIcons[skill.icon] || SiIcons.SiCodeigniter; // Fallback
          return (
            <div 
              key={index}
              className="flex flex-col p-6 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-xl bg-background border border-border ${skill.color}`}>
                  <IconComponent className="text-3xl" />
                </div>
                <h4 className="font-bold text-foreground text-lg">{skill.name}</h4>
              </div>
              
              <div className="mt-auto">
                <div className="flex justify-between text-sm mb-1.5 font-medium">
                  <span className="text-muted-foreground">Kemahiran</span>
                  <span className="text-primary">{skill.percentage}%</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
