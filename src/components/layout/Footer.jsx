import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-base font-bold text-white mb-3">ReserveQ</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              {t('footer.description')}
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">{t('footer.navigation')}</h4>
            <ul className="space-y-1.5">
              <li>
                <Link to="/" className="text-xs text-gray-400 hover:text-white transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/reservation" className="text-xs text-gray-400 hover:text-white transition-colors">
                  {t('nav.reserve')}
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-xs text-gray-400 hover:text-white transition-colors">
                  {t('nav.login')}
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-xs text-gray-400 hover:text-white transition-colors">
                  {t('nav.signup')}
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">{t('footer.contact')}</h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li>contact@reserveq.com</li>
              <li>+33 1 23 45 67 89</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs">
            &copy; {currentYear} ReserveQ. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
