import React from 'react';

export const DEMO_DISCLAIMER_TEXT =
  'All images and visuals on this website are for demonstration only. The actual product may look slightly different.';

interface DemoDisclaimerProps {
  className?: string;
}

// Small, readable note shown wherever bottles or product visuals appear.
export const DemoDisclaimer: React.FC<DemoDisclaimerProps> = ({ className = '' }) => (
  <p className={`text-xs text-charcoal-light leading-relaxed text-center ${className}`}>
    <span className="font-semibold text-charcoal/80">Note: </span>
    {DEMO_DISCLAIMER_TEXT}
  </p>
);
