import {useEffect, useRef, useState} from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {Heart, Menu, Search, ShoppingBag, X} from 'lucide-react';
import type {FulfillmentMode} from '../types/store';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  fulfillmentMode: FulfillmentMode;
  onFulfillmentChange: (mode: FulfillmentMode) => void;
  bagCount: number;
  favoriteCount: number;
  onOpenBag: () => void;
  onShowSpecials: () => void;
}

const SECTION_LINKS = [
  {label: 'Menu', sectionId: 'menu', specialsOnly: false},
  {label: "Chef's Specials", sectionId: 'menu', specialsOnly: true},
  {label: 'Reserve Table', sectionId: 'reserve', specialsOnly: false},
  {label: 'Our Story', sectionId: 'story', specialsOnly: false},
];

export function Header({
  searchQuery,
  onSearchChange,
  fulfillmentMode,
  onFulfillmentChange,
  bagCount,
  favoriteCount,
  onOpenBag,
  onShowSpecials,
}: HeaderProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const mobileSearchRef = useRef<HTMLInputElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (event.key === '/' && !isTyping) {
        event.preventDefault();
        if (window.innerWidth >= 1280) {
          searchRef.current?.focus();
        } else {
          setMobileSearchOpen(true);
          requestAnimationFrame(() => mobileSearchRef.current?.focus());
        }
      } else if (event.key === 'Escape') {
        if (document.activeElement === searchRef.current) {
          onSearchChange('');
          searchRef.current?.blur();
        }
        setMobileSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onSearchChange]);

  const navigateToSection = (sectionId: string, specialsOnly = false) => {
    setMobileMenuOpen(false);
    if (specialsOnly) {
      onShowSpecials();
    }
    const scroll = () => {
      document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth'});
    };
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(scroll, 60);
    } else {
      scroll();
    }
  };

  const handleSearch = (value: string) => {
    onSearchChange(value);
    if (value.trim() && location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E7E5E4]/90 bg-[#FBF9F5]/88 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <BrandMark />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#57534E]"
        >
          {SECTION_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => navigateToSection(link.sectionId, link.specialsOnly)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1C1917] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#3F6212] after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="relative hidden xl:flex items-center">
            <Search
              className="pointer-events-none absolute left-3 w-3.5 h-3.5 text-[#6B6560]"
              aria-hidden="true"
            />
            <input
              ref={searchRef}
              type="search"
              value={searchQuery}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search dishes or ingredients"
              aria-label="Search dishes or ingredients"
              className="h-9 w-[205px] rounded-md border border-[#E7E5E4] bg-white/85 pl-8 pr-8 text-[12.5px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3F6212] focus:bg-white focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 p-0.5 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-2 rounded border border-[#E7E5E4] bg-[#FBF9F5] px-1.5 py-0.5 font-sans text-[10px] font-medium text-[#78716C] leading-none"
              >
                /
              </kbd>
            )}
          </div>

          <div
            role="group"
            aria-label="Order fulfillment mode"
            className="hidden sm:inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#F4EFE6] p-0.5 text-[12px] font-medium"
          >
            {(['delivery', 'pickup'] as const).map((mode) => {
              const active = fulfillmentMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFulfillmentChange(mode)}
                  className={`h-8 rounded-[5px] px-2.5 capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3F6212] text-[#FBF9F5]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              requestAnimationFrame(() => mobileSearchRef.current?.focus());
            }}
            aria-label="Search menu"
            className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-md text-[#1C1917] hover:bg-[#1C1917]/5 transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.75]" />
          </button>

          <Link
            to="/favorites"
            aria-label={`Saved dishes (${favoriteCount})`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-[#1C1917] hover:bg-[#1C1917]/5 transition-colors"
          >
            <Heart
              className={`w-[18px] h-[18px] stroke-[1.75] ${
                location.pathname === '/favorites' ? 'fill-[#C2410C] text-[#C2410C]' : ''
              }`}
            />
            {favoriteCount > 0 && (
              <span className="tabular-nums absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C2410C] px-1 text-[10px] font-semibold text-white leading-none">
                {favoriteCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open order bag (${bagCount} items)`}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-[#1C1917]/20 bg-white px-3 text-[13px] font-medium text-[#1C1917] hover:border-[#3F6212] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.75] text-[#3F6212]" aria-hidden="true" />
            <span className="hidden sm:inline">Order Bag</span>
            <span className="tabular-nums inline-flex h-5 min-w-[20px] items-center justify-center rounded bg-[#C2410C] px-1.5 text-[11px] font-semibold text-white leading-none">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-md text-[#1C1917] hover:bg-[#1C1917]/5 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="border-t border-[#E7E5E4] bg-[#FBF9F5] px-5 py-3 xl:hidden">
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute left-3 w-4 h-4 text-[#78716C]"
              aria-hidden="true"
            />
            <input
              ref={mobileSearchRef}
              type="search"
              value={searchQuery}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search saffron, lamb, burrata, vegan..."
              aria-label="Search dishes or ingredients"
              className="h-10 w-full rounded-md border border-[#E7E5E4] bg-white pl-9 pr-9 text-[14px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3F6212] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 p-1 text-[#78716C] hover:text-[#1C1917]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="border-t border-[#E7E5E4] bg-[#FBF9F5] px-5 py-4 lg:hidden space-y-4">
          <div
            role="group"
            aria-label="Order fulfillment mode"
            className="grid grid-cols-2 rounded-md border border-[#E7E5E4] bg-[#F4EFE6] p-1 text-[13px] font-medium sm:hidden"
          >
            {(['delivery', 'pickup'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onFulfillmentChange(mode)}
                className={`h-9 rounded-[5px] capitalize transition-colors ${
                  fulfillmentMode === mode
                    ? 'bg-[#3F6212] text-[#FBF9F5]'
                    : 'text-[#57534E]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <nav className="flex flex-col">
            {SECTION_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => navigateToSection(link.sectionId, link.specialsOnly)}
                className="flex h-11 items-center border-b border-[#E7E5E4]/70 text-left text-[15px] font-medium text-[#1C1917] last:border-b-0"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
