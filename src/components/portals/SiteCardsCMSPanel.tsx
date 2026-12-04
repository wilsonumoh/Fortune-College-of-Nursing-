import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  RefreshCw,
  ExternalLink,
  Lock,
  Save,
  X,
  FileText,
  Layers,
  CheckCircle2,
  AlertCircle,
  ListChecks,
  Link as LinkIcon,
} from 'lucide-react';
import { SiteCard, SiteCardImages, SiteCardPage } from '../../types';
import { FirebaseService } from '../../services/firebaseService';
import { useSiteCards } from '../../lib/useSiteCards';

interface SiteCardsCMSPanelProps {
  isSuperAdmin: boolean;
  initialPageFilter?: SiteCardPage | 'all';
  onShowToast: (msg: string) => void;
  onRefreshGlobalData: () => void;
  onNavigatePageView?: (view: string) => void;
}

const PAGE_LABELS: { id: SiteCardPage | 'all'; label: string }[] = [
  { id: 'all', label: 'All Pages' },
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'programmes', label: 'Programmes' },
  { id: 'clinical-training', label: 'Clinical Training' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'news-events', label: 'News & Events' },
  { id: 'campus-life', label: 'Campus Life' },
  { id: 'library', label: 'Medical Library' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'tour', label: 'Virtual Tour Modal' },
];

const SITE_IMAGE_KEYS: Array<keyof SiteCardImages> = [
  'heroImage',
  'whyChooseImage',
  'simulationPreviewImage',
  'clinicalIcuLab',
  'clinicalObstetricsLab',
  'clinicalTraumaLab',
  'clinicalFoundationalLab',
  'campusLifeNightingale',
  'campusLifeMarySeacole',
  'campusLifeClaraBarton',
  'aboutProvostPhoto',
  'aboutDeanPhoto',
  'aboutAffiliationsDirectorPhoto',
  'aboutResearchDirectorPhoto',
  'aboutProvostMessageImage',
  'tourStop1',
  'tourStop2',
  'tourStop3',
  'tourStop4',
];

function slugifyCardId(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

export const SiteCardsCMSPanel: React.FC<SiteCardsCMSPanelProps> = ({
  isSuperAdmin,
  initialPageFilter = 'all',
  onShowToast,
  onRefreshGlobalData,
  onNavigatePageView,
}) => {
  const allCards = useSiteCards();
  const [siteImages, setSiteImages] = useState<SiteCardImages>(FirebaseService.getSiteImages());

  const [pageFilter, setPageFilter] = useState<SiteCardPage | 'all'>(initialPageFilter);
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Add / Edit Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<SiteCard | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState<{
    id: string;
    page: SiteCardPage;
    section: string;
    title: string;
    subtitle: string;
    badge: string;
    content: string;
    bulletsText: string;
    linkUrl: string;
    sortOrder: number;
  }>({
    id: '',
    page: 'home',
    section: 'general',
    title: '',
    subtitle: '',
    badge: '',
    content: '',
    bulletsText: '',
    linkUrl: '',
    sortOrder: 1,
  });

  useEffect(() => {
    setPageFilter(initialPageFilter);
    setSectionFilter('all');
  }, [initialPageFilter]);

  useEffect(() => {
    return FirebaseService.onChange(() => {
      setSiteImages(FirebaseService.getSiteImages());
    });
  }, []);

  const pageCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allCards.length };
    PAGE_LABELS.forEach((p) => {
      if (p.id !== 'all') {
        counts[p.id] = allCards.filter((c) => c.page === p.id).length;
      }
    });
    return counts;
  }, [allCards]);

  const availableSections = useMemo(() => {
    const scoped =
      pageFilter === 'all' ? allCards : allCards.filter((c) => c.page === pageFilter);
    const set = new Set<string>();
    scoped.forEach((c) => {
      if (c.section) set.add(c.section);
    });
    return Array.from(set).sort();
  }, [allCards, pageFilter]);

  const formPageSections = useMemo(() => {
    const set = new Set<string>();
    allCards
      .filter((c) => c.page === formData.page)
      .forEach((c) => {
        if (c.section) set.add(c.section);
      });
    return Array.from(set).sort();
  }, [allCards, formData.page]);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCards
      .filter((c) => {
        if (pageFilter !== 'all' && c.page !== pageFilter) return false;
        if (sectionFilter !== 'all' && c.section !== sectionFilter) return false;
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.section.toLowerCase().includes(q) ||
          (c.subtitle && c.subtitle.toLowerCase().includes(q)) ||
          (c.badge && c.badge.toLowerCase().includes(q)) ||
          c.content.toLowerCase().includes(q) ||
          (c.bullets && c.bullets.some((b) => b.toLowerCase().includes(q)))
        );
      })
      .sort((a, b) => {
        if (a.page !== b.page) return a.page.localeCompare(b.page);
        if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
        return a.id.localeCompare(b.id);
      });
  }, [allCards, pageFilter, sectionFilter, searchQuery]);

  const resolveCardThumbnail = (linkUrl?: string): string | null => {
    if (!linkUrl) return null;
    if (SITE_IMAGE_KEYS.includes(linkUrl as keyof SiteCardImages)) {
      return siteImages[linkUrl as keyof SiteCardImages] || null;
    }
    if (
      linkUrl.startsWith('http://') ||
      linkUrl.startsWith('https://') ||
      linkUrl.startsWith('data:image/')
    ) {
      return linkUrl;
    }
    return null;
  };

  const handleOpenAddModal = () => {
    if (!isSuperAdmin) {
      onShowToast('Only the Super Admin can add website page cards.');
      return;
    }
    const targetPage: SiteCardPage = pageFilter === 'all' ? 'home' : pageFilter;
    const existingForPage = allCards.filter((c) => c.page === targetPage);
    const maxOrder = existingForPage.reduce((max, c) => Math.max(max, c.sortOrder || 0), 0);

    setEditingCard(null);
    setFormError(null);
    setFormData({
      id: `${targetPage}-card-${Date.now()}`,
      page: targetPage,
      section: sectionFilter !== 'all' ? sectionFilter : 'general',
      title: '',
      subtitle: '',
      badge: '',
      content: '',
      bulletsText: '',
      linkUrl: '',
      sortOrder: maxOrder + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEditModal = (card: SiteCard) => {
    if (!isSuperAdmin) {
      onShowToast('Only the Super Admin can edit website card titles and text.');
      return;
    }
    setEditingCard(card);
    setFormError(null);
    setFormData({
      id: card.id,
      page: card.page,
      section: card.section,
      title: card.title,
      subtitle: card.subtitle || '',
      badge: card.badge || '',
      content: card.content,
      bulletsText: (card.bullets || []).join('\n'),
      linkUrl: card.linkUrl || '',
      sortOrder: card.sortOrder ?? 0,
    });
    setModalOpen(true);
  };

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) {
      setFormError('Super Admin privileges are required to modify website cards.');
      return;
    }

    const rawId = editingCard
      ? editingCard.id
      : slugifyCardId(formData.id || `${formData.page}-${formData.title}`);
    const cleanSection = formData.section.trim();
    const cleanTitle = formData.title.trim();
    const cleanContent = formData.content.trim();

    if (!rawId || !/^[a-zA-Z0-9_-]{1,128}$/.test(rawId)) {
      setFormError('Card ID may only contain letters, numbers, hyphens (-), and underscores (_).');
      return;
    }
    if (!cleanSection) {
      setFormError('Section name is required.');
      return;
    }
    if (!cleanTitle) {
      setFormError('Card title is required.');
      return;
    }
    if (!cleanContent) {
      setFormError('Card body content text is required.');
      return;
    }

    const bullets = formData.bulletsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 20);

    const cardToSave: SiteCard = {
      id: rawId,
      page: formData.page,
      section: cleanSection.slice(0, 80),
      title: cleanTitle.slice(0, 300),
      subtitle: formData.subtitle.trim() ? formData.subtitle.trim().slice(0, 300) : undefined,
      badge: formData.badge.trim() ? formData.badge.trim().slice(0, 160) : undefined,
      content: cleanContent.slice(0, 4000),
      bullets: bullets.length > 0 ? bullets : undefined,
      linkUrl: formData.linkUrl.trim() ? formData.linkUrl.trim().slice(0, 500) : undefined,
      sortOrder: Number.isFinite(Number(formData.sortOrder)) ? Number(formData.sortOrder) : 0,
    };

    FirebaseService.saveSiteCard(cardToSave);
    onRefreshGlobalData();
    setModalOpen(false);
    onShowToast(
      editingCard
        ? `Updated card "${cardToSave.title}" — live on website now!`
        : `Created card "${cardToSave.title}" — live on website now!`
    );
  };

  const handleDeleteCard = (card: SiteCard) => {
    if (!isSuperAdmin) {
      onShowToast('Only the Super Admin can delete website cards.');
      return;
    }
    FirebaseService.deleteSiteCard(card.id);
    onRefreshGlobalData();
    setConfirmDeleteId(null);
    onShowToast(`Deleted card "${card.title}" from ${card.page}.`);
  };

  const handleResetPageDefaults = () => {
    if (!isSuperAdmin) {
      onShowToast('Only the Super Admin can reset website cards.');
      return;
    }
    const targetPage = pageFilter === 'all' ? undefined : pageFilter;
    FirebaseService.resetSiteCards(targetPage);
    onRefreshGlobalData();
    setConfirmReset(false);
    onShowToast(
      targetPage
        ? `Restored default cards for "${targetPage}" page.`
        : 'Restored all default website cards across every page.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Super Admin Privilege Notice */}
      {!isSuperAdmin && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3 text-xs text-amber-900">
          <Lock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-sm text-amber-950">
              Super Admin Privilege Required for Website Cards &amp; Copy Editing
            </h3>
            <p className="mt-1 leading-relaxed text-amber-800">
              Editing, adding, deleting, or resetting card titles, subtitles, badges, and body copy
              across all public website pages is restricted exclusively to the Super Admin account.
              You can inspect all {allCards.length} active cards below in read-only mode.
            </p>
          </div>
        </div>
      )}

      {/* Top Toolbar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5EAF0]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#00A8B5] uppercase flex items-center gap-1.5">
                <Layers className="w-4 h-4 shrink-0" />
                <span>Super Admin · All Website Cards &amp; Copy CMS</span>
              </span>
              <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]">
                Instant Cloud Firestore Sync
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] mt-0.5">
              Edit All Card Titles &amp; Content Text ({allCards.length} Cards)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Update any heading, badge, card title, narrative description, bullet list, or CTA link
              across all 11 website pages and tour cards with immediate live effect.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {pageFilter !== 'all' && pageFilter !== 'tour' && onNavigatePageView && (
              <button
                type="button"
                onClick={() => onNavigatePageView(pageFilter)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#0A2540] bg-slate-100 hover:bg-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Preview Live Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}

            {isSuperAdmin && !confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>
                  {pageFilter === 'all' ? 'Reset All Defaults' : 'Reset Page Defaults'}
                </span>
              </button>
            )}

            {isSuperAdmin && confirmReset && (
              <div className="flex flex-wrap items-center gap-1.5 bg-amber-50 border border-amber-300 px-3 py-1.5 rounded-xl text-xs">
                <span className="font-semibold text-amber-900">
                  Reset {pageFilter === 'all' ? 'all cards' : pageFilter} to defaults?
                </span>
                <button
                  type="button"
                  onClick={handleResetPageDefaults}
                  className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg bg-white text-slate-600 border border-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}

            {isSuperAdmin && (
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Card</span>
              </button>
            )}
          </div>
        </div>

        {/* Page Filter Pills */}
        <div className="flex flex-wrap gap-1.5 text-xs">
          {PAGE_LABELS.map((p) => {
            const count = pageCounts[p.id] ?? 0;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPageFilter(p.id);
                  setSectionFilter('all');
                  setConfirmReset(false);
                }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  pageFilter === p.id
                    ? 'bg-[#00A8B5] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{p.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                    pageFilter === p.id ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Section Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
          <div className="relative w-full sm:flex-1 sm:min-w-[240px] sm:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search card title, subtitle, badge, body text, or ID..."
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#00A8B5]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <span className="text-slate-500 font-semibold">Section:</span>
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium focus:outline-none focus:border-[#00A8B5]"
            >
              <option value="all">All Sections ({availableSections.length})</option>
              {availableSections.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-slate-400 font-medium sm:ml-1">
              Showing {filteredCards.length}
            </span>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredCards.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-[#E5EAF0] text-center text-xs text-slate-500 space-y-2">
          <FileText className="w-8 h-8 text-slate-300 mx-auto" />
          <div className="font-bold text-sm text-[#0A2540]">No cards match your filter</div>
          <p>Try clearing the search query or selecting another website page.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredCards.map((card) => {
            const thumb = resolveCardThumbnail(card.linkUrl);
            const isDeleting = confirmDeleteId === card.id;

            return (
              <div
                key={card.id}
                className="bg-white rounded-2xl border border-[#E5EAF0] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="p-5 space-y-3 text-xs">
                  {/* Metadata Badges Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-[#0A2540] text-white text-[10px] font-bold uppercase">
                        {card.page}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-teal-50 text-[#00A8B5] border border-teal-200 text-[10px] font-bold">
                        {card.section}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      #{card.sortOrder} · {card.id}
                    </span>
                  </div>

                  {/* Optional Thumbnail Preview */}
                  {thumb && (
                    <div className="h-28 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                      <img
                        src={thumb}
                        alt={card.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Card Text Hierarchy */}
                  <div className="space-y-1.5">
                    {card.badge && (
                      <span className="inline-block px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                        Badge: {card.badge}
                      </span>
                    )}
                    <h3 className="text-sm font-black text-[#0A2540] leading-snug">
                      {card.title}
                    </h3>
                    {card.subtitle && (
                      <div className="text-[11px] font-semibold text-[#00A8B5] line-clamp-2">
                        {card.subtitle}
                      </div>
                    )}
                    <p className="text-slate-600 leading-relaxed line-clamp-3">
                      {card.content}
                    </p>
                  </div>

                  {/* Bullets & Link Indicators */}
                  {(card.bullets?.length || card.linkUrl) && (
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                      {card.bullets && card.bullets.length > 0 && (
                        <span className="inline-flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                          <ListChecks className="w-3 h-3 text-[#00A8B5]" />
                          <span>{card.bullets.length} bullet points</span>
                        </span>
                      )}
                      {card.linkUrl && (
                        <span className="inline-flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded border border-slate-200 max-w-full truncate font-mono text-[10px]">
                          <LinkIcon className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{card.linkUrl}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="px-4 sm:px-5 py-3 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Live on site
                  </span>

                  {isSuperAdmin ? (
                    isDeleting ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDeleteCard(card)}
                          className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 text-[11px] font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(card.id)}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500 transition-colors cursor-pointer"
                          title="Delete card"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEditModal(card)}
                          className="px-3 py-1.5 rounded-lg bg-[#0A2540] hover:bg-[#13365c] text-white text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Edit className="w-3 h-3 text-[#00A8B5]" />
                          <span>Edit Title &amp; Text</span>
                        </button>
                      </div>
                    )
                  ) : (
                    <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Read Only
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Site Card Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl border border-slate-200 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold text-[#00A8B5] uppercase">
                  {editingCard ? 'Edit Existing Website Card' : 'Create New Website Card'}
                </span>
                <h3 className="font-black text-base text-[#0A2540]">
                  {editingCard ? editingCard.title : 'Add Card Title & Content Text'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCard} className="space-y-4 mt-4 text-xs">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Website Page *</label>
                  <select
                    value={formData.page}
                    disabled={Boolean(editingCard)}
                    onChange={(e) =>
                      setFormData({ ...formData, page: e.target.value as SiteCardPage })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 disabled:bg-slate-50 font-semibold"
                  >
                    {PAGE_LABELS.filter((p) => p.id !== 'all').map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Section Group *</label>
                  <input
                    type="text"
                    required
                    list="site-card-section-suggestions"
                    value={formData.section}
                    onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                    placeholder="e.g. mission-pillars"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                  <datalist id="site-card-section-suggestions">
                    {formPageSections.map((sec) => (
                      <option key={sec} value={sec} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Sort Order</label>
                  <input
                    type="number"
                    value={formData.sortOrder}
                    onChange={(e) =>
                      setFormData({ ...formData, sortOrder: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Card Identifier (ID) *
                  </label>
                  <input
                    type="text"
                    required
                    disabled={Boolean(editingCard)}
                    value={formData.id}
                    onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                    placeholder="e.g. about-mission-card"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 font-mono disabled:bg-slate-50 disabled:text-slate-500"
                  />
                  {editingCard && (
                    <span className="text-[10px] text-slate-400">
                      Card ID is locked to keep live page bindings intact.
                    </span>
                  )}
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Badge / Eyebrow Label
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    placeholder="Optional pill/tag text (e.g. 01 or Accredited)"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Card Title *</label>
                <input
                  type="text"
                  required
                  maxLength={300}
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Main headline or card title shown on the page"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold text-[#0A2540]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Subtitle / Secondary Metadata
                </label>
                <input
                  type="text"
                  maxLength={300}
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="Optional subtitle, role, location, or fee line"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Card Body Content Text *
                </label>
                <textarea
                  rows={4}
                  required
                  maxLength={4000}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Card paragraph copy (use blank line to split multi-paragraph addresses)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Bullet List Items (One per line, optional — max 20)
                </label>
                <textarea
                  rows={4}
                  value={formData.bulletsText}
                  onChange={(e) => setFormData({ ...formData, bulletsText: e.target.value })}
                  placeholder={'Enter one bullet item per line...\nItem 1\nItem 2'}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Image Key, Portal Role ID, or Link URL (Optional)
                </label>
                <input
                  type="text"
                  maxLength={500}
                  list="site-card-link-suggestions"
                  value={formData.linkUrl}
                  onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
                  placeholder="e.g. clinicalIcuLab, https://..., or portal role ID"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-mono"
                />
                <datalist id="site-card-link-suggestions">
                  {SITE_IMAGE_KEYS.map((key) => (
                    <option key={key} value={key} />
                  ))}
                </datalist>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingCard ? 'Save Card Changes' : 'Publish New Card'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
