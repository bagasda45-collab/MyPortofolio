import { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';
import Modal from '../components/Modal';
import certificatesData from '../data/certificates.json';
import { FiSearch, FiZoomIn, FiExternalLink, FiFileText } from 'react-icons/fi';

export default function Certificates() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCert, setSelectedCert] = useState(null);

  const filteredCerts = certificatesData.filter(cert => 
    cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cert.issuer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SectionWrapper id="certificates" className="bg-muted/30 rounded-3xl my-20">
      <SectionHeading title="Sertifikat" subtitle="Bukti pencapaian dan pembelajaran saya." />
      
      {/* Search Bar */}
      <div className="relative max-w-md mx-auto md:mx-0 mb-10">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FiSearch className="text-muted-foreground" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-border rounded-full bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow shadow-sm"
          placeholder="Cari sertifikat..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCerts.map(cert => {
          const isPdf = cert.image.toLowerCase().endsWith('.pdf');
          
          return (
            <div 
              key={cert.id}
              className="group relative bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col"
              onClick={() => setSelectedCert(cert)}
            >
              <div className="aspect-[4/3] overflow-hidden relative bg-muted">
                {isPdf ? (
                  <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground bg-secondary/50">
                    <FiFileText size={48} className="mb-2 text-primary/70" />
                    <span className="text-sm font-medium">Dokumen PDF</span>
                  </div>
                ) : (
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                )}
                
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="bg-background/80 backdrop-blur-sm p-3 rounded-full text-foreground shadow-lg">
                    <FiZoomIn size={24} />
                  </div>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-foreground line-clamp-2 mb-1">{cert.title}</h3>
                <div className="mt-auto flex justify-between items-center text-sm text-muted-foreground pt-2">
                  <span className="truncate pr-2">{cert.issuer}</span>
                  <span className="shrink-0">{cert.date}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCerts.length === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          Sertifikat tidak ditemukan.
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={!!selectedCert} onClose={() => setSelectedCert(null)}>
        {selectedCert && (
          <div className="bg-card flex flex-col h-full">
            <div className="w-full bg-muted relative">
              {selectedCert.image.toLowerCase().endsWith('.pdf') ? (
                <iframe 
                  src={`${selectedCert.image}#view=FitH`} 
                  className="w-full h-[70vh] border-0" 
                  title={selectedCert.title}
                />
              ) : (
                <div className="flex justify-center items-center p-4">
                  <img 
                    src={selectedCert.image} 
                    alt={selectedCert.title} 
                    className="max-w-full h-auto max-h-[70vh] object-contain shadow-sm rounded-lg"
                  />
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-border shrink-0">
              <h2 className="text-2xl font-bold text-foreground mb-2">{selectedCert.title}</h2>
              <p className="text-muted-foreground mb-4">Diterbitkan oleh <span className="font-medium text-foreground">{selectedCert.issuer}</span> pada {selectedCert.date}</p>
              {selectedCert.verificationUrl !== "#" && (
                <a 
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
                >
                  <FiExternalLink /> Verifikasi Sertifikat
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </SectionWrapper>
  );
}
