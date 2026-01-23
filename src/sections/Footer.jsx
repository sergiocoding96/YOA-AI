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
    <footer className="relative py-12 sm:py-16 md:py-20 border-t border-white/[0.05]">
      <div className="w-full max-w-5xl mx-auto px-8 sm:px-12 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* YOA Logo */}
        <YOALogo className="h-12 w-auto" />

        {/* Aegis Badge */}
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-primary-bright" />
          <span className="text-xl font-bold">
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
      <div className="w-full max-w-5xl mx-auto px-8 sm:px-12 lg:px-16 mt-10 pt-8 border-t border-white/[0.05] text-center">
        <p className="text-sm text-zinc-600">
          &copy; {currentYear} YOA Insurance Brokers. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
