
import React from 'https://aistudiocdn.com/react@^19.1.1';
import { QuestionMarkCircleIcon } from './Icons';

const blogPosts = [
  {
    image: 'https://images.unsplash.com/photo-1542282088-fe84a6589544?auto=format&fit=crop&q=80&w=800',
    title: 'Como funciona o empréstimo com garantia de veículo?',
  },
  {
    image: 'https://images.unsplash.com/photo-1560518883-ce09059ee41f?auto=format&fit=crop&q=80&w=800',
    title: 'Como funciona o empréstimo com garantia de imóvel?',
  },
  {
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    title: 'Como sair das dívidas rápido: 16 passos para começar',
  },
  {
    image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&q=80&w=800',
    title: '8 hábitos automáticos que complicam sua vida financeira',
  },
];

const BlogSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F3F4F0]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Side */}
          <div className="lg:w-1/3 text-center lg:text-left flex-shrink-0">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-green-dark mb-6 font-heading leading-tight">
              Conteúdo para você saber mais sobre finanças
            </h2>
            <button className="bg-accent-green text-primary-green-dark font-bold py-3 px-8 rounded-lg text-lg hover:opacity-90 transition-opacity duration-300">
              Acessar blog
            </button>
          </div>

          {/* Right Side - Carousel */}
          <div className="lg:w-2/3 w-full">
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex space-x-8 py-8 px-2">
                {blogPosts.map((post, index) => (
                  <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer flex flex-col w-72 flex-shrink-0">
                    <div className="h-40 overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                    </div>
                    <div className="p-5 flex-grow flex items-start justify-between">
                      <p className="font-semibold text-primary-green-dark leading-tight flex-1 mr-2">{post.title}</p>
                      <QuestionMarkCircleIcon className="w-6 h-6 text-gray-400 flex-shrink-0 mt-1" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default BlogSection;