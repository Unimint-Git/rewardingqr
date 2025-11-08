'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

// Define the types for the Telegram Web App object
interface WebAppUser {
  id: number;
  is_bot?: boolean;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  photo_url?: string;
}

interface WebApp {
  initData: string;
  initDataUnsafe: {
    query_id?: string;
    user?: WebAppUser;
    // other fields...
  };
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  themeParams: {
    bg_color?: string;
    text_color?: string;
    hint_color?: string;
    link_color?: string;
    button_color?: string;
    button_text_color?: string;
    secondary_bg_color?: string;
    header_bg_color?: string;
    // other theme params...
  };
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  headerColor: string;
  backgroundColor: string;
  isClosingConfirmationEnabled: boolean;

  // Methods
  onEvent: (
    eventType: 'themeChanged' | 'viewportChanged',
    eventHandler: () => void
  ) => void;
  offEvent: (
    eventType: 'themeChanged' | 'viewportChanged',
    eventHandler: () => void
  ) => void;
  sendData: (data: any) => void;
  ready: () => void;
  expand: () => void;
  close: () => void;
  setHeaderColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  enableClosingConfirmation: () => void;
  disableClosingConfirmation: () => void;
  HapticFeedback: {
    impactOccurred: (
      style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'
    ) => void;
    notificationOccurred: (type: 'error' | 'success' | 'warning') => void;
    selectionChanged: () => void;
  };
}

interface TelegramContextType {
  webApp?: WebApp;
  user?: WebAppUser;
  isTelegram: boolean;
  hapticFeedback: (
    style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'
  ) => void;
}

// Extend the Window interface
declare global {
  interface Window {
    Telegram: {
      WebApp: WebApp;
    };
  }
}

const TelegramContext = createContext<TelegramContextType>({
  isTelegram: false,
  hapticFeedback: () => {},
});

export const useTelegram = () => useContext(TelegramContext);

export const TelegramProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [webApp, setWebApp] = useState<WebApp | undefined>(undefined);
  const [isTelegram, setIsTelegram] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Telegram && window.Telegram.WebApp) {
      const app = window.Telegram.WebApp;
      app.ready();
      app.enableClosingConfirmation();
      setWebApp(app);
      setIsTelegram(true);

      const applyTheme = () => {
        document.documentElement.style.setProperty(
          '--background',
          app.themeParams.bg_color || 'hsl(0 0% 100%)'
        );
        document.documentElement.style.setProperty(
          '--foreground',
          app.themeParams.text_color || 'hsl(0 0% 10%)'
        );
         if (app.themeParams.secondary_bg_color) {
          app.setBackgroundColor(app.themeParams.secondary_bg_color);
        }
        if (app.themeParams.bg_color) {
            app.setHeaderColor(app.themeParams.bg_color)
        }
      };

      applyTheme();
      app.onEvent('themeChanged', applyTheme);

      return () => {
        app.offEvent('themeChanged', applyTheme);
      };
    }
  }, []);

  const hapticFeedback = (
    style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'
  ) => {
    if (webApp && webApp.HapticFeedback) {
      webApp.HapticFeedback.impactOccurred(style);
    }
  };

  const value = useMemo(
    () => ({
      webApp,
      user: webApp?.initDataUnsafe.user,
      isTelegram,
      hapticFeedback,
    }),
    [webApp, isTelegram]
  );

  return (
    <TelegramContext.Provider value={value}>
      {children}
    </TelegramContext.Provider>
  );
};
