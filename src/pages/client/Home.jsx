import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaClock, FaQrcode, FaBell, FaCheckCircle } from 'react-icons/fa';
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const Home = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 lg:px-6 py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {t('home.title')}
          </h1>
          <p className="text-base text-gray-600 mb-6 leading-relaxed">
            {t('home.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center rtl:flex-row-reverse">
            <button 
              onClick={() => navigate('/reservation')}
              className="bg-gradient-to-r from-gray-900 to-gray-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              {t('home.makeReservation')}
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="bg-white text-gray-900 border-2 border-gray-900 px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-900 hover:text-white transition-all duration-200"
            >
              {t('home.connect')}
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 lg:px-6 py-12 bg-white">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
          {t('home.whyChoose')}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="group p-5 rounded-xl border border-gray-200 hover:border-gray-900 hover:shadow-lg transition-all duration-300">
            <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform mx-auto">
              <FaCheckCircle className="text-white text-lg" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
              {t('home.features.easyReservation.title')}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed text-center">
              {t('home.features.easyReservation.description')}
            </p>
          </div>

          <div className="group p-5 rounded-xl border border-gray-200 hover:border-gray-900 hover:shadow-lg transition-all duration-300">
            <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform mx-auto">
              <FaClock className="text-white text-lg" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
              {t('home.features.realTime.title')}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed text-center">
              {t('home.features.realTime.description')}
            </p>
          </div>

          <div className="group p-5 rounded-xl border border-gray-200 hover:border-gray-900 hover:shadow-lg transition-all duration-300">
            <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform mx-auto">
              <FaQrcode className="text-white text-lg" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
              {t('home.features.qrCode.title')}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed text-center">
              {t('home.features.qrCode.description')}
            </p>
          </div>

          <div className="group p-5 rounded-xl border border-gray-200 hover:border-gray-900 hover:shadow-lg transition-all duration-300">
            <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform mx-auto">
              <FaBell className="text-white text-lg" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
              {t('home.features.notifications.title')}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed text-center">
              {t('home.features.notifications.description')}
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-6xl mx-auto px-4 lg:px-6 py-12">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
          {t('home.howItWorks')}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {t('home.steps.step1.title')}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t('home.steps.step1.description')}
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {t('home.steps.step2.title')}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t('home.steps.step2.description')}
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {t('home.steps.step3.title')}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t('home.steps.step3.description')}
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 lg:px-6 py-12">
        <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {t('home.readyToStart')}
          </h2>
          <p className="text-base text-gray-200 mb-6 max-w-xl mx-auto">
            {t('home.joinUsers')}
          </p>
          <button 
            onClick={() => navigate('/register')}
            className="bg-white text-gray-900 px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
          >
            {t('home.createAccount')}
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;