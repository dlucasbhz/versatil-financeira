
import React, { useState, useEffect } from 'https://aistudiocdn.com/react@^19.1.1';

interface HeroSectionProps {
  onOpenModal: () => void;
}

const slides = [
  {
    bg: 'https://picsum.photos/1920/1080?random=1',
    title: 'Seu empréstimo pessoal rápido, fácil e sem burocracia',
    subtitle: 'Solicite online e receba em até 24h com total segurança.',
  },
  {
    bg: 'https://picsum.photos/1920/1080?random=2',
    title: 'Realize seus sonhos com o crédito ideal para você',
    subtitle: 'Condições especiais para o que você precisa, quando mais importa.',
  },
  {
    bg: 'https://picsum.photos/1920/1080?random=3',
    title: 'Precisando de dinheiro? A gente resolve!',
    subtitle: 'Simples, rápido e com a confiança que só a Zema Financeira oferece.',
  }
];

const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setTimeout(nextSlide, 7000);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <section className="relative bg-gray-100 h-[600px] flex items-center text-primary-green overflow-hidden">
      {slides.map((slide, index) => (
         <div
            key={index}
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000"
            style={{ backgroundImage: `url(${slide.bg})`, opacity: index === currentSlide ? 1 : 0 }}
        />
      ))}
      <div className="absolute inset-0 bg-primary-green bg-opacity-60"></div>
      
      <div className="relative container mx-auto px-6 z-10 text-center md:text-left">
        <div className="max-w-xl" key={currentSlide}>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-normal mb-4 animate-fade-in-down font-heading">
              {slides[currentSlide].title}
            </h1>
            <p className="text-lg md:text-xl text-white mb-8 animate-fade-in-up">
              {slides[currentSlide].subtitle}
            </p>
            <button
            onClick={onOpenModal}
            className="bg-primary-yellow text-primary-green font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-300 transition-colors duration-300"
            >
            Quero meu empréstimo
            </button>
        </div>
      </div>
       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center justify-center space-x-6 z-10">
        <button
          onClick={prevSlide}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 transition-colors duration-300"
          aria-label="Slide anterior"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex items-center space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-500 ease-in-out ${
                index === currentSlide ? 'w-8 h-2 bg-primary-yellow rounded-full' : 'w-2 h-2 bg-white/60 hover:bg-white rounded-full'
              }`}
              aria-label={`Ir para o slide ${index + 1}`}
            />
          ))}
        </div>
        <button
          onClick={nextSlide}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 transition-colors duration-300"
          aria-label="Próximo slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <style>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards 0.2s;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;