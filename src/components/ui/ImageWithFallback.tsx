import React, { useState } from 'react';

interface Props extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackText?: string;
}

export const ImageWithFallback: React.FC<Props> = ({ fallbackText, alt, className, ...props }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[#0a0a1a] to-[#0a1628] border border-[#C0C0C0]/30 overflow-hidden ${className}`}>
        <div className="absolute inset-0 bg-chrome-subtle mix-blend-overlay"></div>
        <span className="font-rajdhani text-chrome font-bold tracking-wider text-center px-4 relative z-10 uppercase">
          {fallbackText || alt || 'Image Unavailable'}
        </span>
      </div>
    );
  }

  return (
    <img 
      alt={alt}
      className={className}
      onError={() => setError(true)}
      {...props}
    />
  );
};
