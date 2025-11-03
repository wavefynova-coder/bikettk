import React from 'react';
import { StarIcon } from './IconComponents';

// Data based on the provided image
const exploreProducts = [
  {
    id: 1,
    name: "Smartwatch Esportivo Prova D'água",
    imageUrl: 'https://down-br.img.susercontent.com/file/br-11134207-7qukw-lhgdsuek3mtq09',
    price: 189.90,
    originalPrice: 299.99,
    rating: 4.8,
    sales: '2,1K',
  },
  {
    id: 2,
    name: 'Fone de Ouvido Bluetooth TWS 5.1',
    imageUrl: 'https://down-br.img.susercontent.com/file/br-11134207-7r98q-lm4x14y0xc6uc0',
    price: 89.90,
    originalPrice: 149.99,
    rating: 4.9,
    sales: '11,5K',
  },
  {
    id: 3,
    name: 'Mini Liquidificador Portátil USB',
    imageUrl: 'https://down-br.img.susercontent.com/file/br-11134207-7r98o-lvw0b9ak10mu60',
    price: 79.90,
    originalPrice: 129.99,
    rating: 4.7,
    sales: '7,8K',
  },
  {
    id: 4,
    name: 'Luminária de Mesa Sem Fio',
    imageUrl: 'https://down-br.img.susercontent.com/file/sg-11134201-7rfi1-m3myi9s39zzcae',
    price: 99.90,
    originalPrice: 159.99,
    rating: 4.9,
    sales: '1.5K',
  },
  {
    id: 5,
    name: 'Mini Drone 4K HD Aerial Version',
    imageUrl: 'https://down-br.img.susercontent.com/file/sg-11134201-7rdyi-lxuw2ggk0yna1b',
    price: 249.90,
    originalPrice: 399.99,
    rating: 4.8,
    sales: '3.2K',
  },
];

interface ExploreMoreProps {
    shopName: string;
}

const ExploreMore: React.FC<ExploreMoreProps> = ({ shopName }) => {
    return (
        <div className="p-4 bg-[#f7f7f7]">
            <h2 className="text-lg font-bold mb-4 text-gray-900">Explore mais de {shopName}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {exploreProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-md overflow-hidden cursor-pointer group border border-transparent hover:border-gray-200 hover:shadow-sm transition-all">
                         <div className="relative aspect-square bg-gray-100">
                             <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                         </div>
                         <div className="p-2.5">
                             <p className="text-sm text-gray-800 truncate mb-1.5">{product.name}</p>
                              <div className="flex items-center text-xs text-gray-500 mb-2">
                                <StarIcon className="w-3.5 h-3.5 text-yellow-400 mr-1" />
                                <span>{product.rating}</span>
                                <span className="mx-1.5">|</span>
                                <span>{product.sales} vendidos</span>
                            </div>
                            <div className="flex items-baseline space-x-2">
                                 <span className="font-bold text-base text-gray-900">R$ {product.price.toFixed(2).replace('.', ',')}</span>
                                {product.originalPrice && (
                                     <span className="text-xs text-gray-400 line-through">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
                                )}
                            </div>
                         </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExploreMore;
