import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HiMenu, HiX } from 'react-icons/hi';
import LanguageSwitcher from "../common/LanguageSwitcher";

const Navbar = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50 shadow-sm" dir="ltr">
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        <div className="flex justify-between items-center h-14">
          <Link to="/" className="text-xl font-bold text-gray-900 hover:text-gray-700 transition-colors">
            ReserveQ
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/reservation" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
              {t('nav.reserve')}
            </Link>
            <LanguageSwitcher />
            <button 
              onClick={() => navigate('/login')} 
              className="bg-gradient-to-r from-gray-900 to-gray-700 text-white px-5 py-2 rounded-lg text-sm font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              {t('nav.login')}
            </button>
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-600 hover:text-gray-900 p-2"
          >
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-gray-100">
            <Link onClick={() => setIsOpen(false)} to="/" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
              {t('nav.home')}
            </Link>
            <Link onClick={() => setIsOpen(false)} to="/reservation" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
              {t('nav.reserve')}
            </Link>
            <div className="px-4 py-2">
              <LanguageSwitcher />
            </div>
            <button 
              onClick={() => { setIsOpen(false); navigate('/login'); }} 
              className="w-[calc(100%-2rem)] mx-4 bg-gradient-to-r from-gray-900 to-gray-700 text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-lg transition-all duration-200"
            >
              {t('nav.login')}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
