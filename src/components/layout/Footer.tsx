import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#F8FAFC] text-slate-600 pt-24 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="absolute inset-0 bg-noise z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 pr-0 lg:pr-16">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-heading font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
                AE
              </div>
              <div className="font-heading font-bold text-2xl tracking-tight text-slate-900 group-hover:text-primary transition-colors">
                Admission <span className="text-secondary">Expertz</span>
              </div>
            </Link>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Your trusted partner in global education. We guide students to achieve their dreams by providing expert counselling and seamless admission processes to top universities worldwide.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/admissionexpertz/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-primary hover:border-primary hover:text-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-slate-900 font-bold mb-6 font-heading">Quick Links</h4>
            <ul className="space-y-4 font-medium">
              <li><Link href="/about" className="text-slate-600 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-slate-600 hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/universities" className="text-slate-600 hover:text-primary transition-colors">Universities</Link></li>
              <li><Link href="/contact" className="text-slate-600 hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h4 className="text-slate-900 font-bold mb-6 font-heading">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 group">
                <MapPin className="w-6 h-6 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-slate-600 font-medium">3A/1, Indra Nagar, Opp Aloft Hotel, Coimbatore – 641015</span>
              </li>
              <li className="flex gap-4 items-center group">
                <Phone className="w-5 h-5 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <a href="tel:+919894519385" className="text-slate-600 font-medium hover:text-primary transition-colors">+91 98945 19385</a>
              </li>
              <li className="flex gap-4 items-center group">
                <Mail className="w-5 h-5 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <a href="mailto:collegeadmissionexpertz@gmail.com" className="text-slate-600 font-medium hover:text-primary transition-colors">collegeadmissionexpertz@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} Admission Expertz. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500 font-medium">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>

<p className="text-sm text-slate-500 font-medium">
  Designed by{" "}
  <Link
    href="https://www.drakvex.in"
    target="_blank"
    rel="noopener noreferrer"
    className="text-slate-900 font-bold hover:text-primary transition-colors duration-300"
  >
    DRAKVEX
  </Link>
</p>
        </div>
      </div>
    </footer>
  );
}
