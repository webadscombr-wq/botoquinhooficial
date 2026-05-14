import { Crown, Heart, Sparkles } from 'lucide-react';
import Card from '../components/Card';
import { useEffect, useRef, useState } from 'react';

const pilares = [
  {
    icon: Crown,
    titulo: 'Exclusividade',
    descricao: 'Faça parte de um clube limitado com atendimento diferenciado e agendamento prioritário.'
  },
  {
    icon: Heart,
    titulo: 'Acessibilidade',
    descricao: 'Preço fixo mensal que cabe no seu orçamento. Sem surpresas, sem preocupações com valores avulsos.'
  },
  {
    icon: Sparkles,
    titulo: 'Naturalidade',
    descricao: 'Resultados naturais e harmoniosos com profissionais especializados. Beleza que realça quem você é.'
  }
];

export default function ValorSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="beneficios"
      className="py-20 px-4 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-primary mb-4">
            Por que fazer parte do Botoquinho Club?
          </h2>
          <p className="text-lg font-light text-accent max-w-2xl mx-auto">
            Três pilares que tornam sua experiência única e especial
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pilares.map((pilar, index) => {
            const Icon = pilar.icon;
            return (
              <Card
                key={index}
                hover
                className={`text-center transition-all duration-500 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-medium text-primary mb-4">
                  {pilar.titulo}
                </h3>
                <p className="text-accent font-light leading-relaxed">
                  {pilar.descricao}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
