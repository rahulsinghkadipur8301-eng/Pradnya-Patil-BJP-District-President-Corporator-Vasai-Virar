import React from "react";
import {socialLinks} from "../../data/social";

interface SocialIconsProps {
  dark?: boolean;
  size?: "sm" | "md";
  showLabels?: boolean;
}

export const SocialIcons: React.FC<SocialIconsProps> = ({
  dark = false,
  size = "md",
  showLabels = false,
}) => {
  const dim = size === "sm" ? "h-10 w-10" : "h-11 w-11";
  const baseClass = dark
    ? "border-[#B58A45]/45 bg-[#0B1F35]/45 text-[#FCF9F2] hover:border-[#C95013] hover:bg-[#C95013] hover:text-white"
    : "glass-pill text-[#0B1F35] hover:border-[#C95013] hover:bg-[#C95013] hover:text-white";

  return (
    <div className="flex items-center gap-3">
      <a
        href={socialLinks.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram (${socialLinks.instagramHandle})`}
        className={`inline-flex items-center justify-center gap-2 rounded-full border transition-all duration-200 hover:scale-[1.08] active:scale-95 ${
          showLabels ? "px-4 py-2.5 min-h-[44px]" : dim
        } ${baseClass}`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
        {showLabels && <span className="text-sm font-semibold whitespace-nowrap">{socialLinks.instagramHandle}</span>}
      </a>

      <a
        href={socialLinks.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Facebook (${socialLinks.facebookLabel})`}
        className={`inline-flex items-center justify-center gap-2 rounded-full border transition-all duration-200 hover:scale-[1.08] active:scale-95 ${
          showLabels ? "px-4 py-2.5 min-h-[44px]" : dim
        } ${baseClass}`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
        {showLabels && <span className="text-sm font-semibold whitespace-nowrap">Facebook</span>}
      </a>
    </div>
  );
};
