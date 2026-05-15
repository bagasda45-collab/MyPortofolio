import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';
import educationData from '../data/education.json';
import { FiBook } from 'react-icons/fi';

export default function ExperienceEducation() {
  return (
    <SectionWrapper id="education">
      <div className="max-w-3xl mx-auto">
        {/* Education Timeline */}
        <div>
          <div className="flex items-center justify-center md:justify-start gap-3 mb-10">
            <div className="p-3 bg-primary/10 text-primary rounded-xl">
              <FiBook size={24} />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Pendidikan</h2>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {educationData.map((edu, index) => (
              <div key={edu.id} className="relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                {/* Timeline dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-secondary text-secondary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 relative">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                
                {/* Content */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2 gap-2">
                    <h3 className="font-bold text-lg text-foreground">{edu.school}</h3>
                    <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full shrink-0">
                      {edu.year}
                    </span>
                  </div>
                  <h4 className="text-muted-foreground font-medium">{edu.major}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
