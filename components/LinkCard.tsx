import React from 'react';
import { LucideIcon, ExternalLink, Copy, Check, Send } from 'lucide-react';

interface LinkCardProps {
  id: number;
  label: string;
  subtitle: string;
  url: string;
  Icon: LucideIcon;
  color: string;
  accent: string;
  isCopied: boolean;
  onCopy: () => void;
}

export default function LinkCard({
  label,
  subtitle,
  url,
  Icon,
  color,
  accent,
  isCopied,
  onCopy,
}: LinkCardProps) {
  const isEmail = label.toLowerCase() === 'email';
  const VisitIcon = isEmail ? Send : ExternalLink;
  const visitText = isEmail ? 'Email' : 'Visit';

  return (
    <div
      className={`group relative bg-gradient-to-r ${color} backdrop-blur-sm border border-white/[0.08] rounded-2xl px-5 py-4 flex items-center justify-between transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-purple-500/5`}
    >
      {/* Left Section: Icon + Label & Subtitle */}
      <div className="flex items-center gap-4 min-w-0">
        <div
          className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform duration-300"
          style={{ color: accent }}
        >
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <h3 className="text-white font-semibold text-sm md:text-base tracking-wide">{label}</h3>
          <p className="text-white/40 text-xs font-mono truncate mt-0.5">{subtitle}</p>
        </div>
      </div>

      {/* Right Section: Buttons */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Copy Button */}
        <button
          onClick={onCopy}
          title="Copy Link"
          className={`flex items-center justify-center gap-1.5 rounded-lg border text-xs font-medium transition-all duration-300 ${
            isCopied
              ? 'bg-green-500/20 border-green-500/40 text-green-400 px-3 py-1.5'
              : 'bg-white/5 hover:bg-purple-500/20 border-white/10 hover:border-purple-500/30 text-white/70 hover:text-white p-2'
          }`}
        >
          {isCopied ? (
            <>
              <Check size={14} className="animate-pulse" />
              <span>Copied!</span>
            </>
          ) : (
            <Copy size={14} />
          )}
        </button>

        {/* Visit Button */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-white/10 hover:bg-purple-500/30 border border-white/10 hover:border-purple-500/40 text-white/90 hover:text-white text-xs px-3 py-1.5 rounded-lg font-medium transition-all duration-200"
        >
          <span>{visitText}</span>
          <VisitIcon size={12} />
        </a>
      </div>
    </div>
  );
}
