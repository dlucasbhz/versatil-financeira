
import React, { useState } from 'https://aistudiocdn.com/react@^19.1.1';

interface LoanBenefitsSectionProps {
  onOpenModal: () => void;
}

const loanOptions = [
  {
    title: 'Empréstimo com garantia de veículo',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800',
    description: 'Seu carro é o caminho para conseguir valores de até R$ 150 mil, com parcelas que cabem no orçamento.',
  },
  {
    title: 'Empréstimo com garantia de imóvel',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800',
    description: 'Seu imóvel abre portas para você ter um crédito de até R$ 3 milhões com as menores taxas do mercado.',
  },
  {
    title: 'Empréstimo consignado privado',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800',
    description: 'Seu salário garante o acesso a um crédito saudável, com mais prazo pra pagar, juros bem baixos e desconto direto em folha.',
  },
];

const ArrowIcon: React.FC = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7m0 0v10m0-10H7"></path>
  </svg>
);

const LoanBenefitsSection: React.FC<LoanBenefitsSectionProps> = ({ onOpenModal }) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-20 bg-[#F3F4F0]">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-primary-green-dark mb-4 font-heading">
          Mudamos o crédito pra você mudar de vida
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
          Agora você finalmente tem acesso a um crédito de qualidade, com as menores taxas e mais prazo para pagar. Esqueça aquelas opções tóxicas que têm por aí. Conte com quem é especialista em garantir novas oportunidades.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {loanOptions.map((option, index) => (
            <div
              key={option.title}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="flex flex-col"
            >
              <div
                className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer h-[400px] group"
              >
                <img
                  src={option.image}
                  alt={option.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out ${hoveredCard === index ? 'blur-none scale-105' : 'blur-md scale-100'}`}
                />
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="relative h-full flex flex-col justify-between p-6 text-white">
                  <div className="self-start bg-white/20 backdrop-blur-sm text-white text-sm font-semibold py-1 px-3 rounded-full">
                    Empréstimos
                  </div>
                  <div className="flex items-end justify-between">
                    <h3 className="text-2xl font-bold text-left">{option.title}</h3>
                    <div className={`transition-transform duration-300 ${hoveredCard === index ? 'translate-x-1 -translate-y-1' : ''}`}>
                      <ArrowIcon />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center min-h-[120px] flex flex-col items-center justify-start">
                {hoveredCard === index && (
                  <div className="animate-fade-in">
                    <p className="text-gray-700 mb-6">{option.description}</p>
                    <button
                      onClick={onOpenModal}
                      className="bg-accent-green text-primary-green-dark font-bold py-3 px-10 rounded-lg text-lg hover:opacity-90 transition-opacity duration-300"
                    >
                      Simular
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default LoanBenefitsSection;