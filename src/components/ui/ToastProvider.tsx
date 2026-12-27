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
          className={`inline-flex items-center gap-2.5 rounded-full border border-[rgba(138,212,188,0.34)] bg-[#101312]/96 px-4 py-2.5 text-[13px] font-medium text-[#eef0ec] backdrop-blur-md shadow-[0_14px_38px_-14px_rgba(0,0,0,0.62)] transition-[opacity,transform] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible && message
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}
        >
          <span
            aria-hidden="true"
            className="flex h-4 w-4 items-center justify-center rounded-full bg-[rgba(138,212,188,0.18)] text-[#8ad4bc]"
          >
            <Check className="h-3 w-3" strokeWidth={2.5} />
          </span>
          <span className="whitespace-nowrap">{message ?? ""}</span>
        </div>
      </div>
    </ToastContext.Provider>
  );
}
