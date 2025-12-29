
import React from 'react';
import { LANGUAGES } from '../constants';
import { Language } from '../types';

interface Props {
  currentLang: Language;
  onSelect: (lang: Language) => void;
}

export const LanguageSelector: React.FC<Props> = ({ currentLang, onSelect }) => {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Language</span>
      <select
        value={currentLang}
        onChange={(e) => onSelect(e.target.value as Language)}
        className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};
