import { Calendar, Home, Award, ShieldCheck } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      id: 'years',
      value: '14+',
      label: 'YEARS BUILDING IN THE DESERT',
      icon: <Calendar className="w-5 h-5 text-gold-400 shrink-0" strokeWidth={1.5} />,
    },
    {
      id: 'homes',
      value: '80+',
      label: 'CUSTOM HOMES COMPLETED',
      icon: <Home className="w-5 h-5 text-gold-400 shrink-0" strokeWidth={1.5} />,
    },
    {
      id: 'awards',
      value: '12',
      label: 'AWARDS FOR DESIGN + CRAFT',
      icon: <Award className="w-5 h-5 text-gold-400 shrink-0" strokeWidth={1.5} />,
    },
    {
      id: 'quality',
      value: '100%',
      label: 'COMMITMENT TO QUALITY',
      icon: <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0" strokeWidth={1.5} />,
    },
  ];

  return (
    <section className="bg-dark-950 py-16 border-t border-b border-dark-800/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-dark-800/60">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex items-center gap-4 py-6 lg:py-0 ${
                idx > 1 ? 'pt-8 sm:pt-6 lg:pt-0' : ''
              } ${idx % 2 === 1 ? 'pl-4 sm:pl-8 lg:pl-10' : 'lg:pl-8'}`}
            >
              {/* Gold Icon Badge */}
              <div className="flex items-center justify-center w-10 h-10 border border-gold-400/20 bg-gold-400/5">
                {stat.icon}
              </div>

              {/* Metric Text */}
              <div className="flex flex-col">
                <span className="text-white font-serif text-3xl md:text-4xl font-light tracking-wide leading-none mb-1">
                  {stat.value}
                </span>
                <span className="text-stone-500 font-sans text-[9px] md:text-[10px] tracking-[0.15em] font-medium uppercase leading-snug">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
