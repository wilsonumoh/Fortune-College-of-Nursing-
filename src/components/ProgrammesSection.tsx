import React, { useState } from 'react';
import {
  Clock,
  Stethoscope,
  ArrowRight,
  GraduationCap,
  Plus,
  Edit,
  Trash2,
  ShieldCheck,
} from 'lucide-react';
import { Programme, User } from '../types';
import { ProgrammeDetailModal } from './ProgrammeDetailModal';
import { ProgrammeEditorModal } from './ProgrammeEditorModal';
import { FirebaseService } from '../services/firebaseService';
import { useSiteCards, findSiteCard } from '../lib/useSiteCards';

interface ProgrammesSectionProps {
  programmes: Programme[];
  currentUser?: User;
  onOpenApply: (programme?: Programme) => void;
  onProgrammeChanged?: (message: string) => void;
  onOpenAdminCMS?: () => void;
}

export const ProgrammesSection: React.FC<ProgrammesSectionProps> = ({
  programmes,
  currentUser,
  onOpenApply,
  onProgrammeChanged,
  onOpenAdminCMS,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProgramme, setActiveProgramme] = useState<Programme | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProgramme, setEditingProgramme] = useState<Programme | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const isAdmin = Boolean(
    currentUser &&
      currentUser.role === 'admin' &&
      (currentUser.isCloudAuthenticated || currentUser.isLocalAuthenticated)
  );

  const homeCards = useSiteCards('home');
  const sectionHeader = findSiteCard(homeCards, 'home-programmes-header', {
    page: 'home',
    section: 'section-header',
    badge: 'Curriculum & Qualifications',
    title: 'Our Academic Programmes',
    content:
      'Accredited pathways in professional nursing, maternal health, surgical theaters, and critical care designed to meet global healthcare demands.',
  });

  const categories = [
    'All',
    'Undergraduate',
    'Post-Basic',
    'Midwifery',
    'Advanced Practice',
    'Certificate',
  ];

  const filteredProgrammes =
    selectedCategory === 'All'
      ? programmes
      : programmes.filter((p) => p.category === selectedCategory);

  const handleDeleteProgramme = (prog: Programme) => {
    FirebaseService.deleteProgramme(prog.id);
    setConfirmDeleteId(null);
    onProgrammeChanged?.(`Removed "${prog.name}" from Home & Programmes pages.`);
  };

  return (
    <section id="programmes" className="py-16 sm:py-20 bg-white border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-[#E5EAF0] gap-4">
          <div>
            <div className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider mb-1">
              {sectionHeader.badge || 'Curriculum & Qualifications'}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
              {sectionHeader.title}
            </h2>
            <p className="text-sm sm:text-base text-[#667085] mt-2 max-w-2xl">
              {sectionHeader.content}
            </p>
          </div>

          <button
            onClick={() => setSelectedCategory('All')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#00A8B5] hover:text-[#00929e] group shrink-0 cursor-pointer"
          >
            <span>View All Programmes ({programmes.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Admin Live Course & Programme Controls */}
        {isAdmin && (
          <div className="mb-6 p-4 rounded-xl bg-teal-50/80 border border-teal-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#0A2540]">
              <ShieldCheck className="w-4 h-4 text-[#00A8B5] shrink-0" />
              <span>
                <strong>Admin Course Manager:</strong> Add, edit, or delete courses &amp; programmes here — changes sync live to Home, Programmes &amp; Firestore.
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
        )}

        {/* Category Tabs (Segmented Buttons) */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0A2540] text-white shadow-xs'
                  : 'bg-slate-100 text-[#172B4D] hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Programme Cards Grid */}
        {filteredProgrammes.length === 0 ? (
          <div className="p-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-center space-y-3">
            <p className="text-sm font-semibold text-[#0A2540]">
              No programmes found in "{selectedCategory}".
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0A2540] hover:bg-slate-100 cursor-pointer"
              >
                Show All Categories
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingProgramme(null);
                    setEditorOpen(true);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#00A8B5] text-white text-xs font-bold hover:bg-[#00929e] cursor-pointer"
                >
                  + Add Course / Programme
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProgrammes.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-2xl border border-[#E5EAF0] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:border-[#00A8B5]/50"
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
                    {prog.isPopular && (
                      <span className="absolute top-2.5 right-3 bg-[#00A8B5] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                        Popular Choice
                      </span>
                    )}
                  </div>
                )}
                <div className="p-5 sm:p-6 min-w-0">
                  {/* Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#667085] mb-3">
                    <span className="font-semibold text-[#00A8B5]">{prog.department}</span>
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-700 shrink-0">
                      {prog.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors line-clamp-2">
                    {prog.name}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-[#667085] mt-2 line-clamp-3 leading-relaxed">
                    {prog.description}
                  </p>

                  {/* Fast Specs */}
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="w-3.5 h-3.5 text-[#00A8B5]" /> Duration:
                      </span>
                      <span className="font-medium text-slate-800">{prog.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Stethoscope className="w-3.5 h-3.5 text-[#00A8B5]" /> Clinical Rotations:
                      </span>
                      <span className="font-medium text-slate-800">{prog.clinicalHours} Hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <GraduationCap className="w-3.5 h-3.5 text-[#00A8B5]" /> Entry Route:
                      </span>
                      <span className="font-medium text-slate-800 truncate max-w-[150px]">
                        {prog.entryType}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Admin Quick Edit/Delete Row */}
                {isAdmin && (
                  <div className="px-5 sm:px-6 py-2.5 bg-amber-50/70 border-t border-amber-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-semibold text-amber-900">
                      {prog.code || 'Admin Action'}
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

                {/* Bottom Actions */}
                <div className="bg-slate-50 px-5 sm:px-6 py-4 border-t border-[#E5EAF0] flex flex-wrap items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveProgramme(prog)}
                    className="text-xs font-bold text-[#0A2540] hover:text-[#00A8B5] flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onOpenApply(prog)}
                    className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-semibold px-3.5 py-1.5 rounded-md shadow-2xs transition-colors cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Programme Detail Modal */}
      <ProgrammeDetailModal
        programme={activeProgramme}
        onClose={() => setActiveProgramme(null)}
        onApplyForProgramme={(prog) => onOpenApply(prog)}
      />

      {/* Admin Add / Edit Programme Modal */}
      <ProgrammeEditorModal
        isOpen={editorOpen}
        editingProgramme={editingProgramme}
        onClose={() => setEditorOpen(false)}
        onSaved={(saved, isEdit) => {
          onProgrammeChanged?.(
            isEdit
              ? `Updated "${saved.name}" across Home & Programmes pages.`
              : `Added "${saved.name}" to Home & Programmes pages.`
          );
        }}
      />
    </section>
  );
};
