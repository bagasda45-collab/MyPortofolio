import SectionWrapper from '../components/SectionWrapper';
import achievementsData from '../data/achievements.json';
import { FiAward } from 'react-icons/fi';

export default function Achievements() {
  if (!achievementsData || achievementsData.length === 0) return null;

  return (
    <SectionWrapper id="achievements" className="bg-primary text-primary-foreground rounded-3xl my-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">Prestasi & Penghargaan</h2>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievementsData.map(achievement => (
          <div 
            key={achievement.id}
            className="flex items-start gap-4 p-6 bg-background/10 backdrop-blur-sm rounded-2xl border border-primary-foreground/20 hover:bg-background/20 transition-colors"
          >
            <div className="p-3 bg-primary-foreground/20 rounded-full shrink-0">
              <FiAward size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight mb-1">{achievement.title}</h3>
              <p className="text-primary-foreground/80 text-sm">{achievement.event}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
