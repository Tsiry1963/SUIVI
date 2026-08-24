import React, { useState } from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  className = '',
  size = 'md',
  showText = false,
}) => {
  const [imgError, setImgError] = useState<boolean>(false);
  const [srcIndex, setSrcIndex] = useState<number>(0);

  // URLs for the logo from user request
  const logoSources = [
    'https://www.lyceelaclairefontaineftd.org/assets/img/logo.png',
    'https://th.bing.com/th/id/R.9c9f3da8cd5e71b841a8d1835609f9b1?rik=D5tFk1z%2fDKw5YQ&pid=ImgRaw&r=0',
  ];

  const handleImageError = () => {
    if (srcIndex < logoSources.length - 1) {
      setSrcIndex(srcIndex + 1);
    } else {
      setImgError(true);
    }
  };

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  }[size];

  return (
    <div className={`inline-flex items-center space-x-3 ${className}`}>
      <div className={`relative ${sizeClasses} rounded-xl overflow-hidden bg-white shadow-2xs border border-slate-200/80 flex items-center justify-center p-1 shrink-0`}>
        {!imgError ? (
          <img
            src={logoSources[srcIndex]}
            alt="Logo Lycée La Clairefontaine Fort-Dauphin"
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="w-full h-full object-contain"
            loading="eager"
          />
        ) : (
          /* High-quality Vector Insignia Fallback (100% functional offline) */
          <div className="w-full h-full bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 rounded-lg flex flex-col items-center justify-center text-white p-1 select-none">
            <span className="font-serif font-black text-amber-400 text-xs tracking-tighter leading-none">
              LCF
            </span>
            <span className="text-[7px] font-sans font-bold text-slate-300 uppercase tracking-widest leading-none mt-0.5">
              FTD
            </span>
          </div>
        )}
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight leading-snug">
            Lycée Français La Clairefontaine
          </span>
          <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
            Fort-Dauphin • Vie Scolaire
          </span>
        </div>
      )}
    </div>
  );
};
