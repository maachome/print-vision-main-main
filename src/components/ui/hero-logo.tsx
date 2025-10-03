import React from 'react';

interface HeroLogoProps {
  className?: string;
}

const HeroLogo: React.FC<HeroLogoProps> = ({ className = '' }) => {
  return (
    <div className={`flex flex-col items-center space-y-4 ${className}`}>
      {/* Large Logo Icon */}
      <div className="w-24 h-24 md:w-32 md:h-32 relative">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background Circle with Gradient */}
          <defs>
            <linearGradient id="heroLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Main Circle */}
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="url(#heroLogoGradient)"
            filter="url(#glow)"
            className="drop-shadow-2xl"
          />
          
          {/* Inner Circle for Depth */}
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2"
          />
          
          {/* Letter V Design */}
          <path
            d="M25 35 L50 65 L75 35 L65 35 L50 55 L35 35 Z"
            fill="white"
            className="drop-shadow-lg"
          />
          
          {/* Speed Lines */}
          <path
            d="M15 20 L30 20 M10 25 L25 25 M13 30 L28 30 M8 35 L23 35"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          
          <path
            d="M70 20 L85 20 M75 25 L90 25 M72 30 L87 30 M77 35 L92 35"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          
          {/* Print Dots */}
          <circle cx="30" cy="80" r="3" fill="rgba(255,255,255,0.9)" />
          <circle cx="50" cy="84" r="3" fill="rgba(255,255,255,0.9)" />
          <circle cx="70" cy="80" r="3" fill="rgba(255,255,255,0.9)" />
          
          {/* Additional decorative elements */}
          <circle cx="25" cy="25" r="1.5" fill="rgba(255,255,255,0.6)" />
          <circle cx="75" cy="25" r="1.5" fill="rgba(255,255,255,0.6)" />
          <circle cx="25" cy="75" r="1.5" fill="rgba(255,255,255,0.6)" />
          <circle cx="75" cy="75" r="1.5" fill="rgba(255,255,255,0.6)" />
        </svg>
      </div>
      
      {/* Logo Text */}
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent">
          ViveFastPrint
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mt-2 font-medium">
          Fast • Quality • Reliable
        </p>
      </div>
    </div>
  );
};

export default HeroLogo;
