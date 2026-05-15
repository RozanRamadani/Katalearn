import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  dark?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Cari kursus atau artikel...',
  value,
  onChange,
  onFocus,
  dark = false,
}) => {
  return (
    <div className={`relative flex items-center rounded-xl ${dark ? 'bg-white/15' : 'bg-surface-input'}`}>
      <Search
        size={18}
        className={`absolute left-4 ${dark ? 'text-white/60' : 'text-text-muted'}`}
      />
      <input
        id="search-bar"
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={onFocus}
        className={`w-full py-3 pl-11 pr-4 rounded-xl text-sm outline-none ${
          dark
            ? 'bg-transparent text-white placeholder-white/50'
            : 'bg-transparent text-text-primary placeholder-text-muted'
        }`}
      />
    </div>
  );
};

export default SearchBar;
