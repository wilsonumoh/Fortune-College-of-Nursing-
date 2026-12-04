import React, { useEffect, useState } from 'react';
import {
  Search,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { LibraryResource } from '../../types';
import { FirebaseService } from '../../services/firebaseService';
import { useSiteCards, findSiteCard, getSectionSiteCards } from '../../lib/useSiteCards';

interface LibraryPageProps {
  onOpenPortal: (portalType: string) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ onOpenPortal }) => {
  const [resources, setResources] = useState<LibraryResource[]>(() =>
    FirebaseService.getLibraryResources()
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [borrowMessage, setBorrowMessage] = useState<string | null>(null);
  const cards = useSiteCards('library');

  useEffect(() => {
    setResources(FirebaseService.getLibraryResources());
    return FirebaseService.onChange(() => {
      setResources(FirebaseService.getLibraryResources());
    });
  }, []);

  const heroCard = findSiteCard(cards, 'library-hero', {
    page: 'library',
    section: 'page-hero',
    badge: 'Health Sciences Digital Library',
    title: 'Florence Nightingale Medical & Nursing Library',
    content:
      'Access over 14,000 clinical monographs, subscribed international nursing journals, electronic textbooks, and evidence-based medicine databases.',
  });

  const databases = getSectionSiteCards(cards, 'e-databases').map((card) => ({
    id: card.id,
    name: card.title,
    desc: card.content,
    badge: card.badge || 'Institutional Access',
    link: card.linkUrl || '#',
  }));

  const holdingsCard = findSiteCard(cards, 'library-holdings-card', {
    page: 'library',
    section: 'library-holdings',
    title: 'Clinical Catalogue Holdings',
    subtitle: 'Library Administrative Management',
    badge: 'Open Librarian Portal',
    content:
      'Authorized librarians can manage circulation loans, reserve collections, and e-catalogue indices.',
  });

  const categories = ['All', 'Nursing Sciences', 'Pharmacology', 'Obstetrics', 'Anatomy & Physiology', 'Critical Care', 'E-Journal'];

  const filtered = resources.filter((b) => {
    const matchesCat = selectedCat === 'All' || b.category === selectedCat;
    const matchesSearch =
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.isbn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleBorrow = (id: string, title: string) => {
    const success = FirebaseService.borrowBook(id);
    if (success) {
      setResources(FirebaseService.getLibraryResources());
      setBorrowMessage(`Successfully checked out: "${title}". Pick up at circulation desk.`);
    } else {
      setBorrowMessage(`Sorry, all copies of "${title}" are currently on loan.`);
    }
    setTimeout(() => setBorrowMessage(null), 4000);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {heroCard.badge || 'Health Sciences Digital Library'}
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

      {/* Notification Toast */}
      {borrowMessage && (
        <div className="max-w-xl mx-auto mt-4 px-4">
          <div className="bg-[#00A8B5] text-white p-3 rounded-xl text-xs font-bold shadow-md text-center">
            {borrowMessage}
          </div>
        </div>
      )}

      {/* E-Databases Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {databases.map((db) => (
            <a
              key={db.id}
              href={db.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-sm hover:shadow-md hover:border-[#00A8B5] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                    {db.name}
                  </h4>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#00A8B5]" />
                </div>
                <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">{db.desc}</p>
              </div>
              <div className="mt-3 text-[11px] text-[#00A8B5] font-semibold">{db.badge} &rarr;</div>
            </a>
          ))}
        </div>
      </section>

      {/* Catalogue Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by title, author, or ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCat === c
                    ? 'bg-[#00A8B5] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Table */}
        <div className="bg-white rounded-2xl border border-[#E5EAF0] shadow-sm mt-6 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-[#E5EAF0] flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[#0A2540]">{holdingsCard.title}</h3>
            <span className="text-xs text-slate-500">Showing {filtered.length} titles</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider border-b border-[#E5EAF0]">
                <tr>
                  <th className="py-3 px-4">Title &amp; Author</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Shelf Location</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Availability</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-[#0A2540]">{item.title}</div>
                      <div className="text-[11px] text-slate-500">{item.authors} • ISBN: {item.isbn}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="bg-teal-50 text-[#00A8B5] px-2 py-0.5 rounded text-[10px] font-bold">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700 text-xs whitespace-nowrap">{item.shelfLocation}</td>
                    <td className="py-3 px-4 text-slate-600 text-xs whitespace-nowrap">{item.accessType}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.availableCopies > 0
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {item.availableCopies} of {item.totalCopies} Available
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      {item.accessType === 'E-Resource' ? (
                        <a
                          href={item.databaseUrl || '#'}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-slate-100 hover:bg-[#00A8B5] hover:text-white text-[#0A2540] px-3 py-1.5 rounded-lg text-xs font-bold transition-all inline-flex items-center gap-1"
                        >
                          <span>Open PDF</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <button
                          onClick={() => handleBorrow(item.id, item.title)}
                          disabled={item.availableCopies === 0}
                          className="bg-teal-50 hover:bg-[#00A8B5] hover:text-white disabled:opacity-40 text-[#00A8B5] px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                        >
                          Borrow Book
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Librarian Access Footer */}
        <div className="mt-8 p-6 bg-white rounded-2xl border border-[#E5EAF0] flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-bold text-sm text-[#0A2540]">
              {holdingsCard.subtitle || 'Library Administrative Management'}
            </div>
            <div className="text-xs text-slate-500">{holdingsCard.content}</div>
          </div>
          <button
            onClick={() => onOpenPortal('librarian')}
            className="bg-[#0A2540] hover:bg-[#00A8B5] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            {holdingsCard.badge || 'Open Librarian Portal'}
          </button>
        </div>
      </section>
    </div>
  );
};
