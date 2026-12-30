"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check } from "lucide-react";

interface ToastContextValue {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<number>(0);

  const showToast = useCallback((nextMessage: string) => {
    window.clearTimeout(timerRef.current);
    setMessage(nextMessage);
    setVisible(true);
    timerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 px-4"
      >
        <div
          className={`inline-flex items-center gap-2.5 rounded-[10px] bg-[#121418] border border-transparent shadow-[0_0_0_1px_oklch(1_0_0/0.14),0_18px_40px_-14px_rgba(0,0,0,0.8)] px-4 py-2.5 text-[13px] font-medium text-[#f5f5f3] transition-[opacity,transform] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible && message
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}
        >
          <Check className="h-4 w-4 text-[#c8cdd4]" strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
          <span className="whitespace-nowrap">{message ?? ""}</span>
        </div>
      </div>
    </ToastContext.Provider>
  );
}
