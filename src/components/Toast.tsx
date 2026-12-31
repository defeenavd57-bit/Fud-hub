import {Check, X} from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({message, onDismiss}: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-md border border-white/10 bg-[#1C1917] px-4 py-2.5 text-[13px] text-[#FBF9F5] shadow-xl max-w-[92vw]"
    >
      <Check className="w-4 h-4 text-[#FDBA74] shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap truncate">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="p-0.5 text-[#A8A29E] hover:text-[#FBF9F5] transition-colors shrink-0 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
