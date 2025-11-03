import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, TruckIcon, TagIcon } from './IconComponents';

const AccordionItem: React.FC<{ title: string; children?: React.ReactNode; isOpen: boolean; onClick: () => void; }> = ({ title, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center py-4 text-left"
                aria-expanded={isOpen}
            >
                <span className="font-semibold text-gray-800">{title}</span>
                {isOpen ? <ChevronUpIcon className="w-5 h-5 text-gray-500" /> : <ChevronDownIcon className="w-5 h-5 text-gray-500" />}
            </button>
        </div>
    );
};


const Footer: React.FC = () => {
    const [openSection, setOpenSection] = useState<string | null>(null);

    const handleAccordionClick = (title: string) => {
        setOpenSection(openSection === title ? null : title);
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    
    const accordionSections = [
        'Comece a comprar',
        'Ganhe dinheiro conosco',
        'Informações da empresa',
        'Suporte ao cliente',
        'Políticas e aspectos legais'
    ];
    
    return (
        <footer className="bg-[#f7f7f7] text-gray-800 border-t border-gray-200">
            <div className="max-w-2xl mx-auto px-4 pt-8 pb-4">
                {/* Breadcrumbs */}
                <div className="text-xs text-gray-500 mb-6 flex flex-wrap items-center">
                    <span>TikTok Shop</span>
                    <span className="mx-1">&gt;</span>
                    <span>Eletrodomésticos</span>
                    <span className="mx-1">&gt;</span>
                    <span>Aspiradores de pó e robôs varredores</span>
                    <span className="mx-1">&gt;</span>
                    <span className="truncate">Robô De Varredura 2 Em 1...</span>
                </div>
                
                {/* Logo */}
                <div className="mb-4">
                    <img src="https://i.imgur.com/vSQkK9b.jpeg" alt="TikTok Shop Logo" className="h-7" />
                </div>
                
                {/* Accordions */}
                <div className="relative">
                    {accordionSections.map(title => (
                        <AccordionItem 
                            key={title}
                            title={title}
                            isOpen={openSection === title}
                            onClick={() => handleAccordionClick(title)}
                        />
                    ))}
                    <button 
                        onClick={scrollToTop}
                        className="absolute -right-2 -bottom-6 bg-white border border-gray-300 rounded-full p-2 hover:bg-gray-100 transition-colors"
                        aria-label="Voltar ao topo"
                    >
                        <ChevronUpIcon className="w-5 h-5 text-gray-600" />
                    </button>
                </div>
                
                {/* Info links */}
                <div className="flex items-center space-x-6 mt-6">
                    <div className="flex items-center space-x-2 text-sm">
                        <TruckIcon className="w-5 h-5 text-gray-600" />
                        <span>Frete grátis</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                        <TagIcon className="w-5 h-5 text-gray-600" />
                        <span>Ofertas para novos clientes</span>
                    </div>
                </div>

                {/* Payment/Security Image */}
                <div className="mt-6">
                    <img src="https://i.imgur.com/KhqPfOF.jpeg" alt="Opções de pagamento e segurança" className="w-full h-auto" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;