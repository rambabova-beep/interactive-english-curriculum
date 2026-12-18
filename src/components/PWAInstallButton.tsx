import React, { useState } from 'react';
import { Download, Smartphone, Monitor, Share2, PlusSquare, Check, X, Copy, ExternalLink, Sparkles } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'ios' | 'android' | 'desktop'>('android');

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleInstallClick = async () => {
    if (isInstallable) {
      const installed = await install();
      if (!installed) {
        // If dismissed or fallback needed, open the guide
        setShowGuide(true);
      }
    } else {
      // If native prompt not directly available yet (e.g. iOS or already installed or browser menu needed)
      if (isIOS) {
        setActiveTab('ios');
      }
      setShowGuide(true);
    }
  };

  return (
    <>
      {/* Quick Launch Install Button in Header */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={handleInstallClick}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black text-xs sm:text-sm px-3.5 py-1.5 rounded-full border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all cursor-pointer"
          title="Install app icon on phone or computer home screen"
        >
          <Download className="w-4 h-4 text-slate-950 shrink-0" />
          <span>{isInstalled ? 'App Installed ✓' : 'Get App Icon'}</span>
        </button>

        <button
          onClick={() => setShowGuide(true)}
          className="p-1.5 rounded-full bg-white hover:bg-slate-100 text-slate-700 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 transition-all cursor-pointer"
          title="How to install on Phone or Desktop"
          aria-label="App Installation Guide"
        >
          <Smartphone className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Installation & Access Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-[28px] border-3 border-slate-900 shadow-[0_12px_0_0_#0f172a] p-6 sm:p-7 overflow-hidden my-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <img
                  src="/icon.svg"
                  alt="App Icon"
                  className="w-12 h-12 rounded-2xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a]"
                />
                <div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-indigo-700 tracking-wider">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>Home Screen & Desktop App</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 font-display">
                    Access & Install App Icon
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-slate-600 font-medium mb-4 leading-relaxed">
              You can install this interactive curriculum as a standalone app with its own clickable icon on your <strong>iPhone</strong>, <strong>Android phone</strong>, or <strong>Computer</strong>—no app store download required!
            </p>

            {/* Direct 1-Click Action if available */}
            {isInstallable && !isInstalled && (
              <div className="mb-5 p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-black text-amber-950">Quick 1-Click Install Ready</p>
                  <p className="text-xs text-amber-800 font-medium">Click to immediately add the app to your screen.</p>
                </div>
                <button
                  onClick={async () => {
                    await install();
                    setShowGuide(false);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Download className="w-4 h-4" />
                  Install Now
                </button>
              </div>
            )}

            {/* Platform Selector Tabs */}
            <div className="flex rounded-xl bg-slate-100 p-1 mb-5 border-2 border-slate-900/20">
              <button
                onClick={() => setActiveTab('android')}
                className={`flex-1 py-2 text-xs font-black rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === 'android'
                    ? 'bg-white text-slate-950 shadow-sm border border-slate-900/10'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Android
              </button>
              <button
                onClick={() => setActiveTab('ios')}
                className={`flex-1 py-2 text-xs font-black rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === 'ios'
                    ? 'bg-white text-slate-950 shadow-sm border border-slate-900/10'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                iPhone / iPad
              </button>
              <button
                onClick={() => setActiveTab('desktop')}
                className={`flex-1 py-2 text-xs font-black rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === 'desktop'
                    ? 'bg-white text-slate-950 shadow-sm border border-slate-900/10'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                PC / Mac
              </button>
            </div>

            {/* Device-Specific Step-by-Step Instructions */}
            <div className="space-y-3 mb-6 bg-slate-50 border-2 border-slate-200 p-4 rounded-2xl">
              {activeTab === 'android' && (
                <>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">1</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Open this website in <strong>Google Chrome</strong> or Samsung Internet.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">2</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Tap the <strong>three dots (⋮)</strong> menu at the top-right of your browser.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">3</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Tap <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">4</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Confirm by tapping <strong>Install</strong>. The English B1+ icon will appear directly on your phone's screen!
                    </p>
                  </div>
                </>
              )}

              {activeTab === 'ios' && (
                <>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">1</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Open this link in <strong>Safari</strong> on your iPhone or iPad.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">2</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium flex items-center gap-1.5 flex-wrap">
                      Tap the <Share2 className="w-4 h-4 text-blue-600 inline" /> <strong>Share</strong> button at the bottom of the Safari screen.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">3</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium flex items-center gap-1.5 flex-wrap">
                      Scroll down and tap <PlusSquare className="w-4 h-4 text-blue-600 inline" /> <strong>"Add to Home Screen"</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">4</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Tap <strong>Add</strong> in the top right corner. The icon will sit directly on your home screen like any native app.
                    </p>
                  </div>
                </>
              )}

              {activeTab === 'desktop' && (
                <>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">1</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      In <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong>, look at the right end of the address bar.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">2</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Click the <Download className="w-4 h-4 text-blue-600 inline" /> <strong>Install App</strong> icon in the address bar.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">3</span>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Click <strong>Install</strong>. The curriculum launches in its own dedicated window and puts an icon on your desktop and taskbar.
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Direct Web Address / Share Link */}
            <div className="pt-4 border-t border-slate-200">
              <label className="block text-[11px] font-black uppercase text-slate-500 tracking-wider mb-2">
                Shareable Web Link
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={currentUrl}
                  className="flex-1 bg-slate-100 border-2 border-slate-300 rounded-xl px-3 py-2 text-xs font-mono text-slate-700 select-all focus:outline-none"
                />
                <button
                  onClick={handleCopyLink}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-5 text-center">
              <button
                onClick={() => setShowGuide(false)}
                className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
