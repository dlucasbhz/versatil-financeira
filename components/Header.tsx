
import React from 'https://aistudiocdn.com/react@^19.1.1';
import { ChevronDownIcon } from './Icons';

interface HeaderProps {
  onOpenModal: () => void;
}

const navigation = [
  {
    name: 'Para você',
    megaMenu: {
      title: 'Empréstimos',
      links: ['Empréstimo com garantia de veículo', 'Empréstimo com garantia de imóvel', 'Empréstimo consignado privado'],
    },
  },
  {
    name: 'Versátil',
    megaMenu: {
      title: 'Sobre',
      links: ['Quem somos', 'Relação com investidores', 'Segurança', 'Trabalhe conosco'],
    },
  },
  {
    name: 'Para parceiros',
    megaMenu: {
      title: 'Ainda não é parceiro?',
      links: ['Seja parceiro'],
    },
  },
  {
    name: 'Blog',
    href: '#',
  },
];

const Header: React.FC<HeaderProps> = ({ onOpenModal }) => {
  return (
    <header className="bg-gray-800/90 backdrop-blur-sm text-white sticky top-0 z-50 relative">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <svg className="w-8 h-8 text-accent-green" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
            <span className="text-2xl font-bold text-white font-heading">
              zema <span className="font-light">FINANCEIRA</span>
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 h-full">
            {navigation.map((item) => (
              <div key={item.name} className="group h-full flex items-center">
                <a
                  href={item.href || '#'}
                  className="flex items-center space-x-1 hover:text-accent-green transition-colors duration-300"
                >
                  <span>{item.name}</span>
                  {item.megaMenu && <ChevronDownIcon className="w-4 h-4" />}
                </a>
                {item.megaMenu && (
                  <div className="absolute top-full left-0 right-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    <div className="bg-white text-gray-800 shadow-lg">
                      <div className="container mx-auto px-6">
                        <div className="p-8">
                          <h3 className="font-bold text-accent-green mb-4">{item.megaMenu.title}</h3>
                          <ul className="space-y-3">
                            {item.megaMenu.links.map((link) => (
                              <li key={link}>
                                <a href="#" className="hover:underline">{link}</a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={onOpenModal}
              className="bg-accent-green text-primary-green-dark font-bold py-2 px-6 rounded-full text-md hover:opacity-90 transition-opacity duration-300"
            >
              Simule seu crédito
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;