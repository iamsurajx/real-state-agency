import { MapPin, ArrowLeft, Phone } from 'lucide-react';

export default function PropertyPage({ property, onBack, onOpenForm }) {
  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* FIXED HERO HEIGHT */}
      <div className="relative h-64 sm:h-80 bg-black">
        <img src={property.image} alt={property.title} className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
        <div className="absolute bottom-0 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
            <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white mb-6 text-sm font-medium">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </button>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-3 inline-block">{property.status}</span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">{property.title}</h1>
                <p className="text-gray-300 flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-400" /> {property.location}</p>
              </div>
              <div className="text-left md:text-right">
                {/* <p className="text-gray-300 text-sm mb-1">Starting from</p> */}
                {/* <h3 className="text-3xl font-bold text-yellow-400">{property.price}</h3> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Overview</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="bg-slate-50 p-4 rounded-xl border"><span className="block text-sm text-gray-500 mb-1">Type</span><span className="font-semibold capitalize">{property.type}</span></div>
              <div className="bg-slate-50 p-4 rounded-xl border"><span className="block text-sm text-gray-500 mb-1">Configuration</span><span className="font-semibold">{property.bhk} {property.type!== 'plot' && 'BHK'}</span></div>
              <div className="bg-slate-50 p-4 rounded-xl border"><span className="block text-sm text-gray-500 mb-1">Builder</span><span className="font-semibold truncate">{property.builder.split(" ")[0]}</span></div>
              <div className="bg-slate-50 p-4 rounded-xl border"><span className="block text-sm text-gray-500 mb-1">Base Price</span><span className="font-semibold">₹{property.pricePerSqft}/sqft</span></div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Experience the perfect blend of modern architecture and comfortable living at <strong>{property.title}</strong> by {property.builder}. Located in {property.location}, this project offers world-class amenities and seamless connectivity.
            </p>
          </section>
        </div>
        <div className="relative">
          <div className="sticky top-28 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border text-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4"><Phone className="w-8 h-8" /></div>
            <h3 className="text-xl font-bold mb-2">Interested in this property?</h3>
            <p className="text-gray-500 text-sm mb-6">Our experts will help you find the perfect match.</p>
            <button onClick={onOpenForm} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-blue-600/30">Enquire Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}