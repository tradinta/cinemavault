import React from 'react';
import { Search, Bell, User } from 'lucide-react';

interface NavbarProps {
  onSearchClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSearchClick }) => {
  return (
    <nav className="fixed top-0 w-full z-50 px-8 py-5 flex items-center justify-between transition-all duration-300 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
      <div className="flex items-center gap-10">
        <h1 className="text-2xl font-bold tracking-wider text-red-600 brand cursor-pointer">
          CINEMAVAULT
        </h1>
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
          <li className="hover:text-white cursor-pointer transition-colors">Home</li>
          <li className="hover:text-white cursor-pointer transition-colors">Movies</li>
          <li className="hover:text-white cursor-pointer transition-colors">TV Shows</li>
          <li className="hover:text-white cursor-pointer transition-colors">New & Popular</li>
        </ul>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group" onClick={onSearchClick}>
          <Search className="w-5 h-5 cursor-pointer text-gray-300 group-hover:text-white transition-colors" />
        </div>
        <Bell className="w-5 h-5 cursor-pointer text-gray-300 hover:text-white transition-colors" />
        <div className="w-8 h-8 rounded bg-gray-700 flex items-center justify-center cursor-pointer">
          <User className="w-5 h-5" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
