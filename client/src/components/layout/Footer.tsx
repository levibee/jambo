import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#FAF7F5] pt-16 pb-8 border-t border-[#EBE5DF]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-heading font-bold text-xl text-primary mb-4">Jambo Xpress</h3>
            <p className="text-gray-500 text-xs leading-relaxed mb-6 max-w-xs">
              Your gateway to authentic Kenyan experiences and seamless airport transfers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-3 text-xs text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Book Transfer</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Experiences</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Airport Transfers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Our Fleet</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-6">Support</h3>
            <ul className="space-y-3 text-xs text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Safety Guidelines</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cancellation Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-6">Contact Us</h3>
            <ul className="space-y-3 text-xs text-gray-500">
              <li className="flex items-center gap-2">
                <Phone className="w-3 h-3 text-primary" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3 h-3 text-primary" />
                <span>hello@jamboxpress.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3 h-3 text-primary" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Jambo Xpress. All rights reserved. Authentic Kenyan Experiences & Transfers.
          </p>
        </div>
      </div>
    </footer>
  );
}
