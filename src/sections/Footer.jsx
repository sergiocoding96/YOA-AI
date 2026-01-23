import React from 'react';
import { Shield } from 'lucide-react';
import { YOALogo } from '../components';

/**
 * Footer Component
 * Site footer with branding
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-8 sm:py-10 md:py-12 border-t border-white/[0.05]">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* YOA Logo */}
        <YOALogo className="h-10 w-auto" />

        {/* Aegis Badge */}
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary-bright" />
          <span className="text-lg font-bold">
            <span className="gradient-text">Aegis</span> Intelligence
          </span>
        </div>

        {/* Credits */}
        <p className="text-sm text-zinc-500">
          Built by{' '}
          <a
            href="https://pedicelmarketing.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white font-medium hover:text-primary-bright transition-colors"
          >
            Pedicel Marketing
          </a>
        </p>
      </div>

      {/* Copyright */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-white/[0.05] text-center">
        <p className="text-xs text-zinc-600">
          &copy; {currentYear} YOA Insurance Brokers. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
