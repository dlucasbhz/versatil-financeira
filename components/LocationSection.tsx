
import React from 'https://aistudiocdn.com/react@^19.1.1';
import { MapPinIcon } from './Icons';

const BrazilMap = () => (
  <svg viewBox="0 0 500 500" className="w-full h-auto max-w-md text-gray-300" fill="currentColor">
    <path d="M435.45,219.29,425.8,206.21l-10.4-23.8-3.41-11.45L405,161.43l-3.41-11.88-5.34-11-2.56-8.91-5.12-10.83-8.09-12.74-2.77-6-8.52-11.23-11.88-12.31-7.24-4.27L338,76.53l-9.34-4.27L320.81,67l-12.31-2.77-10.19,2.56L288,67.69l-11,2.77-11.23-1.71-12.52-6.43L241.1,58.62l-10.83-1.71-12.52.21-12.52,4.48-11.88,8.52-7.88,6.86-10.19,10.62-5.78,7.88L158.55,107l-6.86,9.55-5.34,9.55-2.56,6.65-3.85,11.88-1.71,9.34L133.7,163.14l-2.14,10.4-4.27,11-4.7,8.09-8.52,10.4-3.41,6.86-5.56,9.13-2.14,6.23-3.63,9.76-1.07,7.27,1.71,7.06,1.28,8.3,4.48,8.52,5.12,6,10.19,8.52,6.86,4.05,8.09,4.27,8.52,1.71,11.45,1.71,9.34-2.14,10.4-5.34,8.52-3.85,7.27-5.56,11.45-2.56,9.34,2.35,8.09,4.27,7.88,1.28,6.65,3.63,8.09,5.78,6.23,1.92,8.09-1.92,7.27-4.05,5.12-6.43-1.07-7.27-2.35-8.52-5.78-7.88-6.86-4.27-9.55-1.71-9.55,1.28-10.4,4.27-8.91,5.56L176,380.19l1.71,7.27,5.56,9.55,4.7,6.43,8.91,7.27,6,1.71,10.4-1.28,9.76-4.7,10.83-8.3,11-11,10.62-13.37,6.23-8.52,8.52-13.8,6.86-13.8,3.85-11.66-1.71-10.19-4.7-9.76-4.7-7.27-6.23-4.27-8.09.21-11.66,4.05-11.23,6.23-8.73,8.52-6.23,11.23-3.85,11.45-1.07,11.66.21,12.09.43,10.83-2.35,9.34-5.12,7.88-7.06,6.23-9.13,3.85-10.4.64-11.23,3.63-9.55,6.65-7.48,9.13-5.34,10.4-2.14,9.34-.64,8.09.85,6.86,3.63,6.23,4.48,4.27,7.27,3.2,8.52.21,8.3-2.35,7.88-5.34Z" />
    <g className="text-primary-green" fill="currentColor">
        <circle cx="280" cy="200" r="10"/>
        <circle cx="350" cy="250" r="10"/>
        <circle cx="320" cy="350" r="10"/>
    </g>
  </svg>
);

const LocationSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-green mb-4 font-heading">Onde Estamos</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Atendemos em todo o Brasil, 100% online, e também em nossas agências físicas para estar sempre perto de você.
            </p>
            <button className="border-2 border-primary-green text-primary-green font-bold py-3 px-8 rounded-full text-lg hover:bg-primary-green hover:text-white transition-colors duration-300">
              Encontre a agência mais próxima
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <BrazilMap />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;