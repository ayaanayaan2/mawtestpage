
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="p-6 flex justify-center md:justify-start">
      <div className="flex items-center space-x-2">
        <span className="text-2xl font-serif font-bold tracking-tight text-emerald-900">
          SaveMyHair<span className="text-emerald-500">.online</span>
        </span>
      </div>
    </header>
  );
};

export default Header;
