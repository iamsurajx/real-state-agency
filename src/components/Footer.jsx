import { Building2, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer({ onAbout, onHome }) {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center"><Building2 className="w-5 h-5 text-white" /></div>
              <span className="text-white text-xl font-bold">iVihara</span>
            </div>
            <p className="text-slate-400 text-sm">Bihar's no 1. Trusted Real Estate Agency — Over 6+ premium projects.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={onAbout} className="hover:text-white">About Us</button></li>
              <li></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex gap-2"><MapPin className="w-4 h-4 text-blue-400 mt-0.5" />Sheikhapura, Patna, Bihar, 800014</li>
              <li className="flex gap-2"><Phone className="w-4 h-4 text-blue-400" />+91 8271084686</li>
              <li className="flex gap-2"><Mail className="w-4 h-4 text-blue-400" />info@ivihara.in</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}