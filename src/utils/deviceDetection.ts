export const isMobileDevice = (): boolean => {
  if (typeof window === 'undefined') return true; // SSR fallback
  
  // Check for force mobile mode via URL parameter (for development)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('mobile') === 'true') return true;
  
  // Get viewport dimensions
  const viewportWidth = Math.min(window.innerWidth, document.documentElement.clientWidth);
  const viewportHeight = Math.min(window.innerHeight, document.documentElement.clientHeight);
  
  // Strict mobile-only detection
  // Only allow devices that are clearly mobile-sized
  const isMobileWidth = viewportWidth <= 480; // Strict mobile width (iPhone, small Android)
  const isSmallTablet = viewportWidth <= 768 && viewportHeight <= 1024; // Small tablets in portrait
  
  // Check for actual mobile user agents
  const userAgent = navigator.userAgent || navigator.vendor;
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i;
  const isMobileUserAgent = mobileRegex.test(userAgent);
  
  // Only allow mobile if:
  // 1. Very small screen (480px or less) OR
  // 2. Mobile user agent AND reasonable mobile/tablet size
  return isMobileWidth || (isMobileUserAgent && isSmallTablet);
};

export const getDeviceType = (): 'mobile' | 'tablet' | 'desktop' => {
  if (typeof window === 'undefined') return 'mobile';
  
  const width = window.innerWidth;
  const userAgent = navigator.userAgent || navigator.vendor;
  
  // Mobile devices
  if (width <= 768 || /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(userAgent)) {
    return 'mobile';
  }
  
  // Tablets
  if (width <= 1024 || /iPad/i.test(userAgent)) {
    return 'tablet';
  }
  
  return 'desktop';
};
