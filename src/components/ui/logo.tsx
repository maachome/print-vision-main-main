import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  size = 'md', 
  showText = true 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Logo Icon */}
      <div className={`${sizeClasses[size]} relative`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background Circle with Gradient */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          
          {/* Main Circle */}
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="url(#logoGradient)"
            className="drop-shadow-lg"
          />
          
          {/* Inner Circle for Depth */}
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          
          {/* Letter V Design */}
          <path
            d="M25 35 L50 65 L75 35 L65 35 L50 55 L35 35 Z"
            fill="white"
            className="drop-shadow-sm"
          />
          
          {/* Speed Lines */}
          <path
            d="M20 25 L30 25 M15 30 L25 30 M18 35 L28 35"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          <path
            d="M70 25 L80 25 M75 30 L85 30 M72 35 L82 35"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          {/* Print Dots */}
          <circle cx="35" cy="75" r="2" fill="rgba(255,255,255,0.8)" />
          <circle cx="50" cy="78" r="2" fill="rgba(255,255,255,0.8)" />
          <circle cx="65" cy="75" r="2" fill="rgba(255,255,255,0.8)" />
        </svg>
      </div>
      
      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent ${textSizes[size]}`}>
            ViveFast
          </span>
          <span className={`font-semibold text-gray-600 ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
            Print
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
