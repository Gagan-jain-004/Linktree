"use client";

import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Globe, Twitter, Mail } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import LinkCard from '@/components/LinkCard';
import Toast from '@/components/Toast';

// Data configuration for personal links
const links = [
  { 
    id: 1, 
    label: 'GitHub', 
    subtitle: 'github.com/Gagan-jain-004', 
    url: 'https://github.com/Gagan-jain-004', 
    icon: Github, 
    color: 'from-gray-500/10 to-gray-600/5', 
    accent: '#e2e8f0' 
  },
  { 
    id: 2, 
    label: 'LinkedIn', 
    subtitle: 'linkedin.com/in/gagan-jain-01abc', 
    url: 'https://linkedin.com/in/gagan-jain-01abc', 
    icon: Linkedin, 
    color: 'from-blue-500/10 to-blue-600/5', 
    accent: '#60a5fa' 
  },
  { 
    id: 3, 
    label: 'Portfolio', 
    subtitle: 'gaganjain.me', 
    url: 'https://gaganjain.me', 
    icon: Globe, 
    color: 'from-purple-500/10 to-violet-600/5', 
    accent: '#a78bfa' 
  },
  { 
    id: 4, 
    label: 'Twitter / X', 
    subtitle: '@GaganJain004', 
    url: 'https://x.com/GaganJain004', 
    icon: Twitter, 
    color: 'from-sky-500/10 to-sky-600/5', 
    accent: '#38bdf8' 
  },
  { 
    id: 5, 
    label: 'Email', 
    subtitle: 'gaganproject121@gmail.com', 
    url: 'https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=gaganproject121@gmail.com', 
    icon: Mail, 
    color: 'from-pink-500/10 to-pink-600/5', 
    accent: '#f472b6' 
  },
];

export default function Home() {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [showToast, setShowToast] = useState(false);

  // Clear copied state and toast after 2 seconds
  useEffect(() => {
    if (copiedId !== null) {
      const timer = setTimeout(() => {
        setCopiedId(null);
        setShowToast(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [copiedId]);

  const handleCopy = async (id: number, url: string) => {
    try {
      // Copy clean email/URL depending on type
      const textToCopy = url.startsWith('mailto:') ? url.replace('mailto:', '') : url;
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(id);
      setShowToast(true);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between px-4 py-12 md:py-16 overflow-hidden">
      
      {/* Background layer */}
      <div className="fixed inset-0 bg-[#080810] bg-dot-grid -z-20 pointer-events-none" />
      
      {/* Radial purple glow centered behind the profile card */}
      <div className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[450px] md:h-[450px] bg-purple-600/15 blur-[80px] md:blur-[120px] rounded-full -z-10 pointer-events-none" />

      {/* Main Container */}
      <main className="w-full max-w-md mx-auto flex-grow flex flex-col justify-center gap-6 z-10">
        
        {/* Profile Card */}
        <div className="relative w-full rounded-2xl p-[1px] overflow-hidden before:absolute before:-inset-[100%] before:bg-[conic-gradient(from_0deg,#7c3aed,#6d28d9,transparent,transparent,#7c3aed)] before:animate-spin-slow shadow-2xl">
          <div className="relative bg-[#080810]/85 backdrop-blur-xl rounded-[15px] p-6 md:p-8 flex flex-col items-center text-center">
            
            {/* Avatar container */}
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-full ring-2 ring-purple-500/50 bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center overflow-hidden shadow-lg">
                {/* Fallback to initials if image doesn't load or is missing, but display image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://media.licdn.com/dms/image/v2/D5603AQFNuY771BqfXQ/profile-displayphoto-crop_800_800/B56Z4JA__PK0AI-/0/1778267719532?e=1782345600&v=beta&t=ctF4PzA4HLuNYUdDLeXjO8_hTf9xNFPnoiSwVRJnw_U"
                  alt="Gagan Jain"
                  className="object-cover w-full h-full"
                  onError={(e) => {
                    // Fallback to initials UI
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const initials = document.createElement('span');
                      initials.className = 'text-white text-2xl font-bold tracking-wider';
                      initials.innerText = 'GJ';
                      parent.appendChild(initials);
                    }
                  }}
                />
              </div>
              {/* Pulsing indicator dot overlapping avatar bottom-right */}
              <span className="absolute bottom-0 right-0 flex h-4 w-4 rounded-full border-2 border-[#080810] bg-green-400">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              </span>
            </div>

            {/* Profile Info */}
            <h1 className="text-2xl font-bold text-white tracking-wide">Gagan Jain</h1>
            
            <p className="text-xs md:text-sm text-purple-300 font-mono mt-1.5 leading-relaxed">
              Full-Stack Developer · MERN · Next.js · TypeScript
            </p>
            
            <p className="text-xs text-white/50 mt-2 max-w-[280px] leading-relaxed">
              Building scalable web apps & GenAI-powered products
            </p>

            {/* Status Badge */}
            <div className="mt-5">
              <StatusBadge />
            </div>

          </div>
        </div>

        {/* Links Section */}
        <div className="flex flex-col gap-3.5 w-full">
          {links.map((link) => (
            <LinkCard
              key={link.id}
              id={link.id}
              label={link.label}
              subtitle={link.subtitle}
              url={link.url}
              Icon={link.icon}
              color={link.color}
              accent={link.accent}
              isCopied={copiedId === link.id}
              onCopy={() => handleCopy(link.id, link.url)}
            />
          ))}
        </div>

      </main>

      {/* Global Copy Toast */}
      <Toast isVisible={showToast} message="Link copied to clipboard!" />

      {/* Footer Section */}
      <footer className="w-full max-w-md mx-auto text-center mt-12 pb-2 z-10">
        <p className="text-white/20 text-xs font-medium tracking-wide">
          © 2026 Gagan Jain
        </p>
        {/* <div className="flex justify-center gap-6 mt-3 text-[11px] font-medium text-white/30">
          <a href="#" className="hover:text-purple-400 transition-colors duration-200">Privacy</a>
          <a href="#" className="hover:text-purple-400 transition-colors duration-200">Terms</a>
          <a href="#" className="hover:text-purple-400 transition-colors duration-200">Contact</a>
        </div> */}
      </footer>

    </div>
  );
}
