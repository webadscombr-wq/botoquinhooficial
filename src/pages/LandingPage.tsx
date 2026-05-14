import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import HeroSection from '../sections/HeroSection';
import ValorSection from '../sections/ValorSection';
import DorSection from '../sections/DorSection';
import ResultadosSection from '../sections/ResultadosSection';
import PlanosSection, { PlanoData } from '../sections/PlanosSection';
import ProvaSocialSection from '../sections/ProvaSocialSection';
import UrgenciaSection from '../sections/UrgenciaSection';
import Footer from '../sections/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import WhatsAppModal from '../components/WhatsAppModal';
import { trackEvent } from '../lib/supabase';

export default function LandingPage() {
  const [showFloatingNav, setShowFloatingNav] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalData, setModalData] = useState({
    contexto: '',
    planoNome: '',
    valorPix: '',
    valorParcelado: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setScrollProgress(scrollPercent);

      setShowFloatingNav(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll);
    trackEvent('page_view', { page: 'landing' });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    trackEvent('scroll_to_top');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    trackEvent('nav_click', { section: id });
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleWhatsAppClick = (planoData?: PlanoData) => {
    if (planoData) {
      trackEvent('whatsapp_button_click', { context: 'plano', plano: planoData.nome });
      setModalData({
        contexto: planoData.contexto,
        planoNome: planoData.nome,
        valorPix: planoData.valorPix,
        valorParcelado: planoData.valorParcelado
      });
    } else {
      trackEvent('whatsapp_button_click', { context: 'generic' });
      setModalData({
        contexto: '',
        planoNome: '',
        valorPix: '',
        valorParcelado: ''
      });
    }
    setShowWhatsAppModal(true);
  };

  return (
    <div className="relative">
      <div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {showFloatingNav && (
        <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-md z-40 transition-all duration-300 animate-fade-in">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="/logo-vertical-.png" alt="Botoquinho Club" className="h-10 w-auto" />
              </div>

              <div className="hidden md:block text-primary font-semibold text-lg">
                Botoquinho Club
              </div>

              <button
                className="md:hidden text-primary"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>

              <div className="hidden md:flex items-center gap-6">
                <button
                  onClick={() => scrollToSection('beneficios')}
                  className="text-primary hover:text-accent transition-colors font-medium"
                >
                  Benefícios
                </button>
                <button
                  onClick={() => scrollToSection('planos')}
                  className="text-primary hover:text-accent transition-colors font-medium"
                >
                  Planos
                </button>
              </div>
            </div>

            <div className="md:hidden text-center text-primary font-semibold text-sm mt-2">
              Botoquinho Club
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-cream/20 py-4 px-4 space-y-3 bg-white/95">
              <button
                onClick={() => scrollToSection('beneficios')}
                className="block w-full text-left px-4 py-3 text-primary hover:bg-cream/50 rounded-lg transition-colors font-medium"
              >
                Benefícios
              </button>
              <button
                onClick={() => scrollToSection('planos')}
                className="block w-full text-left px-4 py-3 text-primary hover:bg-cream/50 rounded-lg transition-colors font-medium"
              >
                Planos
              </button>
            </div>
          )}
        </nav>
      )}

      <main>
        <HeroSection />
        <ValorSection />
        <DorSection />
        <ResultadosSection />
        <PlanosSection onPlanoClick={handleWhatsAppClick} />
        <ProvaSocialSection />
        <UrgenciaSection onCtaClick={handleWhatsAppClick} />
      </main>

      <Footer />

      <WhatsAppButton onClick={handleWhatsAppClick} />

      <WhatsAppModal
        isOpen={showWhatsAppModal}
        onClose={() => setShowWhatsAppModal(false)}
        contexto={modalData.contexto}
        planoNome={modalData.planoNome}
        valorPix={modalData.valorPix}
        valorParcelado={modalData.valorParcelado}
      />

      {showFloatingNav && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-highlight text-white p-3 rounded-full shadow-xl hover:scale-105 transition-all duration-300 z-40 animate-fade-in flex items-center justify-center"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
