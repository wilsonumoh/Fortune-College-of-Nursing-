import React, { useEffect, useState } from 'react';
import {
  Building,
  Mail,
  Stethoscope,
  Sparkles,
  Search,
} from 'lucide-react';
import { FacultyMember, DepartmentInfo } from '../../types';
import { FirebaseService } from '../../services/firebaseService';
import { useSiteCards, findSiteCard } from '../../lib/useSiteCards';

export const FacultyPage: React.FC = () => {
  const [departments, setDepartments] = useState<DepartmentInfo[]>(() => FirebaseService.getDepartments());
  const [faculty, setFaculty] = useState<FacultyMember[]>(() => FirebaseService.getFaculty());
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const cards = useSiteCards('faculty');

  useEffect(() => {
    setDepartments(FirebaseService.getDepartments());
    setFaculty(FirebaseService.getFaculty());
    return FirebaseService.onChange(() => {
      setDepartments(FirebaseService.getDepartments());
      setFaculty(FirebaseService.getFaculty());
    });
  }, []);

  const heroCard = findSiteCard(cards, 'faculty-hero', {
    page: 'faculty',
    section: 'page-hero',
    badge: 'Academic Departments & Faculty',
    title: 'World-Class Educators & Clinical Preceptors',
    content:
      'Meet our distinguished faculty members, clinical nurse specialists, and academic researchers committed to mentoring future healthcare leaders.',
  });

  const directoryHeader = findSiteCard(cards, 'faculty-directory-header', {
    page: 'faculty',
    section: 'section-header',
    title: 'Faculty Directory',
    content: 'Browse our academic professors, lecturers, and clinical instructors.',
  });

  const filteredFaculty = faculty.filter((f) => {
    const matchesDept = selectedDept === 'All' || f.department.toLowerCase().includes(selectedDept.toLowerCase());
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.coursesTaught.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {heroCard.badge || 'Academic Departments & Faculty'}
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

      {/* Departments Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm hover:border-[#00A8B5]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-mono text-[#00A8B5] bg-teal-50 px-2 py-0.5 rounded font-bold">
                  {dept.code}
                </span>
                <h3 className="text-lg font-bold text-[#0A2540] mt-2">{dept.name}</h3>
                <p className="text-xs text-[#667085] mt-2 leading-relaxed">{dept.description}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs">
                  <div className="font-semibold text-slate-700">Head of Department:</div>
                  <div className="text-[#0A2540] font-bold mt-0.5">{dept.hodName}</div>
                  <div className="text-[11px] text-slate-500">{dept.hodTitle}</div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>{dept.facultyCount} Faculty</span>
                <span>{dept.studentCount} Students</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Faculty Directory with Filter & Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0A2540]">{directoryHeader.title}</h2>
            <p className="text-xs text-[#667085] mt-1">{directoryHeader.content}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full md:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search faculty or course..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#E5EAF0] rounded-xl text-xs focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>

            {/* Department Filter */}
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full sm:w-auto bg-white border border-[#E5EAF0] text-xs font-semibold py-2 px-3 rounded-xl text-[#0A2540] focus:outline-hidden focus:border-[#00A8B5]"
            >
              <option value="All">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFaculty.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl border border-[#E5EAF0] overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-16/10 w-full overflow-hidden bg-slate-100">
                  <img
                    src={member.avatarUrl}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-[#0A2540]">{member.name}</h3>
                  <div className="text-xs font-semibold text-[#00A8B5] mt-0.5">{member.designation}</div>
                  <div className="text-[11px] text-slate-500 font-mono mt-1">{member.qualifications}</div>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Building className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                      <span className="truncate">{member.department}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Stethoscope className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                      <span className="truncate">{member.clinicalAffiliation}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Mail className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                      <span className="truncate">{member.email}</span>
                    </div>
                  </div>

                  <div className="mt-4 bg-[#F5F8FA] p-2.5 rounded-xl border border-slate-200/60">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                      Courses Handled:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {member.coursesTaught.map((c, i) => (
                        <span key={i} className="text-[10px] bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700 font-medium">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
