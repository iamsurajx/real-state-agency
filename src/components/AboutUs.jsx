import { ArrowLeft, Building2, Award, Users, Target, ShieldCheck, TrendingUp, HeartHandshake } from 'lucide-react';
import Footer from './Footer';

export default function AboutUs({ onBack }) {
  return (
    <div className="relative min-h-screen bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0">
        <img src="/images/hero-family.jpg" alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950" />
      </div>

      <div className="relative z-10 pt-28 pb-0 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <button onClick={onBack} className="flex items-center gap-2 text-white/70 hover:text-white mb-8 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>

          {/* HERO */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 px-4 py-2 rounded-full text-blue-300 text-sm mb-6">
              <Building2 className="w-4 h-4" /> About iVihara
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              Bihar's Most Trusted<br/>Real Estate Partner
            </h1>
            <p className="text-slate-300 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
              iVihara, a division of Open Lens Media Private Limited, is Bihar's No.1 property platform. 
              We exclusively partner with <span className="text-white font-semibold">Deep Sheetal Engineering Pvt. Ltd.</span> to bring you 6+ premium projects across Patna.
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-24">
            {[
              {num:"6+", label:"Premium Projects", icon:Building2},
              {num:"30+", label:"Years Experience", icon:Award},
              {num:"1000+", label:"Happy Families", icon:Users}
            ].map(s=>(
              <div key={s.label} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 text-center">
                <s.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <div className="text-4xl font-black text-white mb-1">{s.num}</div>
                <div className="text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>

          {/* OUR STORY */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Our Story</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Patna me ghar kharidna pehle confusing tha — alag-alag brokers, fake promises, aur clear information nahi milti thi. iVihara isi problem ko solve karne ke liye bana.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Hum sirf verified projects list karte hain, direct builder pricing dete hain, aur site visit se leke registry tak aapke saath rehte hain. No brokerage, no hidden charges.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <div className="space-y-6">
                {[
                  {icon: Target, title: "Our Mission", desc: "Har Bihari family ko transparent aur affordable dream home dilana."},
                  {icon: ShieldCheck, title: "Our Promise", desc: "100% verified projects, RERA approved, aur clear documentation."},
                  {icon: HeartHandshake, title: "Our Values", desc: "Trust, Transparency, aur Long-term relationships."},
                ].map(item=>(
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* WHY CHOOSE */}
          <div className="mb-24">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">Why Patna Chooses iVihara</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {icon: TrendingUp, title: "Best ROI Locations", desc: "Danapur, Bihta, RPS — hum sirf high-growth corridors me projects laate hain."},
                {icon: Building2, title: "Direct Builder Tie-up", desc: "Deep Sheetal Engineering ke saath exclusive partnership, isliye best price guarantee."},
                {icon: Users, title: "End-to-End Support", desc: "Loan, site visit, legal check — ek hi jagah sab kuch."},
              ].map(f=>(
                <div key={f.title} className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 hover:bg-slate-900 transition">
                  <f.icon className="w-7 h-7 text-blue-400 mb-4" />
                  <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA STRIP */}
      <div className="relative z-10 border-y border-white/10 bg-white/5 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to find your dream home in Patna?</h3>
          <p className="text-slate-300 mb-6">6+ live projects, site visit free. Baat karte hain.</p>
          <a href="tel:+918271084686" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full">
            Call: +91 8271084686
          </a>
        </div>
      </div>

    </div>
  );
}