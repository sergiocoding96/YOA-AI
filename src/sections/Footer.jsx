import React from 'react';
import { Shield } from 'lucide-react';

/**
 * Footer Component - Apple-inspired minimal footer
 * Clean and simple with essential information
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-auto py-12 border-t border-white/5">
      <div className="container-lg">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <span className="text-primary font-bold">Y</span>
            </div>
            <div>
              <div className="text-sm font-semibold text-white">YOA Insurance Brokers</div>
              <div className="text-xs text-gray-500">Powered by Aegis Intelligence</div>
            </div>
          </div>

          {/* Aegis Badge */}
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-primary" />
            <span className="text-sm">
              <span className="text-gradient font-semibold">Aegis</span>
              <span className="text-gray-400"> Intelligence</span>
            </span>
          </div>

          {/* Credits */}
          <div className="text-sm text-gray-500">
            Built by{' '}
            <a
              href="https://pedicelmarketing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-primary transition-colors"
            >
              Pedicel Marketing
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {currentYear} YOA Insurance Brokers. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
