interface P {
  className?: string;
}

export const FlameIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 2.2c1.6 3.6 6.3 5.6 6.3 10.3a6.3 6.3 0 0 1-12.6 0c0-2.6 1.2-4.5 2.7-6.3.5 1.8 1.4 2.7 2.7 2.9-.9-2.5-.3-5 .9-6.9Z"
      fill="currentColor"
    />
  </svg>
);

export const BurgerIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M4 9.2C4 6 7.6 4 12 4s8 2 8 5.2H4Z" />
    <path d="M3.5 12.6h17" />
    <path d="M4 16h16v.6a3.4 3.4 0 0 1-3.4 3.4H7.4A3.4 3.4 0 0 1 4 16.6Z" />
  </svg>
);

export const StarIcon = ({ className, filled = true }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <polygon
      points="12,2.6 14.9,8.7 21.5,9.6 16.7,14.2 17.9,20.8 12,17.6 6.1,20.8 7.3,14.2 2.5,9.6 9.1,8.7"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 2}
      strokeLinejoin="round"
    />
  </svg>
);

export const CartIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M4 9h16l-1.7 10.1a2 2 0 0 1-2 1.9H7.7a2 2 0 0 1-2-1.9Z" />
    <path d="M8.5 9V8a3.5 3.5 0 0 1 7 0v1" />
  </svg>
);

export const ChiliIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M17.6 6.2c1.3 3.6-.9 7.8-4.3 10.9S5.8 20.6 4.2 19.5c-.5-2.6 2-6.6 5.4-9.7s6.8-4.6 8-3.6Z"
      fill="currentColor"
    />
    <path d="M17.6 6.2c-.2-1.8 1-3.2 2.9-3.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PlusIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
    <path d="M5 12h14" />
  </svg>
);

export const XIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const ArrowIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h15M13.5 5.5 20 12l-6.5 6.5" />
  </svg>
);

export const CheckIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 12.8l4.8 4.7L19.5 6.6" />
  </svg>
);

export const PinIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M12 21.5S5 15.6 5 10a7 7 0 0 1 14 0c0 5.6-7 11.5-7 11.5Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const ClockIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 7v5.2l3.4 2" />
  </svg>
);

export const PhoneIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M5.2 3.8h3.2L10 8 7.8 9.8a12.8 12.8 0 0 0 6.4 6.4L16 14l4.2 1.6v3.2a1.9 1.9 0 0 1-2.1 1.9A17 17 0 0 1 3.3 5.9a1.9 1.9 0 0 1 1.9-2.1Z" />
  </svg>
);

export const BikeIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="17" r="3.2" />
    <circle cx="18" cy="17" r="3.2" />
    <path d="M6 17 9 9.8h4.4L16 17M9.5 9.8h4L15 5.6h2.4" />
  </svg>
);

export const BoltIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M13.2 2 4.4 13.4h6.2L9 22l10.6-12.4h-6.4L13.2 2Z" fill="currentColor" />
  </svg>
);

export const WheatIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 22V7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 8C9.2 8 7.6 6 7.4 3.2 10.2 3.4 11.8 5.2 12 8Zm0 0c2.8 0 4.4-2 4.6-4.8C13.8 3.4 12.2 5.2 12 8Zm0 6c-2.8 0-4.4-2-4.6-4.8 2.8.2 4.4 2 4.6 4.8Zm0 0c2.8 0 4.4-2 4.6-4.8-2.8.2-4.4 2-4.6 4.8Zm0 6c-2.8 0-4.4-2-4.6-4.8 2.8.2 4.4 2 4.6 4.8Zm0 0c2.8 0 4.4-2 4.6-4.8-2.8.2-4.4 2-4.6 4.8Z" fill="currentColor" />
  </svg>
);

export const PotIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 10.5h15v2.8a5.7 5.7 0 0 1-5.7 5.7h-3.6a5.7 5.7 0 0 1-5.7-5.7Z" />
    <path d="M2.5 10.5h19M9 7.5c0-1 .8-1.3.8-2.3M14 7.5c0-1 .8-1.3.8-2.3" />
  </svg>
);

export const KnifeIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M20.5 3.5c-6.2 0-12.1 4-14.6 9l-2.4 8 8-2.4c5-2.5 9-8.4 9-14.6Z" />
    <path d="m8.5 13.5 2 2" />
  </svg>
);

export const TrashIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 6.5h15M9.5 6.5V4.8h5v1.7M6.8 6.5l.9 12.2a2 2 0 0 0 2 1.8h4.6a2 2 0 0 0 2-1.8l.9-12.2M10 10.5v6M14 10.5v6" />
  </svg>
);

export const MenuIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const TgIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M21.5 4.2 3 11.4l5.1 1.9 1.9 6 3-3.7 4.6 3.4 3.9-14.8Z" fill="currentColor" />
  </svg>
);

export const VkIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <text x="12" y="16" textAnchor="middle" fontFamily="inherit" fontWeight="800" fontSize="10" fill="currentColor">
      VK
    </text>
  </svg>
);

export const YtIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="2.5" y="5" width="19" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M10 9.2 15 12l-5 2.8Z" fill="currentColor" />
  </svg>
);
