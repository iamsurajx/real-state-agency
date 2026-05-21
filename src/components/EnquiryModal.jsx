import { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export default function EnquiryModal({ property, isOpen, onClose }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // body scroll lock + ESC key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleEsc = (e) => e.key === 'Escape' && onClose();
      window.addEventListener('keydown', handleEsc);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleEsc);
      };
    } else {
      // reset success state jab modal band ho
      const timer = setTimeout(() => setIsSuccess(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ivihara01@gmail.com", {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        setIsSuccess(true);
        e.target.reset();
        setTimeout(() => onClose(), 2000);
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (error) {
      alert("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden relative shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 z-20 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition">
          <X className="w-5 h-5" />
        </button>

        <div className="bg-[#0f2e6d] p-6 sm:p-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            {isSuccess? 'Thank You!' : 'Enquire Now'}
          </h2>
          <p className="text-blue-200 text-sm">
            {isSuccess? 'We have received your enquiry.' : property? `Interested in ${property.title}?` : 'Get in touch with us!'}
          </p>
        </div>

        {/* YAHAN FIX KIYA - max-h- */}
        <div className="p-6 sm:p-8 max-h- overflow-y-auto">
          {isSuccess? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Request Submitted!</h3>
              <p className="text-gray-500">Our team will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="_subject" value={`New Enquiry - ${property?.title || 'General'}`} />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="Property" value={property?.title || 'General Enquiry'} />

              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Name *</label>
                <input required name="name" placeholder="Your Name" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none" />
              </div>
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Phone Number *</label>
                <input required name="phone" type="tel" placeholder="Your Phone Number" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none" />
              </div>
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Email *</label>
                <input type="email" required name="email" placeholder="Your Email" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none" />
              </div>
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Preferred Site Visit Date</label>
                <input type="date" name="visit_date" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none bg-white" />
              </div>
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Plan To Purchase</label>
                <select name="timeframe" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none bg-white">
                  <option value="">Select a timeframe</option>
                  <option>Within 1 month</option>
                  <option>1-3 months</option>
                  <option>3-6 months</option>
                  <option>Just exploring</option>
                </select>
              </div>
              <button type="submit" disabled={isSubmitting} className={`w-full font-bold px-8 py-3.5 rounded-lg transition mt-4 shadow-lg ${isSubmitting? 'bg-gray-400 cursor-not-allowed' : 'bg-yellow-400 hover:bg-yellow-500 text-black shadow-yellow-400/30'}`}>
                {isSubmitting? 'Submitting...' : 'Submit Enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}