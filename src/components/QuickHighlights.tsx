import React from 'react';
import { Activity, Cpu, Building2, Users, HeartPulse, Award, Stethoscope } from 'lucide-react';
import { QuickHighlight } from '../types';

interface QuickHighlightsProps {
  highlights: QuickHighlight[];
}

export const QuickHighlights: React.FC<QuickHighlightsProps> = ({ highlights }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity':
        return <Activity className="w-6 h-6 text-white" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-white" />;
      case 'Building2':
        return <Building2 className="w-6 h-6 text-white" />;
      case 'Users':
        return <Users className="w-6 h-6 text-white" />;
      case 'Award':
        return <Award className="w-6 h-6 text-white" />;
      default:
        return <Stethoscope className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section className="bg-[#00A8B5] text-white py-10 px-4 sm:px-6 lg:px-8 shadow-inner relative overflow-hidden">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {highlights.map((hl) => (
            <div
              key={hl.id}
              className="flex items-start gap-4 p-4 rounded-xl bg-white/10 backdrop-blur-xs border border-white/20 hover:bg-white/15 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0A2540]/30 border border-white/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                {getIcon(hl.iconName)}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base text-white tracking-tight">{hl.title}</h4>
                <p className="text-xs text-teal-50 leading-relaxed opacity-90">{hl.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
