import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  isLoading?: boolean;
}

function formatCategoryOption(category: string): string {
  if (!category) return 'All Categories';
  return category
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  isLoading = false,
}: CategoryFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (isLoading) {
    return (
      <div className="h-9 w-44 animate-pulse rounded-md bg-slate-200/80" />
    );
  }

  const handleSelect = (category: string) => {
    onSelectCategory(category);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative w-full sm:w-44 shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex h-9 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition hover:border-slate-300 focus:border-[#157366] focus:outline-none cursor-pointer"
      >
        <span className="truncate">{formatCategoryOption(selectedCategory)}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute right-0 z-30 mt-1.5 max-h-64 w-full min-w-44 overflow-y-auto rounded-md border border-slate-200 bg-white py-1 shadow-md"
        >
          <button
            type="button"
            role="option"
            aria-selected={selectedCategory === ''}
            onClick={() => handleSelect('')}
            className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs transition cursor-pointer ${
              selectedCategory === ''
                ? 'bg-[#157366]/10 font-semibold text-[#157366]'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>All Categories</span>
            {selectedCategory === '' && (
              <Check className="h-3.5 w-3.5 text-[#157366]" />
            )}
          </button>

          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => handleSelect(category)}
                className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs transition cursor-pointer ${
                  isActive
                    ? 'bg-[#157366]/10 font-semibold text-[#157366]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="truncate">{formatCategoryOption(category)}</span>
                {isActive && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#157366]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}