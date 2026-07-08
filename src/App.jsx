import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// Pages
import Overview from './pages/Overview';
import MarketResearch from './pages/MarketResearch';
import CustomerWorkflows from './pages/CustomerWorkflows';
import ProductEcosystem from './pages/ProductEcosystem';
import ProductDetails from './pages/ProductDetails';
import NamingStrategy from './pages/NamingStrategy';
import WebsiteStrategy from './pages/WebsiteStrategy';
import LandingPage from './pages/LandingPage';
import UIUXDesign from './pages/UIUXDesign';
import TechnicalArchitecture from './pages/TechnicalArchitecture';
import AISuites from './pages/AISuites';
import Financials from './pages/Financials';
import SuccessProbability from './pages/SuccessProbability';
import GoToMarket from './pages/GoToMarket';
import Risks from './pages/Risks';
import InvestorReadiness from './pages/InvestorReadiness';

import './App.css';

function AppLayout() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 flex flex-col glow-bg">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10 flex flex-col">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/market" element={<MarketResearch />} />
            <Route path="/customers" element={<CustomerWorkflows />} />
            <Route path="/product" element={<ProductEcosystem />} />
            <Route path="/product/:productId" element={<ProductDetails />} />
            <Route path="/naming" element={<NamingStrategy />} />
            <Route path="/website" element={<WebsiteStrategy />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/uiux" element={<UIUXDesign />} />
            <Route path="/architecture" element={<TechnicalArchitecture />} />
            <Route path="/ai" element={<AISuites />} />
            <Route path="/financials" element={<Financials />} />
            <Route path="/success" element={<SuccessProbability />} />
            <Route path="/gtm" element={<GoToMarket />} />
            <Route path="/risks" element={<Risks />} />
            <Route path="/investor" element={<InvestorReadiness />} />
          </Routes>
          <Footer />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppLayout />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
