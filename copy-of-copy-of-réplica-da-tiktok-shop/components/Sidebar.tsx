
import React from 'react';
import { CategoryIcons } from './IconComponents';

interface Category {
    name: string;
    icon: React.FC<{ className?: string }>;
}

const categories: Category[] = [
    { name: 'For You', icon: CategoryIcons.Compass },
    { name: 'Fashion', icon: CategoryIcons.Fashion },
    { name: 'Beauty', icon: CategoryIcons.Beauty },
    { name: 'Electronics', icon: CategoryIcons.Electronics },
    { name: 'Home & Living', icon: CategoryIcons.Home },
    { name: 'Sports & Outdoors', icon: CategoryIcons.Sports },
];

const Sidebar: React.FC = () => {
    return (
        <aside className="hidden md:block w-64 lg:w-72 flex-shrink-0">
            <div className="fixed top-16 h-[calc(100vh-4rem)] w-64 lg:w-72 p-4">
                <nav className="flex flex-col space-y-1">
                    <h2 className="px-3 py-2 text-sm font-semibold text-zinc-400">Categories</h2>
                    {categories.map((category, index) => (
                        <a
                            key={category.name}
                            href="#"
                            className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg font-medium transition-colors duration-200 ${
                                index === 0 
                                ? 'bg-pink-500 text-white' 
                                : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                            }`}
                        >
                            <category.icon className="w-6 h-6" />
                            <span>{category.name}</span>
                        </a>
                    ))}
                </nav>
            </div>
        </aside>
    );
};

export default Sidebar;
