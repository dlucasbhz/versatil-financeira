
import React from 'react';

const features = [
  {
    image: 'https://picsum.photos/400/300?random=4',
    title: 'Maior taxa de aprovação do mercado',
    description: 'Nossa tecnologia avançada analisa seu perfil de forma justa, aumentando suas chances de conseguir o crédito que precisa.'
  },
  {
    image: 'https://picsum.photos/400/300?random=5',
    title: 'Descomplicado, como deveria ser',
    description: 'Sem papelada e sem burocracia. Nosso processo é 100% digital para facilitar sua vida e resolver tudo em minutos.'
  },
  {
    image: 'https://picsum.photos/400/300?random=6',
    title: 'Sem sair de casa',
    description: 'Faça tudo pelo celular ou computador, no conforto da sua casa. Simples, rápido e totalmente seguro.'
  },
  {
    image: 'https://picsum.photos/400/300?random=7',
    title: 'Dinheiro urgente? Cai em até 24h',
    description: 'Após a aprovação, o dinheiro é depositado na sua conta em até 24 horas úteis. Agilidade para quem tem pressa.'
  },
  {
    image: 'https://picsum.photos/400/300?random=8',
    title: 'Educação Financeira',
    description: 'Acreditamos no seu crescimento. Oferecemos dicas e conteúdos para você organizar suas finanças e prosperar.'
  }
];

const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-green font-heading">
            Por que escolher a Zema Financeira?
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Nós acreditamos que atender bem é oferecer processos simples e seguros, que facilitem o dia a dia.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.slice(0, 3).map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
              <img src={feature.image} alt={feature.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary-green mb-2 font-heading">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-8 mt-8 lg:w-2/3 lg:mx-auto">
          {features.slice(3).map((feature, index) => (
             <div key={index} className="bg-gray-50 rounded-2xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
              <img src={feature.image} alt={feature.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary-green mb-2 font-heading">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;