
import React, { useState } from 'https://aistudiocdn.com/react@^19.1.1';
import type { FaqItemType } from '../types';

const faqData: FaqItemType[] = [
  { question: 'Posso solicitar empréstimo se estiver negativado?', answer: 'Sim! Temos opções de crédito específicas para quem está com restrição no nome, como o empréstimo consignado e com garantia, que possuem análise de crédito mais flexível.' },
  { question: 'Qual o prazo para aprovação?', answer: 'A pré-análise é feita em poucos minutos. Após o envio dos documentos, a análise final e a liberação do crédito costumam acontecer em até 24 horas úteis.' },
  { question: 'Quais documentos são necessários?', answer: 'Geralmente, solicitamos um documento de identidade com foto (RG ou CNH), CPF, comprovante de residência e comprovante de renda. A lista pode variar conforme o tipo de crédito.' },
  { question: 'Há taxas escondidas?', answer: 'Não. Todas as taxas e condições são apresentadas de forma clara no contrato antes da assinatura. Transparência é um dos nossos principais valores.' },
  { question: 'Posso quitar antecipado sem custos?', answer: 'Sim, você pode antecipar o pagamento de parcelas ou quitar seu contrato a qualquer momento com desconto proporcional dos juros, conforme a legislação.' },
  { question: 'Existe taxa de abertura de crédito?', answer: 'Não cobramos nenhuma taxa antecipada para análise ou liberação do crédito. Cuidado com golpes! Nossos pagamentos são feitos apenas via boleto das parcelas após o dinheiro estar na sua conta.' },
  { question: 'Meu crédito é analisado automaticamente?', answer: 'Utilizamos uma análise de crédito automatizada e inteligente para dar uma resposta rápida, mas em alguns casos, uma análise manual pode ser necessária para garantir a melhor proposta para você.' },
];

interface FaqItemProps {
  item: FaqItemType;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-2"
      >
        <h3 className="text-lg font-medium text-primary-green font-heading">{item.question}</h3>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
          <svg className="w-6 h-6 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="pt-0 pb-5 px-2 text-gray-600">
          {item.answer}
        </p>
      </div>
    </div>
  );
};

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-green mb-12 font-heading">
          Perguntas Frequentes
        </h2>
        <div className="max-w-3xl mx-auto">
          {faqData.map((item, index) => (
            <FaqItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
           <div className="text-center mt-8">
                <a href="#" className="text-primary-green font-semibold hover:underline">
                    Ver todas as perguntas
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;