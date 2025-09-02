
import React from 'https://aistudiocdn.com/react@^19.1.1';

const WhyHireUsSection: React.FC = () => {
  const benefits = [
    {
      number: 1,
      text: 'Crédito fácil e sem burocracia! Em apenas alguns passos você solicita seu empréstimo.',
    },
    {
      number: 2,
      text: 'Com excelentes taxas de crédito, você fica livre dos altos juros do cartão de crédito e cheque especial.',
    },
    {
      number: 3,
      text: 'Seguimos as mais rígidas práticas de segurança da informação.',
    },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Background Swirl */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-light-blue rounded-full opacity-20 blur-3xl"></div>

          {/* Left Content */}
          <div className="lg:w-1/4 text-center lg:text-left z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4 font-heading">
              Por que contratar a Zema Financeira
            </h2>
            <p className="text-gray-600">
              Aqui você conta com a credibilidade e tradição do Grupo Zema, que há 100 anos vem tornando melhor a vida das pessoas.
            </p>
          </div>

          {/* Center Image */}
          <div className="lg:w-1/2 flex justify-center z-10">
            <img 
              src="https://assets.website-files.com/64922506e22f281859039137/64931215b6b150c2262d515a_hero-phone.png" 
              alt="Zema Financeira App no celular" 
              className="max-w-xs md:max-w-sm"
            />
          </div>
          
          {/* Right Content */}
          <div className="lg:w-1/4 space-y-8 z-10">
            {benefits.map((benefit) => (
              <div key={benefit.number} className="flex items-start space-x-4">
                <div className="text-4xl font-bold text-primary-blue font-heading flex-shrink-0">
                  {benefit.number}
                </div>
                <p className="text-gray-600 mt-1">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyHireUsSection;