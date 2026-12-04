import React, { useState } from 'react';
import {
  Home,
  HeartPulse,
  Users,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Plus,
  Search,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { HostelAllocation } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface StudentAffairsPortalProps {
  onBackToSite: () => void;
}

export const StudentAffairsPortal: React.FC<StudentAffairsPortalProps> = ({ onBackToSite }) => {
  const [activeTab, setActiveTab] = useState<'hostels' | 'health' | 'welfare'>('hostels');
  const [hostels, setHostels] = useState<HostelAllocation[]>(FirebaseService.getHostels());
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAllocation, setNewAllocation] = useState({
    studentId: '',
    studentName: '',
    gender: 'Female' as const,
    hallName: 'Florence Nightingale Hall',
    roomNumber: 'Room 204',
    bedSpace: 'Bed A',
    session: '2026/2027',
    status: 'Allocated' as const,
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddHostel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAllocation.studentName || !newAllocation.studentId) return;

    FirebaseService.allocateHostel(newAllocation);
    setHostels(FirebaseService.getHostels());
    setShowAddModal(false);
    triggerToast(`Hostel room ${newAllocation.roomNumber} allocated to ${newAllocation.studentName}!`);
  };

  const filteredHostels = hostels.filter(
    (h) =>
      h.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.hallName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Top Header */}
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
                Student Welfare, Housing &amp; Health
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Student Affairs Directorate
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Allocate Hostel Bed</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-5 sm:gap-8 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'hostels', label: `Hostel Bed Allocation (${hostels.length})` },
            { id: 'health', label: 'Clinical Health & Immunization Registry' },
            { id: 'welfare', label: 'Welfare Advisory & Disciplinary' },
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

      {/* TAB 1: HOSTELS */}
      {activeTab === 'hostels' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF0]">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search resident student, hall, room..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="w-full min-w-[660px] text-left text-xs sm:text-sm">
                <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Student &amp; Matric No</th>
                    <th className="py-3 px-4">Hall of Residence</th>
                    <th className="py-3 px-4">Room &amp; Bed</th>
                    <th className="py-3 px-4">Academic Session</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF0]">
                  {filteredHostels.map((h) => (
                    <tr key={h.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-[#0A2540]">
                        <div>{h.studentName}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{h.studentId} • {h.gender}</div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700">{h.hallName}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-teal-800">{h.roomNumber} ({h.bedSpace})</td>
                      <td className="py-3.5 px-4 text-slate-600">{h.session}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]">
                          {h.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HEALTH & IMMUNIZATIONS */}
      {activeTab === 'health' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">Hospital Rotation Clinical Immunization Registry</h3>
            <p className="text-xs text-slate-500 mb-6">Hospital health safety regulations require documented immunity prior to ward placement.</p>
            <div className="space-y-4">
              {[
                { name: 'Sarah Jenkins', id: 'FCN-2024-089', hepB: '3 Doses Complete (Immune)', tb: 'Mantoux Negative', bls: 'AHA Certified (Valid 2027)' },
                { name: 'David Adebayo', id: 'APP-2026-1044', hepB: 'Dose 1 Administered', tb: 'Screening Scheduled', bls: 'Scheduled Induction' },
              ].map((rec, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-[#0A2540]">{rec.name} ({rec.id})</div>
                    <div className="text-xs text-slate-600 mt-1">
                      Hep B: <strong className="text-emerald-700">{rec.hepB}</strong> • TB: <strong className="text-emerald-700">{rec.tb}</strong>
                    </div>
                  </div>
                  <span className="bg-teal-50 text-[#00A8B5] font-bold px-3 py-1 rounded-full text-xs border border-teal-200">
                    {rec.bls}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: WELFARE */}
      {activeTab === 'welfare' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">Nursing Student Welfare &amp; Guidance</h3>
            <p className="text-xs text-slate-500 mb-6">Confidential counseling services and emergency student hardship aid fund.</p>
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 leading-relaxed">
              Dean of Student Affairs operates an open-door policy every Tuesday and Thursday between 1:00 PM – 4:00 PM for confidential student guidance, scholarship petitions, and clinical rotation hardship appeals.
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
          <form onSubmit={handleAddHostel} className="bg-white rounded-2xl max-w-md w-full p-4 sm:p-6 border border-slate-200 shadow-xl space-y-4 max-h-[92vh] overflow-y-auto my-auto">
            <h3 className="text-base font-bold text-[#0A2540]">Allocate Hostel Bed Space</h3>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Student Full Name *</label>
              <input
                type="text"
                required
                value={newAllocation.studentName}
                onChange={(e) => setNewAllocation({ ...newAllocation, studentName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Student Matriculation No *</label>
              <input
                type="text"
                required
                value={newAllocation.studentId}
                onChange={(e) => setNewAllocation({ ...newAllocation, studentId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hall</label>
                <select
                  value={newAllocation.hallName}
                  onChange={(e) => setNewAllocation({ ...newAllocation, hallName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                >
                  <option value="Florence Nightingale Hall">Florence Nightingale Hall</option>
                  <option value="Mary Seacole Hall">Mary Seacole Hall</option>
                  <option value="Clara Barton Hall">Clara Barton Hall</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Room No</label>
                <input
                  type="text"
                  value={newAllocation.roomNumber}
                  onChange={(e) => setNewAllocation({ ...newAllocation, roomNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="bg-slate-100 px-4 py-2 rounded-xl text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#00A8B5] text-white px-4 py-2 rounded-xl text-xs font-bold"
              >
                Save Allocation
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
