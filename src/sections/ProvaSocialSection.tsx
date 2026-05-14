import { Award, Star, TrendingUp, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getDepoimentos, Depoimento } from '../lib/supabase';
import Card from '../components/Card';

export default function ProvaSocialSection() {
  const [depoimentos, setDepoimentos] = useState<Depoimento[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const loadDepoimentos = async () => {
      try {
        const data = await getDepoimentos();
        setDepoimentos(data);
      } catch (error) {
        console.error('Erro ao carregar depoimentos:', error);
      }
    };

    loadDepoimentos();
  }, []);

  useEffect(() => {
    if (depoimentos.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % depoimentos.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [depoimentos]);

  const stats = [
    { icon: Users, valor: '500+', label: 'Clientes Satisfeitas' },
    { icon: TrendingUp, valor: '5', label: 'Anos de Experiência' },
    { icon: Award, valor: '98%', label: 'Taxa de Satisfação' }
  ];

  return (
    <section className="py-20 px-4 bg-accent text-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">
            Quem Confia em Nós
          </h2>
          <p className="text-lg font-light max-w-2xl mx-auto">
            Mais de 500 pacientes satisfeitas que transformaram sua rotina de beleza
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-cream/10 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-cream" />
                </div>
                <div className="text-5xl font-semibold mb-2">
                  {stat.valor}
                </div>
                <div className="text-lg font-light">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {depoimentos.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-semibold text-center mb-8">
              O Que Nossas Clientes Dizem
            </h3>

            <Card className="bg-white/5 backdrop-blur-sm border-cream/20">
              <div className="text-center">
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-6 h-6 ${
                        i < depoimentos[currentIndex].rating
                          ? 'fill-highlight text-highlight'
                          : 'text-cream/30'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xl font-light leading-relaxed mb-6 italic">
                  "{depoimentos[currentIndex].depoimento}"
                </p>

                <p className="text-lg font-medium">
                  {depoimentos[currentIndex].nome_cliente}
                </p>
              </div>

              <div className="flex justify-center gap-2 mt-6">
                {depoimentos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-cream w-8'
                        : 'bg-cream/30 hover:bg-cream/50'
                    }`}
                    aria-label={`Ver depoimento ${index + 1}`}
                  />
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
