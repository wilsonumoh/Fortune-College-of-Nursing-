import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Megaphone,
  Newspaper,
  CalendarCheck,
  X,
} from 'lucide-react';
import { NewsEventItem } from '../types';
import { useSiteCards, findSiteCard } from '../lib/useSiteCards';

interface NewsAndEventsSectionProps {
  items: NewsEventItem[];
}

export const NewsAndEventsSection: React.FC<NewsAndEventsSectionProps> = ({ items }) => {
  const [filter, setFilter] = useState<'all' | 'announcement' | 'news' | 'event'>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsEventItem | null>(null);
  const homeCards = useSiteCards('home');
  const sectionHeader = findSiteCard(homeCards, 'home-news-header', {
    page: 'home',
    section: 'section-header',
    badge: 'Collegiate Bulletin',
    title: 'Latest News & Events',
    content: 'Stay informed with academic schedules, simulation lab updates, and clinical colloquiums.',
  });

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.type === filter);

  return (
    <section id="news-events" className="py-16 sm:py-24 bg-white border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Filter Buttons */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#E5EAF0] gap-4">
          <div>
            <div className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider mb-1">
              {sectionHeader.badge || 'Collegiate Bulletin'}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
              {sectionHeader.title}
            </h2>
            <p className="text-sm sm:text-base text-[#667085] mt-2">
              {sectionHeader.content}
            </p>
          </div>

          {/* Segmented Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Items' },
              { id: 'announcement', label: 'Announcements' },
              { id: 'news', label: 'News' },
              { id: 'event', label: 'Events' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filter === btn.id
                    ? 'bg-[#0A2540] text-white'
                    : 'bg-slate-100 text-[#172B4D] hover:bg-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* News & Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E5EAF0] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:border-[#00A8B5]/40"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-16/9 overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0A2540]/85 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
                    {item.category}
                  </div>
                </div>

                <div className="p-6">
                  {/* Meta Date */}
                  <div className="flex items-center gap-2 text-xs text-[#667085] mb-2">
                    <Calendar className="w-3.5 h-3.5 text-[#00A8B5]" />
                    <span>{item.date}</span>
                    {item.time && (
                      <>
                        <span>·</span>
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.time}</span>
                      </>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-[#667085] mt-2 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>

                  {item.location && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 p-2 rounded-md border border-slate-100">
                      <MapPin className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-[#E5EAF0]">
                <button
                  onClick={() => setSelectedArticle(item)}
                  className="text-xs font-bold text-[#00A8B5] hover:text-[#00929e] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#E5EAF0] overflow-hidden max-h-[92vh] overflow-y-auto my-auto">
            <div className="relative aspect-16/9 bg-slate-900">
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="w-full h-full object-cover opacity-90"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white bg-black/50 hover:bg-black/70 p-2 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-[#00A8B5] text-white text-xs font-semibold px-3 py-1 rounded">
                {selectedArticle.category}
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <Calendar className="w-4 h-4 text-[#00A8B5] shrink-0" />
                <span>{selectedArticle.date}</span>
                {selectedArticle.location && (
                  <>
                    <span>·</span>
                    <MapPin className="w-4 h-4 text-[#00A8B5] shrink-0" />
                    <span>{selectedArticle.location}</span>
                  </>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540]">
                {selectedArticle.title}
              </h2>

              <p className="text-sm text-[#172B4D] leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </p>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="bg-[#0A2540] text-white px-5 py-2 rounded-lg text-xs font-semibold hover:bg-slate-800"
                >
                  Close Bulletin
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
