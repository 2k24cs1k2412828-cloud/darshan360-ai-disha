import React, { useState } from 'react';
import {
  Map as MapIcon,
  MessageSquare,
  ShieldAlert,
  ArrowRight,
  Sunrise,
  Moon,
  LogIn,
  Scale,
  Clock,
  ChevronRight,
  Bus,
  Train,
  Car,
  Building,
  Search,
  MapPin,
  Flame,
  Landmark,
  PhoneCall,
  ArrowUpRight
} from 'lucide-react';
import darshanLogo from '../../images/WhatsApp_Image_2025-11-27_at_2.16.38_PM-removebg-preview.png';
import { type UserProfile } from '../services/firebaseAuthService';

interface LandingPageProps {
  onLaunchApp: (
    initialMode?: 'home' | 'split' | 'fullchat' | 'fullmap' | 'news' | 'upsites' | 'safety' | 'compare',
    prompt?: string
  ) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  currentUser: UserProfile | null;
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  theme: 'morning' | 'evening';
  toggleTheme: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onLaunchApp,
  onOpenAuth,
  currentUser,
  language,
  setLanguage,
  theme,
  toggleTheme,
}) => {
  const isHindi = language === 'hi';
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const keyMetrics = [
    {
      value: '75',
      labelEn: 'UP Districts Covered',
      labelHi: 'उत्तर प्रदेश के जिले',
    },
    {
      value: '84+',
      labelEn: 'Mapped Ganga & Saryu Ghats',
      labelHi: 'मानचित्रित पावन घाट',
    },
    {
      value: '5 Modes',
      labelEn: 'Bus · Rail · Cab · Air · Stays',
      labelHi: 'यात्रा साधन तुलना',
    },
    {
      value: '1090',
      labelEn: '24x7 Mission Shakti SOS',
      labelHi: 'महिला सुरक्षा सहायता',
    }
  ];

  const featuredDestinations = [
    {
      id: 'ayodhya',
      titleEn: 'Shri Ram Janmabhoomi & Saryu',
      titleHi: 'श्री राम जन्मभूमि व सरयू तट',
      city: isHindi ? 'अयोध्या' : 'Ayodhya',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&q=80',
      distanceEn: '1.8 km from Dham Jn',
      distanceHi: 'स्टेशन से 1.8 किमी',
      statusEn: 'Smooth · 15m wait',
      statusHi: 'सुगम · 15 मि. प्रतीक्षा',
      coords: [26.7956, 82.1943] as [number, number]
    },
    {
      id: 'varanasi',
      titleEn: 'Kashi Vishwanath & 84 Ghats',
      titleHi: 'काशी विश्वनाथ एवं 84 घाट',
      city: isHindi ? 'वाराणसी' : 'Varanasi',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=900&q=80',
      distanceEn: '4.5 km from Cantt',
      distanceHi: 'कैंट से 4.5 किमी',
      statusEn: 'Evening Aarti 18:45',
      statusHi: 'संध्या आरती 18:45',
      coords: [25.3109, 83.0107] as [number, number]
    },
    {
      id: 'agra',
      titleEn: 'Taj Mahal & Bateshwar 101 Temples',
      titleHi: 'ताज महल एवं बटेश्वर 101 मंदिर',
      city: isHindi ? 'आगरा' : 'Agra',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900&q=80',
      distanceEn: 'Expressway Linked',
      distanceHi: 'एक्सप्रेसवे जुड़ाव',
      statusEn: 'Sunrise Entry 06:00',
      statusHi: 'प्रातः प्रवेश 06:00',
      coords: [27.1751, 78.0421] as [number, number]
    },
    {
      id: 'kalinjar',
      titleEn: 'Kalinjar Hill Fort & Deogarh',
      titleHi: 'कालिंजर दुर्ग एवं देवगढ़',
      city: isHindi ? 'बुंदेलखंड यूपी' : 'Bundelkhand UP',
      image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=900&q=80',
      distanceEn: 'Hidden UP Heritage',
      distanceHi: 'अनदेखी यूपी विरासत',
      statusEn: 'Zero Queue · Serene',
      statusHi: 'कतार-मुक्त · शांत',
      coords: [24.996, 80.478] as [number, number]
    }
  ];

  const pillars = [
    {
      index: '01',
      eyebrow: isHindi ? 'परिवहन तुलना' : 'TRANSIT METASEARCH',
      titleEn: 'Transparent Fare Engine',
      titleHi: 'पारदर्शी किराया तुलना',
      descEn: 'Compare UPSRTC Janrath & Volvo buses, IRCTC Vande Bharat trains, verified intercity cabs, and certified dharmashalas in a single unified ledger.',
      descHi: 'UPSRTC बसें, वंदे भारत ट्रेन, इंटरसिटी टैक्सी और प्रमाणित होटलों के वास्तविक समय किराये एक ही स्क्रीन पर देखें।',
      ctaEn: 'Compare Fares',
      ctaHi: 'किराया तुलना खोलें',
      mode: 'compare' as const
    },
    {
      index: '02',
      eyebrow: isHindi ? 'द्विभाषी योजनाकार' : 'TIME-GUARDED COPILOT',
      titleEn: 'Disha AI Travel Concierge',
      titleHi: 'दिशा AI यात्रा सहचर',
      descEn: 'Build station-return guarded itineraries across 75 Uttar Pradesh districts with bilingual voice dialogue, route timing recalculation, and heritage context.',
      descHi: 'स्टेशन वापसी समय-सीमा के साथ अयोध्या, काशी व 75 जिलों की योजना बनाएं और हिन्दी या अंग्रेज़ी में बोलकर संवाद करें।',
      ctaEn: 'Open Disha AI',
      ctaHi: 'दिशा AI से पूछें',
      mode: 'fullchat' as const
    },
    {
      index: '03',
      eyebrow: isHindi ? 'नागरिक सुरक्षा' : 'MISSION SHAKTI 1090',
      titleEn: 'Emergency Safety Network',
      titleHi: 'महिला एवं यात्री सुरक्षा',
      descEn: 'Hands-free voice keyword distress trigger, instant audible siren deterrent, 5-digit live GPS location beacon, and UP Police Pink Booth directory.',
      descHi: 'आवाज़ पहचान एसओएस अलर्ट, 5-अंकों का लाइव जीपीएस कोड, आपातकालीन सायरन और यूपी पुलिस पिंक बूथ निर्देशिका।',
      ctaEn: 'Safety Console',
      ctaHi: 'सुरक्षा केंद्र खोलें',
      mode: 'safety' as const
    }
  ];

  const quickLaunchRoutes = [
    {
      num: '01',
      duration: '3 HRS',
      titleEn: 'Kashi Express · Station Return',
      titleHi: '3-घंटे काशी एक्सप्रेस (स्टेशन वापसी)',
      descEn: 'Cantt Railway Station -> Vishwanath Dham -> Evening Aarti',
      descHi: 'कैंट स्टेशन से विश्वनाथ धाम व शाम गंगा आरती',
      mode: 'fullchat' as const,
      promptEn: 'I have 3 hours in Varanasi near Cantt railway station and need to return in 3 hours. Plan an itinerary covering Kashi Vishwanath, ghats, and street food.',
      promptHi: 'मेरे पास 3 घंटे का समय है, कैंट रेलवे स्टेशन के पास हूँ और 3 घंटे में वापस पहुँचना है। काशी विश्वनाथ, घाट और स्ट्रीट फूड का स्मार्ट रूट प्लान बनाओ।'
    },
    {
      num: '02',
      duration: '4 HRS',
      titleEn: 'Ayodhya Ram Path & Saryu',
      titleHi: '4-घंटे अयोध्या धाम व सरयू आरती',
      descEn: 'Ram Janmabhoomi -> Hanumangarhi -> Kanak Bhawan -> Naya Ghat',
      descHi: 'श्री राम जन्मभूमि, हनुमानगढ़ी, कनक भवन व सरयू',
      mode: 'fullchat' as const,
      promptEn: 'I have 4 hours in Ayodhya. Plan a time-based route for Ram Mandir, Hanumangarhi, and Saryu Aarti.',
      promptHi: 'अयोध्या में 4 घंटे का समय है, राम मंदिर, हनुमान गढ़ी और सरयू आरती का टाइमलाइन रूट बनाएं।'
    },
    {
      num: '03',
      duration: 'LIVE',
      titleEn: 'Lucknow to Varanasi Fares',
      titleHi: 'लखनऊ से वाराणसी यात्रा किराया तुलना',
      descEn: 'Compare UPSRTC AC Buses, Vande Bharat Express & Cabs',
      descHi: 'UPSRTC बस, वंदे भारत ट्रेन और कैब किराया तुलना',
      mode: 'compare' as const,
      promptEn: 'Compare bus, train and cab prices from Lucknow to Varanasi.',
      promptHi: 'लखनऊ से वाराणसी के लिए बस, ट्रेन और कैब के किराये की तुलना करें।'
    },
    {
      num: '04',
      duration: '5 HRS',
      titleEn: 'Agra Taj & Bateshwar Trail',
      titleHi: 'आगरा ताज एवं बटेश्वर 101 घाट परिपथ',
      descEn: 'Taj East Gate -> Baby Taj -> Crescent Yamuna 101 Temples',
      descHi: 'ताज महल, बेबी ताज व बटेश्वर यमुना घाट दर्शन',
      mode: 'upsites' as const,
      promptEn: '',
      promptHi: ''
    }
  ];

  const faqs = [
    {
      qEn: 'How is Darshan 360° built specifically for Uttar Pradesh travelers?',
      qHi: 'दर्शन 360° उत्तर प्रदेश के यात्रियों के लिए विशेष कैसे है?',
      aEn: 'Unlike generic booking portals, Darshan 360° unites all 75 districts of Uttar Pradesh—covering Ayodhya, Kashi, Mathura, Agra, Lucknow, Prayagraj, and lesser-known heritage forts like Kalinjar and Deogarh—with live ghat aarti timings, UPSRTC/IRCTC fare comparison, and Mission Shakti 1090 safety.',
      aHi: 'सामान्य ऐप्स से अलग, दर्शन 360° उत्तर प्रदेश के सभी 75 जिलों—अयोध्या, काशी, मथुरा, आगरा, लखनऊ, प्रयागराज व कालिंजर/देवगढ़ जैसी धरोहरों—को लाइव आरती समय, किराया तुलना व 1090 सुरक्षा से जोड़ता है।'
    },
    {
      qEn: 'How does the Multimodal Fare Comparison work?',
      qHi: 'मल्टीमॉडल किराया तुलना कैसे कार्य करती है?',
      aEn: 'It aggregates schedules across UPSRTC Janrath/Volvo buses, Indian Railways expresses including Vande Bharat, intercity cabs, and certified hotels side by side without juggling multiple apps.',
      aHi: 'यह एक ही स्थान पर UPSRTC बसों, वंदे भारत/एक्सप्रेस ट्रेनों, टैक्सी और प्रमाणित होटलों का किराया व समय स्पष्ट रूप से दिखाता है।'
    },
    {
      qEn: 'How does Mission Shakti 1090 live protection protect solo pilgrims?',
      qHi: 'मिशन शक्ति 1090 लाइव सुरक्षा यात्रियों की रक्षा कैसे करती है?',
      aEn: 'You can generate a 5-digit live GPS beacon code for family members, activate hands-free voice distress detection ("I am in danger" or "बचाओ"), trigger an audible siren, and inspect nearby UP Police Pink Booths.',
      aHi: 'यात्री परिवार के लिए 5-अंकों का लाइव जीपीएस कोड बना सकते हैं, वॉयस एसओएस सक्रिय कर सकते हैं और निकटतम यूपी पुलिस पिंक बूथ देख सकते हैं।'
    }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      onLaunchApp('upsites');
      return;
    }
    onLaunchApp('fullchat', `Plan a detailed Uttar Pradesh guide for ${searchQuery.trim()}.`);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col font-sans selection:bg-[var(--accent-primary)] selection:text-white">
      {/* 1. Architectural Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--bg-primary)]/90 border-b border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Crest */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onLaunchApp('home')}>
            <div className="w-9 h-9 rounded-lg bg-white p-1 border border-[var(--glass-border)] flex-shrink-0">
              <img src={darshanLogo} alt="Darshan 360 Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-base sm:text-lg font-bold tracking-tight font-display text-[var(--text-primary)]">
                DARSHAN 360°
              </span>
              <span className="hidden sm:inline-block h-3.5 w-px bg-[var(--glass-border)] self-center" />
              <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                {isHindi ? 'उत्तर प्रदेश' : 'Uttar Pradesh'}
              </span>
            </div>
          </div>

          {/* Clean Text Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[var(--text-secondary)]">
            <button onClick={() => onLaunchApp('upsites')} className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">
              {isHindi ? 'यूपी धरोहर' : 'UP Heritage'}
            </button>
            <button onClick={() => onLaunchApp('fullmap')} className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">
              {isHindi ? 'मानचित्र' : 'Interactive Map'}
            </button>
            <button onClick={() => onLaunchApp('compare')} className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">
              {isHindi ? 'किराया तुलना' : 'Compare Fares'}
            </button>
            <button onClick={() => onLaunchApp('news')} className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">
              {isHindi ? 'लाइव बुलेटिन' : 'Dispatches'}
            </button>
            <button onClick={() => onLaunchApp('safety')} className="text-rose-700 dark:text-rose-400 hover:underline transition-colors cursor-pointer">
              {isHindi ? 'सुरक्षा 1090' : 'Safety 1090'}
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-lg border border-[var(--glass-border)] bg-[var(--card-bg)] p-0.5 text-[11px] font-semibold">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-md transition cursor-pointer ${
                  language === 'en' ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`px-2 py-1 rounded-md transition cursor-pointer ${
                  language === 'hi' ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                हिं
              </button>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition cursor-pointer"
              title={theme === 'morning' ? 'Evening Obsidian Mode' : 'Morning Sandstone Mode'}
            >
              {theme === 'morning' ? <Sunrise className="w-4 h-4 text-[var(--accent-primary)]" /> : <Moon className="w-4 h-4 text-[var(--accent-primary)]" />}
            </button>

            {currentUser ? (
              <button
                onClick={() => onOpenAuth('signin')}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--glass-border)] bg-[var(--card-bg)] text-xs font-semibold cursor-pointer"
              >
                <img
                  src={currentUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(currentUser.displayName || 'Yatri')}`}
                  alt="User"
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="hidden sm:inline max-w-[70px] truncate">
                  {currentUser.displayName?.split(' ')[0] || 'Yatri'}
                </span>
              </button>
            ) : (
              <button
                onClick={() => onOpenAuth('signin')}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--glass-border)] bg-[var(--card-bg)] text-xs font-semibold hover:border-[var(--accent-primary)] transition cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{isHindi ? 'लॉग इन' : 'Sign In'}</span>
              </button>
            )}

            <button
              onClick={() => onLaunchApp('home')}
              className="px-3.5 sm:px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-white font-semibold text-xs hover:opacity-95 active:scale-[0.98] transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isHindi ? 'ऐप खोलें' : 'Open App'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Asymmetric Split Editorial Hero */}
      <section className="border-b border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 7 Cols: Typography, Search, Key Services */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                <Landmark className="w-3.5 h-3.5" />
                <span>
                  {isHindi
                    ? 'उत्तर प्रदेश यात्रा एवं तीर्थाटन सहायता प्रणाली'
                    : 'Uttar Pradesh Travel & Pilgrimage Support System'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold font-editorial tracking-tight text-[var(--text-primary)] leading-[1.1]">
                {isHindi ? (
                  <>
                    पावन घाटों से अजेय दुर्गों तक,{' '}
                    <span className="italic font-normal text-[var(--accent-primary)]">
                      उत्तर प्रदेश की संपूर्ण यात्रा।
                    </span>
                  </>
                ) : (
                  <>
                    From Eternal Ghats to{' '}
                    <span className="italic font-normal text-[var(--accent-primary)]">
                      Hidden Fortresses.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
                {isHindi
                  ? 'अयोध्या, काशी, मथुरा, आगरा, लखनऊ, प्रयागराज और बुंदेलखंड के 75 जिलों के लिए इंटरैक्टिव मानचित्र, लाइव आरती समय, किराया तुलना और मिशन शक्ति 1090 सुरक्षा का एकीकृत मंच।'
                  : 'Navigate all 75 districts of Uttar Pradesh with precision route maps, live Ganga & Saryu Aarti schedules, UPSRTC/IRCTC fare comparison, and 24x7 Mission Shakti 1090 safety.'}
              </p>

              {/* Clean Search Form */}
              <form onSubmit={handleSearchSubmit} className="max-w-xl">
                <div className="surface-card rounded-2xl p-1.5 pl-4 flex items-center gap-2 focus-within:border-[var(--accent-primary)]">
                  <Search className="w-4 h-4 text-[var(--text-secondary)] flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isHindi
                        ? 'कहाँ जाना चाहते हैं? (अयोध्या, वाराणसी, कालिंजर, आगरा...)'
                        : 'Where in Uttar Pradesh? (Ayodhya, Kashi, Agra, Kalinjar...)'
                    }
                    className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none py-2.5 min-w-0"
                  />
                  <button
                    type="submit"
                    className="px-4 sm:px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:opacity-95 transition"
                  >
                    <span>{isHindi ? 'खोजें' : 'Explore'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>

              {/* Compact Hairline Service Links */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[
                  { label: isHindi ? 'बस किराया' : 'Buses', icon: Bus, mode: 'compare' as const, prompt: 'bus' },
                  { label: isHindi ? 'ट्रेनें' : 'Trains', icon: Train, mode: 'compare' as const, prompt: 'train' },
                  { label: isHindi ? 'टैक्सी' : 'Cabs', icon: Car, mode: 'compare' as const, prompt: 'cab' },
                  { label: isHindi ? 'होटल' : 'Stays', icon: Building, mode: 'compare' as const, prompt: 'hotel' },
                  { label: isHindi ? 'यूपी मैप' : '360° Map', icon: MapIcon, mode: 'fullmap' as const },
                  { label: isHindi ? '1090 सुरक्षा' : '1090 SOS', icon: ShieldAlert, mode: 'safety' as const, danger: true },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <button
                      key={chip.label}
                      onClick={() => onLaunchApp(chip.mode, chip.prompt)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 cursor-pointer transition ${
                        chip.danger
                          ? 'border-rose-700/30 text-rose-700 dark:text-rose-400 hover:bg-rose-700/5'
                          : 'border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Ruled Metric Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[var(--glass-border)]">
                {keyMetrics.map((m) => (
                  <div key={m.value}>
                    <div className="text-xl sm:text-2xl font-semibold font-display tabular-nums text-[var(--text-primary)]">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)] mt-0.5 leading-snug">
                      {isHindi ? m.labelHi : m.labelEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Editorial Photography Composition */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden border border-[var(--glass-border)] shadow-xl aspect-[4/4.6] sm:aspect-[16/10] lg:aspect-[4/4.8]">
                  <img
                    src="https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1100&q=80"
                    alt="Kashi Varanasi Sunrise Ghats"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                </div>

                {/* Grounded Architectural Telemetry Caption Card */}
                <div
                  onClick={() => onLaunchApp('news')}
                  className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 rounded-2xl bg-[var(--card-bg)]/95 backdrop-blur-md border border-[var(--glass-border)] p-4 shadow-lg cursor-pointer hover:border-[var(--accent-primary)] transition"
                >
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                    <span className="flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{isHindi ? 'लाइव घाट समय' : 'Daily Ghat Dispatch'}</span>
                    </span>
                    <span className="tabular-nums text-[var(--text-secondary)]">18:45 IST</span>
                  </div>
                  <p className="text-sm font-semibold font-editorial text-[var(--text-primary)] mt-1">
                    {isHindi ? 'दशाश्वमेध गंगा आरती एवं सरयू आरती' : 'Dashashwamedh & Saryu Maha Aarti'}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] mt-1.5">
                    <span>{isHindi ? 'सुगम कतार · ~15 मिनट' : 'Smooth entry · ~15m wait'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Destinations Gallery */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--glass-border)] pb-4">
          <div>
            <span className="text-[11px] uppercase font-semibold tracking-[0.16em] text-[var(--accent-primary)]">
              {isHindi ? 'प्रमुख व अनदेखे गंतव्य' : 'Curated Circuits'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold font-editorial text-[var(--text-primary)] mt-1">
              {isHindi ? 'उत्तर प्रदेश की पावन व ऐतिहासिक धरोहर' : 'Explore Across Uttar Pradesh'}
            </h2>
          </div>
          <button
            onClick={() => onLaunchApp('upsites')}
            className="text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>{isHindi ? 'संपूर्ण यूपी एटलस देखें' : 'Open Full UP Atlas'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredDestinations.map((dest) => (
            <div
              key={dest.id}
              onClick={() => onLaunchApp('upsites')}
              className="surface-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={dest.image}
                    alt={dest.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                    <span className="text-[10px] uppercase tracking-[0.14em] font-semibold text-white/80 block">
                      {dest.city}
                    </span>
                    <h3 className="text-base font-semibold font-editorial leading-snug mt-0.5 truncate">
                      {isHindi ? dest.titleHi : dest.titleEn}
                    </h3>
                  </div>
                </div>

                <div className="p-3.5 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-[var(--accent-primary)] flex-shrink-0" />
                    <span className="truncate">{isHindi ? dest.distanceHi : dest.distanceEn}</span>
                  </span>
                  <span className="font-semibold text-[var(--text-primary)] tabular-nums flex-shrink-0">
                    {isHindi ? dest.statusHi : dest.statusEn}
                  </span>
                </div>
              </div>

              <div className="px-3.5 py-2.5 border-t border-[var(--glass-border)] flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--accent-primary)] flex items-center gap-1">
                  <span>{isHindi ? 'विस्तृत डोजियर' : 'View Dossier'}</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onLaunchApp('fullchat', `Tell me historical details, timings, and a route for ${dest.city} - ${dest.titleEn}`);
                  }}
                  className="text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {isHindi ? 'दिशा AI' : 'Ask Disha'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Three Unified Support Systems (Numbered Architectural Cards) */}
      <section className="py-12 sm:py-16 bg-[var(--bg-secondary)]/70 border-y border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase font-semibold tracking-[0.16em] text-[var(--accent-primary)]">
              {isHindi ? 'एकीकृत यात्रा ढांचा' : 'Platform Architecture'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold font-editorial text-[var(--text-primary)] mt-1">
              {isHindi ? 'यात्रा नियोजन, किराया व सुरक्षा एक ही स्थान पर' : 'Three Integrated Support Pillars'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pillars.map((p) => (
              <div
                key={p.index}
                onClick={() => onLaunchApp(p.mode)}
                className="surface-card rounded-2xl p-6 flex flex-col justify-between cursor-pointer group hover:border-[var(--accent-primary)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)]">
                    <span>{p.eyebrow}</span>
                    <span className="tabular-nums text-[var(--accent-primary)]">{p.index}</span>
                  </div>
                  <h3 className="text-xl font-semibold font-editorial text-[var(--text-primary)]">
                    {isHindi ? p.titleHi : p.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isHindi ? p.descHi : p.descEn}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--glass-border)] flex items-center justify-between text-xs font-semibold text-[var(--accent-primary)]">
                  <span>{isHindi ? p.ctaHi : p.ctaEn}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. One-Tap Station Itineraries + Editorial FAQ Split */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Station Return Express Routes */}
          <div className="lg:col-span-6 space-y-4">
            <div className="border-b border-[var(--glass-border)] pb-3">
              <span className="text-[11px] uppercase font-semibold tracking-[0.16em] text-[var(--accent-primary)]">
                {isHindi ? 'त्वरित मार्ग' : 'Express Circuits'}
              </span>
              <h2 className="text-2xl font-semibold font-editorial text-[var(--text-primary)] mt-1">
                {isHindi ? '1-क्लिक स्टेशन-वापसी योजनाएं' : 'Station-Timed Itineraries'}
              </h2>
            </div>

            <div className="surface-card rounded-2xl divide-y divide-[var(--glass-border)] overflow-hidden">
              {quickLaunchRoutes.map((route) => (
                <button
                  key={route.num}
                  onClick={() =>
                    onLaunchApp(
                      route.mode,
                      route.promptEn ? (isHindi ? route.promptHi : route.promptEn) : undefined
                    )
                  }
                  className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-[var(--bg-secondary)]/60 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="text-xs font-semibold tabular-nums text-[var(--text-muted)] pt-0.5">
                      {route.num}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                          {isHindi ? route.titleHi : route.titleEn}
                        </h3>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--text-secondary)] tabular-nums">
                          {route.duration}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5 truncate">
                        {isHindi ? route.descHi : route.descEn}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Minimalist Editorial FAQ */}
          <div className="lg:col-span-6 space-y-4">
            <div className="border-b border-[var(--glass-border)] pb-3">
              <span className="text-[11px] uppercase font-semibold tracking-[0.16em] text-[var(--accent-primary)]">
                {isHindi ? 'सामान्य प्रश्न' : 'Traveler Guide'}
              </span>
              <h2 className="text-2xl font-semibold font-editorial text-[var(--text-primary)] mt-1">
                {isHindi ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
              </h2>
            </div>

            <div className="surface-card rounded-2xl divide-y divide-[var(--glass-border)] overflow-hidden">
              {faqs.map((faq, idx) => (
                <div key={idx}>
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full p-4 text-left font-semibold text-sm text-[var(--text-primary)] flex items-center justify-between gap-3 cursor-pointer hover:bg-[var(--bg-secondary)]/40 transition-colors"
                  >
                    <span>{isHindi ? faq.qHi : faq.qEn}</span>
                    <ChevronRight
                      className={`w-4 h-4 text-[var(--accent-primary)] transition-transform flex-shrink-0 ${
                        activeFaq === idx ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {activeFaq === idx && (
                    <div className="px-4 pb-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {isHindi ? faq.aHi : faq.aEn}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Institutional Footer */}
      <footer className="mt-auto border-t border-[var(--glass-border)] bg-[var(--card-bg)] py-8 text-xs text-[var(--text-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={darshanLogo} alt="Darshan 360°" className="h-8 w-auto object-contain" />
              <div>
                <span className="font-bold text-sm text-[var(--text-primary)] font-display block">
                  DARSHAN 360° • UTTAR PRADESH
                </span>
                <span className="text-[11px] text-[var(--text-secondary)]">
                  Uttar Pradesh Travel &amp; Pilgrimage Support System
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold tabular-nums">
              <a href="tel:18001805145" className="flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-primary)]">
                <PhoneCall className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span>UP Tourism 1800-180-5145</span>
              </a>
              <span className="text-rose-700 dark:text-rose-400">1090 Women Power Line</span>
              <span>112 Police</span>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--glass-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px]">
            <p>© {new Date().getFullYear()} Darshan 360° Uttar Pradesh. All rights reserved.</p>
            <p>75 Districts · Sacred Ghats · Expressways · Mission Shakti 1090</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
