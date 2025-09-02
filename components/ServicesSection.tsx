
import React from 'https://aistudiocdn.com/react@^19.1.1';
import type { ServiceType } from '../types';
import { PiggyBankIcon, CreditCardIcon, KeyIcon, ShieldCheckIcon, UsersIcon, BuildingIcon } from './Icons';

const services: ServiceType[] = [
  {
    icon: PiggyBankIcon,
    title: 'Empréstimos e financiamentos',
    description: 'Pague suas contas, antecipe investimentos e realize seus sonhos.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059ee41f?auto=format&fit=crop&q=80&w=500',
  },
  {
    icon: CreditCardIcon,
    title: 'Cartões',
    description: 'Tenha praticidade, segurança e benefícios exclusivos. Conheça as opções de cartões.',
    image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&q=80&w=500',
  },
  {
    icon: KeyIcon,
    title: 'Consórcios',
    description: 'Faça a simulação e escolha o consórcio ideal para você.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=500',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Seguros',
    description: 'Proteja o que é mais importante para você e sua família com nossas soluções.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=500',
  },
  {
    icon: UsersIcon,
    title: 'Investimentos',
    description: 'Multiplique seu patrimônio com assessoria e produtos de investimento de ponta.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=500',
  },
  {
    icon: BuildingIcon,
    title: 'Para sua Empresa',
    description: 'Soluções de crédito, gestão de caixa e investimentos para alavancar seu negócio.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=500',
  },
];

const ServiceCard: React.FC<ServiceType> = ({ icon: Icon, title, description, image }) => (
  <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-primary-green hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
    <img src={image} alt={title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <div className="flex items-center mb-4">
        <div className="flex-shrink-0 mr-4 bg-gray-100 rounded-lg p-3">
          <Icon className="w-6 h-6 text-primary-green" />
        </div>
        <h3 className="text-xl font-bold text-primary-green font-heading leading-tight">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
    </div>
  </div>
);


const ServicesSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-green mb-12 font-heading">
          Soluções completas para você
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;