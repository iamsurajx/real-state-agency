import { TrendingUp, Users, Target, Zap } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    { icon: TrendingUp, title: "Proven ROI", desc: "Our data-driven strategies consistently deliver 3–5x return on marketing investment." },
    { icon: Users, title: "Qualified leads", desc: "Connect with serious buyers and sellers through targeted campaigns." },
    { icon: Target, title: "Market expertise", desc: "Benefit from our deep understanding of real estate markets." },
    { icon: Zap, title: "Fast results", desc: "See measurable improvements within the first 60 days." },
  ];
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={{fontFamily:'Georgia, serif'}}>Why real estate professionals choose iVihara</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {features.map(f => (
            <div key={f.title} className="flex gap-5">
              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                <f.icon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2" style={{fontFamily:'Georgia, serif'}}>{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}