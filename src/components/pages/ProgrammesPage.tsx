import React, { useState } from 'react';
import {
  Search,
  Clock,
  Award,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Plus,
  Edit,
  Trash2,
  ShieldCheck,
} from 'lucide-react';
import { Programme, User } from '../../types';
import { ProgrammeDetailModal } from '../ProgrammeDetailModal';
import { ProgrammeEditorModal } from '../ProgrammeEditorModal';
import { FirebaseService } from '../../services/firebaseService';
import { useSiteCards, findSiteCard } from '../../lib/useSiteCards';

interface ProgrammesPageProps {
  programmes: Programme[];
  currentUser?: User;
  onOpenApply: (programme: Programme) => void;
  onProgrammeChanged?: (message: string) => void;
  onOpenAdminCMS?: () => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({
  programmes,
  currentUser,
  onOpenApply,
  onProgrammeChanged,
  onOpenAdminCMS,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProgramme, setSelectedProgramme] = useState<Programme | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProgramme, setEditingProgramme] = useState<Programme | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const cards = useSiteCards('programmes');

  const isAdmin = Boolean(
    currentUser &&
      currentUser.role === 'admin' &&
      (currentUser.isCloudAuthenticated || currentUser.isLocalAuthenticated)
  );

  const heroCard = findSiteCard(cards, 'programmes-hero', {
    page: 'programmes',
    section: 'page-hero',
    badge: 'Academic Catalogue',
    title: 'Accredited Nursing & Healthcare Programmes',
    content:
      'Explore our comprehensive undergraduate, post-basic, and specialized nursing degrees designed to meet national licensure requirements and international clinical competencies.',
  });

  const categories = [
    'All',
    'Undergraduate',
    'Post-Basic',
    'Midwifery',
    'Advanced Practice',
    'Certificate',
  ];

  const filteredProgrammes = programmes.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleDeleteProgramme = (prog: Programme) => {
    FirebaseService.deleteProgramme(prog.id);
    setConfirmDeleteId(null);
    onProgrammeChanged?.(`Deleted "${prog.name}" from Programmes & Home pages.`);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Page Header */}
      <section className="bg-[#0A2540] text-white py-14 sm:py-18 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              {heroCard.badge || 'Academic Catalogue'}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {heroCard.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {heroCard.content}
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5EAF0] shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by programme name, keyword, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5] focus:bg-white transition-all text-[#172B4D]"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#00A8B5] text-white shadow-xs'
                    : 'bg-slate-100 text-[#667085] hover:bg-slate-200/80 hover:text-[#0A2540]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Admin Live Course Manager Bar */}
      {isAdmin && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#0A2540]">
              <ShieldCheck className="w-4 h-4 text-[#00A8B5] shrink-0" />
              <span>
                <strong>Admin Course &amp; Programme Manager:</strong> Add, edit, or delete courses &amp; programmes directly on this page — updates reflect on Home &amp; Programmes pages.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditingProgramme(null);
                  setEditorOpen(true);
                }}
                className="px-3.5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Course / Programme</span>
              </button>
              {onOpenAdminCMS && (
                <button
                  type="button"
                  onClick={onOpenAdminCMS}
                  className="px-3 py-2 rounded-lg bg-white hover:bg-slate-100 text-[#0A2540] border border-slate-200 text-xs font-semibold cursor-pointer"
                >
                  Open Full CMS
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Programme Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <p className="text-xs sm:text-sm text-[#667085]">
            Showing <strong className="text-[#0A2540]">{filteredProgrammes.length}</strong> accredited programmes
          </p>
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8B5]" />
            All programmes council accredited
          </div>
        </div>

        {filteredProgrammes.length === 0 ? (
          <div className="p-12 bg-white rounded-2xl border border-dashed border-slate-300 text-center space-y-3">
            <p className="text-sm font-semibold text-[#0A2540]">
              No programmes matched your filter or search criteria.
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0A2540] cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingProgramme(null);
                    setEditorOpen(true);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold cursor-pointer"
                >
                  + Add Course / Programme
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProgrammes.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-2xl border border-[#E5EAF0] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-[#00A8B5]/50 relative"
              >
                {prog.imageUrl && (
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={prog.imageUrl}
                      alt={prog.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 bg-[#0A2540]/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      {prog.category}
                    </span>
                  </div>
                )}

                {prog.isPopular && (
                  <div className="absolute top-4 right-4 z-10 bg-[#00A8B5] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                    Popular Choice
                  </div>
                )}

                <div className="p-5 sm:p-6 min-w-0">
                  <span className="text-[11px] font-semibold text-[#00A8B5] tracking-wider uppercase">
                    {prog.category} • {prog.department}
                  </span>

                  <h3 className="text-lg font-bold text-[#0A2540] mt-1.5 group-hover:text-[#00A8B5] transition-colors leading-snug">
                    {prog.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#667085] mt-3 line-clamp-3 leading-relaxed">
                    {prog.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-slate-100 text-xs">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Clock className="w-4 h-4 text-[#00A8B5] shrink-0" />
                      <span>{prog.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Stethoscope className="w-4 h-4 text-[#00A8B5] shrink-0" />
                      <span>{prog.clinicalHours}+ Clinical Hrs</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-2 text-slate-700">
                      <Award className="w-4 h-4 text-[#00A8B5] shrink-0" />
                      <span className="truncate">{prog.qualification}</span>
                    </div>
                  </div>

                  {/* Requirements Snapshot */}
                  <div className="mt-4 bg-[#F5F8FA] p-3 rounded-xl border border-slate-200/60">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                      Entry Criteria:
                    </span>
                    <ul className="text-[11px] text-slate-600 space-y-1">
                      {prog.entryRequirements.slice(0, 2).map((req, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-[#00A8B5] mt-0.5 shrink-0" />
                          <span className="truncate">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Admin Quick Edit/Delete Row */}
                {isAdmin && (
                  <div className="mx-5 sm:mx-6 mb-3 px-3 py-2 rounded-xl bg-amber-50/80 border border-amber-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-semibold text-amber-900">
                      {prog.code || 'Admin Controls'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProgramme(prog);
                          setEditorOpen(true);
                        }}
                        className="px-2.5 py-1 rounded bg-white hover:bg-slate-100 text-[#0A2540] border border-slate-200 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      {confirmDeleteId === prog.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteProgramme(prog)}
                            className="px-2 py-1 rounded bg-red-600 hover:bg-red-700 text-white font-bold cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-600 font-semibold cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(prog.id)}
                          className="px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="p-5 sm:p-6 pt-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                  <button
                    onClick={() => setSelectedProgramme(prog)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200/80 text-[#0A2540] py-2.5 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer border border-[#E5EAF0]"
                  >
                    Curriculum &amp; Details
                  </button>
                  <button
                    onClick={() => onOpenApply(prog)}
                    className="flex-1 bg-[#00A8B5] hover:bg-[#00929e] text-white py-2.5 px-3 rounded-xl text-xs font-bold transition-all text-center flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Detail Modal */}
      {selectedProgramme && (
        <ProgrammeDetailModal
          programme={selectedProgramme}
          onClose={() => setSelectedProgramme(null)}
          onApplyForProgramme={(p) => {
            setSelectedProgramme(null);
            onOpenApply(p);
          }}
        />
      )}

      {/* Admin Add / Edit Programme Modal */}
      <ProgrammeEditorModal
        isOpen={editorOpen}
        editingProgramme={editingProgramme}
        onClose={() => setEditorOpen(false)}
        onSaved={(saved, isEdit) => {
          onProgrammeChanged?.(
            isEdit
              ? `Updated "${saved.name}" across Programmes & Home pages.`
              : `Added "${saved.name}" to Programmes & Home pages.`
          );
        }}
      />
    </div>
  );
};
