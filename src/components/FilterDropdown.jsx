import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FilterDropdown({ label, options, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full md:w-48" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-3 bg-white border border-pookie-pink/20 rounded-full text-sm font-bold text-gray-700 shadow-sm hover:border-pookie-pink transition-all active:scale-95"
      >
        <span className="truncate">{value === "All" || value === "default" ? label : value}</span>
        <ChevronDown size={16} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-pookie-pink/10 rounded-4xl shadow-xl z-60 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="max-h-100 overflow-y-auto p-2">
            {options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-2xl text-sm transition-colors ${
                  value === opt.value 
                  ? 'bg-pookie-pink text-white' 
                  : 'text-gray-600 hover:bg-pookie-pink/5 hover:text-pookie-pink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}