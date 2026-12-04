import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Sparkles,
  Search,
  X,
} from 'lucide-react';
import { NewsEventItem } from '../../types';
import { FirebaseService } from '../../services/firebaseService';
import { useSiteCards, findSiteCard } from '../../lib/useSiteCards';

export const NewsEventsPage: React.FC = () => {
  const [items, setItems] = useState<NewsEventItem[]>(() => FirebaseService.getNewsAndEvents());
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<NewsEventItem | null>(null);
  const cards = useSiteCards('news-events');

  useEffect(() => {
    setItems(FirebaseService.getNewsAndEvents());
    return FirebaseService.onChange(() => {
      setItems(FirebaseService.getNewsAndEvents());
    });
  }, []);

  const heroCard = findSiteCard(cards, 'news-hero', {
    page: 'news-events',
    section: 'page-hero',
    badge: 'Campus News & Events',
    title: 'Latest College Updates, Research & Events',
    content:
      'Stay informed with academic schedules, research seminars, matriculation dates, student achievements, and clinical symposiums.',
  });

  const filteredItems = items.filter((item) => {
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {heroCard.badge || 'Campus News & Events'}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {heroCard.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {heroCard.content}
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5EAF0] shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search news, events, seminars..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Updates' },
              { id: 'news', label: 'News Stories' },
              { id: 'event', label: 'Academic Events' },
              { id: 'announcement', label: 'Official Notices' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedType(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedType === tab.id
                    ? 'bg-[#00A8B5] text-white shadow-xs'
                    : 'bg-slate-100 text-[#667085] hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E5EAF0] overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between group hover:border-[#00A8B5]/50"
            >
              <div>
                <div className="aspect-16/10 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#0A2540]/80 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    {item.type}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-[#00A8B5]" />
                    <span>{item.date}</span>
                    <span>•</span>
                    <span className="text-[#00A8B5] font-semibold">{item.category}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#667085] mt-2 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>

                  {(item.location || item.time) && (
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-[11px] text-slate-600">
                      {item.time && (
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#00A8B5]" />
                          <span>{item.time}</span>
                        </div>
                      )}
                      {item.location && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#00A8B5]" />
                          <span>{item.location}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setActiveArticle(item)}
                  className="w-full bg-slate-50 hover:bg-[#00A8B5] text-[#0A2540] hover:text-white py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border border-[#E5EAF0] group-hover:border-transparent cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-[#E5EAF0] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto my-auto animate-in fade-in zoom-in-95">
            <div className="relative aspect-16/9 w-full bg-slate-100">
              <img
                src={activeArticle.imageUrl}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-black/60 text-white p-2 rounded-full hover:bg-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-slate-500 mb-3">
                <span className="bg-teal-50 text-[#00A8B5] font-bold px-2 py-0.5 rounded uppercase text-[10px]">
                  {activeArticle.category}
                </span>
                <span>{activeArticle.date}</span>
                {activeArticle.time && <span>• {activeArticle.time}</span>}
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2540] leading-tight">
                {activeArticle.title}
              </h2>

              <p className="mt-4 text-sm text-[#172B4D] leading-relaxed whitespace-pre-line">
                {activeArticle.content}
              </p>

              {activeArticle.location && (
                <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#00A8B5] shrink-0" />
                  <span><strong>Location:</strong> {activeArticle.location}</span>
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-end">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="bg-[#0A2540] hover:bg-[#00A8B5] text-white px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
