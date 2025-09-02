
import React from 'https://aistudiocdn.com/react@^19.1.1';
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './Icons';

const Footer: React.FC = () => {
  const linkSections = [
    {
      title: 'Institucional',
      links: ['Sobre a Zema Financeira', 'Relação com Investidores', 'Blog', 'Trabalhe Conosco'],
    },
    {
      title: 'Nossos Produtos',
      links: ['Empréstimo Pessoal', 'Empréstimo Consignado', 'Crédito com Garantia', 'Financiamento de Veículos', 'Consórcio'],
    },
    {
      title: 'Ajuda e Suporte',
      links: ['Perguntas Frequentes', 'Fale Conosco', 'Encontre uma Agência', 'Portal da Privacidade', 'Política de Cookies'],
    },
  ];

  return (
    <footer className="bg-gray-100 text-gray-600">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {linkSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-primary-green mb-4 font-heading">{section.title}</h4>
              <ul>
                {section.links.map((link) => (
                  <li key={link} className="mb-2">
                    <a href="#" className="hover:text-primary-green hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="font-bold text-primary-green mb-4 font-heading">Siga-nos</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-primary-green"><InstagramIcon className="w-6 h-6" /></a>
              <a href="#" className="text-gray-500 hover:text-primary-green"><FacebookIcon className="w-6 h-6" /></a>
              <a href="#" className="text-gray-500 hover:text-primary-green"><LinkedInIcon className="w-6 h-6" /></a>
            </div>
            <div className="mt-6">
                <h4 className="font-bold text-primary-green mb-4 font-heading">Segurança</h4>
                <div className="flex items-center space-x-4">
                    <img src="https://www.google.com/s2/favicons?domain=google.com" alt="Google Safe Browsing" className="h-8"/>
                    <img src="https://s3.amazonaws.com/assets.reclameaqui.com.br/selos/selo-reclame-aqui.svg" alt="Reclame Aqui" className="h-10"/>
                </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 text-center text-sm">
          <p>Atendimento: 0800 095 6702 (2ª a 6ª feira, das 8 às 18h).</p>
          <p>Nosso endereço: Avenida José Ananias de Aguiar, 5005 - Araxá - MG.</p>
          <p className="mt-4">&copy; {new Date().getFullYear()} Zema Financeira. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;