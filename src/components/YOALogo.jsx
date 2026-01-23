import React from 'react';

/**
 * Bold Winged YOA Logo Component
 * Used in hero sections with animated pulsing wings
 */
export const WingedYOALogo = ({ className = "" }) => (
  <svg viewBox="0 0 400 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left Wing */}
    <g className="animate-pulse-slow">
      <path d="M95 60C95 60 70 45 40 40C25 38 5 42 5 42C5 42 30 50 50 60C30 70 5 78 5 78C5 78 25 82 40 80C70 75 95 60 95 60Z"
        fill="url(#wingGradientLeft)" opacity="0.9"/>
      <path d="M95 60C95 60 75 50 55 48C45 47 30 50 30 50"
        stroke="#84BD00" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <path d="M95 60C95 60 75 70 55 72C45 73 30 70 30 70"
        stroke="#84BD00" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
    </g>

    {/* Right Wing */}
    <g className="animate-pulse-slow">
      <path d="M305 60C305 60 330 45 360 40C375 38 395 42 395 42C395 42 370 50 350 60C370 70 395 78 395 78C395 78 375 82 360 80C330 75 305 60 305 60Z"
        fill="url(#wingGradientRight)" opacity="0.9"/>
      <path d="M305 60C305 60 325 50 345 48C355 47 370 50 370 50"
        stroke="#84BD00" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <path d="M305 60C305 60 325 70 345 72C355 73 370 70 370 70"
        stroke="#84BD00" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
    </g>

    {/* Center Logo Container with Glow */}
    <g filter="url(#logoGlow)">
      {/* Shield/Badge background */}
      <rect x="115" y="15" width="170" height="90" rx="12" fill="#0a0a0a" stroke="#84BD00" strokeWidth="2"/>

      {/* YOA Icon */}
      <g transform="translate(125, 25)">
        <rect x="2" y="2" width="40" height="40" rx="4" stroke="#84BD00" strokeWidth="2.5" fill="none"/>
        <path d="M22 36C22 36 12 28 12 20C12 15 15 12 20 12C22 12 24 13 25 14C26 13 28 12 30 12C35 12 38 15 38 20C38 28 28 36 28 36"
          stroke="#007B5F" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        <path d="M17 24C17 24 20 21 23 18C26 21 32 15 32 15"
          stroke="#84BD00" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        <circle cx="22" cy="9" r="2.5" fill="#007B5F"/>
      </g>

      {/* YOA Text - Bold */}
      <text x="175" y="58" fontFamily="Arial Black, Arial, sans-serif" fontSize="32" fontWeight="900" fill="#007B5F">YOA</text>

      {/* Divider */}
      <line x1="230" y1="30" x2="230" y2="75" stroke="#007B5F" strokeWidth="2"/>

      {/* Insurance Brokers */}
      <text x="240" y="48" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" fill="#84BD00">INSURANCE</text>
      <text x="240" y="68" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" fill="#84BD00">BROKERS</text>
    </g>

    {/* Gradients */}
    <defs>
      <linearGradient id="wingGradientLeft" x1="95" y1="60" x2="5" y2="60">
        <stop offset="0%" stopColor="#84BD00" stopOpacity="0.8"/>
        <stop offset="50%" stopColor="#007B5F" stopOpacity="0.4"/>
        <stop offset="100%" stopColor="#007B5F" stopOpacity="0.1"/>
      </linearGradient>
      <linearGradient id="wingGradientRight" x1="305" y1="60" x2="395" y2="60">
        <stop offset="0%" stopColor="#84BD00" stopOpacity="0.8"/>
        <stop offset="50%" stopColor="#007B5F" stopOpacity="0.4"/>
        <stop offset="100%" stopColor="#007B5F" stopOpacity="0.1"/>
      </linearGradient>
      <filter id="logoGlow" x="100" y="0" width="200" height="120">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feFlood floodColor="#84BD00" floodOpacity="0.3"/>
        <feComposite in2="blur" operator="in"/>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
  </svg>
);

/**
 * Standard YOA Logo Component
 * Used in navigation and footer
 */
export const YOALogo = ({ className = "" }) => (
  <svg viewBox="0 0 280 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <g>
      <rect x="2" y="2" width="56" height="56" rx="4" stroke="#84BD00" strokeWidth="3" fill="none"/>
      <path d="M30 48C30 48 18 38 18 28C18 22 22 18 28 18C30 18 32 19 33 20C34 19 36 18 38 18C44 18 48 22 48 28C48 38 36 48 36 48"
        stroke="#007B5F" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M24 32C24 32 28 28 32 24C36 28 44 20 44 20"
        stroke="#84BD00" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <circle cx="30" cy="14" r="3" fill="#007B5F"/>
    </g>
    <text x="70" y="42" fontFamily="Arial, sans-serif" fontSize="36" fontWeight="bold" fill="#007B5F">YOA</text>
    <line x1="145" y1="12" x2="145" y2="48" stroke="#007B5F" strokeWidth="2"/>
    <text x="155" y="30" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="600" fill="#84BD00">Insurance</text>
    <text x="155" y="48" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="600" fill="#84BD00">Brokers</text>
  </svg>
);

export default YOALogo;
