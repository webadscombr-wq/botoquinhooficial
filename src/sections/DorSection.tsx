import { CheckCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const declaracoes = [
  'Cansada de gastar muito em aplicações avulsas?',
  'Preocupada com resultados artificiais ou exagerados?',
  'Quer manter a frequência ideal sem preocupação?',
  'Busca qualidade e segurança em cada aplicação?'
];

export default function DorSection() {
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
      className="py-20 px-4 bg-cream"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-primary mb-4">
            Sabemos Como Você Se Sente
          </h2>
          <p className="text-lg font-light text-accent max-w-2xl mx-auto">
            Entendemos suas preocupações e criamos a solução perfeita
          </p>
        </div>

        <div className="space-y-6">
          {declaracoes.map((declaracao, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg border border-cream/50 p-6 flex items-start gap-4 shadow-sm transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <p className="text-xl font-medium text-primary">
                {declaracao}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-2xl font-medium text-accent mt-12">
          O Botoquinho Club é a resposta para todas essas questões.
        </p>
      </div>
    </section>
  );
}
