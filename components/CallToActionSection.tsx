
import React from 'https://aistudiocdn.com/react@^19.1.1';

interface CallToActionSectionProps {
  onOpenModal: () => void;
}

const CallToActionSection: React.FC<CallToActionSectionProps> = ({ onOpenModal }) => {
  return (
    <section className="bg-primary-green text-white">
      <div className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading leading-tight">
          A gente cuida muito bem do seu dinheiro. E melhor ainda de você
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
          E o nosso cuidado continua sendo especial com cada um.
        </p>
        <button
          onClick={onOpenModal}
          className="bg-white text-primary-green font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-colors duration-300"
        >
          Abrir conta
        </button>
      </div>
    </section>
  );
};

export default CallToActionSection;