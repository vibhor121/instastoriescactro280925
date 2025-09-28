'use client';

import { useState, useEffect } from 'react';
import { isMobileDevice } from '@/utils/deviceDetection';

interface MobileOnlyWrapperProps {
  children: React.ReactNode;
}

export default function MobileOnlyWrapper({ children }: MobileOnlyWrapperProps) {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(isMobileDevice());
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Show loading while checking device type (prevents hydration mismatch)
  if (isMobile === null) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Show desktop message if not mobile
  if (!isMobile) {
    const debugInfo = typeof window !== 'undefined' ? {
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      clientWidth: document.documentElement.clientWidth,
      clientHeight: document.documentElement.clientHeight,
      isMobileWidth: window.innerWidth <= 480,
      isSmallTablet: window.innerWidth <= 768 && window.innerHeight <= 1024,
      userAgent: navigator.userAgent.substring(0, 50) + '...'
    } : {};

    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="mb-8">
            <svg className="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z" />
            </svg>
            <h1 className="text-2xl font-bold text-white mb-2">Mobile Only</h1>
            <p className="text-gray-400 mb-6">
              This Instagram Stories experience is designed exclusively for mobile devices.
            </p>
            
            {/* Debug Info */}
            <div className="bg-gray-900 rounded-lg p-3 mb-6 text-xs text-left">
              <h4 className="text-white font-semibold mb-2">Debug Info:</h4>
              <div className="text-gray-300 space-y-1">
                <div>Inner Width: {debugInfo.innerWidth}px</div>
                <div>Inner Height: {debugInfo.innerHeight}px</div>
                <div>Client Width: {debugInfo.clientWidth}px</div>
                <div>Client Height: {debugInfo.clientHeight}px</div>
                <div>Is Mobile Width (≤480px): {debugInfo.isMobileWidth ? 'YES' : 'NO'}</div>
                <div>Is Small Tablet: {debugInfo.isSmallTablet ? 'YES' : 'NO'}</div>
                <div>User Agent: {debugInfo.userAgent}</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4 text-left">
            <div className="bg-gray-900 rounded-lg p-4">
              <h3 className="text-white font-semibold mb-2">📱 How to access:</h3>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Open on your phone or tablet</li>
                <li>• Use Chrome DevTools mobile view</li>
                <li>• Resize browser to mobile width (&lt; 768px)</li>
              </ul>
            </div>
            
            <div className="bg-gray-900 rounded-lg p-4">
              <h3 className="text-white font-semibold mb-2">✨ Features:</h3>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Touch-optimized navigation</li>
                <li>• Swipe gestures</li>
                <li>• Mobile-first design</li>
                <li>• Optimized for small screens</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8">
            <button 
              onClick={() => window.location.reload()} 
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render mobile app
  return <>{children}</>;
}
