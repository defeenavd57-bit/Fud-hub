import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function DishImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#F4EFE6] text-[#6B6560] p-6 text-center ${className}`}
      >
        <UtensilsCrossed className="w-7 h-7 stroke-[1.25]" />
        <span className="text-xs leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
