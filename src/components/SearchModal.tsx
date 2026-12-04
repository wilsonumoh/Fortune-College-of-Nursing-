import React, { useState } from 'react';
import { Search, X, BookOpen, MapPin, ArrowRight, Stethoscope } from 'lucide-react';
import { Programme } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  programmes: Programme[];
  onSelectProgramme: (programme: Programme) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  programmes,
  onSelectProgramme,
  onNavigateSection,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredProgrammes = programmes.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.department.toLowerCase().includes(query.toLowerCase())
  );

  const quickLinks = [
    { label: 'Clinical Training Rotations', section: 'clinical-training' },
    { label: '8-Step Admissions Journey', section: 'admissions' },
    { label: 'Simulation & Skills Laboratory', section: 'gallery' },
    { label: 'Campus Bulletins & Announcements', section: 'news-events' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center p-3 sm:p-4 pt-10 sm:pt-24 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#E5EAF0] overflow-hidden max-h-[85vh] flex flex-col">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#E5EAF0] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#00A8B5] shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search nursing programmes, departments, clinical rotations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-base sm:text-lg text-[#0A2540] placeholder-slate-400 focus:outline-hidden bg-transparent"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Programmes Matches */}
          <div>
            <div className="text-xs font-bold text-[#667085] uppercase tracking-wider mb-2">
              Academic Programmes ({filteredProgrammes.length})
            </div>
            {filteredProgrammes.length > 0 ? (
              <div className="space-y-2">
                {filteredProgrammes.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectProgramme(p);
                      onClose();
                    }}
                    className="p-3 rounded-xl border border-slate-100 hover:border-[#00A8B5] hover:bg-teal-50/40 cursor-pointer flex items-center justify-between gap-2 transition-all group"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#0A2540] group-hover:text-[#00A8B5]">
                        {p.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {p.duration} · {p.clinicalHours} Clinical Hours · {p.category}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#00A8B5] group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400 py-3">No matching programmes found for "{query}".</div>
            )}
          </div>

          {/* Quick Links */}
          <div className="pt-2 border-t border-slate-100">
            <div className="text-xs font-bold text-[#667085] uppercase tracking-wider mb-2">
              Campus Highlights &amp; Direct Sections
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {quickLinks.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onNavigateSection(item.section);
                    onClose();
                  }}
                  className="text-left p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs font-medium text-[#172B4D] flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-slate-50 px-4 sm:px-5 py-3 border-t border-[#E5EAF0] text-[11px] text-slate-500 flex flex-wrap justify-between gap-2">
          <span>Fortune College of Nursing Integrated Search</span>
          <span className="hidden sm:inline">Press ESC or Click Outside to Exit</span>
        </div>
      </div>
    </div>
  );
};
