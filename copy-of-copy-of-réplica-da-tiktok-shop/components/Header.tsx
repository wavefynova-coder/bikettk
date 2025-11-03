import React from 'react';
import { SearchIcon, UserIcon } from './IconComponents';

const Header: React.FC = () => {
    return (
        <header className="fixed top-0 left-0 right-0 bg-[#f7f7f7] border-b border-gray-300 h-16 z-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                <div className="flex items-center justify-between h-full space-x-4">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <a href="#" className="flex items-center">
                           <img src="https://i.imgur.com/vSQkK9b.jpeg" alt="TikTok Shop Logo" className="h-8" />
                        </a>
                    </div>

                    {/* Search Bar */}
                    <div className="flex-1 min-w-0">
                        <div className="w-full">
                            <div className="relative">
                               <label htmlFor="search-input" className="sr-only">Procurar</label>
                                <input
                                    id="search-input"
                                    type="text"
                                    placeholder="Procurar"
                                    className="w-full h-10 bg-white border border-pink-500 rounded-md pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300"
                                />
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <SearchIcon className="w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Icons */}
                    <div className="flex-shrink-0">
                        <button aria-label="User account" className="p-2 text-gray-600 hover:text-black transition-colors">
                            <UserIcon className="w-7 h-7" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;