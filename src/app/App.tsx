import { useState, useEffect } from 'react';
import { MapPanel } from './components/MapPanel';
import { ChatPanel } from './components/ChatPanel';
import { NewsPanel } from './components/NewsPanel';
import { CopilotTimeline } from './components/CopilotTimeline';
import { LoadingScreen } from './components/LoadingScreen';
import { UPSitesShowcase } from './components/UPSitesShowcase';
import { motion } from 'motion/react';
import { 
  Sunrise, 
  Moon, 
  Map as MapIcon, 
  MessageSquare, 
  Columns2, 
  Newspaper,
  PhoneCall,
  ShieldCheck,
  Route,
  PanelLeftClose,
  PanelLeftOpen,
  Maximize2,
  Minimize2,
  Fullscreen,
  Shrink,
  ShieldAlert,
  AlertTriangle,
  Mic,
  MicOff,
  Mail,
  MessageCircle,
  Volume2,
  VolumeX,
  Scale,
  Home,
  User as UserIcon,
  LogIn,
  Globe,
  Landmark,
  Compass
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import darshanLogo from '../images/WhatsApp_Image_2025-11-27_at_2.16.38_PM-removebg-preview.png';
import { 
  type TripItinerary, 
  insertPlaceIntoItinerary, 
  createItineraryFromSinglePlace,
  getPresetItineraries 
} from './services/copilotService';
import { type UPPlace } from './services/uttarPradeshService';
import { Capacitor } from '@capacitor/core';
import { AndroidAppShell } from './components/android/AndroidAppShell';
import { WomenSafetyPanel } from './components/WomenSafetyPanel';
import { TravelComparisonPanel } from './components/TravelComparisonPanel';
import { LandingPage } from './components/LandingPage';
import { AppHomeFeed } from './components/AppHomeFeed';
import { AuthModal } from './components/AuthModal';
import { firebaseAuthService, type UserProfile } from './services/firebaseAuthService';
import { 
  getSavedGuardianSettings, 
  startVoiceSosListening, 
  stopVoiceSosListening, 
  isVoiceSosListening, 
  subscribeSosAlert, 
  subscribeListeningState,
  openEmailSos,
  openGmailSos,
  openWhatsAppSos,
  DEFAULT_GUARDIAN_EMAIL,
  type SosAlertPayload 
} from './services/voiceSosService';
import {
  playEmergencySiren,
  stopEmergencySiren,
  subscribeEmergencySiren,
  isEmergencySirenPlaying
} from './services/safetyService';

export default function App() {
  const [theme, setTheme] = useState<'morning' | 'evening'>('morning');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [layoutMode, setLayoutMode] = useState<'home' | 'split' | 'fullchat' | 'fullmap' | 'news' | 'upsites' | 'safety' | 'compare'>('home');
  const [isLoading, setIsLoading] = useState(true);

  // Landing Page & Firebase Auth State (Website showcase first on wide screens; native mobile app screen on phones)
  const [showLandingPage, setShowLandingPage] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('landing') === 'true') return true;
      if (params.get('landing') === 'false' || params.get('app') === 'true' || params.get('mode') || params.get('safety_code') || params.get('tab')) {
        return false;
      }
      return typeof window !== 'undefined' && window.innerWidth >= 1024;
    } catch {
      return false;
    }
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => firebaseAuthService.getCurrentUser());

  useEffect(() => {
    const unsub = firebaseAuthService.subscribe((user) => {
      setCurrentUser(user);
    });
    return unsub;
  }, []);

  // Synchronized state between Map, Chat & Copilot
  const [selectedMapCoordinates, setSelectedMapCoordinates] = useState<[number, number] | null>(null);
  const [activeRouteWaypoints, setActiveRouteWaypoints] = useState<[number, number][] | null>(null);
  const [externalChatPrompt, setExternalChatPrompt] = useState<string | null>(null);
  const [activeItinerary, setActiveItinerary] = useState<TripItinerary | null>(null);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'chat' | 'map' | 'copilot' | 'news' | 'safety'>('chat');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isWindowFullScreen, setIsWindowFullScreen] = useState(false);

  // Women Safety Page Code State
  const [safetyInitialCode, setSafetyInitialCode] = useState('');
  const [safetyInitialTab, setSafetyInitialTab] = useState<'share' | 'access'>('share');

  // Voice SOS Alert State
  const [isVoiceSosActive, setIsVoiceSosActive] = useState<boolean>(false);
  const [isSirenActive, setIsSirenActive] = useState<boolean>(false);
  const [globalSosAlert, setGlobalSosAlert] = useState<SosAlertPayload | null>(null);

  // Global Voice SOS Subscription
  useEffect(() => {
    const settings = getSavedGuardianSettings();
    if (settings.isVoiceSosActive) {
      startVoiceSosListening();
    }
    const unsubState = subscribeListeningState((active) => {
      setIsVoiceSosActive(active);
    });
    const unsubSiren = subscribeEmergencySiren((active) => {
      setIsSirenActive(active);
    });
    const unsubAlert = subscribeSosAlert((payload) => {
      setGlobalSosAlert(payload);
      toast.error(
        language === 'hi'
          ? `🚨 आपातकालीन संकट कीवर्ड "${payload.keywordTriggered}" ट्रिगर हुआ!`
          : `🚨 Emergency Voice Distress Keyword "${payload.keywordTriggered}" Triggered!`,
        { duration: 10000 }
      );
    });
    return () => {
      unsubState();
      unsubSiren();
      unsubAlert();
    };
  }, [language]);

  // Deep-link query param listener: e.g. ?safety_code=77645 or ?sos=77645
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('safety_code') || params.get('sos') || params.get('code');
      if (code) {
        setSafetyInitialCode(code);
        setSafetyInitialTab('access');
        setLayoutMode('safety');
        setMobileTab('safety');
      }
      const mode = params.get('mode') || params.get('tab');
      if (mode === 'compare' || mode === 'fares' || mode === 'travel' || mode === 'price') {
        setLayoutMode('compare');
      }
    } catch {}
  }, []);

  // Synchronize browser native full-screen state and Escape key handling
  useEffect(() => {
    const handleFullScreenChange = () => {
      const doc = document as any;
      setIsWindowFullScreen(Boolean(
        doc.fullscreenElement ||
        doc.webkitFullscreenElement ||
        doc.mozFullScreenElement ||
        doc.msFullscreenElement
      ));
    };

    document.addEventListener('fullscreenchange', handleFullScreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullScreenChange);
    document.addEventListener('mozfullscreenchange', handleFullScreenChange);
    document.addEventListener('MSFullscreenChange', handleFullScreenChange);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const doc = document as any;
        const isFs = Boolean(
          doc.fullscreenElement ||
          doc.webkitFullscreenElement ||
          doc.mozFullScreenElement ||
          doc.msFullscreenElement
        );

        if (isFs) {
          const exitFs =
            doc.exitFullscreen ||
            doc.webkitExitFullscreen ||
            doc.mozCancelFullScreen ||
            doc.msExitFullscreen;
          if (exitFs) {
            exitFs.call(doc).catch(() => {});
          }
        } else if (layoutMode === 'fullchat' || layoutMode === 'fullmap') {
          // Esc returns expanded single view back to dual split explorer
          setLayoutMode('split');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullScreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullScreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullScreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullScreenChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [layoutMode]);

  const toggleWindowFullScreen = () => {
    const doc = document as any;
    const docEl = document.documentElement as any;

    const isFs = Boolean(
      doc.fullscreenElement ||
      doc.webkitFullscreenElement ||
      doc.mozFullScreenElement ||
      doc.msFullscreenElement
    );

    if (!isFs) {
      const requestFs =
        docEl.requestFullscreen ||
        docEl.webkitRequestFullscreen ||
        docEl.mozRequestFullScreen ||
        docEl.msRequestFullscreen;

      if (requestFs) {
        requestFs.call(docEl).then(() => {
          toast.success(
            language === 'hi'
              ? 'पूर्ण स्क्रीन मोड चालू (बाहर निकलने के लिए Esc दबाएँ)'
              : 'Full screen window active (Press Esc to exit)',
            { duration: 2500 }
          );
        }).catch((err: any) => {
          console.warn('Fullscreen request failed:', err);
        });
      }
    } else {
      const exitFs =
        doc.exitFullscreen ||
        doc.webkitExitFullscreen ||
        doc.mozCancelFullScreen ||
        doc.msExitFullscreen;

      if (exitFs) {
        exitFs.call(doc).then(() => {
          toast.info(
            language === 'hi' ? 'पूर्ण स्क्रीन से बाहर आ गए' : 'Exited full screen window',
            { duration: 2000 }
          );
        }).catch((err: any) => {
          console.warn('Exit fullscreen failed:', err);
        });
      }
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    // Fast initial splash
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'morning' ? 'evening' : 'morning'));
  };

  // Switch to Map and focus on coordinates
  const handleFocusMapLocation = (coords: [number, number], routeWaypoints?: [number, number][]) => {
    setSelectedMapCoordinates(coords);
    if (routeWaypoints) {
      setActiveRouteWaypoints(routeWaypoints);
    }
    setMobileTab('map');
  };

  // Send prompt from Map Popup to Chat
  const handleSelectPlaceForChat = (prompt: string) => {
    setExternalChatPrompt(prompt);
    setMobileTab('chat');
    if (layoutMode === 'fullmap') {
      setLayoutMode('split');
    }
  };

  // Add place from Map or UP Heritage Atlas to Copilot Trip
  const handleAddPlaceToItinerary = (place: UPPlace) => {
    let updated: TripItinerary;
    if (!activeItinerary || !activeItinerary.stops || activeItinerary.stops.length === 0) {
      updated = createItineraryFromSinglePlace(place, language);
    } else {
      updated = insertPlaceIntoItinerary(activeItinerary, place);
    }
    setActiveItinerary(updated);
    setSelectedMapCoordinates(place.coordinates);
    setIsCopilotOpen(true);
    toast.success(
      language === 'hi'
        ? `${place.hindiName || place.name} को यात्रा में जोड़ा गया!`
        : `Added ${place.name} to your trip plan!`
    );
  };

  // Clear/Reset Itinerary back to clean state
  const handleClearItinerary = () => {
    setActiveItinerary(null);
    setActiveRouteWaypoints(null);
    toast.info(
      language === 'hi'
        ? 'यात्रा योजना रीसेट की गई। मानचित्र से नए स्थान जोड़ें!'
        : 'Trip cleared. Pick destinations on the map or ask AI to start a new route!'
    );
  };

  // Update itinerary state from Copilot or Chat
  const handleUpdateItinerary = (itinerary: TripItinerary) => {
    setActiveItinerary(itinerary);
    setIsCopilotOpen(true);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  const sidebarQuickPrompts = language === 'hi' ? [
    { id: 1, num: '01', label: 'अयोध्या राम मंदिर व सरयू सर्किट', query: 'अयोध्या जंक्शन से 4 घंटे का श्री राम जन्मभूमि, हनुमानगढ़ी, कनक भवन और सरयू आरती दर्शन प्लान बनाएं।' },
    { id: 2, num: '02', label: '20 मिनट लेट — यात्रा री-प्लान', query: 'मैं 20 मिनट लेट चल रहा हूँ, कृपया मेरी यात्रा का समय रीशेड्यूल करें और वापसी की ट्रेन का ध्यान रखें।' },
    { id: 3, num: '03', label: 'काशी विश्वनाथ व सारनाथ रूट', query: 'वाराणसी में काशी विश्वनाथ धाम, दशाश्वमेध गंगा आरती और सारनाथ धमेख स्तूप का संपूर्ण यात्रा प्लान बनाएं।' },
    { id: 4, num: '04', label: 'आगरा ताज, फतेहपुर व बटेश्वर', query: 'आगरा में ताज महल, मेहताब बाग़, फतेहपुर सीकरी और बटेश्वर (101 यमुना मंदिर) का हेरिटेज रूट बताएं।' },
    { id: 5, num: '05', label: 'बुंदेलखंड: झांसी, कालिंजर, देवगढ़', query: 'उत्तर प्रदेश के बुंदेलखंड क्षेत्र में झांसी किला, कालिंजर दुर्ग (बांदा) और गुप्तकालीन देवगढ़ मंदिर की जानकारी दें।' },
    { id: 6, num: '06', label: 'यूपी लाइव भीड़ व दर्शन स्थिति', query: 'अयोध्या, वाराणसी और मथुरा-वृंदावन में अभी दर्शन भीड़, कतार समय और जाने की सुगमता कैसी है?' },
    { id: 7, num: '07', label: 'लखनऊ इमामबाड़ा व नैमिषारण्य', query: 'लखनऊ बड़ा इमामबाड़ा, रूमी दरवाज़ा और सीतापुर नैमिषारण्य चक्रतीर्थ की एक दिवसीय यात्रा योजना बताएं।' }
  ] : [
    { id: 1, num: '01', label: 'Ayodhya Dham & Saryu Circuit', query: 'Plan a 4-hour Ayodhya itinerary covering Ram Janmabhoomi Mandir, Hanumangarhi, Kanak Bhawan & Saryu Aarti.' },
    { id: 2, num: '02', label: 'Running 20m Late, Replan', query: 'I am running 20 minutes late, please replan my itinerary to protect my return train deadline.' },
    { id: 3, num: '03', label: 'Kashi Ghats & Sarnath Stupa', query: 'Create a Varanasi trail uniting Kashi Vishwanath Dham, Assi-Dashashwamedh Ganga Aarti, and Sarnath Dhamek Stupa.' },
    { id: 4, num: '04', label: 'Agra, Fatehpur & Bateshwar UP', query: 'Plan an Agra heritage trail covering Taj Mahal, Baby Taj, Fatehpur Sikri & hidden Bateshwar 101 Yamuna Temples.' },
    { id: 5, num: '05', label: 'UP Bundelkhand: Kalinjar & Deogarh', query: 'Tell me about UP Bundelkhand hidden gems: Jhansi Fort, Kalinjar Fort Banda, and 500 CE Deogarh Dashavatara.' },
    { id: 6, num: '06', label: 'UP Live Crowd & Travel Feasibility', query: 'What is the current crowd wait time, darshan status, and highway travel feasibility across Ayodhya, Kashi & Mathura?' },
    { id: 7, num: '07', label: 'Lucknow Awadh & Naimisharanya', query: 'Create a 1-day heritage itinerary uniting Lucknow Bara Imambara, Rumi Darwaza, Chota Imambara & Naimisharanya.' }
  ];

  // Full Landing Page Experience (can be opened anytime via Home button or ?landing=true)
  if (showLandingPage) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <LandingPage
          onLaunchApp={(initialMode = 'home', prompt) => {
            setShowLandingPage(false);
            if (initialMode) {
              setLayoutMode(initialMode);
              if (initialMode === 'fullmap') setMobileTab('map');
              if (initialMode === 'fullchat') setMobileTab('chat');
              if (initialMode === 'news') setMobileTab('news');
              if (initialMode === 'safety') setMobileTab('safety');
            }
            if (prompt) {
              setExternalChatPrompt(prompt);
            }
          }}
          onOpenAuth={(mode = 'signin') => {
            setAuthModalMode(mode);
            setIsAuthModalOpen(true);
          }}
          currentUser={currentUser}
          language={language}
          setLanguage={setLanguage}
          theme={theme}
          toggleTheme={toggleTheme}
        />
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          language={language}
          initialMode={authModalMode}
          onAuthSuccess={(user) => {
            setCurrentUser(user);
          }}
        />
      </>
    );
  }

  // Dedicated Native Android Experience Detection
  const isNativeAndroid = Capacitor.getPlatform() === 'android';

  if (isNativeAndroid) {
    return (
      <>
        <Toaster position="top-center" richColors />
        <AndroidAppShell
          theme={theme}
          toggleTheme={toggleTheme}
          language={language}
          setLanguage={setLanguage}
          activeItinerary={activeItinerary}
          onUpdateItinerary={handleUpdateItinerary}
          selectedMapCoordinates={selectedMapCoordinates}
          activeRouteWaypoints={activeRouteWaypoints}
          onClearActiveRoute={() => setActiveRouteWaypoints(null)}
          externalChatPrompt={externalChatPrompt}
          onClearExternalPrompt={() => setExternalChatPrompt(null)}
          onFocusMapLocation={handleFocusMapLocation}
          onSelectPlaceForChat={handleSelectPlaceForChat}
          onAddPlaceToItinerary={handleAddPlaceToItinerary}
        />
      </>
    );
  }

  return (
    <div className={`w-full h-screen overflow-hidden bg-[var(--bg-primary)] transition-all duration-300 flex ${
      layoutMode === 'fullchat' ? 'flex-col lg:flex-row' : 'flex-col'
    } font-sans`}>
      <Toaster position="top-right" richColors />

      {/* Global Voice SOS Alert Modal Overlay */}
      {globalSosAlert && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[9999] w-[95%] max-w-lg p-4 rounded-2xl bg-red-600 text-white shadow-2xl border-2 border-white/40 animate-in slide-in-from-top-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 font-bold text-sm">
              <AlertTriangle className="w-6 h-6 text-amber-300 animate-bounce flex-shrink-0" />
              <div>
                <div className="text-base tracking-wide font-black">🚨 EMERGENCY SOS ACTIVATED</div>
                <div className="text-xs text-red-100 font-normal">
                  Distress voice keyword detected: <strong>"{globalSosAlert.keywordTriggered}"</strong>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setGlobalSosAlert(null);
                stopEmergencySiren();
              }}
              className="px-2.5 py-1 rounded-lg bg-black/25 hover:bg-black/40 text-xs font-semibold cursor-pointer"
            >
              ✕ Close
            </button>
          </div>

          <div className="text-xs bg-black/20 p-2.5 rounded-xl space-y-1 font-mono">
            <div>📍 {globalSosAlert.address}</div>
            <div className="text-amber-200 truncate">Maps: {globalSosAlert.googleMapsUrl}</div>
            <div className="text-white/90">Guardian: {globalSosAlert.guardianEmail || DEFAULT_GUARDIAN_EMAIL}</div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => openGmailSos(globalSosAlert, true)}
              className="px-4 py-2 rounded-xl bg-white text-red-600 hover:bg-stone-100 text-xs font-black shadow-md cursor-pointer flex items-center gap-1.5 animate-pulse"
            >
              <Mail className="w-4 h-4 text-red-600" />
              <span>Open Gmail ({globalSosAlert.guardianEmail || DEFAULT_GUARDIAN_EMAIL})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (isSirenActive) {
                  stopEmergencySiren();
                } else {
                  playEmergencySiren();
                }
              }}
              className={`px-3.5 py-2 rounded-xl text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5 ${
                isSirenActive ? 'bg-amber-600 hover:bg-amber-500' : 'bg-red-800 hover:bg-red-700'
              }`}
            >
              {isSirenActive ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isSirenActive ? 'Stop Siren' : 'Sound Siren'}</span>
            </button>

            <button
              type="button"
              onClick={() => openWhatsAppSos(globalSosAlert)}
              className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Alert</span>
            </button>
            <a
              href="tel:112"
              className="px-3.5 py-2 rounded-xl bg-black/40 hover:bg-black/60 text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call 112</span>
            </a>
          </div>
        </div>
      )}

      {/* Unified Slim Top Header - Visible across mobile & web (hidden on desktop fullchat where sidebar anchors nav) */}
      <header
        className={`w-full z-[100] bg-[var(--card-bg)]/95 backdrop-blur-md border-b border-[var(--glass-border)] flex-shrink-0 ${
          layoutMode === 'fullchat' ? 'lg:hidden' : ''
        }`}
      >
        <div className="w-full h-14 lg:h-16 px-3.5 lg:px-7 flex items-center justify-between gap-2">
          {/* Brand Crest */}
          <div
            onClick={() => setLayoutMode('home')}
            className="flex items-center gap-2.5 cursor-pointer min-w-0"
          >
            <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-lg bg-white p-1 border border-[var(--glass-border)] flex-shrink-0 overflow-hidden">
              <img src={darshanLogo} alt="Darshan 360 logo" className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm lg:text-base font-bold tracking-tight text-[var(--text-primary)] font-display truncate">
                  DARSHAN 360°
                </span>
                <span className="hidden sm:inline-block h-3.5 w-px bg-[var(--glass-border)]" />
                <span className="text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-primary)] uppercase truncate">
                  {language === 'hi' ? 'उत्तर प्रदेश' : 'Uttar Pradesh'}
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Editorial Navigation Bar */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-secondary)]/70 border border-[var(--glass-border)]">
            {[
              { id: 'home' as const, icon: Home, label: language === 'hi' ? 'होम' : 'Home' },
              { id: 'upsites' as const, icon: Landmark, label: language === 'hi' ? 'यूपी धरोहर' : 'UP Atlas' },
              { id: 'fullmap' as const, icon: MapIcon, label: language === 'hi' ? 'मानचित्र' : 'Map' },
              { id: 'split' as const, icon: Columns2, label: language === 'hi' ? 'प्लानर' : 'Planner' },
              { id: 'news' as const, icon: Newspaper, label: language === 'hi' ? 'बुलेटिन' : 'Dispatches' },
              { id: 'fullchat' as const, icon: MessageSquare, label: language === 'hi' ? 'दिशा AI' : 'Disha AI' },
              { id: 'compare' as const, icon: Scale, label: language === 'hi' ? 'किराया' : 'Fares' },
            ].map((item) => {
              const NavIcon = item.icon;
              const isActive = layoutMode === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setLayoutMode(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[var(--card-bg)] text-[var(--text-primary)] shadow-xs border border-[var(--glass-border)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <NavIcon className={`w-3.5 h-3.5 ${isActive ? 'text-[var(--accent-primary)]' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              onClick={() => setLayoutMode('safety')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                layoutMode === 'safety'
                  ? 'bg-rose-700 text-white shadow-xs'
                  : 'text-rose-700 dark:text-rose-400 hover:bg-rose-700/10'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'सुरक्षा 1090' : '1090 SOS'}</span>
            </button>

            <button
              onClick={() => setIsCopilotOpen(prev => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                isCopilotOpen
                  ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              title={language === 'hi' ? 'यात्रा कोपायलट' : 'Trip Copilot'}
            >
              <Route className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{language === 'hi' ? 'कोपायलट' : 'Copilot'}</span>
              {activeItinerary && (
                <span className="text-[10px] font-bold tabular-nums px-1.5 rounded bg-black/10 dark:bg-white/15">
                  {activeItinerary.stops.length}
                </span>
              )}
            </button>
          </nav>

          {/* Compact Utility Controls (Mobile + Desktop) */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {isVoiceSosActive && (
              <button
                type="button"
                onClick={() => setLayoutMode('safety')}
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-rose-700 text-white animate-pulse cursor-pointer"
                title="Voice SOS Active"
              >
                <Mic className="w-3 h-3" />
                <span className="hidden sm:inline">SOS</span>
              </button>
            )}

            {/* Mobile 1-Tap 1090 Safety & Active Copilot Chip */}
            {activeItinerary && (
              <button
                onClick={() => setIsCopilotOpen(prev => !prev)}
                className="lg:hidden px-2 py-1 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/25 text-[11px] font-semibold flex items-center gap-1 cursor-pointer tabular-nums"
                title="Open Active Trip Copilot"
              >
                <Route className="w-3.5 h-3.5" />
                <span>{activeItinerary.stops.length}</span>
              </button>
            )}

            <button
              onClick={() => {
                setLayoutMode('safety');
                setMobileTab('safety');
              }}
              className={`lg:hidden px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 border cursor-pointer transition ${
                layoutMode === 'safety'
                  ? 'bg-rose-700 text-white border-rose-700'
                  : 'border-rose-700/30 text-rose-700 dark:text-rose-400 bg-rose-700/5'
              }`}
              title="UP Women Safety 1090"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>1090</span>
            </button>

            {/* Desktop Website Overview Toggle */}
            <button
              onClick={() => setShowLandingPage(true)}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--glass-border)] bg-[var(--bg-secondary)]/50 hover:border-[var(--accent-primary)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
              title={language === 'hi' ? 'वेबसाइट पोर्टल अवलोकन' : 'Website Portal Overview'}
            >
              <Compass className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span className="hidden xl:inline">{language === 'hi' ? 'वेबसाइट' : 'Overview'}</span>
            </button>

            {/* Helpline (Wide Desktop) */}
            <a
              href="tel:18001805145"
              className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold tabular-nums text-[var(--text-secondary)] hover:text-[var(--accent-primary)] border border-[var(--glass-border)] transition"
              title="UP Tourism 24x7 Helpline: 1800-180-5145"
            >
              <PhoneCall className="w-3 h-3 text-[var(--accent-primary)]" />
              <span>1800-180-5145</span>
            </a>

            {/* Bilingual Toggle */}
            <div className="flex items-center rounded-lg border border-[var(--glass-border)] bg-[var(--bg-secondary)]/60 p-0.5 text-[11px] font-semibold">
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 rounded-md transition cursor-pointer ${
                  language === 'en' ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`px-1.5 py-0.5 rounded-md transition cursor-pointer ${
                  language === 'hi' ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                हिं
              </button>
            </div>

            {/* Atmosphere Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 sm:p-2 rounded-lg border border-[var(--glass-border)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] transition cursor-pointer"
              title={theme === 'morning' ? 'Evening Obsidian Mode' : 'Morning Sandstone Mode'}
            >
              {theme === 'morning' ? <Sunrise className="w-3.5 h-3.5 text-[var(--accent-primary)]" /> : <Moon className="w-3.5 h-3.5 text-[var(--accent-primary)]" />}
            </button>

            {/* Profile / Sign In */}
            {currentUser ? (
              <button
                onClick={() => {
                  setAuthModalMode('signin');
                  setIsAuthModalOpen(true);
                }}
                className="flex items-center gap-1.5 p-1 sm:px-2 sm:py-1 rounded-lg border border-[var(--glass-border)] hover:border-[var(--accent-primary)] cursor-pointer transition"
                title={currentUser.displayName || 'User Profile'}
              >
                <img
                  src={currentUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(currentUser.displayName || 'User')}`}
                  alt={currentUser.displayName || 'User'}
                  className="w-6 h-6 rounded-md object-cover"
                />
                <span className="hidden xl:inline font-semibold text-xs text-[var(--text-primary)] max-w-[70px] truncate">
                  {currentUser.displayName?.split(' ')[0] || 'Yatri'}
                </span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setAuthModalMode('signin');
                  setIsAuthModalOpen(true);
                }}
                className="px-2.5 py-1.5 rounded-lg border border-[var(--glass-border)] hover:border-[var(--accent-primary)] bg-[var(--bg-secondary)]/50 text-xs font-semibold text-[var(--text-primary)] cursor-pointer flex items-center gap-1.5 transition"
                title={language === 'hi' ? 'साइन इन या पंजीकरण करें' : 'Sign In'}
              >
                <LogIn className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span className="hidden md:inline">{language === 'hi' ? 'लॉग इन' : 'Sign In'}</span>
              </button>
            )}

            {/* Full Screen (Desktop Only) */}
            <button
              onClick={toggleWindowFullScreen}
              className="hidden lg:flex p-2 rounded-lg border border-[var(--glass-border)] hover:border-[var(--accent-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
              title={isWindowFullScreen ? 'Exit Full Screen' : 'Full Screen'}
            >
              {isWindowFullScreen ? <Shrink className="w-3.5 h-3.5" /> : <Fullscreen className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Left Sidebar - Displayed ONLY in Full-Screen Chatbot Mode on Desktop */}
      {layoutMode === 'fullchat' && (
        <aside
          className={`hidden lg:flex flex-col h-full flex-shrink-0 glass border-r border-[var(--glass-border)] z-40 transition-all duration-300 ${
            isSidebarCollapsed ? 'w-20' : 'w-64 xl:w-72'
          } justify-between p-3.5 select-none overflow-hidden`}
        >
          {/* Top: Brand Header & Collapse Trigger */}
          <div className="flex flex-col gap-3 min-h-0">
            <div className="flex items-center justify-between gap-2 flex-shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white p-0.5 shadow-sm flex-shrink-0 overflow-hidden border border-[var(--glass-border)] flex items-center justify-center">
                  <img src={darshanLogo} alt="Darshan 360 logo" className="w-full h-full object-contain" />
                </div>
                {!isSidebarCollapsed && (
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h1 className="text-sm font-bold tracking-tight text-[var(--text-primary)] font-display truncate">
                        DARSHAN 360°
                      </h1>
                    </div>
                    <span className="text-[9px] font-semibold tracking-wider px-1.5 py-0.2 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 uppercase">
                      Uttar Pradesh
                    </span>
                  </div>
                )}
              </div>

              {/* Sidebar Collapse/Expand Toggle */}
              <button
                onClick={() => setIsSidebarCollapsed(prev => !prev)}
                className="p-1.5 rounded-lg glass text-[var(--text-secondary)] hover:text-[var(--accent-primary)] border border-[var(--glass-border)] transition-colors cursor-pointer flex-shrink-0"
                title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
              >
                {isSidebarCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
              </button>
            </div>

            {/* Navigation Switchers Back to Other Views */}
            <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[var(--glass-border)] flex-shrink-0">
              <button
                onClick={() => setLayoutMode('split')}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold glass hover:bg-orange-500/10 hover:border-orange-500/30 text-[var(--text-primary)] border border-[var(--glass-border)] transition-all cursor-pointer"
                title={language === 'hi' ? 'द्वैत दृश्य' : 'Split Explorer'}
              >
                <Columns2 className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                {!isSidebarCollapsed && <span>{language === 'hi' ? 'द्वैत दृश्य' : 'Explorer'}</span>}
              </button>

              <button
                onClick={() => setLayoutMode('fullmap')}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold glass hover:bg-orange-500/10 hover:border-orange-500/30 text-[var(--text-primary)] border border-[var(--glass-border)] transition-all cursor-pointer"
                title={language === 'hi' ? 'मानचित्र' : 'Interactive Map'}
              >
                <MapIcon className="w-3.5 h-3.5 text-blue-500" />
                {!isSidebarCollapsed && <span>{language === 'hi' ? 'मानचित्र' : 'Map'}</span>}
              </button>

              <button
                onClick={() => {
                  setIsCopilotOpen(prev => !prev);
                }}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold glass hover:bg-orange-500/10 hover:border-orange-500/30 text-[var(--text-primary)] border border-[var(--glass-border)] transition-all cursor-pointer ${
                  isCopilotOpen ? 'border-orange-500 bg-orange-500/10' : ''
                }`}
                title={language === 'hi' ? 'कोपायलट' : 'Trip Copilot'}
              >
                <Route className="w-3.5 h-3.5 text-orange-500" />
                {!isSidebarCollapsed && <span>{language === 'hi' ? 'कोपायलट' : 'Copilot'}</span>}
              </button>

              <button
                onClick={() => setLayoutMode('news')}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold glass hover:bg-orange-500/10 hover:border-orange-500/30 text-[var(--text-primary)] border border-[var(--glass-border)] transition-all cursor-pointer"
                title={language === 'hi' ? 'यात्रा बुलेटिन' : 'Travel Dispatch'}
              >
                <Newspaper className="w-3.5 h-3.5 text-amber-500" />
                {!isSidebarCollapsed && <span>{language === 'hi' ? 'बुलेटिन' : 'Dispatch'}</span>}
              </button>

              <button
                onClick={() => setLayoutMode('upsites')}
                className={`col-span-2 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold hover:bg-orange-500/10 hover:border-orange-500/30 text-[var(--text-primary)] border transition-all cursor-pointer ${
                  layoutMode === 'upsites' ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10' : 'glass border-[var(--glass-border)]'
                }`}
                title={language === 'hi' ? 'यूपी धरोहर स्थल' : 'UP Heritage Atlas'}
              >
                <Globe className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                {!isSidebarCollapsed && <span>{language === 'hi' ? 'यूपी धरोहर स्थल' : 'UP Heritage Atlas'}</span>}
              </button>

              <button
                onClick={() => setLayoutMode('compare')}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold glass hover:bg-orange-500/15 hover:border-orange-500/40 text-[var(--text-primary)] border border-[var(--glass-border)] transition-all cursor-pointer"
                title={language === 'hi' ? 'किराया तुलना' : 'Price Compare'}
              >
                <Scale className="w-3.5 h-3.5 text-orange-500" />
                {!isSidebarCollapsed && <span>{language === 'hi' ? 'किराया तुलना' : 'Price Compare'}</span>}
              </button>
            </div>

            {/* Curated Heritage Circuits Section */}
            <div className="flex flex-col min-h-0 flex-1 overflow-hidden mt-1">
              {!isSidebarCollapsed && (
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-primary)] px-1 mb-1.5 flex items-center justify-between flex-shrink-0">
                  <span>{language === 'hi' ? 'प्रमुख यूपी परिपथ' : 'Featured UP Circuits'}</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-orange-500/10 text-orange-600 font-semibold">
                    UP Tourism
                  </span>
                </div>
              )}

              {/* Scrollable List of Curated Trails in Left Sidebar */}
              <div className="flex flex-col gap-1.5 overflow-y-auto pr-1 scrollbar-thin flex-1 min-h-0">
                {sidebarQuickPrompts.map((action) => (
                  <button
                    key={action.id}
                    onClick={() => {
                      setExternalChatPrompt(action.query);
                      if (layoutMode === 'upsites') setLayoutMode('split');
                    }}
                    className={`w-full text-left p-2 rounded-xl text-xs font-medium bg-[var(--card-bg)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] transition-all border border-[var(--glass-border)] flex items-center gap-2.5 cursor-pointer group flex-shrink-0 ${
                      isSidebarCollapsed ? 'justify-center' : 'justify-start'
                    }`}
                    title={action.label}
                  >
                    <span className="text-[10px] font-bold tabular-nums text-[var(--accent-primary)] flex-shrink-0">{action.num}</span>
                    {!isSidebarCollapsed && (
                      <span className="truncate flex-1 text-[11px] leading-tight font-medium">
                        {action.label}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section in Left Sidebar */}
          <div className="flex flex-col gap-2.5 pt-2.5 border-t border-[var(--glass-border)] flex-shrink-0">
            {/* Toll-free Helpline */}
            <a
              href="tel:18001805145"
              className={`flex items-center gap-2 p-2 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] glass border border-[var(--glass-border)] transition-colors cursor-pointer ${
                isSidebarCollapsed ? 'justify-center' : 'justify-start'
              }`}
              title="UP Tourism 24x7 Toll-Free Helpline: 1800-180-5145"
            >
              <PhoneCall className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0" />
              {!isSidebarCollapsed && (
                <div className="min-w-0 text-left">
                  <p className="text-[9px] text-[var(--text-secondary)] leading-tight">UP Tourism Helpline</p>
                  <p className="text-xs font-bold text-[var(--text-primary)] leading-none">1800-180-5145</p>
                </div>
              )}
            </a>

            {/* Language and Theme Controls */}
            <div className={`flex items-center gap-1.5 ${isSidebarCollapsed ? 'flex-col' : 'justify-between'}`}>
              {/* Bilingual Switcher */}
              <div className="glass rounded-full p-0.5 flex items-center border border-[var(--glass-border)] shadow-xs">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    language === 'en'
                      ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    language === 'hi'
                      ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  हिन्दी
                </button>
              </div>

              {/* Atmosphere Theme Switcher */}
              <button
                onClick={toggleTheme}
                className="glass p-1.5 rounded-full shadow-xs hover:scale-105 transition-all text-xs border border-[var(--glass-border)] cursor-pointer text-[var(--text-primary)]"
                title={theme === 'morning' ? 'Switch to Evening Aarti Atmosphere' : 'Switch to Morning Atmosphere'}
              >
                {theme === 'morning' ? (
                  <Sunrise className="w-4 h-4 text-[var(--accent-primary)]" />
                ) : (
                  <Moon className="w-4 h-4 text-[var(--accent-primary)]" />
                )}
              </button>

              {/* Full Screen Window Button */}
              <button
                onClick={toggleWindowFullScreen}
                className={`glass p-1.5 rounded-full shadow-xs hover:scale-105 transition-all text-xs border cursor-pointer ${
                  isWindowFullScreen
                    ? 'border-[var(--accent-primary)] text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 shadow-xs'
                    : 'border-[var(--glass-border)] text-[var(--text-primary)]'
                }`}
                title={
                  isWindowFullScreen
                    ? (language === 'hi' ? 'पूर्ण स्क्रीन विंडो से बाहर निकलें (Esc)' : 'Exit Full Screen Window (Esc)')
                    : (language === 'hi' ? 'पूर्ण स्क्रीन विंडो (Esc से बाहर निकलें)' : 'Full Screen Window (Press Esc to exit)')
                }
                aria-label={isWindowFullScreen ? 'Exit Full Screen Window' : 'Full Screen Window'}
              >
                {isWindowFullScreen ? (
                  <Shrink className="w-4 h-4 text-[var(--accent-primary)]" />
                ) : (
                  <Fullscreen className="w-4 h-4 text-[var(--accent-primary)]" />
                )}
              </button>
            </div>

            {!isSidebarCollapsed && (
              <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-secondary)] px-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                <span className="truncate">UP Tourism &amp; ASI Verified</span>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Main Dual-Pillar Content Layout */}
      <main className="flex-1 w-full min-h-0 relative overflow-hidden">
        {layoutMode === 'home' && (
          <div className="w-full h-full overflow-y-auto min-h-0 flex flex-col">
            <AppHomeFeed
              onNavigateTab={(tab, prompt) => {
                if (tab === 'home') {
                  if (prompt === 'news') {
                    setLayoutMode('news');
                  } else {
                    setLayoutMode('home');
                  }
                } else if (tab === 'map') {
                  setLayoutMode('fullmap');
                  setMobileTab('map');
                } else if (tab === 'sites') {
                  setLayoutMode('upsites');
                  setMobileTab('news');
                } else if (tab === 'compare') {
                  setLayoutMode('compare');
                } else if (tab === 'chat') {
                  if (prompt) setExternalChatPrompt(prompt);
                  setLayoutMode('fullchat');
                  setMobileTab('chat');
                } else if (tab === 'safety') {
                  setLayoutMode('safety');
                  setMobileTab('safety');
                } else if (tab === 'copilot') {
                  setIsCopilotOpen(true);
                }
              }}
              onOpenAuth={(mode) => {
                setAuthModalMode(mode || 'signin');
                setIsAuthModalOpen(true);
              }}
              currentUser={currentUser}
              language={language}
              setLanguage={setLanguage}
              theme={theme}
              toggleTheme={toggleTheme}
              onSelectPlaceForChat={(prompt) => {
                setExternalChatPrompt(prompt);
                setLayoutMode('fullchat');
                setMobileTab('chat');
              }}
              onFocusMapLocation={(coords) => {
                handleFocusMapLocation(coords);
                setLayoutMode('fullmap');
                setMobileTab('map');
              }}
            />
          </div>
        )}

        {layoutMode === 'split' && (
          <div className="w-full h-full lg:grid lg:grid-cols-12 min-h-0 relative flex flex-col">
            {/* Left Pillar: Interactive Uttar Pradesh Map */}
            <div className={`h-full lg:col-span-6 xl:col-span-7 relative min-h-0 border-r border-[var(--glass-border)] ${
              mobileTab === 'map' ? 'flex flex-col flex-1' : 'hidden lg:block'
            }`}>
              <MapPanel
                theme={theme}
                language={language}
                onSelectPlaceForChat={handleSelectPlaceForChat}
                selectedCoordinates={selectedMapCoordinates}
                activeRouteWaypoints={activeRouteWaypoints}
                onClearActiveRoute={() => setActiveRouteWaypoints(null)}
                isFullScreen={false}
                onToggleFullScreen={() => setLayoutMode('fullmap')}
                isWindowFullScreen={isWindowFullScreen}
                onToggleWindowFullScreen={toggleWindowFullScreen}
                activeItinerary={activeItinerary}
                onAddPlaceToItinerary={handleAddPlaceToItinerary}
              />
            </div>

            {/* Right Pillar: Disha AI Chatbot */}
            <div className={`h-full lg:col-span-6 xl:col-span-5 relative min-h-0 flex flex-col ${
              mobileTab === 'chat' ? 'flex flex-col flex-1' : 'hidden lg:flex'
            }`}>
              <ChatPanel
                theme={theme}
                language={language}
                onLanguageChange={setLanguage}
                onFocusMapLocation={handleFocusMapLocation}
                layoutMode="split"
                onSwitchToMap={() => {
                  setMobileTab('map');
                  if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
                    setLayoutMode('fullmap');
                  }
                }}
                externalPrompt={externalChatPrompt}
                onClearExternalPrompt={() => setExternalChatPrompt(null)}
                activeItinerary={activeItinerary}
                onUpdateItinerary={handleUpdateItinerary}
                onToggleCopilotDrawer={() => setIsCopilotOpen(prev => !prev)}
                onToggleFullScreen={() => setLayoutMode('fullchat')}
                isWindowFullScreen={isWindowFullScreen}
                onToggleWindowFullScreen={toggleWindowFullScreen}
              />
            </div>
          </div>
        )}

        {layoutMode === 'fullchat' && (
          <div className="w-full h-full min-h-0 flex flex-col relative">
            <ChatPanel
              theme={theme}
              language={language}
              onLanguageChange={setLanguage}
              onFocusMapLocation={handleFocusMapLocation}
              layoutMode="fullchat"
              onSwitchToMap={() => {
                setMobileTab('map');
                setLayoutMode('fullmap');
              }}
              onToggleFullScreen={() => setLayoutMode('split')}
              isWindowFullScreen={isWindowFullScreen}
              onToggleWindowFullScreen={toggleWindowFullScreen}
              externalPrompt={externalChatPrompt}
              onClearExternalPrompt={() => setExternalChatPrompt(null)}
              activeItinerary={activeItinerary}
              onUpdateItinerary={handleUpdateItinerary}
              onToggleCopilotDrawer={() => setIsCopilotOpen(prev => !prev)}
            />
          </div>
        )}

        {layoutMode === 'fullmap' && (
          <div className="w-full h-full relative min-h-0">
            <MapPanel
              theme={theme}
              language={language}
              onSelectPlaceForChat={handleSelectPlaceForChat}
              selectedCoordinates={selectedMapCoordinates}
              activeRouteWaypoints={activeRouteWaypoints}
              onClearActiveRoute={() => setActiveRouteWaypoints(null)}
              isFullScreen={true}
              onToggleFullScreen={() => setLayoutMode('split')}
              isWindowFullScreen={isWindowFullScreen}
              onToggleWindowFullScreen={toggleWindowFullScreen}
              activeItinerary={activeItinerary}
              onAddPlaceToItinerary={handleAddPlaceToItinerary}
            />
          </div>
        )}

        {layoutMode === 'news' && (
          <div className="w-full h-full max-w-7xl mx-auto min-h-0 flex flex-col">
            <NewsPanel
              theme={theme}
              language={language}
              onAskAI={(prompt) => {
                setExternalChatPrompt(prompt);
                setMobileTab('chat');
                setLayoutMode('split');
              }}
            />
          </div>
        )}

        {layoutMode === 'upsites' && (
          <div className="w-full h-full min-h-0 overflow-hidden">
            <UPSitesShowcase
              theme={theme}
              language={language}
              onFocusMapLocation={(coords) => {
                setSelectedMapCoordinates(coords);
                setMobileTab('map');
                setLayoutMode('split');
              }}
              onAskAI={(prompt) => {
                setExternalChatPrompt(prompt);
                setMobileTab('chat');
                setLayoutMode('split');
              }}
              onAddPlaceToItinerary={handleAddPlaceToItinerary}
            />
          </div>
        )}

        {layoutMode === 'safety' && (
          <div className="w-full h-full max-w-7xl mx-auto min-h-0 flex flex-col">
            <WomenSafetyPanel
              theme={theme}
              language={language}
              onAskAI={(prompt) => {
                setExternalChatPrompt(prompt);
                setMobileTab('chat');
                setLayoutMode('split');
              }}
              initialCode={safetyInitialCode}
              initialTab={safetyInitialTab}
              onOpenMap={() => {
                setLayoutMode('fullmap');
                setMobileTab('map');
              }}
            />
          </div>
        )}

        {layoutMode === 'compare' && (
          <div className="w-full h-full max-w-7xl mx-auto min-h-0 flex flex-col">
            <TravelComparisonPanel
              theme={theme}
              language={language}
              onAskAI={(prompt) => {
                setExternalChatPrompt(prompt);
                setMobileTab('chat');
                setLayoutMode('split');
              }}
            />
          </div>
        )}

        {/* Interactive AI Travel Copilot Timeline Drawer */}
        <CopilotTimeline
          itinerary={activeItinerary}
          isOpen={isCopilotOpen}
          onToggleOpen={() => setIsCopilotOpen(prev => !prev)}
          onUpdateItinerary={handleUpdateItinerary}
          onClearItinerary={handleClearItinerary}
          onFocusStop={(coords) => {
            setSelectedMapCoordinates(coords);
            setMobileTab('map');
            if (layoutMode === 'news') {
              setLayoutMode('split');
            }
          }}
          onAskAIAboutStop={(prompt) => {
            setExternalChatPrompt(prompt);
            setMobileTab('chat');
            if (layoutMode === 'fullmap' || layoutMode === 'news') {
              setLayoutMode('split');
            }
          }}
          language={language}
        />
      </main>

      {/* Docked Native-Grade Mobile Bottom Navigation Bar (Flex child — zero content overlap) */}
      <nav className="lg:hidden flex-shrink-0 z-[90] bg-[var(--card-bg)]/95 backdrop-blur-md border-t border-[var(--glass-border)] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-5 items-center max-w-lg mx-auto">
          {[
            { id: 'home' as const, icon: Home, en: 'Home', hi: 'होम' },
            { id: 'fullmap' as const, icon: MapIcon, en: 'Map', hi: 'मानचित्र' },
            { id: 'upsites' as const, icon: Landmark, en: 'Atlas', hi: 'धरोहर' },
            { id: 'compare' as const, icon: Scale, en: 'Fares', hi: 'किराया' },
            { id: 'fullchat' as const, icon: MessageSquare, en: 'Disha AI', hi: 'दिशा AI' },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive =
              layoutMode === tab.id ||
              (tab.id === 'fullmap' && layoutMode === 'split' && mobileTab === 'map') ||
              (tab.id === 'fullchat' && layoutMode === 'split' && mobileTab === 'chat');
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setLayoutMode(tab.id);
                  if (tab.id === 'fullmap') setMobileTab('map');
                  if (tab.id === 'fullchat') setMobileTab('chat');
                }}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors cursor-pointer active:scale-95 ${
                  isActive
                    ? 'text-[var(--accent-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]'
                }`}
              >
                <div
                  className={`px-3 py-1 rounded-full transition-colors ${
                    isActive ? 'bg-[var(--accent-primary)]/12' : 'bg-transparent'
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                </div>
                <span className="text-[10px] leading-none tracking-tight">
                  {language === 'hi' ? tab.hi : tab.en}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Firebase Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        language={language}
        initialMode={authModalMode}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
        }}
      />

    </div>
  );
}