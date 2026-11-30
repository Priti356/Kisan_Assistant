import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  Sprout, 
  LayoutDashboard, 
  Mic, 
  Stethoscope, 
  TrendingUp, 
  History, 
  Settings, 
  Menu, 
  X, 
  PhoneCall, 
  Volume2, 
  User, 
  ChevronRight,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSelector from '../common/LanguageSelector';

const AppLayout: React.FC = () => {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const navItems = [
    { to: '/dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { to: '/assistant', label: t.navAssistant, icon: Mic, highlight: true },
    { to: '/crop-doctor', label: t.navCropDoctor, icon: Stethoscope },
    { to: '/mandi', label: t.navMandi, icon: TrendingUp },
    { to: '/history', label: t.navHistory, icon: History },
    { to: '/settings', label: t.navSettings, icon: Settings },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const getPageTitle = () => {
    const current = navItems.find(item => isActive(item.to));
    return current ? current.label : t.appName;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside 
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-200/90 flex flex-col justify-between transition-transform duration-300 ease-in-out md:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
                <Sprout className="w-5 h-5 stroke-[2.3]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg text-slate-900 tracking-tight">
                    Kisan<span className="text-emerald-600">Voice</span>
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase">
                    AI
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Smart Agri SaaS Platform</p>
              </div>
            </Link>

            <button 
              onClick={() => setMobileSidebarOpen(false)}
              className="md:hidden p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
            <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Menu / मुख्य मेनू
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                      : item.highlight
                      ? 'text-emerald-700 bg-emerald-50/70 hover:bg-emerald-100/70'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${active ? 'text-white' : item.highlight ? 'text-emerald-600' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {active ? (
                    <ChevronRight className="w-4 h-4 text-emerald-200" />
                  ) : item.highlight ? (
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  ) : null}
                </Link>
              );
            })}

            <div className="pt-6 px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Support / किसान सहायता
            </div>
            
            <a
              href="tel:1551"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold text-amber-900 bg-amber-50/80 border border-amber-200/70 hover:bg-amber-100/80 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-amber-600 animate-pulse" />
              <div>
                <div className="font-bold">Kisan Helpline 1551</div>
                <div className="text-[10px] text-amber-700">Toll-free 6 AM - 10 PM</div>
              </div>
            </a>
          </nav>

          {/* Bottom Farmer Profile Card */}
          <div className="p-4 border-t border-slate-100">
            <Link 
              to="/settings"
              className="p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/70 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 leading-tight">
                    {language === 'hi' ? 'किसान प्रोफाइल' : 'Farmer Profile'}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {language === 'hi' ? 'सेटिंग्स व भाषा' : 'Settings & Language'}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 h-16 sm:h-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Open sidebar menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {getPageTitle()}
              </h1>
              <p className="text-xs text-slate-400 hidden sm:block">
                {t.welcomeFarmer}
              </p>
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/assistant"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition-all border border-emerald-200"
            >
              <Mic className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>{t.askWithVoiceBtn}</span>
            </Link>

            <LanguageSelector />
          </div>
        </header>

        {/* Page Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
