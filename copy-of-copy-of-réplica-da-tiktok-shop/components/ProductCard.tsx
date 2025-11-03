
import React from 'react';
import { Product } from '../types';
import { StarIcon } from './IconComponents';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    return (
        <div className="group bg-zinc-800 rounded-lg overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/10 hover:-translate-y-1">
            <div className="relative">
                <img src={product.imageUrl} alt={product.name} className="w-full h-auto aspect-square object-cover" />
                <div className="absolute top-0 left-0 right-0 h-full bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
            </div>
            <div className="p-3 flex flex-col flex-grow">
                <h3 className="text-white text-sm font-normal truncate mb-1.5">{product.name}</h3>
                <div className="flex items-baseline space-x-2 mt-auto">
                    <span className="text-lg font-bold text-pink-500">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                         <span className="text-sm text-zinc-500 line-through">${product.originalPrice.toFixed(2)}</span>
                    )}
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-400 mt-2">
                    <div className="flex items-center">
                        <StarIcon className="w-3.5 h-3.5 text-yellow-400 mr-1" />
                        <span>{product.rating}</span>
                        <span className="mx-1">|</span>
                        <span>{product.sales} sold</span>
                    </div>
                     <span className="font-semibold text-zinc-500 truncate max-w-[80px]">{product.shopName}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
