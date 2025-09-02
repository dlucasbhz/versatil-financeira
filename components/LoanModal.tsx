
import React, { FormEvent } from 'https://aistudiocdn.com/react@^19.1.1';

interface LoanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoanModal: React.FC<LoanModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert('Proposta enviada! Em breve entraremos em contato.');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full m-4 relative transform transition-all duration-300 scale-95 animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-800"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-primary-green mb-2 text-center font-heading">Simule seu Empréstimo</h2>
        <p className="text-center text-gray-600 mb-6">Preencha os dados abaixo para iniciar sua simulação.</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nome Completo</label>
            <input type="text" id="name" name="name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-yellow focus:border-primary-yellow transition-colors" />
          </div>
          <div className="mb-4">
            <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">Telefone (com DDD)</label>
            <input type="tel" id="phone" name="phone" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-yellow focus:border-primary-yellow transition-colors" />
          </div>
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">E-mail</label>
            <input type="email" id="email" name="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-yellow focus:border-primary-yellow transition-colors" />
          </div>
          <button
            type="submit"
            className="w-full bg-primary-green text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary-green-dark transition-colors duration-300"
          >
            Enviar Proposta
          </button>
        </form>
      </div>
       <style>{`
        @keyframes modal-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-modal-in {
          animation: modal-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default LoanModal;