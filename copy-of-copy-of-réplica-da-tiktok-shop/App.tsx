import React, { useState } from 'react';
import Header from './components/Header';
import { Review } from './types';
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon, StarIcon, ChevronUpIcon } from './components/IconComponents';
import ExploreMore from './components/ExploreMore';
import Footer from './components/Footer';
import StickyFooter from './components/StickyFooter';

// Mock Data updated for the new product
const product = {
  name: 'Bicicleta Ergométrica Spinning Redfin',
  price: 29.90,
  originalPrice: 59.99,
  discount: 50,
  seller: 'Fitness Brasil',
  rating: 4.8,
  reviewCount: '1.2K',
  sales: '3.5k',
  images: [
    'https://i.imgur.com/P3HCB7M.jpeg',
    'https://i.imgur.com/L9SCWgI.jpeg',
    'https://i.imgur.com/5dU81Jm.jpeg',
    'https://i.imgur.com/VUtIMpd.jpeg',
    'https://i.imgur.com/LODnxrW.jpeg',
    'https://i.imgur.com/oqOoWUs.jpeg',
    'https://i.imgur.com/MpeNTre.jpeg',
  ],
  description: [
    'Bora começar a transformar sua rotina e sua saúde!',
    'A Bicicleta Ergométrica Spinning Redfin oferece uma experiência completa de treino, unindo praticidade, desempenho e conforto. Ideal para quem busca resultados reais sem sair de casa, ela permite simular pedaladas intensas, subidas de montanha e treinos de alta resistência, sempre ao ritmo da sua música favorita.',
    'Graças à resistência do seu sistema de inércia, você alcança maior controle sobre o esforço e potencializa cada sessão de treino. É a escolha certa para quem quer evoluir com equilíbrio, energia e qualidade.',
    'Benefícios:',
    'Promove emagrecimento e condicionamento físico',
    'Reduz o impacto nas articulações e joelhos',
    'Diminui a pressão arterial e auxilia na saúde cardiovascular',
    'Ajuda a aliviar o estresse e sintomas de depressão',
    'Pode ser praticada em qualquer idade',
    'Fortalece pernas, glúteos e região lombar',
    'Melhora a frequência cardíaca e a resistência física',
    'Aumenta a autoestima e o bem-estar',
    'Ficha Técnica:',
    'Categoria: Bicicleta vertical',
    'Ajuste de resistência: Sistema de feltro de lã',
    'Painel LCD: Exibe tempo, calorias, velocidade, distância e modo scan',
    'Programas: Perda de peso e condicionamento físico',
    'Dimensões do produto: 110 x 85 x 45 cm',
    'Dimensões da embalagem: 84 x 20 x 69 cm',
    'Peso líquido: 20 kg',
    'Peso da roda de inércia: 6 kg',
    'Itens Inclusos:',
    '1 Bicicleta Ergométrica Spinning Redfin',
    '1 Kit de montagem',
    '1 Manual de instruções'
  ]
};

const mockReviews: Review[] = [
  {
    id: 1,
    name: 'J**o P** S**',
    avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    item: 'Preto e Vermelho',
    rating: 5,
    text: 'Excelente bicicleta! Superou minhas expectativas. É robusta, silenciosa e muito confortável para pedalar. A montagem foi tranquila. Recomendo!',
    date: '10 de setembro de 2025',
  },
  {
    id: 2,
    name: 'A**a C**a',
    avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    item: 'Preto e Vermelho',
    rating: 5,
    text: 'Ótimo custo-benefício. A bike é bem estável e o painel ajuda muito a acompanhar o treino. Perfeita para treinar em casa.',
    date: '15 de setembro de 2025',
  },
  {
    id: 3,
    name: 'L**s F**e',
    avatarUrl: 'https://randomuser.me/api/portraits/men/65.jpg',
    item: 'Preto e Vermelho',
    rating: 4,
    text: 'Chegou muito rápido! A qualidade do material é muito boa. O banco é um pouco duro, mas nada que uma capa de gel não resolva. No geral, estou satisfeito.',
    date: '12 de setembro de 2025',
  }
];

const App: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(true);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + product.images.length) % product.images.length);
  };
  
  const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} className={`w-4 h-4 ${i < Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}`} />
        ))}
      </div>
    );
  };


  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      <Header />
      <main className="pt-16 max-w-2xl mx-auto pb-24">
        
        {/* Image Carousel */}
        <div className="relative w-full aspect-square bg-gray-100">
          <img src={product.images[currentImageIndex]} alt={`${product.name} - imagem ${currentImageIndex + 1}`} className="w-full h-full object-contain" />
          
          <button onClick={prevImage} aria-label="Previous image" className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 transition-colors focus:outline-none focus:ring-2 focus:ring-white">
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
          <button onClick={nextImage} aria-label="Next image" className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 transition-colors focus:outline-none focus:ring-2 focus:ring-white">
            <ChevronRightIcon className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
            {currentImageIndex + 1}/{product.images.length}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex items-baseline space-x-2 flex-wrap">
            <span className="text-3xl font-bold text-gray-900">R$ {product.price.toFixed(2).replace('.', ',')}</span>
            <span className="text-lg text-gray-500 line-through">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
            <span className="text-lg font-semibold text-red-500">{product.discount}% OFF</span>
          </div>
          <h1 className="text-lg font-medium mt-2">{product.name}</h1>
          <div className="flex items-center text-sm text-gray-600 mt-3 border-b pb-4">
            <span>Vendido por <a href="#" className="font-bold text-gray-800 hover:underline">{product.seller}</a></span>
          </div>
           <div className="flex items-center space-x-2 text-sm text-gray-600 mt-3 flex-wrap">
              <StarIcon className="w-4 h-4 text-yellow-400" />
              <span className="font-bold">{product.rating}</span>
              <span className="text-gray-400">({product.reviewCount})</span>
              <span className="text-gray-400 mx-1">·</span>
              <span>{product.sales} vendido(s)</span>
           </div>
        </div>

        <div className="border-t border-b border-gray-200 h-2 bg-[#f7f7f7]"></div>

        {/* Reviews Section */}
        <div className="p-4">
            <h2 className="text-lg font-bold">Avaliações dos clientes ({product.reviewCount})</h2>
            <div className="mt-4 space-y-6">
                {mockReviews.map(review => (
                    <div key={review.id}>
                        <div className="flex items-start space-x-3">
                            <img src={review.avatarUrl} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold text-sm">{review.name}</p>
                                        <p className="text-xs text-gray-500">Item: {review.item}</p>
                                    </div>
                                    <StarRating rating={review.rating} />
                                </div>
                                <p className="mt-2 text-gray-800 text-sm">{review.text}</p>
                                <p className="mt-2 text-xs text-gray-500">{review.date}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <button className="mt-6 w-full text-center py-2 border border-gray-300 rounded-md text-sm font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
                <span>Ver todas as avaliações</span>
                <ChevronDownIcon className="w-4 h-4" />
            </button>
        </div>
        
        <div className="border-t border-b border-gray-200 h-2 bg-[#f7f7f7]"></div>

        {/* Description Section */}
        <div className="p-4">
          <button onClick={() => setIsDescriptionOpen(!isDescriptionOpen)} className="w-full flex justify-between items-center text-left">
            <h2 className="text-lg font-bold">Descrição do produto</h2>
            {isDescriptionOpen ? <ChevronUpIcon className="w-5 h-5 text-gray-600" /> : <ChevronDownIcon className="w-5 h-5 text-gray-600" />}
          </button>
          {isDescriptionOpen && (
            <div className="mt-4 text-gray-700 space-y-2 text-sm">
              {product.description.map((line, index) => {
                const isHeading = ['Benefícios:', 'Ficha Técnica:', 'Itens Inclusos:'].includes(line);
                return (
                  <p key={index} className={isHeading ? 'font-bold text-gray-800 pt-3' : ''}>
                    {line}
                  </p>
                );
              })}
            </div>
          )}
        </div>

        <div className="border-t border-b border-gray-200 h-2 bg-[#f7f7f7]"></div>

        {/* Explore More Section */}
        <ExploreMore shopName={"Fitness Brasil"} />

      </main>
      <Footer />
      <StickyFooter />
    </div>
  );
};

export default App;