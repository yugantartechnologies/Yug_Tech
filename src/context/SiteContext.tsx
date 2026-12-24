import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { BootstrapData } from '../types';
import { apiFetch, trackConversion } from '../lib/api';

interface SiteContextValue {
  data: BootstrapData | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue>({
  data: null,
  loading: true,
  error: null,
  refresh: async () => {},
});

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<BootstrapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const res = await apiFetch<BootstrapData>('/api/public/bootstrap');
      setData(res);

      // Inject configured GA4 / GTM / GSC tags once (avoid duplicates)
      const analytics = res.settings?.analytics;
      if (analytics?.ga4MeasurementId && !document.getElementById('yt-ga4-script')) {
        const s = document.createElement('script');
        s.id = 'yt-ga4-script';
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analytics.ga4MeasurementId)}`;
        document.head.appendChild(s);

        const init = document.createElement('script');
        init.id = 'yt-ga4-init';
        init.textContent = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${analytics.ga4MeasurementId}');`;
        document.head.appendChild(init);
      }
      if (analytics?.gtmContainerId && !document.getElementById('yt-gtm-script')) {
        const s = document.createElement('script');
        s.id = 'yt-gtm-script';
        s.textContent = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${analytics.gtmContainerId}');`;
        document.head.appendChild(s);
      }
      if (analytics?.gscVerificationMeta && !document.querySelector('meta[name="google-site-verification"]')) {
        const m = document.createElement('meta');
        m.name = 'google-site-verification';
        m.content = analytics.gscVerificationMeta;
        document.head.appendChild(m);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load website data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Global genuine conversion click tracking for tel: and WhatsApp links only
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a');
      if (!target) return;
      const href = target.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        trackConversion('phone_click', {
          phone_number: href.replace('tel:', ''),
          page_path: window.location.pathname,
        });
      } else if (href.includes('wa.me/')) {
        trackConversion('whatsapp_click', {
          page_path: window.location.pathname,
        });
      }
    };
    document.addEventListener('click', onClick, { passive: true });
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <SiteContext.Provider value={{ data, loading, error, refresh }}>
      {children}
    </SiteContext.Provider>
  );
};

export function useSite() {
  return useContext(SiteContext);
}
