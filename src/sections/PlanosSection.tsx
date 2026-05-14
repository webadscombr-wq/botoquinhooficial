import { Calendar, CheckCircle, Star } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { trackEvent } from '../lib/supabase';

export interface PlanoData {
  nome: string;
  valorPix: string;
  valorParcelado: string;
  contexto: string;
}

interface PlanosSectionProps {
  onPlanoClick: (planoData: PlanoData) => void;
}

const planos = [
  {
    nome: 'BOTOQUINHO SEMESTRAL',
    duracao: 'Aplicação a cada 6 meses',
    valorPix: 'R$ 1.980',
    valorParcelado: '9x de R$ 220,00',
    valorAplicacao: 'R$ 990',
    beneficios: [
      'Aplicação a cada 6 meses',
      'Acompanhamento clínico dos resultados',
      'Agendamento prioritário',
      'Acesso a ações promocionais exclusivas no grupo do B.Club',
      'Você ganha um presente exclusivo da Granado na adesão do B.Club e a cada renovação do plano'
    ],
    destaque: true
  },
  {
    nome: 'BOTOQUINHO QUADRIMESTRAL',
    duracao: 'Aplicação a cada 4 meses',
    valorPix: 'R$ 2.880',
    valorParcelado: '9x de R$ 320,00',
    valorAplicacao: 'R$ 960',
    beneficios: [
      'Aplicação a cada 4 meses',
      'Acompanhamento clínico dos resultados',
      'Agendamento prioritário',
      'Acesso a ações promocionais exclusivas no grupo do B.Club',
      'Você ganha um presente exclusivo da Granado na adesão do B.Club e a cada renovação do plano'
    ],
    destaque: false
  }
];

export default function PlanosSection({ onPlanoClick }: PlanosSectionProps) {
  const handlePlanoClick = (plano: string, valorPix: string, valorParcelado: string) => {
    trackEvent('plano_selecionado', { plano });

    const contexto = `Gostaria de contratar o plano ${plano}!\n\n💰 Valor: ${valorPix} no PIX ou até ${valorParcelado}\n\nQuero garantir minha vaga!`;

    onPlanoClick({
      nome: plano,
      valorPix,
      valorParcelado,
      contexto
    });
  };

  return (
    <section id="planos" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-primary mb-4">
            Escolha Seu Plano
          </h2>
          <p className="text-lg font-light text-accent max-w-2xl mx-auto">
            Investimento transparente com benefícios exclusivos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {planos.map((plano, index) => (
            <Card
              key={index}
              hover
              className={`relative ${
                plano.destaque ? 'ring-2 ring-accent shadow-lg' : ''
              }`}
            >
              {plano.destaque && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-highlight text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Mais Escolhido
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {plano.nome}
                </h3>
                <div className="flex items-center justify-center gap-2 text-accent mb-4">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">{plano.duracao}</span>
                </div>

                <div className="bg-cream/50 rounded-lg p-4 mb-4">
                  <div className="text-2xl font-semibold text-primary mb-2">
                    {plano.valorPix} no PIX
                  </div>
                  <div className="text-lg text-accent mb-2">
                    ou até {plano.valorParcelado}
                  </div>
                  <div className="text-sm text-accent font-medium">
                    💉 Cada aplicação sai por {plano.valorAplicacao}
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {plano.beneficios.map((beneficio, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-primary font-light">{beneficio}</span>
                  </div>
                ))}
              </div>

              <Button
                variant={plano.destaque ? 'primary' : 'secondary'}
                fullWidth
                onClick={() => handlePlanoClick(plano.nome, plano.valorPix, plano.valorParcelado)}
              >
                Escolher {plano.nome.split(' ')[1]}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
