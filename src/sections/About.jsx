import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <SectionWrapper id="about" className="bg-muted/30 rounded-3xl my-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeading title="Tentang Saya" subtitle="Kenali saya lebih dekat." />
          <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
            <p>
              Halo! Nama saya Bagas Dizwar Asfas. Saya adalah seorang siswa jurusan Rekayasa Perangkat Lunak yang memiliki minat besar dalam pengembangan web, khususnya di bagian Frontend.
            </p>
            <p>
              Perjalanan coding saya dimulai dari rasa penasaran tentang bagaimana sebuah website dibuat, hingga akhirnya saya mendalami teknologi modern seperti React dan Tailwind CSS. Tujuan saya adalah menciptakan antarmuka yang tidak hanya terlihat indah, tetapi juga memberikan pengalaman pengguna yang intuitif.
            </p>
            <p>
              Di luar coding, saya menikmati mengeksplorasi tren desain UI/UX terbaru, membaca artikel teknologi, dan terus mengasah keterampilan saya melalui proyek-proyek nyata maupun kompetisi.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {/* Stats / Info Cards */}
          <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
            <h4 className="text-3xl font-bold text-primary mb-2">2+</h4>
            <p className="text-muted-foreground font-medium">Tahun Pengalaman</p>
          </div>
          <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
            <h4 className="text-3xl font-bold text-primary mb-2">10+</h4>
            <p className="text-muted-foreground font-medium">Proyek Selesai</p>
          </div>
          <div className="p-6 bg-card rounded-2xl border border-border shadow-sm col-span-2">
            <h4 className="text-xl font-bold text-foreground mb-2">Minat & Hobi</h4>
            <div className="flex flex-wrap gap-2 mt-3">
              {['Web Design', 'UI/UX', 'Open Source', 'Musik', 'Game'].map((hobby) => (
                <span key={hobby} className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full">
                  {hobby}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
