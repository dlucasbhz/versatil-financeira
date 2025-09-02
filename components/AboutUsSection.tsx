
import React from 'https://aistudiocdn.com/react@^19.1.1';
import { UsersIcon, BuildingIcon, PiggyBankIcon } from './Icons';

const features = [
  {
    icon: UsersIcon,
    title: 'Cooperativismo financeiro',
    description: 'Somos uma instituição financeira cooperativa que valoriza as pessoas e promove o desenvolvimento local.',
  },
  {
    icon: BuildingIcon,
    title: 'Associado é dono do negócio',
    description: 'Nossos associados são donos do negócio e têm voz ativa nas decisões que impactam as suas regiões.',
  },
  {
    icon: PiggyBankIcon,
    title: 'Apoio à economia local',
    description: 'Aqui os recursos são reinvestidos na própria comunidade, fortalecendo o desenvolvimento regional.',
  },
  {
    icon: UsersIcon,
    title: 'Atendimento humano',
    description: 'Valorizamos um atendimento humanizado e próximo, de pessoa para pessoa.',
  },
];

const AboutUsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-primary-green tracking-widest uppercase mb-2">Sobre Nós</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-green font-heading">
            Porque a Zema Financeira é diferente
          </h2>
        </div>
        
        <div className="max-w-5xl mx-auto mb-16">
            <img 
                src="https://images.unsplash.com/photo-1521790797524-b2497295b8a0?auto=format&fit=crop&q=80&w=1470" 
                alt="Equipe Zema Financeira em atendimento"
                className="rounded-xl shadow-2xl w-full"
            />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 text-center mb-16">
          {features.map((feature, index) => (
            <div key={index}>
                <div className="flex justify-center mb-5">
                    <div className="bg-green-100 rounded-xl p-4 inline-flex">
                        <feature.icon className="w-8 h-8 text-primary-green" />
                    </div>
                </div>
              <h3 className="text-xl font-bold text-primary-green mb-3 font-heading">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center">
            <button className="bg-primary-green text-white font-bold py-3 px-10 rounded-full text-lg hover:bg-primary-green-dark transition-colors duration-300">
                Conhecer mais sobre nós
            </button>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;