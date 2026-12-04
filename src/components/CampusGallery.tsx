import React, { useState } from 'react';
import { Image as ImageIcon, X, ZoomIn, Eye } from 'lucide-react';
import { GalleryItem } from '../types';
import { useSiteCards, findSiteCard } from '../lib/useSiteCards';

interface CampusGalleryProps {
  items: GalleryItem[];
}

export const CampusGallery: React.FC<CampusGalleryProps> = ({ items }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);
  const homeCards = useSiteCards('home');
  const sectionHeader = findSiteCard(homeCards, 'home-gallery-header', {
    page: 'home',
    section: 'section-header',
    badge: 'Visual Environment',
    title: 'Explore Fortune College',
    content:
      'Inspect our high-fidelity simulation labs, collegiate classrooms, clinical rotation sites, and student study centers.',
  });

  const categories = [
    'All',
    'Skills Laboratory',
    'Clinical Training',
    'Campus',
    'Students',
    'Facilities',
  ];

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((i) => i.category === selectedCategory);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#F5F8FA] border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#E5EAF0] gap-4">
          <div>
            <div className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider mb-1">
              {sectionHeader.badge || 'Visual Environment'}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
              {sectionHeader.title}
            </h2>
            <p className="text-sm sm:text-base text-[#667085] mt-2">
              {sectionHeader.content}
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0A2540] text-white'
                    : 'bg-white text-[#172B4D] hover:bg-slate-200 border border-[#E5EAF0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="bg-white rounded-2xl overflow-hidden border border-[#E5EAF0] shadow-2xs hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-slate-900">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="flex items-center gap-2 text-white text-xs font-semibold">
                    <ZoomIn className="w-4 h-4 text-[#00A8B5]" />
                    <span>View High-Res Facility</span>
                  </div>
                </div>
                <div className="absolute top-3 left-3 bg-[#0A2540]/85 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                  {item.category}
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-sm text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#667085] mt-1 line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="bg-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-white/20 max-h-[92vh] overflow-y-auto my-auto">
            <div className="relative aspect-16/10 bg-black flex items-center justify-center">
              <img
                src={activeImage.imageUrl}
                alt={activeImage.title}
                className="max-h-[65vh] sm:max-h-[75vh] w-full object-contain mx-auto"
              />
              <button
                onClick={() => setActiveImage(null)}
                aria-label="Close image modal"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-black/60 hover:bg-black/80 text-white p-2 sm:p-2.5 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="text-xs font-bold text-[#00A8B5] uppercase">{activeImage.category}</span>
                <h3 className="text-base sm:text-lg font-bold text-[#0A2540]">{activeImage.title}</h3>
                <p className="text-xs text-[#667085] mt-1">{activeImage.caption}</p>
              </div>
              <button
                onClick={() => setActiveImage(null)}
                className="bg-[#0A2540] text-white px-5 py-2 rounded-lg text-xs font-semibold hover:bg-slate-800 shrink-0 cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
