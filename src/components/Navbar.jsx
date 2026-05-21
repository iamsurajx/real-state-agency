import { Building2 } from 'lucide-react';

export default function Navbar({ onEnquiry, onAbout, onHome }) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md border-b border-white/10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer" onClick={onHome}>
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-600 rounded-xl flex items-center justify-center">
            <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <span className="text-white text-lg sm:text-xl font-bold">iVihara</span>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <button onClick={onHome} className="hidden sm:block text-white/80 hover:text-white text-sm font-medium">Home</button>
          <button onClick={onAbout} className="hidden sm:block text-white/80 hover:text-white text-sm font-medium">About Us</button>
          <button onClick={onEnquiry} className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm">
            Enquiry
          </button>
        </div>
      </div>
    </nav>
  );
}