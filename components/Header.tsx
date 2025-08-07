import React from 'react';
import { HeaderIcon } from './icons';

const Header: React.FC = () => {
    return (
        <header className="py-4">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-center space-x-2">
                    <HeaderIcon className="h-8 w-8" />
                    <h1 className="text-2xl font-semibold tracking-tight text-gray-800">
                        AI Sous-Chef
                    </h1>
                </div>
            </div>
        </header>
    );
};

export default Header;