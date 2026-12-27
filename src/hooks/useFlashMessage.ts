import { useCallback, useEffect, useRef, useState } from "react";

export type FlashMessage = { text: string; isSuccess: boolean };

export const useFlashMessage = () => {
  const [message, setMessage] = useState<FlashMessage | null>(null);
  const timeout = useRef<number | undefined>(undefined);

  const show = useCallback((text: string, isSuccess: boolean) => {
    window.clearTimeout(timeout.current);
    setMessage({ text, isSuccess });
    timeout.current = window.setTimeout(
      () => setMessage(null),
      isSuccess ? 3000 : 4000,
    );
  }, []);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  return {
    message,
    showSuccess: (text: string) => show(text, true),
    showError: (text: string) => show(text, false),
  };
};
