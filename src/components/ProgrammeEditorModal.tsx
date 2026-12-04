import React, { useEffect, useState } from 'react';
import { X, UploadCloud, BookOpen, Sparkles } from 'lucide-react';
import { Programme } from '../types';
import { FirebaseService } from '../services/firebaseService';

interface ProgrammeEditorModalProps {
  isOpen: boolean;
  editingProgramme: Programme | null;
  onClose: () => void;
  onSaved: (programme: Programme, isEdit: boolean) => void;
}

const DEFAULT_COVER_IMAGE =
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000';

const IMAGE_PRESETS = [
  {
    label: 'Clinical Ward',
    url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000',
  },
  {
    label: 'Simulation Lab',
    url: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1000',
  },
  {
    label: 'ICU Training',
    url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000',
  },
  {
    label: 'Academic Campus',
    url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000',
  },
];

export const ProgrammeEditorModal: React.FC<ProgrammeEditorModalProps> = ({
  isOpen,
  editingProgramme,
  onClose,
  onSaved,
}) => {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [category, setCategory] = useState<Programme['category']>('Undergraduate');
  const [qualification, setQualification] = useState('B.N.Sc.');
  const [department, setDepartment] = useState('Department of Nursing Science');
  const [duration, setDuration] = useState('4 Years');
  const [clinicalHours, setClinicalHours] = useState<number>(1200);
  const [entryType, setEntryType] = useState('UTME / Direct Entry');
  const [tuition, setTuition] = useState('₦3,800,000 per session');
  const [certification, setCertification] = useState(
    'Registered Nurse (RN) / NMCN Licensure'
  );
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(DEFAULT_COVER_IMAGE);
  const [isPopular, setIsPopular] = useState(false);
  const [entryRequirementsText, setEntryRequirementsText] = useState('');
  const [curriculumText, setCurriculumText] = useState('');
  const [outcomesText, setOutcomesText] = useState('');
  const [pathwaysText, setPathwaysText] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setUploadError(null);
    if (editingProgramme) {
      setName(editingProgramme.name || '');
      setCode(editingProgramme.code || '');
      setCategory(editingProgramme.category || 'Undergraduate');
      setQualification(editingProgramme.qualification || 'B.N.Sc.');
      setDepartment(editingProgramme.department || 'Department of Nursing Science');
      setDuration(editingProgramme.duration || '4 Years');
      setClinicalHours(Number(editingProgramme.clinicalHours) || 0);
      setEntryType(editingProgramme.entryType || 'UTME / Direct Entry');
      setTuition(editingProgramme.tuition || '');
      setCertification(
        editingProgramme.certification || 'Registered Nurse (RN) / NMCN Licensure'
      );
      setDescription(editingProgramme.description || '');
      setImageUrl(editingProgramme.imageUrl || DEFAULT_COVER_IMAGE);
      setIsPopular(Boolean(editingProgramme.isPopular));
      setEntryRequirementsText((editingProgramme.entryRequirements || []).join('\n'));
      setCurriculumText((editingProgramme.curriculumOverview || []).join('\n'));
      setOutcomesText((editingProgramme.learningOutcomes || []).join('\n'));
      setPathwaysText((editingProgramme.careerPathways || []).join('\n'));
    } else {
      setName('');
      setCode('');
      setCategory('Undergraduate');
      setQualification('B.N.Sc.');
      setDepartment('Department of Nursing Science');
      setDuration('4 Years');
      setClinicalHours(1200);
      setEntryType('UTME / Direct Entry');
      setTuition('₦3,800,000 per session');
      setCertification('Registered Nurse (RN) / NMCN Licensure');
      setDescription('');
      setImageUrl(DEFAULT_COVER_IMAGE);
      setIsPopular(false);
      setEntryRequirementsText(
        '5 Credit passes in SSCE/WAEC/NECO including English, Mathematics, Biology, Chemistry, and Physics\nJAMB UTME / College Entrance Examination Screening'
      );
      setCurriculumText(
        'Human Anatomy & Physiology\nFoundations of Clinical Nursing\nPharmacology & Therapeutics\nMedical-Surgical Nursing Practicum'
      );
      setOutcomesText(
        'Deliver evidence-based, compassionate clinical patient care\nDemonstrate competency in hospital diagnostic and surgical procedures'
      );
      setPathwaysText(
        'Registered Nurse (RN)\nClinical Nurse Specialist\nHospital Unit Supervisor'
      );
    }
  }, [isOpen, editingProgramme]);

  if (!isOpen) return null;

  const parseLines = (raw: string, fallback: string[]) => {
    const lines = raw
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    return lines.length > 0 ? lines : fallback;
  };

  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    const res = await FirebaseService.uploadMediaAsset(file, 'programmes');
    setUploading(false);
    if (res.error || !res.url) {
      setUploadError(res.error || 'Could not process image upload.');
      return;
    }
    setImageUrl(res.url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;

    const generatedSlug =
      cleanName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `programme-${Date.now()}`;

    const savedProgramme: Programme = {
      id: editingProgramme ? editingProgramme.id : `prog-${Date.now()}`,
      slug: editingProgramme ? editingProgramme.slug : `${generatedSlug}-${Date.now().toString().slice(-4)}`,
      name: cleanName,
      code: code.trim() || 'NUR-GEN',
      category,
      department: department.trim() || 'Department of Nursing Science',
      duration: duration.trim() || '4 Years',
      entryType: entryType.trim() || 'UTME / Direct Entry',
      qualification: qualification.trim() || 'Registered Nurse (RN)',
      clinicalHours: Math.max(0, Number(clinicalHours) || 0),
      description:
        description.trim() ||
        `Accredited ${cleanName} programme preparing students for clinical excellence and licensing.`,
      certification: certification.trim() || 'Registered Nurse (RN) / NMCN Licensure',
      tuition: tuition.trim() || undefined,
      imageUrl: imageUrl.trim() || DEFAULT_COVER_IMAGE,
      isPopular,
      entryRequirements: parseLines(entryRequirementsText, [
        '5 Credit passes in SSCE/WAEC/NECO including English, Math, Biology, Chemistry, and Physics',
      ]),
      curriculumOverview: parseLines(curriculumText, [
        'Human Anatomy & Physiology',
        'Clinical Pharmacology',
        'Medical-Surgical Nursing Practicum',
      ]),
      learningOutcomes: parseLines(outcomesText, [
        'Deliver evidence-based clinical nursing care',
      ]),
      careerPathways: parseLines(pathwaysText, ['Registered Nurse (RN)']),
    };

    FirebaseService.saveProgramme(savedProgramme);
    onSaved(savedProgramme, Boolean(editingProgramme));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl border border-slate-200 my-4 sm:my-8 animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#00A8B5]">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#0A2540]">
                {editingProgramme
                  ? 'Edit Course / Academic Programme'
                  : 'Add New Course / Academic Programme'}
              </h3>
              <p className="text-[11px] text-slate-500">
                Changes sync immediately to both the Home Page and Programmes Page.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4 text-xs">
          {/* Basic Identity */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">
                Course / Programme Title *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Bachelor of Nursing Science (B.N.Sc.)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Course Code *
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="BNSC-401"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Programme['category'])}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              >
                <option value="Undergraduate">Undergraduate</option>
                <option value="Post-Basic">Post-Basic</option>
                <option value="Midwifery">Midwifery</option>
                <option value="Advanced Practice">Advanced Practice</option>
                <option value="Certificate">Certificate</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Degree / Qualification *
              </label>
              <input
                type="text"
                required
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                placeholder="B.N.Sc. / RN / RM"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Department *</label>
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Department of Nursing Science"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Duration *</label>
              <input
                type="text"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="4 Years"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Clinical Hours *</label>
              <input
                type="number"
                min={0}
                required
                value={clinicalHours}
                onChange={(e) => setClinicalHours(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Entry Route *</label>
              <input
                type="text"
                required
                value={entryType}
                onChange={(e) => setEntryType(e.target.value)}
                placeholder="UTME / Direct Entry"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tuition / Levy</label>
              <input
                type="text"
                value={tuition}
                onChange={(e) => setTuition(e.target.value)}
                placeholder="₦3,800,000 per session"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Certification / Licensure *
              </label>
              <input
                type="text"
                required
                value={certification}
                onChange={(e) => setCertification(e.target.value)}
                placeholder="Registered Nurse (RN) / NMCN Licensure"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPopular}
                  onChange={(e) => setIsPopular(e.target.checked)}
                  className="rounded text-[#00A8B5] w-4 h-4"
                />
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#00A8B5]" />
                  Highlight as Popular / Flagship Programme
                </span>
              </label>
            </div>
          </div>

          {/* Cover Image */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="font-semibold text-slate-700">
                Programme Card Cover Image URL or Upload
              </label>
              <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-[#00A8B5] font-bold text-[11px] border border-teal-200 cursor-pointer transition-colors">
                <UploadCloud className="w-3.5 h-3.5" />
                <span>{uploading ? 'Processing...' : 'Upload Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploading}
                  onChange={(e) => {
                    void handleImageUpload(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
            <div className="flex gap-3 items-center">
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="w-16 h-12 rounded-lg object-cover border border-slate-200 shrink-0 bg-white"
                />
              )}
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-mono text-[11px] focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {IMAGE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setImageUrl(preset.url)}
                  className="px-2 py-0.5 rounded bg-white hover:bg-teal-50 text-slate-600 hover:text-[#00A8B5] border border-slate-200 text-[10px] font-semibold cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            {uploadError && <p className="text-[11px] text-rose-600 font-medium">{uploadError}</p>}
          </div>

          {/* Overview Description */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Overview Description *
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of the programme, clinical training focus, and career outcomes..."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
            />
          </div>

          {/* Detailed Syllabus & Requirements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Entry Requirements (one per line)
              </label>
              <textarea
                rows={3}
                value={entryRequirementsText}
                onChange={(e) => setEntryRequirementsText(e.target.value)}
                placeholder="5 Credit passes in SSCE/WAEC/NECO..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Curriculum &amp; Courses (one per line)
              </label>
              <textarea
                rows={3}
                value={curriculumText}
                onChange={(e) => setCurriculumText(e.target.value)}
                placeholder="Anatomy & Physiology&#10;Pharmacology..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Learning Outcomes (one per line)
              </label>
              <textarea
                rows={2}
                value={outcomesText}
                onChange={(e) => setOutcomesText(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Career Pathways (one per line)
              </label>
              <textarea
                rows={2}
                value={pathwaysText}
                onChange={(e) => setPathwaysText(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2 sticky bottom-0 bg-white pb-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer shadow-xs"
            >
              {editingProgramme ? 'Update Course / Programme' : 'Save & Publish Programme'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
