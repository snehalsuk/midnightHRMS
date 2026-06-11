import React, { useEffect, useState } from 'react';

const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 animate-fade-in-up">
      <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 max-w-xs">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
          <i className="fas fa-download text-white"></i>
        </div>
        <div className="flex-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Install App</p>
          <p className="text-sm font-bold">Add to Home Screen</p>
        </div>
        <button 
          onClick={handleInstall}
          className="bg-white text-slate-900 px-3 py-1.5 rounded-lg text-xs font-black hover:bg-slate-100 transition-colors"
        >
          INSTALL
        </button>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-white"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;
