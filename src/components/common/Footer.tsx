import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, PhoneCall, ExternalLink, ShieldCheck, Heart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 mt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Brand & Purpose */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                Kisan<span className="text-emerald-400">Voice AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.appTagline}. Bridging the digital divide for rural India through voice intelligence and real-time market data.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1.5 rounded-lg w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>ICAR & Agri-University Aligned Advice</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/assistant" className="hover:text-emerald-400 transition-colors">
                  {t.navAssistant} (वॉयस असिस्टेंट)
                </Link>
              </li>
              <li>
                <Link to="/mandi" className="hover:text-emerald-400 transition-colors">
                  {t.navMandi} (APMC Market Rates)
                </Link>
              </li>
              <li>
                <Link to="/crops" className="hover:text-emerald-400 transition-colors">
                  {t.navCrops} (Crop & Pest Guide)
                </Link>
              </li>
              <li>
                <Link to="/history" className="hover:text-emerald-400 transition-colors">
                  {t.navHistory} (Saved Consultations)
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Portals */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">National Agri Portals</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://enam.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <span>e-NAM National Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://pmkisan.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <span>PM-Kisan Samman Nidhi</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://pmfby.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <span>PM Fasal Bima Yojana</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Emergency & Support */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Farmer Helpline</h4>
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-lg">
                <PhoneCall className="w-5 h-5" />
                <span>1551 (Toll-Free)</span>
              </div>
              <p className="text-xs text-slate-400">
                Kisan Call Centre (KCC) operates 6:00 AM to 10:00 PM in 22 regional languages.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Kisan Voice AI. Empowering India's Annadata (अन्नदाता).</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Indian Farmers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
