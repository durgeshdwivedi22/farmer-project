import { useState } from "react";

import Navbar from "./components/navbar";

import Hero from "./components/Hero";
import Features from "./components/features";
import LoginModal from "./components/LoginModal";
import RegisterModal from "./components/RegisterModal";
import Dashboard from "./components/Dashboard";
import "./LandingPage.css";


function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  const openLogin = () => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const openRegister = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const handleLogin = () => {
    setIsLoginOpen(false);
    setIsLoggedIn(true);
  };

  if (isLoggedIn) {
    return <Dashboard onLogout={() => setIsLoggedIn(false)} />;
  }

  const renderContent = () => {
    if (currentPage === 'market') {
      return <MarketPricesDashboard />;
    }
    if (currentPage === 'get-started') {
      return <GetStarted />;
    }
    return (
      <>
        <Hero />
        <Features />
      </>
    );
  };

  return (
    <div>
      <Navbar 
        onLoginClick={openLogin} 
        onRegisterClick={openRegister} 
        activeLink={currentPage}
        onNavigate={setCurrentPage}
      />
      
      {renderContent()}

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} onSwitchToRegister={openRegister} onLogin={handleLogin} />
      <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} onSwitchToLogin={openLogin} />
    </div>
  );
}

export default App;