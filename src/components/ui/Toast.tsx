import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const triggerToast = (message: string) => {
  const event = new CustomEvent('show-toast', { detail: message });
  window.dispatchEvent(event);
};

export const ToastContainer = () => {
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent;
      const newToast = { id: Date.now(), message: customEvent.detail };
      setToasts((prev) => [...prev, newToast]);
      
      setTimeout(() => {
        setToasts((prev) => prev.filter(t => t.id !== newToast.id));
      }, 3000);
    };

    window.addEventListener('show-toast', handleToast);
    return () => window.removeEventListener('show-toast', handleToast);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="bg-prime text-white px-6 py-3 rounded-md shadow-[0_5px_20px_rgba(0,180,204,0.4)] font-inter font-medium flex items-center gap-3"
          >
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
