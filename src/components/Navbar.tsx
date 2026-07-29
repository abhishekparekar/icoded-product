import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  ChevronDown, 
  Menu, 
  X, 
  Phone, 
  ShoppingBag, 
  Briefcase, 
  Tag, 
  User, 
  ArrowRight,
  MessageSquare,
  ShieldAlert
} from 'lucide-react';
import { PRODUCTS_DATA, SERVICES_DATA, COMPANY_INFO } from '../data/mockData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdown, setProductsDropdown] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsDropdown(false);
    setServicesDropdown(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0a0d14]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-xl' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0a0d14] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5">
                NEXT<span className="gradient-text font-black">GEN</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hidden sm:inline-block">
                  Suite
                </span>
              </span>
              <span className="text-[10px] text-gray-400 hidden sm:block tracking-wide">
                Products & Software Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive('/') ? 'bg-indigo-600/30 text-white border border-indigo-500/40' : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <Link 
                to="/services" 
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
                  isActive('/services') ? 'bg-indigo-600/30 text-white border border-indigo-500/40' : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdown ? 'rotate-180 text-indigo-400' : ''}`} />
              </Link>

              {servicesDropdown && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-[#0f172a]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 px-3 py-1.5 border-b border-white/10 mb-1">
                    Development Services
                  </div>
                  {SERVICES_DATA.map((svc) => (
                    <Link
                      key={svc.id}
                      to={`/services/${svc.slug}`}
                      className="block p-2.5 rounded-xl hover:bg-white/10 transition-colors group/item"
                    >
                      <div className="font-semibold text-sm text-gray-200 group-hover/item:text-indigo-400 flex items-center justify-between">
                        {svc.name}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/item:opacity-100 transition-opacity -translate-x-1 group-hover/item:translate-x-0" />
                      </div>
                      <div className="text-xs text-gray-400 line-clamp-1 mt-0.5">
                        {svc.shortDescription}
                      </div>
                    </Link>
                  ))}
                  <div className="mt-2 pt-2 border-t border-white/10 text-center">
                    <Link to="/services" className="text-xs text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center gap-1">
                      View All Services & Packages →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setProductsDropdown(true)}
              onMouseLeave={() => setProductsDropdown(false)}
            >
              <Link 
                to="/products" 
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
                  isActive('/products') ? 'bg-indigo-600/30 text-white border border-indigo-500/40' : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Products (11)
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${productsDropdown ? 'rotate-180 text-indigo-400' : ''}`} />
              </Link>

              {productsDropdown && (
                <div className="absolute top-full -left-20 mt-2 w-[480px] bg-[#0f172a]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="col-span-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400 px-2 pb-1 border-b border-white/10 mb-1 flex items-center justify-between">
                    <span>11 Ready-Made "Next" Suite Products</span>
                    <span className="text-emerald-400 text-[10px]">Instant WhatsApp Links Available</span>
                  </div>
                  {PRODUCTS_DATA.slice(0, 8).map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/products/${prod.slug}`}
                      className="p-2.5 rounded-xl hover:bg-white/10 transition-colors group/p"
                    >
                      <div className="font-semibold text-xs text-gray-200 group-hover/p:text-cyan-400 flex items-center justify-between">
                        <span>{prod.name}</span>
                        <span className="text-[10px] text-gray-400 font-mono">₹{prod.pricing.monthly}/m</span>
                      </div>
                      <div className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                        {prod.tagline}
                      </div>
                    </Link>
                  ))}
                  <div className="col-span-2 pt-2 border-t border-white/10 flex items-center justify-between px-2">
                    <span className="text-xs text-gray-400">+ 3 more vertical products</span>
                    <Link to="/products" className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1">
                      Explore All 11 Catalog →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link 
              to="/pricing" 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive('/pricing') ? 'bg-indigo-600/30 text-white border border-indigo-500/40' : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Pricing
            </Link>

            <Link 
              to="/about" 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive('/about') ? 'bg-indigo-600/30 text-white border border-indigo-500/40' : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              About
            </Link>

            <Link 
              to="/contact" 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive('/contact') ? 'bg-indigo-600/30 text-white border border-indigo-500/40' : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/admin/dashboard"
              className="text-xs font-medium text-gray-400 hover:text-indigo-300 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors flex items-center gap-1.5"
              title="Sales Team & Admin Lead Dashboard"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-indigo-400" />
              Admin Portal
            </Link>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent("Hi NextGen team, I'd like to get a custom software quotation or demo.")}`}
              target="_blank"
              rel="noreferrer"
              className="relative group overflow-hidden rounded-full p-0.5 font-semibold text-xs shadow-lg shadow-indigo-500/20"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-600 group-hover:opacity-90 transition-opacity"></span>
              <span className="relative px-4 py-2 rounded-full bg-[#0a0d14] flex items-center gap-2 text-white group-hover:bg-transparent transition-colors">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
                Sales Chat
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/10 border border-white/15 text-gray-200 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0f172a]/95 backdrop-blur-2xl border-b border-white/15 px-4 pt-4 pb-6 mt-3 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-2">
            <Link
              to="/"
              className="px-4 py-2.5 rounded-xl font-medium text-gray-200 hover:bg-white/10"
            >
              Home
            </Link>

            <div className="px-4 py-1 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
              Services
            </div>
            {SERVICES_DATA.map(s => (
              <Link
                key={s.id}
                to={`/services/${s.slug}`}
                className="pl-8 pr-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg flex items-center justify-between"
              >
                {s.name}
                <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
              </Link>
            ))}

            <div className="px-4 pt-2 py-1 text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              11 "Next" Products
            </div>
            <div className="grid grid-cols-2 gap-1.5 pl-4 pr-2">
              {PRODUCTS_DATA.map(p => (
                <Link
                  key={p.id}
                  to={`/products/${p.slug}`}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-300 hover:text-cyan-300 truncate"
                >
                  {p.name}
                </Link>
              ))}
            </div>

            <Link
              to="/pricing"
              className="px-4 py-2.5 rounded-xl font-medium text-gray-200 hover:bg-white/10"
            >
              Pricing Matrix
            </Link>

            <Link
              to="/about"
              className="px-4 py-2.5 rounded-xl font-medium text-gray-200 hover:bg-white/10"
            >
              About Company
            </Link>

            <Link
              to="/contact"
              className="px-4 py-2.5 rounded-xl font-medium text-gray-200 hover:bg-white/10"
            >
              Contact Us
            </Link>

            <Link
              to="/admin/dashboard"
              className="px-4 py-2.5 rounded-xl font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4" />
              Sales & Admin Portal
            </Link>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-center flex items-center justify-center gap-2 text-sm shadow-lg shadow-emerald-600/30"
            >
              <MessageSquare className="w-4 h-4" />
              Connect on WhatsApp Sales
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
