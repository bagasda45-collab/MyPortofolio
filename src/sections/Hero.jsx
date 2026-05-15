import { Link } from 'react-scroll';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import SectionWrapper from '../components/SectionWrapper';

export default function Hero() {
  return (
    <SectionWrapper id="home" className="pt-32 pb-20 min-h-screen flex items-center">
      <div className="flex flex-col md:flex-row items-center gap-12 w-full">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h2 className="text-xl md:text-2xl font-medium text-primary">
            Halo, Saya
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
            Bagas Dizwar Asfas
          </h1>
          <h3 className="text-2xl md:text-3xl text-muted-foreground font-medium">
            Frontend Web Developer
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed">
            Saya seorang pengembang web yang berfokus pada pembuatan antarmuka pengguna yang bersih, modern, dan responsif. Berdedikasi untuk menulis kode yang efisien dan menciptakan pengalaman digital yang luar biasa.
          </p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
            <a
              href="/cv.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
            >
              <FiDownload size={20} />
              Download CV
            </a>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground font-medium rounded-full hover:bg-muted transition-colors cursor-pointer border border-border"
            >
              Lihat Proyek
              <FiArrowRight size={20} />
            </Link>
          </div>
        </div>
        
        <div className="flex-1 flex justify-center md:justify-end relative">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-background shadow-2xl overflow-hidden z-10">
            <img 
              src="/profil.jpg" 
              alt="Foto Profil Bagas" 
              className="w-full h-full object-cover bg-muted"
              onError={(e) => {
                e.target.onerror = null; 
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            {/* Fallback jika gambar tidak ditemukan */}
            <div className="absolute inset-0 bg-muted hidden items-center justify-center text-muted-foreground text-4xl font-bold">
              Foto
            </div>
          </div>
          {/* Decorative background circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[22rem] md:h-[22rem] bg-primary/20 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </SectionWrapper>
  );
}
