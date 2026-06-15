import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  isVisible: boolean;
  message?: string;
}

export default function Toast({ isVisible, message = 'Link copied to clipboard' }: ToastProps) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 pointer-events-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm px-4.5 py-2.5 rounded-full shadow-xl shadow-black/40">
        <Check size={16} className="text-purple-400" />
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
}
