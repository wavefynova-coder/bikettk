import React from 'react';

const StickyFooter: React.FC = () => {
    return (
        <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
            <div className="max-w-2xl mx-auto p-2">
                <a
                    href="https://pagamento.ergobikefit.shop/checkout?product=1c0d2a46-b463-11f0-b47c-46da4690ad53"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full h-12 rounded-md bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors text-sm"
                >
                    Comprar agora
                </a>
            </div>
        </footer>
    );
};

export default StickyFooter;
