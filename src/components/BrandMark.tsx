import {RESTAURANT_CONFIG} from '../config/brand';

interface BrandMarkProps {
  className?: string;
  invert?: boolean;
}

export function BrandMark({className = '', invert = false}: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 20.5V8.5"
          stroke={invert ? '#D9F99D' : '#3F6212'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 13C8.5 12.6 6.2 10.3 5.8 7C9.1 7.2 11.4 9.5 12 13Z"
          stroke={invert ? '#FBF9F5' : '#3F6212'}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M12 11.2C15.1 10.4 17.5 8 18.2 4.8C14.9 5.1 12.6 7.5 12 11.2Z"
          stroke={invert ? '#FDBA74' : '#C2410C'}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="17.5" r="1.3" fill={invert ? '#FDBA74' : '#C2410C'} />
      </svg>
      <span
        className={`font-serif text-[24px] font-semibold tracking-[-0.015em] leading-none ${
          invert ? 'text-[#FBF9F5]' : 'text-[#1C1917]'
        }`}
      >
        {RESTAURANT_CONFIG.name}
      </span>
    </span>
  );
}
