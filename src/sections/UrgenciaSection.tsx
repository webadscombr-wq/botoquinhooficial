import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import Button from '../components/Button';
import { trackEvent } from '../lib/supabase';
import { PlanoData } from './PlanosSection';

interface UrgenciaSectionProps {
  onCtaClick: (planoData?: PlanoData) => void;
}

interface UrgencyConfig {
  vagas_disponiveis: number;
  vagas_totais: number;
  countdownEnd: Date;
}

const CYCLE_DURATION_DAYS = 7;
const MIN_VAGAS_TOTAIS = 15;
const MAX_VAGAS_TOTAIS = 25;
const MIN_VAGAS_DISPONIVEIS = 3;

function initializeUrgencyConfig(): UrgencyConfig {
  const stored = localStorage.getItem('urgency_config');
  const now = new Date();

  if (stored) {
    const parsed = JSON.parse(stored);
    const countdownEnd = new Date(parsed.countdownEnd);

    if (countdownEnd > now) {
      return {
        ...parsed,
        countdownEnd
      };
    }
  }

  const vagas_totais = Math.floor(Math.random() * (MAX_VAGAS_TOTAIS - MIN_VAGAS_TOTAIS + 1)) + MIN_VAGAS_TOTAIS;
  const occupiedPercentage = 0.4 + Math.random() * 0.3;
  const vagas_disponiveis = Math.max(
    MIN_VAGAS_DISPONIVEIS,
    Math.floor(vagas_totais * (1 - occupiedPercentage))
  );

  const countdownEnd = new Date(now.getTime() + CYCLE_DURATION_DAYS * 24 * 60 * 60 * 1000);

  const newConfig = {
    vagas_totais,
    vagas_disponiveis,
    countdownEnd
  };

  localStorage.setItem('urgency_config', JSON.stringify(newConfig));
  return newConfig;
}

function decreaseVacancy() {
  const stored = localStorage.getItem('urgency_config');
  if (!stored) return;

  const config = JSON.parse(stored);
  if (config.vagas_disponiveis > MIN_VAGAS_DISPONIVEIS) {
    config.vagas_disponiveis -= 1;
    localStorage.setItem('urgency_config', JSON.stringify(config));
  }
}

export default function UrgenciaSection({ onCtaClick }: UrgenciaSectionProps) {
  const [config, setConfig] = useState<UrgencyConfig>(initializeUrgencyConfig());
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const checkAndDecreaseVacancy = () => {
      const lastDecrease = localStorage.getItem('last_vacancy_decrease');
      const now = Date.now();
      const DECREASE_INTERVAL = 10 * 60 * 1000;

      if (!lastDecrease || now - parseInt(lastDecrease) > DECREASE_INTERVAL) {
        if (Math.random() < 0.3) {
          decreaseVacancy();
          localStorage.setItem('last_vacancy_decrease', now.toString());
          setConfig(initializeUrgencyConfig());
        }
      }
    };

    checkAndDecreaseVacancy();
    const intervalId = setInterval(checkAndDecreaseVacancy, 5 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = config.countdownEnd.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        const newConfig = initializeUrgencyConfig();
        setConfig(newConfig);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [config]);

  const handleCtaClick = () => {
    trackEvent('cta_urgencia', { vagas_restantes: config.vagas_disponiveis });

    decreaseVacancy();

    const contexto = `🚨 Quero GARANTIR MINHA VAGA no Botoquinho Club!\n\n⏰ Vi que restam apenas ${config.vagas_disponiveis} vagas disponíveis e não quero perder essa oportunidade!\n\nPor favor, me ajude a garantir minha vaga agora!`;

    onCtaClick({
      nome: '',
      valorPix: '',
      valorParcelado: '',
      contexto
    });

    setTimeout(() => {
      setConfig(initializeUrgencyConfig());
    }, 500);
  };

  const percentualPreenchido = ((config.vagas_totais - config.vagas_disponiveis) / config.vagas_totais) * 100;

  return (
    <section className="py-20 px-4 bg-highlight">
      <div className="max-w-4xl mx-auto text-center text-white">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6 animate-pulse">
          <Clock className="w-8 h-8" />
        </div>

        <h2 className="text-4xl md:text-5xl font-semibold mb-4">
          Vagas Limitadas!
        </h2>

        <p className="text-xl font-light mb-8 max-w-2xl mx-auto">
          Apenas <span className="font-bold text-2xl animate-pulse">{config.vagas_disponiveis}</span> de {config.vagas_totais} vagas disponíveis neste ciclo de assinaturas
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {Object.entries(timeLeft).map(([key, value]) => (
              <div key={key} className="bg-white/20 rounded-lg p-4">
                <div className="text-4xl md:text-5xl font-semibold mb-2">
                  {value.toString().padStart(2, '0')}
                </div>
                <div className="text-sm font-light uppercase tracking-wider">
                  {key === 'days' ? 'Dias' : key === 'hours' ? 'Horas' : key === 'minutes' ? 'Min' : 'Seg'}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-sm font-medium">
              <span>{config.vagas_totais - config.vagas_disponiveis} vagas preenchidas</span>
              <span>{config.vagas_disponiveis} vagas restantes</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-500"
                style={{ width: `${percentualPreenchido}%` }}
              />
            </div>
          </div>
        </div>

        <Button
          variant="primary"
          className="text-lg px-12 py-5 shadow-xl"
          onClick={handleCtaClick}
        >
          Garantir Minha Vaga Agora
        </Button>
      </div>
    </section>
  );
}
