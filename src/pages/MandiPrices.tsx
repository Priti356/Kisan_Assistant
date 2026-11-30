import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Search, 
  Filter, 
  RefreshCw, 
  MapPin, 
  Store,
  Tag,
  ArrowUpDown
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { assistantService } from '../services/assistantService';
import { MandiPriceItem, MandiSummary } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AlertBanner from '../components/common/AlertBanner';

const MandiPrices: React.FC = () => {
  const { t } = useLanguage();

  const [prices, setPrices] = useState<MandiPriceItem[]>([]);
  const [summary, setSummary] = useState<MandiSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [selectedState, setSelectedState] = useState<string>('all');
  const [selectedCommodity, setSelectedCommodity] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const fetchMandiData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [pricesRes, summaryRes] = await Promise.all([
        assistantService.getMandiPrices({
          state: selectedState === 'all' ? undefined : selectedState,
          commodity: selectedCommodity === 'all' ? undefined : selectedCommodity,
          search: searchTerm ? searchTerm : undefined,
          limit: 60,
        }),
        assistantService.getMandiSummary(),
      ]);

      setPrices(pricesRes.data);
      setSummary(summaryRes);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error fetching Mandi prices';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMandiData();
  }, [selectedState, selectedCommodity]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMandiData();
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-green-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-900/50 rounded-xl">
                <TrendingUp className="w-6 h-6 text-emerald-300" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">{t.navMandi}</h1>
            </div>
            <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl">
              भारत की प्रमुख APMC कृषि उपज मंडियों के दैनिक मॉडल, न्यूनतम एवं अधिकतम भाव (INR प्रति क्विंटल)।
            </p>
          </div>

          {/* Quick Metrics */}
          {summary && (
            <div className="flex items-center gap-3 bg-emerald-950/40 p-3 rounded-2xl border border-emerald-500/20 text-center">
              <div className="px-3 border-r border-emerald-500/20">
                <div className="text-lg sm:text-xl font-black text-white">{summary.total_records}</div>
                <div className="text-[10px] text-emerald-300">ट्रैक की गई मंडियां</div>
              </div>
              <div className="px-3 border-r border-emerald-500/20">
                <div className="text-lg sm:text-xl font-black text-white">{summary.commodities_count}</div>
                <div className="text-[10px] text-emerald-300">फसलें/जिंस</div>
              </div>
              <div className="px-3">
                <div className="text-lg sm:text-xl font-black text-white">{summary.states_count}</div>
                <div className="text-[10px] text-emerald-300">राज्य</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          
          {/* Search Input */}
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          {/* State Filter */}
          <div className="sm:col-span-3">
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-500"
            >
              <option value="all">सभी राज्य (All States)</option>
              {summary?.states.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Commodity Filter */}
          <div className="sm:col-span-3">
            <select
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-500"
            >
              <option value="all">सभी फसलें (All Crops)</option>
              {summary?.commodities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Refresh / Submit */}
          <div className="sm:col-span-1 flex items-center">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-1 shadow-sm transition-colors"
              title="Filter"
            >
              <Filter className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>

      {error && <AlertBanner type="error" message={error} />}

      {/* Main Table & Mobile Cards */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        
        {loading ? (
          <div className="py-16">
            <LoadingSpinner message="ताजा मंडी भाव लोड हो रहे हैं..." />
          </div>
        ) : prices.length === 0 ? (
          <div className="py-16 text-center text-slate-500 space-y-2">
            <p className="font-semibold text-base">कोई परिणाम नहीं मिला।</p>
            <p className="text-xs">कृपया अन्य राज्य या फसल का चयन करें।</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="px-6 py-4">फसल / जिंस (Commodity)</th>
                    <th className="px-6 py-4">मंडी एवं जिला (Market & District)</th>
                    <th className="px-6 py-4">राज्य (State)</th>
                    <th className="px-6 py-4">मॉडल भाव (Modal Price)</th>
                    <th className="px-6 py-4">मूल्य सीमा (Min - Max)</th>
                    <th className="px-6 py-4 text-center">रुझान (Trend)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {prices.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900">
                        {item.commodity}
                        <span className="block text-[11px] font-normal text-slate-400">
                          ग्रेड: {item.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        <div className="font-semibold">{item.market}</div>
                        <div className="text-xs text-slate-400">{item.district}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{item.state}</td>
                      <td className="px-6 py-4">
                        <span className="text-base font-extrabold text-emerald-700">
                          ₹{item.modal_price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-500 font-normal"> /क्विंटल</span>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600">
                        ₹{item.min_price} - ₹{item.max_price}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {item.price_trend === 'up' ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full text-xs font-bold">
                            <TrendingUp className="w-3.5 h-3.5" /> तेज़ी
                          </span>
                        ) : item.price_trend === 'down' ? (
                          <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full text-xs font-bold">
                            <TrendingDown className="w-3.5 h-3.5" /> मंदी
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full text-xs font-bold">
                            <Minus className="w-3.5 h-3.5" /> स्थिर
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards View */}
            <div className="md:hidden divide-y divide-slate-100">
              {prices.map((item) => (
                <div key={item.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-base">{item.commodity}</h4>
                      <p className="text-xs text-slate-500">
                        {item.market}, {item.district} ({item.state})
                      </p>
                    </div>
                    {item.price_trend === 'up' ? (
                      <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> तेज़ी
                      </span>
                    ) : item.price_trend === 'down' ? (
                      <span className="text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1">
                        <TrendingDown className="w-3 h-3" /> मंदी
                      </span>
                    ) : (
                      <span className="text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1">
                        <Minus className="w-3 h-3" /> स्थिर
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-50 text-xs">
                    <div>
                      <span className="text-slate-400">मॉडल भाव: </span>
                      <span className="font-extrabold text-emerald-700 text-sm">
                        ₹{item.modal_price} /क्विंटल
                      </span>
                    </div>
                    <div className="text-slate-400">
                      सीमा: ₹{item.min_price} - ₹{item.max_price}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MandiPrices;
