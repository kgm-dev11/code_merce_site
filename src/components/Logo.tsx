import React from 'react';
import codemerceLogoWebp from '../assets/codemerce-logo.webp';
import codemerceLogoPng from '../assets/codemerce-logo.png';

export const CODEMERCE_LOGO_URL = codemerceLogoWebp;
export const SARANATHAN_CAMPUS_URL = '/images/saranathan-campus.webp';

export type LogoSize = 'navbar' | 'drawer' | 'footer' | 'loader';

interface LogoProps {
  size?: LogoSize;
  className?: string;
}

const SIZE_CLASSES: Record<LogoSize, string> = {
  navbar: 'h-12 w-auto sm:h-14 lg:h-16',
  drawer: 'h-12 w-auto',
  footer: 'h-16 w-auto sm:h-20',
  loader: 'h-28 w-auto sm:h-36',
};

export const Logo: React.FC<LogoProps> = ({ size = 'navbar', className = '' }) => {
  return (
    <picture className="block shrink-0">
      <source srcSet={codemerceLogoWebp} type="image/webp" />
      <img
        src={codemerceLogoPng}
        alt="CODEMERCE — CSBS Official Logo"
        width={664}
        height={394}
        decoding="async"
        className={`block shrink-0 object-contain select-none ${SIZE_CLASSES[size]} ${className}`.trim()}
      />
    </picture>
  );
};
