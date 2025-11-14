import React, { useState } from 'react';
import { useUser } from '../hooks/useUser';
import ProModal from './ProModal';
import { LogoIcon, SettingsIcon, HomeIcon, CrownIcon } from './icons';
import { Screen } from '../types';

interface HeaderProps {
    currentScreen: Screen;
    setCurrentScreen: (screen: Screen) => void;
}

const Header: React.FC<HeaderProps> = ({ currentScreen, setCurrentScreen }) => {
  const { user } = useUser();
  const [isProModalOpen, setIsProModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-lg border-b border-[#0A74FF]/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <LogoIcon className="h-8 w-8 text-[#0A74FF]" />
              <h1 className="text-2xl font-bold tracking-tighter text-white">
                AutoPhoto <span className="text-[#0A74FF]">IA</span>
              </h1>
            </div>

            <div className="flex items-center space-x-4 md:space-x-6">
              {user.isLoggedIn && (
                <div className="hidden sm:flex items-center space-x-2 bg-black/50 border border-gray-800 rounded-full px-4 py-1.5 text-sm">
                  <span className="text-gray-400">Créditos:</span>
                  <span className="font-bold text-[#1E90FF]">{user.plan === 'pro' ? '∞' : user.credits}</span>
                </div>
              )}
              
              {currentScreen !== 'home' && (
                 <button onClick={() => setCurrentScreen('home')} className="text-gray-400 hover:text-[#0A74FF] transition-colors duration-200">
                    <HomeIcon className="w-6 h-6"/>
                </button>
              )}

              <button onClick={() => setCurrentScreen('settings')} className="text-gray-400 hover:text-[#0A74FF] transition-colors duration-200">
                <SettingsIcon className="w-6 h-6" />
              </button>

              {user.plan === 'free' && (
                <button 
                  onClick={() => setIsProModalOpen(true)}
                  className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-4 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform duration-200 shadow-[0_0_15px_rgba(255,165,0,0.5)]"
                >
                  <CrownIcon className="w-5 h-5"/>
                  <span>PRO</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>
      <ProModal isOpen={isProModalOpen} onClose={() => setIsProModalOpen(false)} />
    </>
  );
};

export default Header;