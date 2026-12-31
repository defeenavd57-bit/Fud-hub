import {type FormEvent, useState} from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {ArrowRight, Check, Globe, Instagram, Mail, Share2} from 'lucide-react';
import {RESTAURANT_CONFIG} from '../config/brand';
import {BrandMark} from './BrandMark';

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  const scrollTo = (sectionId: string) => {
    const run = () => document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth'});
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(run, 60);
    } else {
      run();
    }
  };

  return (
    <footer className="bg-[#1C1917] text-[#FBF9F5]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <BrandMark invert />
            <p className="max-w-[36ch] text-[14px] leading-[1.65] text-[#A8A29E]">
              {RESTAURANT_CONFIG.tagline}
            </p>
            <div className="pt-2 space-y-1 text-[13.5px] text-[#E7E5E4]">
              <p>{RESTAURANT_CONFIG.address.street}</p>
              <p>{RESTAURANT_CONFIG.address.cityLine}</p>
              <p className="tabular-nums pt-1">{RESTAURANT_CONFIG.phone}</p>
              <a
                href={`mailto:${RESTAURANT_CONFIG.email}`}
                className="block text-[#FDBA74] hover:underline"
              >
                {RESTAURANT_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A8A29E]">
              Opening Hours
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {RESTAURANT_CONFIG.hours.map((row) => (
                <li key={row.days} className="flex justify-between gap-4 border-b border-white/10 pb-2 last:border-b-0">
                  <span className="text-[#E7E5E4]">{row.days}</span>
                  <span className="tabular-nums text-[#A8A29E]">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A8A29E]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#E7E5E4]">
              <li>
                <button type="button" onClick={() => scrollTo('menu')} className="hover:text-white cursor-pointer">
                  Full Menu
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('reserve')} className="hover:text-white cursor-pointer">
                  Reserve Table
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('story')} className="hover:text-white cursor-pointer">
                  Our Story
                </button>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-white">
                  Saved Favorites
                </Link>
              </li>
              <li className="text-[12.5px] text-[#A8A29E] pt-1">
                Promo: FEAST15
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A8A29E]">
              Chef&apos;s Tasting Notes
            </h3>
            <p className="text-[13.5px] leading-[1.6] text-[#A8A29E]">
              Seasonal menu letters and invitations to monthly olive-harvest tasting
              dinners.
            </p>
            {subscribed ? (
              <div
                role="status"
                className="flex items-center gap-2 rounded-md border border-[#A3E635]/30 bg-[#3F6212]/40 px-3.5 py-2.5 text-[13px] text-[#ECFCCB]"
              >
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>You&apos;re on the tasting guest list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2" noValidate>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) {
                        setError(null);
                      }
                    }}
                    placeholder="you@domain.com"
                    aria-label="Email for chef's tasting invites"
                    className="h-10 flex-1 min-w-0 rounded-md border border-white/15 bg-white/5 px-3 text-[13.5px] text-[#FBF9F5] placeholder:text-[#78716C] focus:border-[#FDBA74] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex h-10 items-center justify-center rounded-md bg-[#C2410C] px-3.5 text-[13px] font-medium text-white hover:bg-[#9A3412] transition-colors shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {error && <p className="text-[12px] text-[#FDBA74]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-7 text-[13px] text-[#A8A29E]">
          <p>
            © {RESTAURANT_CONFIG.copyrightYear} {RESTAURANT_CONFIG.legalName} All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={RESTAURANT_CONFIG.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={RESTAURANT_CONFIG.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Website"
              className="hover:text-white transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              href={RESTAURANT_CONFIG.social.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="Share"
              className="hover:text-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${RESTAURANT_CONFIG.email}`}
              aria-label="Email"
              className="hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
