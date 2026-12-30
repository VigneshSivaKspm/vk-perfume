import React from 'react';
import { COMPANY_INFO } from '../../data/company';

// lucide-react has no brand icons, so these are drawn here.
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-6 h-6">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.6V14h2.7v8h3.2z" />
  </svg>
);

const LINKS = [
  {
    label: 'Instagram',
    url: import.meta.env.VITE_INSTAGRAM_URL,
    Icon: InstagramIcon,
    background: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
  },
  {
    label: 'Facebook',
    url: import.meta.env.VITE_FACEBOOK_URL,
    Icon: FacebookIcon,
    background: 'bg-[#1877F2]',
  },
];

export const SocialButtons: React.FC = () => (
  // Bottom left, because the chat button sits bottom right. z-30 keeps the open chat panel on top.
  <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 flex flex-col gap-3">
    {LINKS.filter((link) => link.url).map(({ label, url, Icon, background }) => (
      <a
        key={label}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${COMPANY_INFO.name} on ${label}`}
        title={label}
        className={`w-12 h-12 rounded-full ${background} text-white shadow-[0_12px_30px_-6px_rgba(1,62,67,0.4)] flex items-center justify-center hover:scale-105 transition-transform`}
      >
        <Icon />
      </a>
    ))}
  </div>
);
