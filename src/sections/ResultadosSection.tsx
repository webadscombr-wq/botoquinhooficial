import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const resultados = [
  {
    imagem: '/3FBE13B2-3A3D-473A-A4D9-0848325A996F.jpeg',
    alt: 'Resultado de procedimento estético - antes e depois'
  },
  {
    imagem: '/CAB80603-71D0-46CC-B195-B1D6551B3C1B.jpeg',
    alt: 'Resultado de procedimento estético - antes e depois'
  },
  {
    imagem: '/8045AD40-A905-48AA-AEC5-EEE2DBB74672.jpeg',
    alt: 'Transformação estética natural - antes e depois'
  },
  {
    imagem: '/A8E3721C-ACCF-4E8A-87BF-55E54A846EB1.jpeg',
    alt: 'Resultado de harmonização facial - antes e depois'
  }
];

export default function ResultadosSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % resultados.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + resultados.length) % resultados.length);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-primary mb-4">
            Resultados Reais
          </h2>
          <p className="text-lg font-light text-accent max-w-2xl mx-auto">
            Transformações naturais realizadas pela Dra. Giovanna Rasera
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative aspect-square md:aspect-video overflow-hidden rounded-lg shadow-2xl">
            <img
              src={resultados[currentIndex].imagem}
              alt={resultados[currentIndex].alt}
              className={`w-full h-full object-cover transition-opacity duration-500 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            aria-label="Imagem anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            aria-label="Próxima imagem"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {resultados.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-accent w-8'
                    : 'bg-cream w-2 hover:bg-accent/50'
                }`}
                aria-label={`Ver imagem ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-primary font-medium text-lg mb-2">
            Dra. Giovanna Rasera - Biomédica Esteta
          </p>
          <p className="text-accent font-light max-w-2xl mx-auto">
            Especializada em harmonização facial e procedimentos estéticos naturais.
            Cada resultado é único e personalizado para realçar a beleza natural de cada cliente.
          </p>
        </div>
      </div>
    </section>
  );
}
