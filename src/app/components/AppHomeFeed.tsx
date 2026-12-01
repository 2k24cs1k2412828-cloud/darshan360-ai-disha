import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  Map as MapIcon,
  Scale,
  MessageSquare,
  ShieldAlert,
  ArrowRight,
  Search,
  Bus,
  Train,
  Car,
  Flame,
  Clock,
  ChevronRight,
  Route,
  Mic,
  Volume2,
  VolumeX,
  Compass,
  Newspaper,
  Landmark,
  ArrowUpRight
} from 'lucide-react';
import { type UserProfile } from '../services/firebaseAuthService';

interface AppHomeFeedProps {
  onNavigateTab: (
    tab: 'home' | 'map' | 'sites' | 'compare' | 'chat' | 'safety' | 'copilot',
    prompt?: string
  ) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  currentUser: UserProfile | null;
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  theme: 'morning' | 'evening';
  toggleTheme: () => void;
  onSelectPlaceForChat?: (prompt: string) => void;
  onFocusMapLocation?: (coords: [number, number]) => void;
}

export const AppHomeFeed: React.FC<AppHomeFeedProps> = ({
  onNavigateTab,
  currentUser,
  language,
  onFocusMapLocation,
}) => {
  const isHindi = language === 'hi';
  const [searchQuery, setSearchQuery] = useState('');
  const [isPlayingChant, setIsPlayingChant] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  const playBellStroke = () => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const now = ctx.currentTime;
      const playTone = (freq: number, vol: number, dur: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur);
      };

      playTone(432, 0.1, 2.2);
      playTone(864, 0.04, 1.4);
      playTone(1296, 0.02, 0.8);
    } catch {
      // Audio playback blocked before user gesture
    }
  };

  const toggleTempleChant = () => {
    if (isPlayingChant) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setIsPlayingChant(false);
    } else {
      playBellStroke();
      intervalRef.current = window.setInterval(playBellStroke, 3200);
      setIsPlayingChant(true);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const curatedDestinations = [
    {
      id: 'ayodhya',
      nameEn: 'Ayodhya Dham',
      nameHi: 'अयोध्या धाम',
      districtEn: 'Ayodhya • 15m wait',
      districtHi: 'अयोध्या • 15 मि. प्रतीक्षा',
      subtitleEn: 'Shri Ram Janmabhoomi & Saryu',
      subtitleHi: 'श्री राम जन्मभूमि व सरयू',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&q=80',
      category: isHindi ? 'तीर्थ धाम' : 'Sacred Shrine',
      coordinates: [26.7956, 82.1943] as [number, number]
    },
    {
      id: 'varanasi',
      nameEn: 'Kashi & 84 Ghats',
      nameHi: 'काशी एवं 84 घाट',
      districtEn: 'Varanasi • Aarti 18:45',
      districtHi: 'वाराणसी • आरती 18:45',
      subtitleEn: 'Vishwanath Corridor & Ganga',
      subtitleHi: 'विश्वनाथ धाम व गंगा आरती',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=900&q=80',
      category: isHindi ? 'ज्योतिर्लिंग' : 'Jyotirlinga',
      coordinates: [25.3109, 83.0107] as [number, number]
    },
    {
      id: 'agra',
      nameEn: 'Agra & Bateshwar',
      nameHi: 'आगरा एवं बटेश्वर',
      districtEn: 'Agra • UNESCO + 101 Ghats',
      districtHi: 'आगरा • ताज व 101 घाट',
      subtitleEn: 'Taj Mahal, Sikri & Yamuna',
      subtitleHi: 'ताज, सीकरी व यमुना मंदिर',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900&q=80',
      category: isHindi ? 'विश्व धरोहर' : 'Heritage',
      coordinates: [27.1751, 78.0421] as [number, number]
    },
    {
      id: 'lucknow',
      nameEn: 'Awadh Heritage',
      nameHi: 'अवध विरासत',
      districtEn: 'Lucknow • Open Daily',
      districtHi: 'लखनऊ • खुला परिसर',
      subtitleEn: 'Bara Imambara & Rumi Gate',
      subtitleHi: 'बड़ा इमामबाड़ा व रूमी द्वार',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=900&q=80',
      category: isHindi ? 'स्थापत्य' : 'Architecture',
      coordinates: [26.869, 80.9128] as [number, number]
    },
    {
      id: 'kalinjar',
      nameEn: 'Jhansi & Kalinjar',
      nameHi: 'झांसी व कालिंजर',
      districtEn: 'Bundelkhand UP • Peaceful',
      districtHi: 'बुंदेलखंड यूपी • शांत',
      subtitleEn: 'Hill Forts & 500 CE Deogarh',
      subtitleHi: 'वीर दुर्ग व गुप्तकालीन देवगढ़',
      image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=900&q=80',
      category: isHindi ? 'अनदेखा रत्न' : 'Hidden Gem',
      coordinates: [24.996, 80.478] as [number, number]
    },
    {
      id: 'mathura',
      nameEn: 'Mathura & Vrindavan',
      nameHi: 'मथुरा व वृंदावन',
      districtEn: 'Braj Bhoomi • Smooth',
      districtHi: 'ब्रजभूमि • सुगम',
      subtitleEn: 'Bankey Bihari & Prem Mandir',
      subtitleHi: 'बांके बिहारी व प्रेम मंदिर',
      image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=900&q=80',
      category: isHindi ? 'ब्रज परिक्रमा' : 'Braj Circuit',
      coordinates: [27.5816, 77.6974] as [number, number]
    }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      onNavigateTab('sites');
      return;
    }
    onNavigateTab('chat', `Plan a detailed Uttar Pradesh guide for ${searchQuery.trim()}.`);
  };

  const firstName = currentUser?.displayName?.split(' ')[0];

  const quickTools = [
    {
      id: 'sites',
      labelEn: 'UP Atlas',
      labelHi: 'यूपी एटलस',
      subEn: '75 Districts',
      subHi: 'धरोहर सूची',
      icon: Landmark,
      action: () => onNavigateTab('sites')
    },
    {
      id: 'map',
      labelEn: 'Route Map',
      labelHi: 'मानचित्र',
      subEn: 'GPS & Ghats',
      subHi: 'रूट खोजें',
      icon: MapIcon,
      action: () => onNavigateTab('map')
    },
    {
      id: 'compare',
      labelEn: 'Compare Fares',
      labelHi: 'किराया तुलना',
      subEn: 'Bus · Train · Cab',
      subHi: 'यूपी परिवहन',
      icon: Scale,
      action: () => onNavigateTab('compare')
    },
    {
      id: 'dispatches',
      labelEn: 'Live Crowd',
      labelHi: 'भीड़ स्थिति',
      subEn: '25+ Districts',
      subHi: 'बुलेटिन',
      icon: Newspaper,
      action: () => onNavigateTab('home', 'news')
    },
    {
      id: 'copilot',
      labelEn: 'Trip Copilot',
      labelHi: 'कोपायलट',
      subEn: 'Time Guard',
      subHi: 'यात्रा योजना',
      icon: Route,
      action: () => onNavigateTab('copilot')
    }
  ];

  const expressItineraries = [
    {
      num: '01',
      duration: '3h',
      titleEn: 'Kashi Express · Station Return',
      titleHi: '3-घंटे काशी एक्सप्रेस · स्टेशन वापसी',
      subEn: 'Varanasi Cantt -> Kashi Vishwanath -> Dashashwamedh Aarti',
      subHi: 'कैंट स्टेशन से विश्वनाथ धाम व शाम गंगा आरती',
      prompt:
        'I have 3 hours in Varanasi near Cantt railway station and need to return in 3 hours. Plan an itinerary covering Kashi Vishwanath, ghats, and street food.'
    },
    {
      num: '02',
      duration: '4h',
      titleEn: 'Ayodhya Dham Temple Loop',
      titleHi: '4-घंटे अयोध्या धाम व सरयू आरती',
      subEn: 'Ram Janmabhoomi -> Hanumangarhi -> Saryu Naya Ghat',
      subHi: 'श्री राम जन्मभूमि, हनुमानगढ़ी व सरयू नया घाट',
      prompt:
        'I have 4 hours in Ayodhya. Plan a time-based route for Ram Mandir, Hanumangarhi, and Saryu Aarti.'
    },
    {
      num: '03',
      duration: '5h',
      titleEn: 'Lucknow Awadh & Culinary Walk',
      titleHi: 'लखनऊ अवध धरोहर व स्वाद वॉक',
      subEn: 'Bara Imambara -> Rumi Darwaza -> Chowk Food Alley',
      subHi: 'बड़ा इमामबाड़ा, रूमी दरवाज़ा व चौक व्यंजन गली',
      prompt:
        'Create a 4-hour Lucknow heritage and food trail from Charbagh station covering Bara Imambara, Rumi Darwaza and traditional Chowk cuisine.'
    }
  ];

  return (
    <div className="w-full min-h-full bg-[var(--bg-primary)]">
      <div className="max-w-xl lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-10 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* LEFT / MAIN COLUMN: Search, Tools, Photo Stories & Quick Plans */}
          <div className="lg:col-span-8 space-y-7">
            {/* Editorial Welcome + Unified Search */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  <Compass className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span>
                    {isHindi
                      ? `उत्तर प्रदेश · 75 जनपद${firstName ? ` · स्वागत है, ${firstName}` : ''}`
                      : `Uttar Pradesh · 75 Districts${firstName ? ` · Welcome, ${firstName}` : ''}`}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[var(--text-secondary)] tabular-nums">
                  {isHindi ? 'संध्या आरती 18:45 IST' : 'Evening Aarti · 18:45 IST'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight font-editorial text-[var(--text-primary)] leading-[1.18]">
                {isHindi ? (
                  <>
                    उत्तर प्रदेश की पावन व ऐतिहासिक यात्रा{' '}
                    <span className="italic font-normal text-[var(--accent-primary)]">
                      कहाँ से शुरू करें?
                    </span>
                  </>
                ) : (
                  <>
                    Plan your journey across{' '}
                    <span className="italic font-normal text-[var(--accent-primary)]">
                      Uttar Pradesh.
                    </span>
                  </>
                )}
              </h1>

              {/* Tactile Elevated Search Pill */}
              <form onSubmit={handleSearchSubmit} className="pt-1">
                <div className="surface-card rounded-2xl p-1.5 pl-4 flex items-center gap-2 focus-within:border-[var(--accent-primary)]">
                  <Search className="w-4 h-4 text-[var(--text-secondary)] flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isHindi
                        ? 'अयोध्या, काशी, आगरा, ट्रेन या मंदिर खोजें...'
                        : 'Search destinations, temples, routes or fares...'
                    }
                    className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none py-2 min-w-0"
                  />
                  <button
                    type="button"
                    onClick={() => onNavigateTab('chat', 'I want to ask something using voice.')}
                    className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
                    title={isHindi ? 'बोलकर खोजें' : 'Ask Disha by voice'}
                    aria-label="Voice Search"
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold tracking-wide hover:opacity-95 active:scale-[0.98] transition cursor-pointer flex items-center gap-1.5"
                  >
                    <span>{isHindi ? 'खोजें' : 'Plan'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>

              {/* Quick Navigation Dock Strip */}
              <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1 pt-1">
                {quickTools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.id}
                      onClick={tool.action}
                      className="surface-card flex-shrink-0 lg:flex-1 min-w-[116px] sm:min-w-0 rounded-2xl p-3 text-left flex flex-col justify-between gap-2.5 hover:border-[var(--accent-primary)]/40 active:scale-[0.98] transition cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] text-[var(--accent-primary)] flex items-center justify-center group-hover:bg-[var(--accent-primary)] group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)] leading-tight">
                          {isHindi ? tool.labelHi : tool.labelEn}
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 truncate">
                          {isHindi ? tool.subHi : tool.subEn}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Curated Circuits: Native Horizontal Swipe Carousel on Mobile -> Clean Editorial Grid on Desktop */}
            <section className="space-y-3.5">
              <div className="flex items-end justify-between border-b border-[var(--glass-border)] pb-2.5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    {isHindi ? 'चयनित परिपथ' : 'Featured Destinations'}
                  </span>
                  <h2 className="text-lg sm:text-xl font-semibold font-editorial text-[var(--text-primary)]">
                    {isHindi ? 'उत्तर प्रदेश के प्रमुख धाम व धरोहर' : 'Iconic & Hidden Uttar Pradesh'}
                  </h2>
                </div>
                <button
                  onClick={() => onNavigateTab('sites')}
                  className="text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer pb-0.5"
                >
                  <span>{isHindi ? 'संपूर्ण एटलस' : 'Full Atlas'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex lg:grid lg:grid-cols-3 gap-3.5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 pb-1">
                {curatedDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    onClick={() => {
                      if (onFocusMapLocation) {
                        onFocusMapLocation(dest.coordinates);
                      } else {
                        onNavigateTab('map');
                      }
                    }}
                    className="snap-start flex-shrink-0 w-[74vw] sm:w-[46vw] lg:w-auto surface-card rounded-2xl overflow-hidden cursor-pointer group active:scale-[0.99] transition flex flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={dest.image}
                        alt={dest.nameEn}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-sm text-[10px] font-medium tracking-wide text-white border border-white/15">
                        {dest.category}
                      </span>
                      <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                        <p className="text-[11px] text-white/80 font-medium truncate">
                          {isHindi ? dest.districtHi : dest.districtEn}
                        </p>
                        <h3 className="text-base font-semibold font-editorial leading-snug truncate">
                          {isHindi ? dest.nameHi : dest.nameEn}
                        </h3>
                      </div>
                    </div>

                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--text-secondary)] truncate flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)] flex-shrink-0" />
                        <span className="truncate">{isHindi ? dest.subtitleHi : dest.subtitleEn}</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* One-Tap Station Return Itineraries (Editorial Row Architecture) */}
            <section className="space-y-3">
              <div className="flex items-end justify-between border-b border-[var(--glass-border)] pb-2.5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    {isHindi ? 'समयबद्ध योजना' : 'Express Routes'}
                  </span>
                  <h2 className="text-lg sm:text-xl font-semibold font-editorial text-[var(--text-primary)]">
                    {isHindi ? 'रेलवे स्टेशन से वापसी टाइमलाइन' : 'Time-Guarded Station Itineraries'}
                  </h2>
                </div>
                <button
                  onClick={() => onNavigateTab('chat')}
                  className="text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer pb-0.5"
                >
                  <span>{isHindi ? 'कस्टम बनाएं' : 'Custom Plan'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="surface-card rounded-2xl divide-y divide-[var(--glass-border)] overflow-hidden">
                {expressItineraries.map((item) => (
                  <button
                    key={item.num}
                    onClick={() => onNavigateTab('chat', item.prompt)}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[var(--bg-secondary)]/70 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="text-xs font-semibold tabular-nums text-[var(--text-muted)] w-5 flex-shrink-0">
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-[var(--text-primary)] truncate group-hover:text-[var(--accent-primary)] transition-colors">
                            {isHindi ? item.titleHi : item.titleEn}
                          </h3>
                          <span className="px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] text-[10px] font-semibold tabular-nums text-[var(--text-secondary)] flex-shrink-0">
                            {item.duration}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                          {isHindi ? item.subHi : item.subEn}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT / SECONDARY COLUMN: Live Ganga Aarti Board, Boarding-Pass Fare Snapshot & 1090 Shield */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-6">
            {/* Live Sacred Aarti & Temple Flow Board */}
            <div
              onClick={() => onNavigateTab('home', 'news')}
              className="rounded-2xl overflow-hidden border border-[var(--glass-border)] bg-[var(--card-bg)] shadow-sm cursor-pointer group"
            >
              <div className="bg-[var(--accent-primary)] text-white p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] font-semibold text-white/85">
                  <span className="flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{isHindi ? 'दैनिक संध्या महाआरती' : 'Live Ghat Schedule'}</span>
                  </span>
                  <span className="tabular-nums flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    18:45 IST
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold font-editorial leading-snug">
                    {isHindi
                      ? 'दशाश्वमेध घाट एवं सरयू नया घाट'
                      : 'Dashashwamedh & Saryu Aarti'}
                  </h3>
                  <p className="text-xs text-white/85 mt-1">
                    {isHindi
                      ? 'कतार प्रतीक्षा ~15 मिनट · सुगम दर्शन उपलब्ध'
                      : 'Queue wait ~15 mins · Boat rides operational'}
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 flex items-center justify-between bg-[var(--card-bg)] text-xs">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleTempleChant();
                  }}
                  className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                >
                  {isPlayingChant ? (
                    <VolumeX className="w-4 h-4 text-[var(--accent-primary)]" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[var(--accent-primary)]" />
                  )}
                  <span>
                    {isPlayingChant
                      ? isHindi
                        ? 'मंदिर घंटा ध्वनि रोकें'
                        : 'Stop Temple Bell'
                      : isHindi
                      ? 'प्रशांत मंदिर घंटा सुनें'
                      : 'Play Temple Bell Ambience'}
                  </span>
                </button>
                <span className="text-[11px] font-semibold text-[var(--accent-primary)] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                  {isHindi ? 'अपडेट' : 'Dispatches'}
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Boarding-Pass Style Multimodal Fare Widget */}
            <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    {isHindi ? 'यूपी किराया तुलना' : 'Fare Metasearch'}
                  </span>
                  <h3 className="text-base font-semibold text-[var(--text-primary)] mt-0.5">
                    Kanpur → Varanasi
                  </h3>
                </div>
                <button
                  onClick={() => onNavigateTab('compare')}
                  className="text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <span>{isHindi ? 'सभी रूट' : 'Compare'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[var(--glass-border)] border border-[var(--glass-border)] rounded-xl bg-[var(--bg-secondary)]/55">
                <button
                  onClick={() => onNavigateTab('compare', 'bus')}
                  className="p-2.5 text-center hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer rounded-l-xl"
                >
                  <Bus className="w-3.5 h-3.5 mx-auto text-[var(--text-secondary)] mb-1" />
                  <span className="text-[10px] text-[var(--text-secondary)] block">UPSRTC</span>
                  <span className="text-sm font-bold tabular-nums text-[var(--text-primary)]">
                    ₹450
                  </span>
                </button>
                <button
                  onClick={() => onNavigateTab('compare', 'train')}
                  className="p-2.5 text-center hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
                >
                  <Train className="w-3.5 h-3.5 mx-auto text-[var(--text-secondary)] mb-1" />
                  <span className="text-[10px] text-[var(--text-secondary)] block">IRCTC</span>
                  <span className="text-sm font-bold tabular-nums text-[var(--text-primary)]">
                    ₹620
                  </span>
                </button>
                <button
                  onClick={() => onNavigateTab('compare', 'cab')}
                  className="p-2.5 text-center hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer rounded-r-xl"
                >
                  <Car className="w-3.5 h-3.5 mx-auto text-[var(--text-secondary)] mb-1" />
                  <span className="text-[10px] text-[var(--text-secondary)] block">Direct Cab</span>
                  <span className="text-sm font-bold tabular-nums text-[var(--text-primary)]">
                    ₹1,850
                  </span>
                </button>
              </div>

              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                {isHindi
                  ? 'वंदे भारत, जनरथ एसी बसें, इंटरसिटी कैब व धर्मशाला किराये की सीधी तुलना।'
                  : 'Compare UPSRTC Janrath buses, Vande Bharat trains, cabs & stays with transparent breakdown.'}
              </p>
            </div>

            {/* Restrained Women Safety 1090 Console Shortcut */}
            <div
              onClick={() => onNavigateTab('safety')}
              className="surface-card rounded-2xl p-4 sm:p-5 border-l-4 border-l-rose-700 cursor-pointer group hover:border-rose-700/60 transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-rose-700 dark:text-rose-400">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>{isHindi ? 'मिशन शक्ति 1090' : 'Mission Shakti 1090'}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {isHindi
                      ? '24x7 महिला सुरक्षा व लाइव ट्रैकिंग'
                      : '24x7 Women Safety & Pink Booths'}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isHindi
                      ? 'वॉयस एसओएस, 5-अंक लाइव जीपीएस शेयरिंग और यूपी पुलिस 1090।'
                      : '5-digit encrypted GPS beacon, voice keyword SOS & Pink Booth directory.'}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-rose-700 flex-shrink-0 mt-0.5" />
              </div>
            </div>

            {/* Disha AI Concierge Card */}
            <button
              onClick={() => onNavigateTab('chat')}
              className="w-full surface-card rounded-2xl p-4 flex items-center justify-between gap-3 text-left hover:border-[var(--accent-primary)] transition cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent-primary)] group-hover:text-white transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    {isHindi ? 'दिशा AI यात्रा मार्गदर्शक' : 'Ask Disha AI Concierge'}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {isHindi
                      ? 'हिन्दी व अंग्रेज़ी वॉयस संवाद उपलब्ध'
                      : 'Hindi & English voice planning assistant'}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
