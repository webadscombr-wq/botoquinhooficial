import Button from '../components/Button';
import { trackEvent } from '../lib/supabase';

export default function HeroSection() {
  const scrollToSection = (id: string, eventName: string) => {
    trackEvent(eventName, { section: id });
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-cream px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/dra-giovanna.png"
          alt="Dra. Giovanna"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/60 to-cream/90"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="flex justify-center mb-12 mt-32" style={{ marginTop: '2cm' }}>
          <img src="/logo-vertical-.png" alt="Logo Botoquinho Club" className="h-12 md:h-16 w-auto" />
        </div>

        <h1 className="text-4xl md:text-6xl font-semibold text-primary leading-tight" style={{ marginTop: '9cm' }}>
          Procedimentos Estéticos garantidos o ano todo?
        </h1>

        <p className="text-xl md:text-2xl font-light text-white max-w-2xl mx-auto">
          Sim! Faça parte do nosso Botoquinho Club e garanta seus procedimentos estéticos sempre em dia o ano todo. Valor acessível, sem surpresas no orçamento e exclusividades da clínica é só pra quem faz parte do B.Club.
        </p>

        <div className="flex justify-center items-center pt-8">
          <Button
            variant="secondary"
            onClick={() => scrollToSection('planos', 'cta_hero_secondary')}
          >
            Conhecer os Planos
          </Button>
        </div>
      </div>
    </section>
  );
}
