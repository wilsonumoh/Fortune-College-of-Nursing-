import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  BookMarked,
  Clock,
  ArrowLeft,
  Plus,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { LibraryResource } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface LibrarianPortalProps {
  onBackToSite: () => void;
}

export const LibrarianPortal: React.FC<LibrarianPortalProps> = ({ onBackToSite }) => {
  const [resources, setResources] = useState<LibraryResource[]>(FirebaseService.getLibraryResources());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'catalogue' | 'loans' | 'databases'>('catalogue');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleReturnBook = (id: string, title: string) => {
    FirebaseService.returnBook(id);
    setResources(FirebaseService.getLibraryResources());
    triggerToast(`Returned copy of "${title}" back into circulation inventory.`);
  };

  const handleBorrowBook = (id: string, title: string) => {
    const success = FirebaseService.borrowBook(id);
    if (success) {
      setResources(FirebaseService.getLibraryResources());
      triggerToast(`Issued copy of "${title}" to student card.`);
    } else {
      triggerToast(`Error: No copies of "${title}" available.`);
    }
  };

  const filtered = resources.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.isbn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <div className="bg-[#0A2540] text-white py-6 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Return to Public Site"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
                Florence Nightingale Medical Library
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Librarian &amp; E-Resource Management Portal
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full border border-teal-500/30 font-semibold">
              Chief Librarian: Mrs. Beatrice Vance, MLS
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-5 sm:gap-8 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'catalogue', label: `Catalogue Inventory (${resources.length})` },
            { id: 'loans', label: 'Circulation & Book Loans' },
            { id: 'databases', label: 'Clinical E-Databases' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-4 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? 'border-[#00A8B5] text-[#00A8B5]'
                  : 'border-transparent text-[#667085] hover:text-[#0A2540]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {toastMessage && (
        <div className="max-w-xl mx-auto mt-4 px-4">
          <div className="bg-[#00A8B5] text-white p-3 rounded-xl text-xs font-bold shadow-md text-center">
            {toastMessage}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF0]">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search catalogue by title, author, or ISBN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="overflow-x-auto mt-6">
            <table className="w-full min-w-[720px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Title &amp; Author</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Shelf Location</th>
                  <th className="py-3 px-4">Available / Total</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4 text-right">Circulation Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-[#0A2540]">
                      <div>{b.title}</div>
                      <div className="text-[11px] text-slate-500 font-normal">{b.authors} • ISBN: {b.isbn}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-teal-50 text-[#00A8B5] px-2 py-0.5 rounded text-[10px] font-bold">
                        {b.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-700 text-xs">{b.shelfLocation}</td>
                    <td className="py-3.5 px-4 font-bold font-mono">
                      <span className={b.availableCopies > 0 ? 'text-emerald-700' : 'text-rose-700'}>
                        {b.availableCopies}
                      </span>{' '}
                      / {b.totalCopies}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 text-xs">{b.accessType}</td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                      <button
                        onClick={() => handleBorrowBook(b.id, b.title)}
                        disabled={b.availableCopies === 0}
                        className="bg-teal-50 hover:bg-[#00A8B5] hover:text-white disabled:opacity-40 text-[#00A8B5] px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                      >
                        Issue Loan
                      </button>
                      <button
                        onClick={() => handleReturnBook(b.id, b.title)}
                        disabled={b.availableCopies >= b.totalCopies}
                        className="bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                      >
                        Check In
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
