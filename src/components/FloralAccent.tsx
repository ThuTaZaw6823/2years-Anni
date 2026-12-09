import React from 'react';

export const FloralDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#B76E79]/50" />
    <svg
      width="28"
      height="18"
      viewBox="0 0 28 18"
      fill="none"
      className="text-[#B76E79] shrink-0"
    >
      <path
        d="M14 15C14 15 8.5 11.2 8.5 6.8C8.5 4.4 10.3 2.7 12.2 2.7C13.2 2.7 13.7 3.4 14 4.1C14.3 3.4 14.8 2.7 15.8 2.7C17.7 2.7 19.5 4.4 19.5 6.8C19.5 11.2 14 15 14 15Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="#FADCE5"
        fillOpacity="0.5"
      />
      <path
        d="M6.5 10.5C4.5 10.5 2.5 9.5 1.5 8C3.5 7.5 5.5 8.2 6.5 10.5Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M21.5 10.5C23.5 10.5 25.5 9.5 26.5 8C24.5 7.5 22.5 8.2 21.5 10.5Z"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
    <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#B76E79]/50" />
  </div>
);

export const FloralCornerSprig: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={`text-[#B76E79]/45 pointer-events-none ${className}`}
  >
    <path
      d="M10 70C20 45 40 24 68 12"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M28 45C24 37 25 29 31 24C34 31 33 39 28 45Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="#FADCE5"
      fillOpacity="0.4"
    />
    <path
      d="M44 29C47 36 55 38 62 34C56 28 49 26 44 29Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="#FADCE5"
      fillOpacity="0.4"
    />
    <circle cx="68" cy="12" r="3" fill="#B76E79" fillOpacity="0.45" />
    <circle cx="54" cy="18" r="2" fill="#E5C9AA" fillOpacity="0.7" />
  </svg>
);
