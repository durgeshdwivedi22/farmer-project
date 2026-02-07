import React, { useState } from 'react';
import { FiChevronRight, FiMapPin, FiRefreshCw, FiChevronDown } from 'react-icons/fi';
import { MdLanguage } from 'react-icons/md';

const MarketPricesHeader = () => {
  const [language, setLanguage] = useState('EN');
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const [location, setLocation] = useState({
    state: 'Punjab',
    district: 'Ludhiana',
    mandi: 'Khanna Mandi'
  });

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 shadow-sm mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          
          {/* Left Section: Breadcrumb & Title */}
          <div className="flex flex-col gap-2 w-full lg:w-auto">
            <nav className="flex items-center text-sm text-gray-500">
              <a href="#dashboard" className="hover:text-green-600 transition-colors">
                Dashboard
              </a>
              <FiChevronRight className="mx-2 text-gray-400" />
              <span className="text-green-700 font-medium bg-green-50 px-2 py-0.5 rounded-md">
                Market Prices
              </span>
            </nav>
            
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex flex-wrap items-baseline gap-3">
                Market Prices
                <span className="text-lg font-normal text-gray-500">
                  (Live Mandi Rates)
                </span>
              </h1>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">
                Check real-time crop prices across different mandis.
              </p>
            </div>
          </div>

          {/* Right Section: Controls & Actions */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
            
            {/* Location Selector Group */}
            <div className="flex-grow sm:flex-grow-0 flex flex-col sm:flex-row items-stretch sm:items-center bg-gray-50 border border-gray-200 rounded-lg p-1 gap-1 sm:gap-0">
              <div className="flex items-center px-3 py-2 text-green-600 bg-white sm:bg-transparent rounded-md sm:rounded-none border sm:border-none border-gray-100 shadow-sm sm:shadow-none mb-1 sm:mb-0">
                <FiMapPin className="mr-2" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 sm:hidden">
                  Location
                </span>
              </div>
              
              {/* State Dropdown */}
              <div className="relative group flex-1 sm:flex-none">
                <select 
                  className="w-full sm:w-32 appearance-none bg-transparent border-none text-sm font-medium text-gray-700 hover:text-green-700 focus:ring-0 cursor-pointer py-2 pl-3 pr-8 rounded-md hover:bg-white transition-colors"
                  value={location.state}
                  onChange={(e) => setLocation({...location, state: e.target.value})}
                >
                  <option>Punjab</option>
                  <option>Haryana</option>
                  <option>UP</option>
                </select>
                <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              <div className="hidden sm:block w-px h-5 bg-gray-300 mx-1"></div>

              {/* District Dropdown */}
              <div className="relative group flex-1 sm:flex-none">
                <select 
                  className="w-full sm:w-36 appearance-none bg-transparent border-none text-sm font-medium text-gray-700 hover:text-green-700 focus:ring-0 cursor-pointer py-2 pl-3 pr-8 rounded-md hover:bg-white transition-colors"
                  value={location.district}
                  onChange={(e) => setLocation({...location, district: e.target.value})}
                >
                  <option>Ludhiana</option>
                  <option>Amritsar</option>
                  <option>Patiala</option>
                </select>
                <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              <div className="hidden sm:block w-px h-5 bg-gray-300 mx-1"></div>

              {/* Mandi Dropdown */}
              <div className="relative group flex-1 sm:flex-none">
                <select 
                  className="w-full sm:w-40 appearance-none bg-transparent border-none text-sm font-medium text-gray-700 hover:text-green-700 focus:ring-0 cursor-pointer py-2 pl-3 pr-8 rounded-md hover:bg-white transition-colors"
                  value={location.mandi}
                  onChange={(e) => setLocation({...location, mandi: e.target.value})}
                >
                  <option>Khanna Mandi</option>
                  <option>Sahnewal</option>
                  <option>Jagraon</option>
                </select>
                <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button 
                onClick={() => setLanguage(language === 'EN' ? 'HI' : 'EN')}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-green-200 hover:text-green-700 transition-all text-sm font-medium"
                title="Switch Language"
              >
                <MdLanguage className="text-lg text-gray-500" />
                <span>{language === 'EN' ? 'EN' : 'हिंदी'}</span>
              </button>

              <button 
                onClick={handleRefresh}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-sm hover:shadow-md transition-all text-sm font-medium active:scale-95"
              >
                <FiRefreshCw className={`${isRefreshing ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default MarketPricesHeader;