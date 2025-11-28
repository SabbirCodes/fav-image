import React from "react";
import { Search, Plus } from "lucide-react";

interface NavbarProps {
  onAddClick: () => void;
  onSearch: (query: string) => void;
}


export const Navbar: React.FC<NavbarProps> = ({ onAddClick, onSearch }) => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-black/70 backdrop-blur-md border-b border-neutral-800">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-neutral-800 rounded-full flex items-center justify-center text-white font-bold font-sans select-none">
              F
            </div>
            <span className="text-xl font-bold tracking-tight text-neutral-100 hidden sm:block">
              Favimage
            </span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-neutral-500" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                onChange={(e) => onSearch(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 rounded-full bg-neutral-800 text-neutral-200 placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500 transition-all hover:bg-neutral-700/30 md:w-64"
              />
            </div>

            {/* Desktop Add Button */}
            <button
              onClick={onAddClick}
              className="
                hidden sm:flex items-center px-4 py-2 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white font-medium transition-colors
              "
            >
              <Plus size={18} className="mr-1" /> Add Image
            </button>

            {/* Mobile Add Button */}
            <button
              onClick={onAddClick}
              className="
                flex sm:hidden p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white transition-colors
              "
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
