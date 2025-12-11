import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { WARMUP_LINKS } from '../constants';

const WarmupSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-4 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-gray-50 active:bg-gray-100 transition-colors"
      >
        <span className="font-semibold text-gray-700 flex items-center gap-2">
          🏃 運動前伸展 / 熱身
        </span>
        {isOpen ? <ChevronUp size={20} className="text-gray-500" /> : <ChevronDown size={20} className="text-gray-500" />}
      </button>
      
      {isOpen && (
        <div className="p-4 space-y-3 bg-white">
          <p className="text-xs text-gray-500 mb-2">點擊連結開啟教學影片</p>
          <div className="grid grid-cols-1 gap-2">
            {WARMUP_LINKS.map((link, idx) => (
              <a 
                key={idx}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-sm font-medium text-gray-700"
              >
                {link.name}
                <ExternalLink size={16} className="text-gray-400" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WarmupSection;