import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Compass,
  Sparkles,
  Clock,
  ShieldCheck,
  Camera,
  Navigation,
  Search,
  Car,
  Train,
  Plane,
  Layers,
  Info,
  X,
  ExternalLink,
  BookOpen,
  Landmark,
  Share2,
  Calendar,
  CheckCircle2,
  Route,
  ChevronRight,
  PlusCircle,
  HeartHandshake
} from 'lucide-react';
import { toast } from 'sonner';
import { UP_PLACES, type UPPlace } from '../services/uttarPradeshService';

export type UPZoneId =
  | 'ayodhya_awadh'
  | 'kashi_vindhya'
  | 'braj_mughal'
  | 'bundelkhand_up'
  | 'buddhist_terai';

export interface UPSiteDetail {
  id: string;
  upPlaceId: string;
  name: { en: string; hi: string };
  tagline: { en: string; hi: string };
  badge: { en: string; hi: string };
  district: { en: string; hi: string };
  zone: UPZoneId;
  category: 'sacred_shrine' | 'heritage_fort' | 'buddhist_trail' | 'hidden_gem';
  isHiddenGem?: boolean;
  coordinates: [number, number];
  heroImage: string;
  gallery: { url: string; caption: { en: string; hi: string } }[];
  history: {
    dynasty: { en: string; hi: string };
    period: { en: string; hi: string };
    chronicle: { en: string; hi: string };
    asiSignificance: { en: string; hi: string };
  };
  culture: {
    significance: { en: string; hi: string };
    mythology: { en: string; hi: string };
    livingTradition: { en: string; hi: string };
  };
  architecture: {
    style: { en: string; hi: string };
    engineeringHighlights: { en: string[]; hi: string[] };
    architecturalNotes: { en: string; hi: string };
  };
  howToReach: {
    fromHub: { en: string; hi: string };
    nearestRail: { en: string; hi: string };
    nearestAir: { en: string; hi: string };
    roadCondition: { en: string; hi: string };
    taxiEstimate: { en: string; hi: string };
    returnFeasibility: { en: string; hi: string };
  };
  practicalInfo: {
    timings: { en: string; hi: string };
    entryFee: { en: string; hi: string };
    bestSlot: { en: string; hi: string };
    accessibilityScore: number;
    accessibilityNotes: { en: string; hi: string };
    photographyTips: { en: string; hi: string };
    safetyAdvisory: { en: string; hi: string };
  };
  evidenceSources: { title: string; url: string; type: string }[];
}

export const UP_HERITAGE_SITES: UPSiteDetail[] = [
  {
    id: 'ram_mandir_ayodhya',
    upPlaceId: 'ram_mandir_ayodhya',
    name: {
      en: 'Shri Ram Janmabhoomi & Saryu Naya Ghat',
      hi: 'श्री राम जन्मभूमि एवं सरयू नया घाट'
    },
    tagline: {
      en: 'Iconic Nagara sandstone temple complex built without steel alongside timeless Saryu lamps',
      hi: 'बिना लोहे के निर्मित भव्य नागर शैली का श्री राम मंदिर और पावन सरयू नदी की महाआरती'
    },
    badge: { en: 'Ayodhya Dham Corridor', hi: 'अयोध्या धाम तीर्थ' },
    district: { en: 'Ayodhya District, UP', hi: 'अयोध्या जिला, उ.प्र.' },
    zone: 'ayodhya_awadh',
    category: 'sacred_shrine',
    coordinates: [26.7956, 82.1943],
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1000&q=80', caption: { en: 'Grand Nagara Shikhara & Carved Pillars', hi: 'भव्य नागर शिखर और नक्काशीदार स्तंभ' } },
      { url: 'https://images.unsplash.com/photo-1545231027-637d2f6210f8?w=1000&q=80', caption: { en: 'Golden-Lit Evening Devotional Horizon', hi: 'संध्या कालीन आध्यात्मिक प्रकाश' } }
    ],
    history: {
      dynasty: { en: 'Ancient Kosala Mahajanapada & Modern Nagara Revival', hi: 'प्राचीन कोशल महाजनपद एवं आधुनिक नागर पुनरुत्थान' },
      period: { en: 'Vedic Kosala Heritage • New Mandir Consecrated Jan 2024', hi: 'पौराणिक कोशल विरासत • प्राण-प्रतिष्ठा जनवरी 2024' },
      chronicle: {
        en: 'Ayodhya, revered as the birthplace of Maryada Purushottam Bhagwan Shri Ram on the sacred banks of Saryu, stands as one of the seven sacred Sapta Puri liberation cities of Sanatana Dharma.',
        hi: 'सरयू तट पर स्थित अयोध्या मर्यादा पुरुषोत्तम श्रीराम की पावन जन्मभूमि तथा सनातन धर्म की सात मोक्षदायिनी सप्तपुरियों में प्रथम मानी जाती है।'
      },
      asiSignificance: {
        en: 'Designed using traditional Sompura Nagara engineering principles with Bansi Paharpur pink sandstone and copper-clad interlocking joints tailored to endure 1,000+ years.',
        hi: 'बंसी पहाड़पुर के गुलाबी बलुआ पत्थर और तांबे के इंटरलॉकिंग से बिना स्टील के 1,000 वर्षों तक टिकाऊ स्थापत्य के रूप में निर्मित।'
      }
    },
    culture: {
      significance: {
        en: 'Center of Ramayana heritage, soulful Bhajan Sandhya, and record-setting Deepotsav celebrations illuminating Ram Ki Paidi.',
        hi: 'रामायण परंपरा, सरयू आरती और विश्व-प्रसिद्ध दीपोत्सव का विश्व केंद्र।'
      },
      mythology: {
        en: 'Revered across Valmiki Ramayana and Goswami Tulsidas Ramcharitmanas alongside Hanuman Garhi and Kanak Bhawan.',
        hi: 'वाल्मीकि रामायण व रामचरितमानस में वर्णित हनुमानगढ़ी और कनक भवन से घिरा पावन क्षेत्र।'
      },
      livingTradition: {
        en: 'Evening Saryu Aarti at 6:30 PM at Naya Ghat followed by serene ghat parikrama and Prasad seva.',
        hi: 'सायं 6:30 बजे नया घाट पर सरयू महाआरती और कनक भवन दर्शन।'
      }
    },
    architecture: {
      style: { en: '3-Storey Traditional Nagara Shikhara Architecture', hi: 'त्रि-मंजिला पारंपरिक नागर वास्तुकला' },
      engineeringHighlights: {
        en: [
          'Zero iron/steel used; blocks locked with copper pins and groove mortises',
          '392 intricately hand-carved sandstone pillars & 5 ornate mandapas',
          'Surya Tilak optical prism mechanism illuminating Ram Lalla forehead on Ram Navami'
        ],
        hi: [
          'लोहे-सरिया रहित 100% पत्थर और तांबे के जोड़ वाला निर्माण',
          '392 नक्काशीदार स्तंभ व 5 मंडप',
          'रामनवमी पर सूर्य तिलक के लिए विशेष प्रकाश-यांत्रिक प्रणाली'
        ]
      },
      architecturalNotes: {
        en: 'Granite plinth elevates the sanctum above moisture while keeping cool microclimates inside the mandapas.',
        hi: 'ग्रेनाइट चबूतरा नमी से रक्षा करता है और बलुआ पत्थर परिसर को शीतल रखता है।'
      }
    },
    howToReach: {
      fromHub: { en: '135 km (2.2 hrs) East of Lucknow via 4-lane NH-27 Corridor', hi: 'लखनऊ से 135 किमी (2.2 घंटे) NH-27 चार-लेन मार्ग द्वारा' },
      nearestRail: { en: 'Ayodhya Dham Junction (AY) — 1.8 km; Ayodhya Cantt — 7 km', hi: 'अयोध्या धाम जंक्शन — 1.8 किमी; अयोध्या कैंट — 7 किमी' },
      nearestAir: { en: 'Maharishi Valmiki International Airport (AYJ) — 9 km', hi: 'महर्षि वाल्मीकि अंतर्राष्ट्रीय हवाईअड्डा — 9 किमी' },
      roadCondition: { en: 'Smooth widened Bhakti Path & Ram Path with EV golf-cart shuttles', hi: 'भक्ति पथ व राम पथ चौड़े एवं ई-कार्ट युक्त' },
      taxiEstimate: { en: '₹50-100 e-rickshaw inside town; ₹2,200 cab from Lucknow Airport', hi: 'ई-रिक्शा ₹50-100; लखनऊ से कैब ₹2,200' },
      returnFeasibility: { en: 'Easy same-day return from Lucknow by Vande Bharat or NH-27 highway.', hi: 'लखनऊ से एक दिवसीय वापसी अत्यंत सुगम।' }
    },
    practicalInfo: {
      timings: { en: '7:00 AM - 11:30 AM & 2:00 PM - 9:30 PM', hi: 'प्रातः 7:00-11:30 व दोपहर 2:00-9:30 बजे' },
      entryFee: { en: 'Free Darshan (Pre-book free Sugam / Aarti Pass at srjbtkshetra.org)', hi: 'निःशुल्क दर्शन (ऑनलाइन पास srjbtkshetra.org पर)' },
      bestSlot: { en: '7:00 AM morning slot or post-7:30 PM evening darshan', hi: 'प्रातः 7:00 बजे या सायं 7:30 के बाद' },
      accessibilityScore: 10,
      accessibilityNotes: { en: 'Free wheelchairs, ramps, escalators & Pilgrim Facilitation Center lockers provided.', hi: 'व्हीलचेयर, रैंप और निःशुल्क लॉकर केंद्र उपलब्ध।' },
      photographyTips: { en: 'Mobiles must stay in lockers inside Garbhagriha; photograph exterior Ram Path & Saryu ghats.', hi: 'मुख्य मंदिर के अंदर मोबाइल प्रतिबंधित; राम पथ व सरयू घाट पर फोटो लें।' },
      safetyAdvisory: { en: 'Never pay unauthorized agents for Aarti passes; passes are strictly free on official portal.', hi: 'आरती पास पूरी तरह निःशुल्क हैं; किसी दलाल को पैसे न दें।' }
    },
    evidenceSources: [
      { title: 'Shri Ram Janmabhoomi Trust', url: 'https://srjbtkshetra.org/', type: 'Official Portal' },
      { title: 'UP Tourism Ayodhya Guide', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'kashi_vishwanath',
    upPlaceId: 'kashi_vishwanath',
    name: {
      en: 'Shri Kashi Vishwanath Dham & 84 Ghats',
      hi: 'श्री काशी विश्वनाथ धाम एवं 84 गंगा घाट'
    },
    tagline: {
      en: 'Eternal Jyotirlinga Ganga Corridor linking Lalita Ghat directly to Moksha Tirtha Kashi',
      hi: 'ललिता घाट से सीधे ज्योतिर्लिंग को जोड़ने वाला भव्य विश्वनाथ कॉरिडोर व 84 ऐतिहासिक घाट'
    },
    badge: { en: 'Kashi Spiritual Corridor', hi: 'काशी विश्वनाथ कॉरिडोर' },
    district: { en: 'Varanasi (Kashi), UP', hi: 'वाराणसी (काशी), उ.प्र.' },
    zone: 'kashi_vindhya',
    category: 'sacred_shrine',
    coordinates: [25.3109, 83.0107],
    heroImage: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1000&q=80', caption: { en: 'Morning Sunrise Boats & Ganga Aarti Steps', hi: 'प्रातःकालीन नौका विहार व गंगा घाट' } },
      { url: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?w=1000&q=80', caption: { en: 'Ancient Waterfront Sandstone Facades', hi: 'काशी के ऐतिहासिक बलुआ पत्थर तट' } }
    ],
    history: {
      dynasty: { en: 'Vedic Kashi • Maharani Ahilyabai Holkar (1780) • 2021 Corridor Expansion', hi: 'वैदिक काशी • अहिल्याबाई होलकर (1780) • 2021 धाम विस्तार' },
      period: { en: 'Continuous 3,000+ years sacred heritage • Current Shrine 1780 CE', hi: '3,000+ वर्षों की अविरल परंपरा • वर्तमान मंदिर 1780 ई.' },
      chronicle: {
        en: 'One of the 12 sacred Jyotirlingas of Lord Shiva. The present temple was rebuilt in 1780 by Devi Ahilyabai Holkar of Indore and gilded by Maharaja Ranjit Singh in 1839.',
        hi: 'द्वादश ज्योतिर्लिंगों में प्रमुख काशी विश्वनाथ का वर्तमान स्वरूप 1780 में महारानी अहिल्याबाई होलकर ने बनवाया और महाराजा रणजीत सिंह ने स्वर्ण शिखर मढ़वाया।'
      },
      asiSignificance: {
        en: 'The 50,000 sq m Kashi Vishwanath Dham unites heritage shrines with Chunar sandstone pavilions opening straight onto the Ganga riverfront.',
        hi: 'चुनार के बलुआ पत्थर से निर्मित नया धाम सीधे गंगा माता के तट से मंदिर परिसर को जोड़ता है।'
      }
    },
    culture: {
      significance: {
        en: 'Global center of Sanskrit scholarship, Hindustani classical gharana music, Banarasi silk weaving, and daily Dev Deepawali-inspired Ganga Aarti.',
        hi: 'संस्कृत विद्या, बनारसी साड़ी शिल्प, संगीत घराने और नित्य गंगा महाआरती की जीवंत नगरी।'
      },
      mythology: {
        en: 'Held atop Lord Shiva\'s trident, where Maa Ganga flows northward (Uttaravahini) alongside Vishalakshi Shaktipeeth and Kal Bhairav.',
        hi: 'भगवान शिव के त्रिशूल पर बसी नगरी जहां उत्तरवाहिनी गंगा, माता विशालाक्षी व कालभैरव विराजमान हैं।'
      },
      livingTradition: {
        en: 'Subah-e-Banaras dawn classical ragas at Assi Ghat and synchronized 7-priest Ganga Aarti at Dashashwamedh Ghat (6:45 PM).',
        hi: 'अस्सी घाट पर "सुबह-ए-बनारस" और दशाश्वमेध घाट पर संध्या गंगा आरती।'
      }
    },
    architecture: {
      style: { en: 'Gold-Plated Nagara Shikhara & Chunar Sandstone Riverside Corridor', hi: 'स्वर्ण-मंडित नागर शिखर एवं चुनार पाषाण कॉरिडोर' },
      engineeringHighlights: {
        en: [
          '15.5-meter gold-plated central spire paired with ornate Mandapa arches',
          'Direct escalators from Ganga Jalasen Jetty for elderly pilgrims',
          'Restored centuries-old miniature shrines uncovered inside historic lanes'
        ],
        hi: [
          'स्वर्ण जड़ित मुख्य शिखर',
          'ललिता घाट से वृद्धों के लिए एस्केलेटर मार्ग',
          'पुनर्स्थापित प्राचीन लघु देवालय व संग्रहालय'
        ]
      },
      architecturalNotes: {
        en: 'High-strength Pink Sandstone & Makrana marble flooring keeps barefoot queues comfortable under summer sun.',
        hi: 'मकराना मार्बल व लाल बलुआ पत्थर से नंगे पांव दर्शनार्थियों के लिए शीतल पथ।'
      }
    },
    howToReach: {
      fromHub: { en: '320 km via Purvanchal Expressway from Lucknow; 120 km from Prayagraj', hi: 'लखनऊ से पूर्वांचल एक्सप्रेसवे द्वारा 320 किमी; प्रयागराज से 120 किमी' },
      nearestRail: { en: 'Varanasi Cantt (BSB) — 4.5 km; Banaras (BSBS) — 5 km', hi: 'वाराणसी कैंट (BSB) — 4.5 किमी; बनारस (BSBS) — 5 किमी' },
      nearestAir: { en: 'Lal Bahadur Shastri Airport, Babatpur (VNS) — 25 km', hi: 'लाल बहादुर शास्त्री अंतर्राष्ट्रीय हवाईअड्डा (VNS) — 25 किमी' },
      roadCondition: { en: 'Last 1 km from Godowlia is pedestrian-only heritage zone', hi: 'गोदौलिया से आगे केवल पैदल या ई-रिक्शा अनुमत क्षेत्र' },
      taxiEstimate: { en: 'Prepaid taxi from VNS Airport ₹750; shared e-rickshaw ₹20', hi: 'एयरपोर्ट प्रीपेड टैक्सी ₹750; गोदौलिया ऑटो ₹30' },
      returnFeasibility: { en: 'Daily Vande Bharat trains connect Varanasi to Prayagraj, Ayodhya, Kanpur & New Delhi.', hi: 'वंदे भारत एक्सप्रेस द्वारा प्रयागराज, अयोध्या, कानपुर व दिल्ली से सुगम जुड़ाव।' }
    },
    practicalInfo: {
      timings: { en: 'Mangala Aarti 3:00 AM • General Darshan 4:00 AM - 11:00 PM', hi: 'मंगला आरती 3:00 बजे • आम दर्शन प्रातः 4:00 से रात्रि 11:00 बजे' },
      entryFee: { en: 'Free General Darshan • Optional Sugam Pass ₹300 on official website', hi: 'सामान्य दर्शन निःशुल्क • सुगम दर्शन ₹300 (ऑनलाइन)' },
      bestSlot: { en: '5:30 AM Morning Boat Ride -> 7:00 AM Temple Entry -> 6:45 PM Ghat Aarti', hi: 'प्रातः 5:30 नौका विहार व सायं 6:45 गंगा आरती' },
      accessibilityScore: 8,
      accessibilityNotes: { en: 'Wheelchairs, e-carts & escalators accessible from Lalita Ghat / Gate 4 (Chhattadwar).', hi: 'ललिता घाट और गेट नं. 4 से एस्केलेटर व व्हीलचेयर उपलब्ध।' },
      photographyTips: { en: 'No phones inside core temple (use official lockers at Gate 4); panoramic shots from Namo Ghat & Assi boats.', hi: 'मंदिर गर्भगृह में कैमरा/फ़ोन वर्जित; नमो घाट व नौका से अद्भुत फोटोग्राफी करें।' },
      safetyAdvisory: { en: 'Book Sugam passes only on shrikashivishwanath.org and fix boat fare before boarding.', hi: 'केवल आधिकारिक पोर्टल से पास लें; नाव का किराया बैठने से पहले तय करें।' }
    },
    evidenceSources: [
      { title: 'Shri Kashi Vishwanath Trust', url: 'https://shrikashivishwanath.org/', type: 'Official Portal' },
      { title: 'UP Tourism Varanasi', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'chunar_fort_mirzapur',
    upPlaceId: 'chunar_fort_mirzapur',
    name: {
      en: 'Chunar Fort & Vindhya Sandstone Riverbend',
      hi: 'चुनार किला एवं विंध्य गंगा तट'
    },
    tagline: {
      en: '11th-century riverfront cliff fortress guarding the Vindhyas, close to Vindhyachal & Rajdari Falls',
      hi: 'गंगा तट की विंध्य चट्टानों पर खड़ा ऐतिहासिक दुर्ग — विंध्याचल व राजदरी जलप्रपात के निकट'
    },
    badge: { en: 'Hidden Vindhya Fortress', hi: 'अनदेखा विंध्य दुर्ग' },
    district: { en: 'Mirzapur District, UP', hi: 'मिर्ज़ापुर जिला, उ.प्र.' },
    zone: 'kashi_vindhya',
    category: 'hidden_gem',
    isHiddenGem: true,
    coordinates: [25.1270, 82.8830],
    heroImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1000&q=80', caption: { en: 'Ganga-Facing Chunar Sandstone Bastions', hi: 'गंगा की ओर झुकी चुनार दुर्ग की प्राचीरें' } },
      { url: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?w=1000&q=80', caption: { en: 'Quiet River Curve Beneath the Ramparts', hi: 'किले के नीचे शांत उत्तरवाहिनी गंगा मोड़' } }
    ],
    history: {
      dynasty: { en: 'King Sahasrabahu • Bhartrihari • Sher Shah Suri • Prithviraj Chauhan Era', hi: 'भर्तहरि तपोस्थली • शेरशाह सूरी • अकबर व काशी राजघराना' },
      period: { en: 'Ancient Origins • Rebuilt 1029 CE & Expanded 1532–1772 CE', hi: 'प्राचीन • 1029 ई. व 16वीं सदी में विस्तारित' },
      chronicle: {
        en: 'Commanding the strategic Ganga trade artery between Kashi and Pataliputra, Chunar Fort saw Sher Shah Suri defeat Humayun here and houses the samadhi of philosopher-king Bhartrihari.',
        hi: 'गंगा व्यापार मार्ग का प्रहरी रहा चुनार दुर्ग सम्राट भर्तहरि की तपोभूमि व शेरशाह सूरी की रणनीतिक विजय का साक्षी है।'
      },
      asiSignificance: {
        en: 'Protected heritage bastion renowned globally as the quarry origin of Ashokan Pillar polished monolith sandstone at Sarnath.',
        hi: 'इसी चुनार की पहाड़ियों के बलुआ पत्थर से अशोक स्तंभ (सारनाथ) तराशा गया था।'
      }
    },
    culture: {
      significance: {
        en: 'Fuses Siddha Nath legends (Bhartrihari), Vindhya Shaktipeeth pilgrimage (35 km), and Chunar glazed pottery GI craft.',
        hi: 'नाथ संप्रदाय की भर्तहरि परंपरा, विंध्याचल त्रिकोण यात्रा और प्रसिद्ध चुनार टेराकोटा कला का संगम।'
      },
      mythology: {
        en: 'Associated with King Vikramaditya and his elder brother Bhartrihari who attained spiritual realization inside the fort.',
        hi: 'लोकमान्यतानुसार राजा विक्रमादित्य अपने भ्राता भर्तहरि की खोज में यहाँ आए थे।'
      },
      livingTradition: {
        en: 'Visit nearby Lakhania Dari & Rajdari-Devdari waterfalls (45 km) after morning fort exploration.',
        hi: 'सुबह किला भ्रमण के पश्चात लखनिया दरी व राजदरी जलप्रपात का आनंद लिया जाता है।'
      }
    },
    architecture: {
      style: { en: 'Vindhya Cliff Masonry Bastion, Sonwa Mandap & Subterranean Vaults', hi: 'विंध्य पर्वत दुर्ग स्थापत्य, सोनवा मंडप व गुप्त सुरंगें' },
      engineeringHighlights: {
        en: [
          'Dramatic curved sandstone promontory overlooking a deep bend of River Ganga',
          'Sonwa Mandap 28-pillar pavilion and historic Sun Dial terrace',
          'Steep secret water-gate steps descending straight into the Ganga'
        ],
        hi: [
          'गंगा के अर्धचंद्राकार मोड़ पर बनी विशाल पाषाण दीवारें',
          '28 खंभों वाला सोनवा मंडप और सूर्यघड़ी चबूतरा',
          'नदी तक उतरने वाली गुप्त सीढ़ियाँ व तहखाने'
        ]
      },
      architecturalNotes: {
        en: 'Chunar fine-grained sandstone resists erosion cleanly, giving Sarnath pillars their mirror-like Mauryan polish.',
        hi: 'चुनार का बारीक कण वाला बलुआ पत्थर हज़ारों वर्षों तक चमक बनाए रखता है।'
      }
    },
    howToReach: {
      fromHub: { en: '38 km South-West of Varanasi via Ganga bridge & Ramnagar highway', hi: 'वाराणसी से मात्र 38 किमी दक्षिण-पश्चिम (1 घंटे का सफर)' },
      nearestRail: { en: 'Chunar Junction (CAR) — 3 km; Varanasi (BSB) — 42 km', hi: 'चुनार जंक्शन (CAR) — 3 किमी' },
      nearestAir: { en: 'Varanasi Airport (VNS) — 58 km', hi: 'वाराणसी एयरपोर्ट — 58 किमी' },
      roadCondition: { en: 'Very smooth paved bridge & state highway approach', hi: 'चकाचक पक्की सड़क व गंगा पुल मार्ग' },
      taxiEstimate: { en: '₹1,400–1,800 round-trip cab from Varanasi; ₹40 auto from Chunar Jn', hi: 'वाराणसी से राउंड-ट्रिप टैक्सी ₹1,400-1,800' },
      returnFeasibility: { en: 'Ideal 3–4 hour morning getaway from Varanasi or paired with Vindhyachal Dham.', hi: 'वाराणसी या विंध्याचल से आधे दिन का सर्वोत्तम गंतव्य।' }
    },
    practicalInfo: {
      timings: { en: '6:30 AM - 5:30 PM Daily', hi: 'प्रातः 6:30 से सायं 5:30 बजे' },
      entryFee: { en: '₹25 nominal maintenance pass', hi: '₹25 नाममात्र शुल्क' },
      bestSlot: { en: '7:30 AM - 10:30 AM or 4:00 PM - 5:30 PM (River Sunset)', hi: 'सुबह 7:30 से 10:30 या सायं 4:00 बजे' },
      accessibilityScore: 6,
      accessibilityNotes: { en: 'Vehicles reach near fort outer archway; ramp paths moderate with some uneven stone steps.', hi: 'मुख्य प्रवेश द्वार तक वाहन उपलब्ध; अंदर कुछ असमान सीढ़ियाँ।' },
      photographyTips: { en: 'Capture the dramatic cliff projection over the glowing Ganga bend from Sonwa Mandap.', hi: 'सोनवा मंडप से बहती गंगा का विहंगम दृश्य कैद करें।' },
      safetyAdvisory: { en: 'Mind parapets along high river cliffs and carry drinking water during summer.', hi: 'ऊंची मुंडेर के किनारों पर सावधानी रखें व पानी साथ रखें।' }
    },
    evidenceSources: [
      { title: 'UP Tourism Mirzapur Circuit', url: 'https://uptourism.gov.in/', type: 'UP Tourism' },
      { title: 'Mirzapur District Portal', url: 'https://mirzapur.nic.in/', type: 'District NIC' }
    ]
  },
  {
    id: 'atala_masjid_jaunpur',
    upPlaceId: 'atala_masjid_jaunpur',
    name: {
      en: 'Atala Masjid & Shahi Bridge Heritage',
      hi: 'अटाला मस्जिद एवं गोमती शाही पुल (जौनपुर)'
    },
    tagline: {
      en: 'Towering 75-ft Sharqi Sultanate gateway architecture in historic "Shiraz-e-Hind" Jaunpur',
      hi: 'जौनपुर ("शिराज़-ए-हिंद") में गोमती नदी के किनारे 1408 ई. का भव्य शर्की स्थापत्य व शाही पुल'
    },
    badge: { en: 'Eastern UP Hidden Gem', hi: 'पूर्वांचल अनदेखी धरोहर' },
    district: { en: 'Jaunpur District, UP', hi: 'जौनपुर जिला, उ.प्र.' },
    zone: 'kashi_vindhya',
    category: 'hidden_gem',
    isHiddenGem: true,
    coordinates: [25.7525, 82.6876],
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1000&q=80', caption: { en: 'Monumental Tapered Sharqi Gateway & Courtyards', hi: 'भव्य शर्की तोरणद्वार एवं प्रांगण' } },
      { url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1000&q=80', caption: { en: 'Calm Sunset Over Gomti Valley', hi: 'गोमती घाटी में संध्या कालीन प्रकाश' } }
    ],
    history: {
      dynasty: { en: 'Gahadavala Temple Base • Sharqi Sultanate (Ibrahim Shah Sharqi)', hi: 'शर्की सल्तनत (इब्राहिम शाह शर्की) एवं प्राचीन अटाला देवी स्थल' },
      period: { en: 'Completed 1408 CE • Shahi Bridge 1564 CE (Akbar Reign)', hi: 'अटाला 1408 ई. • शाही पुल 1564 ई.' },
      chronicle: {
        en: 'Jaunpur flourished under the independent Sharqi dynasty as "Shiraz-e-Hind", attracting scholars, musicians, and master stonemasons whose monumental style predated later Mughal domes.',
        hi: 'शर्की शासन में जौनपुर उत्तर भारत में संगीत, कला और शिक्षा का विश्वविख्यात केंद्र ("शिराज़-ए-हिंद") बना।'
      },
      asiSignificance: {
        en: 'Protected by ASI for pioneering the monumental pylon-arch gateway without minarets, while nearby Shahi Bridge has carried Gomti traffic unbroken for 460+ years.',
        hi: 'बिना मीनारों वाले विशाल मेहराबदार द्वार (Pylon) तथा 460 वर्ष पुराने सक्रिय शाही पुल के लिए ASI संरक्षित।'
      }
    },
    culture: {
      significance: {
        en: 'Paired with Jaunpur\'s famed jasmine/rose attar ateliers, classic Imarti sweets, and Sheetla Chowkia Dham.',
        hi: 'जौनपुर के चमेली इत्र, प्रसिद्ध इमरती और शीतला चौकिया धाम की आस्था का केंद्र।'
      },
      mythology: {
        en: 'Built on the ancient site of Atala Devi temple on Gomti riverbanks overlooking the historic Shahi Qila fort.',
        hi: 'गोमती किनारे प्राचीन अटाला देवी स्थान व निकटवर्ती शाही किले से जुड़ा ऐतिहासिक क्षेत्र।'
      },
      livingTradition: {
        en: 'Combine Atala Masjid with Shahi Qila (500m), 1564 Shahi Bridge, and Lal Darwaza in one compact walking loop.',
        hi: 'शाही किला, शाही पुल और अटाला मस्जिद एक ही 2 किमी पैदल परिपथ में स्थित हैं।'
      }
    },
    architecture: {
      style: { en: 'Unique Sharqi Architectural Style (75-ft Propylon Pylon Arch)', hi: 'विशिष्ट शर्की शैली (75 फीट ऊंचा प्रोलोन तोरणद्वार)' },
      engineeringHighlights: {
        en: [
          '75-foot central propylon arch hiding the main hemispherical dome from courtyard view',
          'Double-storey pillared cloisters showcasing pre-Islamic bracket carvings',
          'Adjacent 15-arch Shahi Bridge (1564 CE) with chhatri pavilions mid-river'
        ],
        hi: [
          '75 फीट ऊंचा मुख्य तोरणद्वार जो केंद्रीय गुंबद को अनूठा नाटकीय आवरण देता है',
          'दुमंजिला खंभों वाले बरामदे व जालीदार झरोखे',
          'निकटवर्ती 15 मेहराबों वाला मुगलकालीन शाही पुल'
        ]
      },
      architecturalNotes: {
        en: 'Master craftsmen fused trabeate carved Hindu temple beams cleanly into grand arcuate portals.',
        hi: 'पारंपरिक शिला-स्तंभ तकनीक और मेहराबों का अद्वितीय समन्वय।'
      }
    },
    howToReach: {
      fromHub: { en: '60 km North-West of Varanasi via NH-731 (1.3 hrs); 100 km from Ayodhya', hi: 'वाराणसी से 60 किमी (1.3 घंटे); अयोध्या से 100 किमी' },
      nearestRail: { en: 'Jaunpur Junction (JNU) — 2.5 km; Jaunpur City (JOP) — 2 km', hi: 'जौनपुर जंक्शन (JNU) — 2.5 किमी' },
      nearestAir: { en: 'Varanasi Babatpur Airport (VNS) — 42 km', hi: 'वाराणसी हवाईअड्डा — 42 किमी' },
      roadCondition: { en: '4-lane Varanasi-Lucknow NH-731 bypass directly serves Jaunpur', hi: 'वाराणसी-लखनऊ 4-लेन राजमार्ग से सीधा जुड़ाव' },
      taxiEstimate: { en: '₹1,500 taxi from Varanasi Airport; ₹20 e-rickshaw inside town', hi: 'वाराणसी से टैक्सी ₹1,500; शहर में ई-रिक्शा ₹20' },
      returnFeasibility: { en: 'Seamless half-day heritage excursion from Varanasi or Sultanpur.', hi: 'वाराणसी से आधे दिन की यात्रा में सहजता से संभव।' }
    },
    practicalInfo: {
      timings: { en: '7:00 AM - 6:00 PM (Shahi Bridge & Fort open till sunset)', hi: 'प्रातः 7:00 से सायं 6:00 बजे' },
      entryFee: { en: 'Free entry at Atala Masjid & Shahi Bridge; ₹25 at Shahi Qila', hi: 'अटाला मस्जिद व शाही पुल निःशुल्क; शाही किला ₹25' },
      bestSlot: { en: '8:30 AM - 11:30 AM morning light on central sandstone propylon', hi: 'प्रातः 8:30 से 11:30 बजे' },
      accessibilityScore: 8,
      accessibilityNotes: { en: 'Mostly level paved courtyard at ground level.', hi: 'भूतल का आंगन समतल और सुगम है।' },
      photographyTips: { en: 'Frame the symmetric courtyard pool reflecting the colossal 75-ft pylon portal.', hi: 'प्रांगण से 75 फीट ऊंचे मुख्य मेहराब की सममित फोटोग्राफी करें।' },
      safetyAdvisory: { en: 'Respect active prayer hours on Fridays; Shahi Bridge is busy with local traffic.', hi: 'शुक्रवार नमाज़ समय का सम्मान करें और शाही पुल पर ट्रैफिक का ध्यान रखें।' }
    },
    evidenceSources: [
      { title: 'ASI Lucknow Circle Monuments', url: 'https://asilucknowcircle.gov.in/', type: 'ASI Archive' },
      { title: 'UP Tourism Heritage Circuit', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'triveni_sangam_prayagraj',
    upPlaceId: 'triveni_sangam_prayagraj',
    name: {
      en: 'Triveni Sangam, Akshayavat & Anand Bhawan',
      hi: 'त्रिवेणी संगम, अक्षयवट एवं आनंद भवन (प्रयागराज)'
    },
    tagline: {
      en: 'Tirtharaj where Ganga, Yamuna & invisible Saraswati converge beside Mughal Fort & Swaraj history',
      hi: 'तीर्थराज प्रयाग — गंगा-यमुना-सरस्वती का पावन संगम, अक्षयवट व स्वाधीनता संग्रहालय आनंद भवन'
    },
    badge: { en: 'Tirtharaj Prayagraj', hi: 'तीर्थराज प्रयागराज' },
    district: { en: 'Prayagraj District, UP', hi: 'प्रयागराज जिला, उ.प्र.' },
    zone: 'kashi_vindhya',
    category: 'sacred_shrine',
    coordinates: [25.4267, 81.8847],
    heroImage: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1000&q=80', caption: { en: 'Meeting Waters of Ganga & Yamuna at Sangam Nose', hi: 'गंगा-यमुना संगम धाराएं' } },
      { url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1000&q=80', caption: { en: 'Morning Pilgrimage Boats & Golden River Horizon', hi: 'संगम तट पर प्रातःकालीन नौकाएं' } }
    ],
    history: {
      dynasty: { en: 'Vedic Prayag • Ashokan Pillar • Akbar 1583 Fort • Modern India Freedom Era', hi: 'वैदिक प्रयाग • अशोक स्तंभ • अकबर 1583 दुर्ग • स्वाधीनता संग्राम' },
      period: { en: 'Ancient Tirtharaj • Allahabad Fort 1583 CE • Anand Bhawan 1930 CE', hi: 'अनादि तीर्थ • प्रयाग किला 1583 ई. • आनंद भवन 1930 ई.' },
      chronicle: {
        en: 'Celebrated across Rigveda and Puranas as Tirtharaj (King of Pilgrimages), Prayagraj hosts the planet\'s largest peaceful human gathering (Kumbh & Magh Mela) and preserves 240 BCE Ashoka/Samudragupta inscriptions.',
        hi: 'महाकुंभ की दिव्य धरा प्रयागराज में मौर्य सम्राट अशोक का स्तंभ (प्रयाग प्रशस्ति) और स्वाधीनता संग्राम का केंद्र आनंद भवन स्थित हैं।'
      },
      asiSignificance: {
        en: 'Inside Akbar\'s triangular riverfront fort stand the immortal Akshayavat banyan shrine and the inscribed 3rd-century BCE Ashokan pillar.',
        hi: 'संगम तट स्थित दुर्ग में पौराणिक अक्षयवट व समुद्रगुप्त की प्रयाग प्रशस्ति शिलालेख सुरक्षित है।'
      }
    },
    culture: {
      significance: {
        en: 'Unique twin identity blending ancient Kalpavas spiritual discipline with high court, Allahabad University & freedom movement heritage.',
        hi: 'कल्पवास की आध्यात्मिक परंपरा और राष्ट्रीय स्वाधीनता इतिहास का अनुपम संगम।'
      },
      mythology: {
        en: 'Visible color contrast where turquoise Yamuna meets silt-golden Ganga around mid-river Sangam platforms.',
        hi: 'नौका से स्पष्ट दिखने वाला श्वेत गंगा और हरित-नील यमुना का दिव्य संगम।'
      },
      livingTradition: {
        en: 'Morning boat dip to Sangam Nose, darshan at reclining Bade Hanuman Ji Mandir, Akshayavat Path, and afternoon visit to Anand Bhawan.',
        hi: 'संगम स्नान, लेटे हुए बड़े हनुमान जी दर्शन, अक्षयवट और दोपहर में आनंद भवन।'
      }
    },
    architecture: {
      style: { en: '1583 Red-Sandstone Fort Ramparts, Underground Patalpuri & Colonial Heritage Villa', hi: 'मुगल नदी-तट दुर्ग, पातालपुरी भूमिगत मंदिर व स्वाधीनता कालीन आनंद भवन' },
      engineeringHighlights: {
        en: [
          'Monumental waterfront fort bastion deflecting annual monsoon Ganga currents',
          'Ashokan Monolithic Sandstone Pillar engraved in Brahmi & Gupta Sanskrit',
          'Curved glass-canopy boat plaza & newly widened Triveni Pushp pathways'
        ],
        hi: [
          'बाढ़ से रक्षा करती विशाल लाल बलुआ पत्थर की त्रिकोणीय प्राचीर',
          'ब्राह्मी लिपि में उत्कीर्ण सम्राट अशोक स्तंभ',
          'सुसज्जित संगम तट एवं त्रिवेणी पुष्प उद्यान'
        ]
      },
      architecturalNotes: {
        en: 'Patalpuri underground chambers and Bharadwaj Ashram link epic Ramayana geography to living brick architecture.',
        hi: 'पातालपुरी मंदिर व भारद्वाज आश्रम रामायण कालीन विरासत को संजोए हुए हैं।'
      }
    },
    howToReach: {
      fromHub: { en: '120 km West of Varanasi via NH-19; 200 km South of Lucknow', hi: 'वाराणसी से 120 किमी पश्चिम (2 घंटे); लखनऊ से 200 किमी' },
      nearestRail: { en: 'Prayagraj Junction (PRYJ) — 6 km; Prayagraj Sangam (PYGS) — 2 km', hi: 'प्रयागराज जंक्शन (PRYJ) — 6 किमी' },
      nearestAir: { en: 'Prayagraj Airport, Bamrauli (IXD) — 16 km', hi: 'प्रयागराज एयरपोर्ट (बमरौली) — 16 किमी' },
      roadCondition: { en: 'Express 6-lane GT Road & newly constructed Ganga bridges', hi: 'छह-लेन राष्ट्रीय राजमार्ग एवं आधुनिक रिवरफ्रंट मार्ग' },
      taxiEstimate: { en: 'Auto to Sangam from Junction ₹100-150; Shared Boat ₹80-150/person (govt rate)', hi: 'स्टेशन से संगम ऑटो ₹100; साझा नाव ₹80-150/व्यक्ति' },
      returnFeasibility: { en: 'Frequent fast trains from Varanasi, Kanpur & Lucknow for effortless day visits.', hi: 'वाराणसी व लखनऊ से दैनिक इंटरसिटी/वंदे भारत से सुगम वापसी।' }
    },
    practicalInfo: {
      timings: { en: 'Sangam Ghats Open 24 Hours • Akshayavat 7:00 AM - 6:00 PM • Anand Bhawan 9:30 AM - 5:00 PM (Mon closed)', hi: 'संगम 24 घंटे • अक्षयवट 7:00-6:00 • आनंद भवन 9:30-5:00 (सोमवार बंद)' },
      entryFee: { en: 'Sangam & Akshayavat Free • Boat fare govt rate ₹100-150 shared • Anand Bhawan ₹20', hi: 'संगम/अक्षयवट निःशुल्क • नाव ₹100-150 • आनंद भवन ₹20' },
      bestSlot: { en: '6:00 AM - 9:00 AM Sunrise Boat -> 10:30 AM Anand Bhawan -> 5:00 PM Chandrashekhar Azad Park', hi: 'प्रातः 6:00 बजे संगम स्नान व नौका विहार' },
      accessibilityScore: 9,
      accessibilityNotes: { en: 'Vehicles drop near Bandhwa Bade Hanuman plaza; paved walkways inside Akshayavat Corridor.', hi: 'बड़े हनुमान जी प्लाज़ा तक वाहन पहुंच व पक्के सुगम मार्ग।' },
      photographyTips: { en: 'Boats meeting the mid-river confluence line create breathtaking emerald-gold color contrasts.', hi: 'मध्य जल में गंगा-यमुना की दो रंगी धाराओं का मनोहारी फोटो लें।' },
      safetyAdvisory: { en: 'Check UP Police displayed boat rate boards near Kila Ghat and wear life jackets on mid-river boats.', hi: 'सरकारी रेट बोर्ड देखकर ही नाव तय करें व लाइफ जैकेट अवश्य पहनें।' }
    },
    evidenceSources: [
      { title: 'Prayagraj Mela & Heritage Info', url: 'https://prayagraj.nic.in/', type: 'Official Portal' },
      { title: 'UP Tourism Prayagraj', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'bara_imambara_lucknow',
    upPlaceId: 'bara_imambara_lucknow',
    name: {
      en: 'Bara Imambara, Rumi Darwaza & Husainabad',
      hi: 'बड़ा इमामबाड़ा, रूमी दरवाज़ा एवं हुसैनाबाद धरोहर'
    },
    tagline: {
      en: 'Architectural marvel of 50-meter gravity-balanced Lakhori vaulting, Bhulbhulaiya & Awadhi grace',
      hi: 'बिना किसी स्तंभ के 50 मीटर विशाल छत वाली भूलभुलैया, रूमी दरवाज़ा और अवधी तहज़ीब का शिखर'
    },
    badge: { en: 'Awadh Royal Capital', hi: 'अवध विरासत परिपथ' },
    district: { en: 'Lucknow District, UP', hi: 'लखनऊ जिला, उ.प्र.' },
    zone: 'ayodhya_awadh',
    category: 'heritage_fort',
    coordinates: [26.8690, 80.9128],
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1000&q=80', caption: { en: 'Rumi Darwaza Ceremonial Gate & Bara Imambara Complex', hi: 'रूमी दरवाज़ा एवं इमामबाड़ा परिसर' } },
      { url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1000&q=80', caption: { en: 'Chota Imambara & Husainabad Reflection Pools', hi: 'छोटा इमामबाड़ा व शाही सरोवर' } }
    ],
    history: {
      dynasty: { en: 'Nawabs of Awadh (Asaf-ud-Daula & Muhammad Ali Shah)', hi: 'अवध के नवाब (आसफ़-उद-दौला एवं मुहम्मद अली शाह)' },
      period: { en: 'Bara Imambara & Rumi Darwaza 1784 CE • Chota Imambara 1838 CE', hi: 'बड़ा इमामबाड़ा 1784 ई. • छोटा इमामबाड़ा 1838 ई.' },
      chronicle: {
        en: 'Built during the devastating Awadh famine of 1784 by Nawab Asaf-ud-Daula under a visionary "Food for Work" project where nobles demolished night work and commoners rebuilt daily to preserve dignity.',
        hi: '1784 के भीषण अकाल के दौरान नवाब आसफ़-उद-दौला ने नागरिकों को सम्मानजनक रोज़गार ("पहले काम फिर दाम") देने हेतु इस विश्वस्तरीय इमारत का निर्माण कराया।'
      },
      asiSignificance: {
        en: 'The Asafi Central Hall (50m × 16m × 15m) remains one of the largest vaulted halls on Earth constructed purely with burnt Lakhori brick and organic lime-urad-sugarcane mortar without beams.',
        hi: 'लखौरी ईंट व दाल-चूना मसाले से बिना किसी लोहे या लकड़ी के बीम के बना विश्व का अनूठा विशाल गुंबद कक्ष।'
      }
    },
    culture: {
      significance: {
        en: 'Heart of Awadhi Chikankari needlework, Hindustani Kathak, Lucknow Heritage Walks, and historic Chowk culinary alleys.',
        hi: 'चिकनकारी शिल्प, कथक नृत्य, लखनवी अदब और चौक के पारंपरिक व्यंजनों का केंद्र।'
      },
      mythology: {
        en: 'Acoustic walls in Bhulbhulaiya let a faint whisper travel 150 feet across the opposite corner without amplification.',
        hi: 'भूलभुलैया के गलियारों में ध्वनि विज्ञान का चमत्कार — एक सिरे की फुसफुसाहट 150 फीट दूर साफ सुनाई देती है।'
      },
      livingTradition: {
        en: 'Pair Imambara tours with Chota Imambara, 221-ft Clock Tower (tallest clock tower in India), 1857 Residency ruins, and Tunday Kababi / Makhan Malai at Chowk.',
        hi: 'इमामबाड़ा के साथ घंटाघर, छोटा इमामबाड़ा, रेजीडेंसी और चौक की मक्खन मलाई चाट का आनंद लें।'
      }
    },
    architecture: {
      style: { en: 'Lakhori-Brick Awadhi Vaulted Monolith & Acoustic Labyrinth', hi: 'लखौरी ईंट निर्मित अवधी वास्तुकला व ध्वनि-आधारित भूलभुलैया' },
      engineeringHighlights: {
        en: [
          '1,024 interlocking maze passages built atop the hall intentionally to reduce dead-load roof pressure',
          'Acoustic corner gallery carrying light paper rustles cleanly across 50 meters',
          'Five-storey Shahi Baoli stepwell cooling subterranean royal summer halls'
        ],
        hi: [
          'मुख्य हॉल की छत का भार कम करने हेतु बनाए गए 1,024 इंटरलॉकिंग भूलभुलैया मार्ग',
          '50 मीटर पार तक आवाज ले जाने वाली अद्भुत ध्वनि वास्तुकला',
          'शाही बावली जल-शीतलन प्रणाली'
        ]
      },
      architecturalNotes: {
        en: 'Fish motifs flanking arches form the royal Awadh coat-of-arms seen today on the Uttar Pradesh state emblem.',
        hi: 'मेहराबों पर अंकित मत्स्य-युगल चिह्न आज उत्तर प्रदेश सरकार के राजकीय प्रतीक में विराजमान है।'
      }
    },
    howToReach: {
      fromHub: { en: 'Heart of Lucknow State Capital; 5 km West of Hazratganj & Charbagh', hi: 'लखनऊ के मध्य हज़रतगंज व चारबाग से मात्र 5 किमी पश्चिम' },
      nearestRail: { en: 'Lucknow Charbagh (LKO / LJN) — 5.5 km', hi: 'लखनऊ चारबाग स्टेशन — 5.5 किमी' },
      nearestAir: { en: 'Chaudhary Charan Singh International Airport (LKO) — 16 km', hi: 'अमौसी (CCS) अंतर्राष्ट्रीय हवाईअड्डा — 16 किमी' },
      roadCondition: { en: 'Connects seamlessly via Agra-Lucknow Expressway, Purvanchal Expressway & Lucknow Metro', hi: 'लखनऊ मेट्रो, आगरा-लखनऊ व पूर्वांचल एक्सप्रेसवे से सीधी कनेक्टिविटी' },
      taxiEstimate: { en: 'Lucknow Metro (Hussain Ganj/Charbagh) ₹30 + e-rickshaw ₹40', hi: 'लखनऊ मेट्रो व ई-रिक्शा द्वारा ₹50-70' },
      returnFeasibility: { en: 'Central anchor hub for 1-day Lucknow-Naimisharanya or Ayodhya itineraries.', hi: 'लखनऊ-अयोध्या या नैमिषारण्य यात्रा का मुख्य केंद्र बिंदु।' }
    },
    practicalInfo: {
      timings: { en: '6:00 AM - 5:00 PM Daily (Rumi Darwaza illuminated outdoors till 10:30 PM)', hi: 'प्रातः 6:00 से सायं 5:00 बजे' },
      entryFee: { en: '₹50 Indians, ₹500 Foreigners (Single composite ticket covers Bara/Chota Imambara & Picture Gallery)', hi: 'भारतीय: ₹50, विदेशी: ₹500 (संयुक्त टिकट)' },
      bestSlot: { en: '8:30 AM - 12:00 PM (Bhulbhulaiya guide recommended) & Sunset at Rumi Darwaza', hi: 'प्रातः 8:30-12:00 व सूर्यास्त पर रूमी दरवाज़ा दर्शन' },
      accessibilityScore: 7,
      accessibilityNotes: { en: 'Ground gardens, mosque forecourt, and Chota Imambara are flat; Bhulbhulaiya upper labyrinth has steep narrow stairs.', hi: 'बाहरी प्रांगण समतल है; भूलभुलैया के ऊपरी मार्ग संकीर्ण सीढ़ियों वाले हैं।' },
      photographyTips: { en: 'Frame Asafi Mosque & Rumi Darwaza during twilight blue hour; cameras restricted inside Chota Imambara tomb.', hi: 'गोमती की दिशा से रूमी दरवाज़ा व आसिफ़ी मस्जिद की स्वर्णिम तस्वीर लें।' },
      safetyAdvisory: { en: 'Purchase the official ₹50 ticket ONLY at counter; hire ASI-badged licensed guides for Bhulbhulaiya (avoid unauthorized touts).', hi: 'केवल आधिकारिक काउंटर से ₹50 का संयुक्त टिकट लें और लाइसेंस प्राप्त गाइड ही चुनें।' }
    },
    evidenceSources: [
      { title: 'UP Tourism Lucknow Heritage', url: 'https://uptourism.gov.in/', type: 'UP Tourism' },
      { title: 'ASI Bara Imambara Archive', url: 'https://asilucknowcircle.gov.in/', type: 'ASI Archive' }
    ]
  },
  {
    id: 'naimisharanya_sitapur',
    upPlaceId: 'naimisharanya_sitapur',
    name: {
      en: 'Naimisharanya Chakra Teerth & Vyas Gaddi',
      hi: 'नैमिषारण्य चक्रतीर्थ एवं व्यास गद्दी (सीतापुर)'
    },
    tagline: {
      en: 'Ancient forest university where 88,000 sages documented the 18 Puranas & Mahabharata lore',
      hi: '88,000 ऋषियों की पावन तपोभूमि जहां महर्षि वेदव्यास जी ने पुराणों व महाभारत की कथा प्रवचित की'
    },
    badge: { en: 'Puranic Forest Tirtha', hi: 'पौराणिक तपोवन तीर्थ' },
    district: { en: 'Sitapur District, UP', hi: 'सीतापुर जिला, उ.प्र.' },
    zone: 'ayodhya_awadh',
    category: 'hidden_gem',
    isHiddenGem: true,
    coordinates: [27.3490, 80.4830],
    heroImage: 'https://images.unsplash.com/photo-1545231027-637d2f6210f8?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1545231027-637d2f6210f8?w=1000&q=80', caption: { en: 'Sacred Chakra Teerth Circular Pool & Maa Lalita Devi Dham', hi: 'चक्रतीर्थ सरोवर एवं माँ ललिता देवी शक्तिपीठ' } },
      { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1000&q=80', caption: { en: 'Ancient Ashram Grounds Along River Gomti', hi: 'गोमती तट पर ऋषि आश्रम परिवेश' } }
    ],
    history: {
      dynasty: { en: 'Vedic-Puranic Forest Seat of Sage Shaunaka & Suta Ji • UP Eco-Tirtha Corridor', hi: 'महर्षि शौनक, सूत जी एवं वेदव्यास तपोस्थली' },
      period: { en: 'Vedic & Epic Antiquity • Continuous Pilgrimage Heritage', hi: 'वैदिक एवं महाभारत कालीन अविरल तीर्थ' },
      chronicle: {
        en: 'Also called Neemsar, Naimisharanya stands beside the sacred River Gomti where Lord Brahma\'s spinning Mano-maya Chakra touched Earth to mark the purest spot free from Kaliyuga turmoil.',
        hi: 'गोमती तट पर बसा नैमिषारण्य ब्रह्मा जी के मनोमय चक्र की धुरी से प्रकट हुआ पावन क्षेत्र है, जहाँ 18 महापुराणों का वाचन हुआ।'
      },
      asiSignificance: {
        en: 'Comprises the hexagonal-to-circular Chakra Teerth kund, Maa Lalita Devi Shaktipeeth, 5,000-year-old Vyas Gaddi, Suta Gaddi, and Dadhichi Kund.',
        hi: 'चक्रतीर्थ कुंड, माँ ललिता देवी पीठ, व्यास गद्दी और महर्षि दधीचि कुंड (मिश्रिख) इसका प्रमुख हिस्सा हैं।'
      }
    },
    culture: {
      significance: {
        en: 'Host to the iconic 84-Kosi Parikrama yatra every Phalguna and Amavasya sacred dips.',
        hi: 'प्रसिद्ध चौरासी कोसी परिक्रमा और अमावस्या स्नान पर्व का प्रमुख आध्यात्मिक केंद्र।'
      },
      mythology: {
        en: 'Sage Dadhichi sacrificed his bones nearby at Misrikh Dadhichi Kund for Indra\'s Vajra weapon to protect Dharma.',
        hi: 'निकटवर्ती मिश्रिख में महर्षि दधीचि ने लोक कल्याणार्थ अपनी अस्थियां दान कर वज्र निर्माण कराया।'
      },
      livingTradition: {
        en: 'Morning holy dip in Chakra Teerth followed by Maa Lalita Devi Shaktipeeth, Vyas Gaddi scriptures hall, and Hanuman Garhi.',
        hi: 'प्रातः चक्रतीर्थ स्नान, माँ ललिता देवी दर्शन व व्यास गद्दी परिक्रमा।'
      }
    },
    architecture: {
      style: { en: 'Circular Kund Tirtha Plan & Shaded Ashram Mandapas', hi: 'गोलाकार सरोवर तीर्थ स्थापत्य एवं आश्रम मंडप' },
      engineeringHighlights: {
        en: [
          'Circular tiered bathing ghats surrounding the underground spring-fed Chakra Teerth kund',
          'Subterranean water channel feeding constant fresh water without stagnancy',
          'Historic Vyas Gaddi ancient banyan pavilion'
        ],
        hi: [
          'प्राकृतिक भूमिगत जलस्रोत से भरने वाला गोलाकार चक्रतीर्थ कुंड',
          'सीढ़ीदार परिक्रमा घाट',
          'प्राचीन वटवृक्ष तले व्यास गद्दी'
        ]
      },
      architecturalNotes: {
        en: 'Newly upgraded UP Tourism Naimisharanya Eco-Spiritual Corridor links Misrikh and Chakra Teerth via shaded heritage plazas.',
        hi: 'यूपी पर्यटन कॉरिडोर परियोजना द्वारा आधुनिक धर्मशाला व घाट सौंदर्यीकरण।'
      }
    },
    howToReach: {
      fromHub: { en: '90 km North-West of Lucknow (2 hrs drive via Sandila/Sitapur Highway)', hi: 'लखनऊ से 90 किमी उत्तर-पश्चिम (संडीला मार्ग से 2 घंटे)' },
      nearestRail: { en: 'Naimisharanya (NMN) — 1 km; Sitapur Junction (STP) — 36 km', hi: 'नैमिषारण्य स्टेशन (NMN) — 1 किमी; सीतापुर — 36 किमी' },
      nearestAir: { en: 'Lucknow Airport (LKO) — 100 km', hi: 'लखनऊ एयरपोर्ट — 100 किमी' },
      roadCondition: { en: '2-lane smooth state highway with zero traffic congestion', hi: 'सुगम पक्का राज्य राजमार्ग' },
      taxiEstimate: { en: 'UPSRTC AC buses from Kaiserbagh Lucknow ₹150; Taxi ₹2,000', hi: 'लखनऊ कैसरबाग से बस ₹150; टैक्सी ₹2,000' },
      returnFeasibility: { en: 'Easy 1-day peaceful spiritual retreat from Lucknow.', hi: 'लखनऊ से एक दिवसीय शांत आध्यात्मिक यात्रा के लिए सर्वोत्तम।' }
    },
    practicalInfo: {
      timings: { en: '5:00 AM - 9:00 PM Daily', hi: 'प्रातः 5:00 से रात्रि 9:00 बजे' },
      entryFee: { en: 'Free Entry across all shrines & Chakra Teerth', hi: 'समस्त मंदिरों व चक्रतीर्थ में निःशुल्क प्रवेश' },
      bestSlot: { en: '6:30 AM - 11:00 AM morning darshan & serene Gomti walk', hi: 'प्रातः 6:30 से 11:00 बजे' },
      accessibilityScore: 8,
      accessibilityNotes: { en: 'Level paved courtyards around Chakra Teerth, Lalita Devi & Vyas Gaddi.', hi: 'सभी मुख्य स्थलों तक वाहन व समतल पक्के रास्ते उपलब्ध।' },
      photographyTips: { en: 'Capture symmetrical circular reflections around the tiered lamps of Chakra Teerth.', hi: 'चक्रतीर्थ की गोलाकार सीढ़ियों और जल प्रतिबिंब का फोटो लें।' },
      safetyAdvisory: { en: 'Beware of monkeys near Vyas Gaddi/Hanuman Garhi—secure eyeglasses and food bags.', hi: 'हनुमान गढ़ी के पास चश्मा व प्रसाद थैली सुरक्षित रखें।' }
    },
    evidenceSources: [
      { title: 'Naimisharanya Eco-Tourism Council', url: 'https://sitapur.nic.in/', type: 'District NIC' },
      { title: 'UP Tourism Spiritual Circuit', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'taj_mahal_agra',
    upPlaceId: 'taj_mahal',
    name: {
      en: 'Taj Mahal, Baby Taj & Mehtab Bagh',
      hi: 'ताज महल, बेबी ताज एवं मेहताब बाग़ (आगरा)'
    },
    tagline: {
      en: 'UNESCO Seven Wonders white Makrana marble jewel paired with Itimad-ud-Daulah & sunset gardens',
      hi: 'विश्व धरोहर ताज महल के साथ यमुना पार मेहताब बाग़ और पच्चीकारी की जननी एतमाद-उद-दौला'
    },
    badge: { en: 'UNESCO World Heritage', hi: 'यूनेस्को विश्व धरोहर' },
    district: { en: 'Agra District, UP', hi: 'आगरा जिला, उ.प्र.' },
    zone: 'braj_mughal',
    category: 'heritage_fort',
    coordinates: [27.1751, 78.0421],
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1000&q=80', caption: { en: 'Taj Mahal Dawn Symmetry Over Yamuna', hi: 'प्रातःकालीन ताज महल' } },
      { url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1000&q=80', caption: { en: 'Mehtab Bagh Golden Sunset Frame Across River', hi: 'मेहताब बाग़ से ताज का सूर्यास्त' } }
    ],
    history: {
      dynasty: { en: 'Mughal Imperial Golden Age (Emperor Shah Jahan & Ustad Ahmad Lahori)', hi: 'मुगल स्थापत्य स्वर्णयुग (शाहजहाँ व उस्ताद अहमद लाहौरी)' },
      period: { en: '1632 – 1648 CE • UNESCO Inscribed 1983', hi: '1632 – 1648 ई. • यूनेस्को विश्व धरोहर 1983' },
      chronicle: {
        en: 'Anchored beside the Yamuna along with the earlier Itimad-ud-Daulah ("Baby Taj", 1628) and Red-Sandstone Agra Fort, forming India\'s richest Mughal riverfront architectural ensemble.',
        hi: 'ताज महल, उससे पूर्व निर्मित बेबी ताज (1628) और लाल पत्थर का आगरा किला मिलकर विश्व की सबसे प्रसिद्ध मुगल नदी-तट धरोहर शृंखला बनाते हैं।'
      },
      asiSignificance: {
        en: 'Built on deep sal-wood wells fed by the perennial Yamuna groundwater table, keeping its 17,000-tonne Makrana marble dome structurally balanced over 375+ years.',
        hi: 'यमुना नदी के जलस्तर से नमी प्राप्त करने वाले साल की लकड़ी के गहरे कुओं पर नींव आधारित है।'
      }
    },
    culture: {
      significance: {
        en: 'Showcases Agra\'s living GI-tagged Marble Pietra Dura (Parchin Kari) artisan families descended directly from 17th-century builders, alongside Panchi Agra Petha craft.',
        hi: 'आगरा की जीवंत संगमरमर पच्चीकारी कला (Parchin Kari) व प्रसिद्ध आगरा पेठा परंपरा का घर।'
      },
      mythology: {
        en: 'Directly across the Yamuna, Mehtab Bagh aligns geometrically to catch moonlit reflections of the Taj along the central water axis.',
        hi: 'यमुना के उत्तरी तट पर मेहताब बाग़ ताज महल की ठीक सीध में ज्यामितीय रूप से बनाया गया था।'
      },
      livingTradition: {
        en: 'Sunrise Taj Entry (East/West gate), Agra Fort at 9 AM, Itimad-ud-Daulah at 2 PM, and Sunset reflection from Mehtab Bagh.',
        hi: 'सूर्योदय पर ताज दर्शन, सुबह आगरा किला, दोपहर बेबी ताज व शाम मेहताब बाग़।'
      }
    },
    architecture: {
      style: { en: 'Symmetrical White Makrana Marble Charbagh & Pietra Dura', hi: 'श्वेत मकराना संगमरमर चारबाग़ एवं पितृ-दुरा पच्चीकारी' },
      engineeringHighlights: {
        en: [
          'Four outer minarets tilt ~2 degrees outward by design to fall away from the main tomb during earthquakes',
          'Optical calligraphy enlarging letter proportions higher on arches so text looks uniform from ground',
          '28 varieties of semi-precious gemstones (lapis lazuli, jasper, jade, carnelian) inlaid seamlessly in marble'
        ],
        hi: [
          'भूकंप से रक्षा हेतु चारों मीनारें 2 डिग्री बाहर की ओर झुकी हैं',
          'ऑप्टिकल सुलेख — ऊपर के अक्षर बड़े तराशे गए ताकि नीचे से समान दिखें',
          '28 प्रकार के रत्नों (लाजवर्द, यशब, अक़ीक) की जड़ाऊ कला'
        ]
      },
      architecturalNotes: {
        en: 'Notice how Baby Taj (Itimad-ud-Daulah) introduces these exact pietra dura floral motifs a decade earlier.',
        hi: 'बेबी ताज (एतमाद-उद-दौला) में ताज महल से एक दशक पूर्व पच्चीकारी के प्रारंभिक प्रयोग स्पष्ट दिखते हैं।'
      }
    },
    howToReach: {
      fromHub: { en: '330 km West of Lucknow via 6-lane Agra-Lucknow Expressway; 210 km from Delhi via Yamuna Expressway', hi: 'लखनऊ एक्सप्रेसवे से 330 किमी व यमुना एक्सप्रेसवे (दिल्ली) से 210 किमी' },
      nearestRail: { en: 'Agra Cantt (AGC) — 6 km; Raja Ki Mandi — 7 km', hi: 'आगरा कैंट (AGC) — 6 किमी' },
      nearestAir: { en: 'Agra Kheria Airport (AGR) — 12 km; Noida/Delhi IGI via Expressway', hi: 'आगरा एयरपोर्ट — 12 किमी' },
      roadCondition: { en: 'Battery-operated pollution-free e-vehicles inside 500m Taj Trapezium Zone; Taj East Gate Metro Station', hi: 'ताज पूर्वी गेट मेट्रो व बैटरी शटल सेवा उपलब्ध' },
      taxiEstimate: { en: 'Agra Metro ₹20-30; Golf Cart from Shilpgram Parking ₹10-20', hi: 'आगरा मेट्रो ₹20-30; शिल्पग्राम बैटरी कार्ट निःशुल्क/न्यूनतम' },
      returnFeasibility: { en: 'Gatimaan Express & Vande Bharat connect Agra directly with Jhansi, Mathura, Lucknow & New Delhi.', hi: 'गतिमान व वंदे भारत एक्सप्रेस से झांसी, मथुरा व दिल्ली से त्वरित संपर्क।' }
    },
    practicalInfo: {
      timings: { en: 'Sunrise to Sunset (~6:00 AM - 6:30 PM) • CLOSED EVERY FRIDAY', hi: 'सूर्योदय से सूर्यास्त • प्रत्येक शुक्रवार पूर्णतः बंद' },
      entryFee: { en: '₹50 Entry + ₹200 Main Mausoleum Indians (₹1,100+200 Foreigners) via asi.payumoney.com', hi: 'भारतीय: ₹50 + ₹200 मकबरा; विदेशी: ₹1100+200' },
      bestSlot: { en: 'Sunrise 6:00 AM sharp (East Gate) + 5:00 PM Sunset at Mehtab Bagh', hi: 'प्रातः 6:00 बजे पूर्वी गेट व सायं 5:00 बजे मेहताब बाग़' },
      accessibilityScore: 9,
      accessibilityNotes: { en: 'Smooth ramps across East/West Gate plazas; free wheelchairs available inside ASI premises.', hi: 'पूर्वी व पश्चिमी गेट पर रैंप और निःशुल्क व्हीलचेयर उपलब्ध।' },
      photographyTips: { en: 'Visit on Friday (when Taj is closed) to capture empty, serene Taj silhouettes from Mehtab Bagh!', hi: 'शुक्रवार को ताज बंद रहने पर भी मेहताब बाग़ से यमुना पार शांत फोटो लिए जा सकते हैं।' },
      safetyAdvisory: { en: 'Book tickets exclusively via asi.payumoney.com or counter QR; avoid unverified "VIP skip-queue" touts.', hi: 'टिकट केवल आधिकारिक ASI वेबसाइट/क्यूआर काउंटर से लें; बिना लाइसेंस गाइड से बचें।' }
    },
    evidenceSources: [
      { title: 'ASI Taj Mahal Official Portal', url: 'https://www.tajmahal.gov.in/', type: 'Official Portal' },
      { title: 'UP Tourism Agra Monuments', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'fatehpur_sikri_unesco',
    upPlaceId: 'fatehpur_sikri_unesco',
    name: {
      en: 'Fatehpur Sikri & Buland Darwaza',
      hi: 'फतेहपुर सीकरी एवं बुलंद दरवाज़ा (आगरा)'
    },
    tagline: {
      en: 'Emperor Akbar\'s red-sandstone UNESCO imperial city featuring the 54m Gate of Magnificence',
      hi: 'सम्राट अकबर द्वारा निर्मित यूनेस्को विश्व धरोहर लाल बलुआ पत्थर की राजधानी और 54 मीटर ऊंचा बुलंद दरवाज़ा'
    },
    badge: { en: 'UNESCO Imperial City', hi: 'यूनेस्को शाही नगरी' },
    district: { en: 'Agra Rural District, UP', hi: 'फतेहपुर सीकरी (आगरा), उ.प्र.' },
    zone: 'braj_mughal',
    category: 'heritage_fort',
    coordinates: [27.0945, 77.6679],
    heroImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1000&q=80', caption: { en: 'Panch Mahal Five-Tiered Pavilion & Diwan-i-Khas', hi: 'पंच महल और दीवान-ए-खास स्तंभ' } },
      { url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1000&q=80', caption: { en: 'Red-Sandstone Rajput-Mughal Imperial Facades', hi: 'राजपूत-मुगल शैली के लाल बलुआ पत्थर महल' } }
    ],
    history: {
      dynasty: { en: 'Mughal Emperor Akbar & Chishti Sufi Heritage', hi: 'मुगल सम्राट अकबर एवं शेख सलीम चिश्ती विरासत' },
      period: { en: '1571 – 1585 CE • UNESCO World Heritage Site (1986)', hi: '1571 – 1585 ई. • यूनेस्को धरोहर (1986)' },
      chronicle: {
        en: 'Built by Emperor Akbar as the planned Mughal capital to honor Sufi saint Sheikh Salim Chishti, Fatehpur Sikri blended Hindu, Jain, Rajput, and Persian architecture before water scarcity shifted court life.',
        hi: 'सूफी संत शेख सलीम चिश्ती के सम्मान में सम्राट अकबर द्वारा बसाई गई सुनियोजित राजधानी, जहाँ भारतीय व ईरानी स्थापत्य का अनूठा मिलन हुआ।'
      },
      asiSignificance: {
        en: 'Houses the world\'s highest ceremonial gateway—Buland Darwaza (54m high)—alongside the extraordinary single-pillar Diwan-i-Khas and wind-cooled Panch Mahal.',
        hi: '54 मीटर ऊंचा विश्व का सबसे विशाल दरवाज़ा (बुलंद दरवाज़ा), एकल स्तंभ वाला दीवान-ए-खास और पांच मंजिला हवादार पंचमहल सुरक्षित हैं।'
      }
    },
    culture: {
      significance: {
        en: 'Symbol of Ibadat Khana interfaith philosophical debates and home of musician Miyan Tansen & Birbal\'s palace.',
        hi: 'इबादतखाना सर्वधर्म संवाद, तानसेन के संगीत सरोवर (अनूप तालाब) और बीरबल भवन की साक्षी।'
      },
      mythology: {
        en: 'Childless Emperor Akbar walked barefoot here seeking Sheikh Salim Chishti\'s blessings for the birth of Crown Prince Salim (Jahangir).',
        hi: 'पुत्र रत्न की कामना से अकबर नंगे पांव संत शेख सलीम चिश्ती की दरगाह पर आए थे।'
      },
      livingTradition: {
        en: 'Tour the Diwan-i-Aam, Jodha Bai Palace, Diwan-i-Khas central lotus pillar, Jama Masjid & Marble Tomb of Salim Chishti.',
        hi: 'दीवान-ए-खास, जोधाबाई महल, पंचमहल व संगमरमरी सलीम चिश्ती दरगाह दर्शन।'
      }
    },
    architecture: {
      style: { en: 'Akbar Indo-Islamic Synthesis of Carved Agra Red Sandstone', hi: 'अकबर कालीन लाल बलुआ पत्थर व राजपूत झरोखा स्थापत्य' },
      engineeringHighlights: {
        en: [
          'Diwan-i-Khas single central carved lotus column supporting 4 hanging overhead walkways',
          '5-storey Panch Mahal pyramid tapering from 84 columns on ground floor to 4 on top',
          'Lattice marble jalis surrounding Sheikh Salim Chishti tomb carved in single marble blocks'
        ],
        hi: [
          'दीवान-ए-खास का केंद्रीय कमल-स्तंभ व चारों दिशाओं के आकाश-मार्ग',
          '84 से 4 खंभों तक सिमटता 5 मंजिला पंचमहल',
          'संगमरमर के एकल शिलाखंड से तराशी गई नाजुक जालियाँ'
        ]
      },
      architecturalNotes: {
        en: 'Notice trabeate Gujarat-style temple brackets inside the imperial palace wing.',
        hi: 'शाही महलों में गुजराती व राजस्थानी मंदिर शैली की ब्रैकेट नक्काशी स्पष्ट दिखाई देती है।'
      }
    },
    howToReach: {
      fromHub: { en: '38 km West of Agra (55 mins via NH-21); 50 km from Mathura/Bharatpur', hi: 'आगरा से 38 किमी पश्चिम (NH-21 से 55 मिनट)' },
      nearestRail: { en: 'Fatehpur Sikri (FTS) — 1.5 km; Agra Cantt — 37 km', hi: 'फतेहपुर सीकरी — 1.5 किमी; आगरा कैंट — 37 किमी' },
      nearestAir: { en: 'Agra Airport (AGR) — 32 km', hi: 'आगरा एयरपोर्ट — 32 किमी' },
      roadCondition: { en: '4-lane smooth highway right up to Gulistan Tourist Complex parking', hi: 'गुलिस्तां पार्किंग तक सुगम 4-लेन राजमार्ग' },
      taxiEstimate: { en: 'CNG shuttle bus from Gulistan to Gate ₹20; Taxi from Agra ₹1,500 round trip', hi: 'गुलिस्तां पार्किंग से सीएनजी बस ₹20; आगरा से टैक्सी ₹1,500' },
      returnFeasibility: { en: 'Classic 3–4 hour morning/afternoon extension alongside Agra or Mathura.', hi: 'आगरा या मथुरा यात्रा के साथ आधे दिन में आसानी से भ्रमण योग्य।' }
    },
    practicalInfo: {
      timings: { en: '6:00 AM - 6:00 PM Open All 7 Days (Unlike Taj, open on Fridays!)', hi: 'सुबह 6:00 से शाम 6:00 बजे (शुक्रवार को भी खुला रहता है!)' },
      entryFee: { en: '₹50 Indians, ₹610 Foreigners (Jama Masjid / Buland Darwaza side is free)', hi: 'भारतीय: ₹50, विदेशी: ₹610 (जामा मस्जिद भाग निःशुल्क)' },
      bestSlot: { en: '8:00 AM - 11:00 AM or 3:30 PM - 5:30 PM golden sandstone glow', hi: 'सुबह 8:00-11:00 या सायं 3:30-5:30 बजे' },
      accessibilityScore: 7,
      accessibilityNotes: { en: 'Electric CNG shuttle takes visitors up the hill to main gates; courtyard pathways are stone-paved.', hi: 'गुलिस्तां पार्किंग से पहाड़ी प्रवेश द्वार तक सरकारी सीएनजी बस उपलब्ध।' },
      photographyTips: { en: 'Capture Panch Mahal across the turquoise Anup Talao reflecting tank.', hi: 'अनूप तालाब के पानी के पार पांच मंजिला पंचमहल की तस्वीर लें।' },
      safetyAdvisory: { en: 'Hire only ASI-certified official guides wearing photo ID badges; beware aggressive souvenir sellers near Buland Darwaza steps.', hi: 'केवल पहचान पत्र युक्त सरकारी ASI गाइड चुनें।' }
    },
    evidenceSources: [
      { title: 'ASI Fatehpur Sikri Portal', url: 'https://asiagra.gov.in/', type: 'ASI Archive' },
      { title: 'UP Tourism Agra Circuit', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'bankey_bihari_vrindavan',
    upPlaceId: 'bankey_bihari_vrindavan',
    name: {
      en: 'Mathura, Vrindavan & Barsana Braj Dham',
      hi: 'मथुरा, वृंदावन एवं बरसाना ब्रजधाम'
    },
    tagline: {
      en: 'Sacred Braj Bhumi of Krishna Janmabhoomi, Bankey Bihari, illuminated Prem Mandir & Radha Rani Hills',
      hi: 'श्रीकृष्ण जन्मभूमि मथुरा, ठाकुर बांके बिहारी जी, भव्य प्रेम मंदिर एवं बरसाना लाड़ली जी का पावन ब्रज'
    },
    badge: { en: 'Braj Bhoomi Sacred Circuit', hi: 'ब्रजभूमि भक्ति परिपथ' },
    district: { en: 'Mathura District, UP', hi: 'मथुरा-वृंदावन, उ.प्र.' },
    zone: 'braj_mughal',
    category: 'sacred_shrine',
    coordinates: [27.5816, 77.6974],
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1000&q=80', caption: { en: 'Devotional Evening Lamps of Braj Temples', hi: 'ब्रज मंदिरों की संध्या आरती व प्रकाश सज्जा' } },
      { url: 'https://images.unsplash.com/photo-1545231027-637d2f6210f8?w=1000&q=80', caption: { en: 'Carved Sandstone Haveli Shrines & Yamuna Ghats', hi: 'प्राचीन हवेली मंदिर व यमुना विश्राम घाट' } }
    ],
    history: {
      dynasty: { en: 'Ancient Surasena • Chaitanya Mahaprabhu & Haridas Revival • Jaipur/Kachwaha Patrons', hi: 'प्राचीन शूरसेन • स्वामी हरिदास जी एवं चैतन्य महाप्रभु परंपरा' },
      period: { en: 'Vedic Dwapara • 16th-C Vrindavan Renaissance • Bankey Bihari 1864 CE', hi: 'प्राचीन ब्रज • 16वीं सदी पुनर्जागरण • बांके बिहारी मंदिर 1864 ई.' },
      chronicle: {
        en: 'Spanning Mathura\'s Krishna Janmasthan, Vishram Ghat, Vrindavan\'s Nidhivan & Bankey Bihari, Govardhan Hill Parikrama, and Barsana Lathmar Holi traditions.',
        hi: 'मथुरा की श्रीकृष्ण जन्मभूमि से लेकर वृंदावन के निधिवन, बांके बिहारी, गोवर्धन परिक्रमा और राधारानी के बरसाना तक 84 कोस ब्रज यात्रा।'
      },
      asiSignificance: {
        en: 'Mathura features Red-Sandstone 1590 Madan Mohan & Govind Dev temples alongside Kushan sculpture heritage at the Mathura Government Museum.',
        hi: 'मथुरा संग्रहालय में विश्व-प्रसिद्ध कुषाण व गुप्तकालीन शिल्प तथा वृंदावन में 1590 ई. का लाल पत्थर निर्मित गोविंद देव मंदिर।'
      }
    },
    culture: {
      significance: {
        en: 'Living epicenter of Raaslila theatre, Haveli Sangeet Dhrupad music, Lathmar Holi, and traditional Braj Mathura Peda & Lassi.',
        hi: 'रासलीला, ध्रुपद हवेली संगीत, लठमार होली और विश्वप्रसिद्ध मथुरा पेड़े की जन्मभूमि।'
      },
      mythology: {
        en: 'Swami Haridas summoned the Tribhangi form of Bankey Bihari through divine music at Nidhivan; curtains draw frequently as devotees lock gazes with Thakurji.',
        hi: 'संगीत सम्राट स्वामी हरिदास जी की भक्ति से निधिवन में श्री बांके बिहारी जी प्रकट हुए।'
      },
      livingTradition: {
        en: 'Explore Bankey Bihari in morning/evening, Nidhivan gardens, illuminated white-marble Prem Mandir at dusk, and Yamuna Aarti at Keshi/Vishram Ghat.',
        hi: 'बांके बिहारी दर्शन, सायं प्रेम मंदिर की लाइटिंग व विश्राम घाट पर यमुना आरती।'
      }
    },
    architecture: {
      style: { en: 'Rajasthani Haveli Courtyard Mandir & Modern Carved Makrana Marble', hi: 'राजस्थानी हवेली शैली मंदिर एवं मकराना संगमरमर नक्काशी' },
      engineeringHighlights: {
        en: [
          'Prem Mandir (2012): 30,000 tons of carved Italian Carrara & Makrana marble inlaid with Leela panels',
          '1590 Govind Dev Temple showcasing extraordinary intersecting vaulted ceilings in red sandstone',
          'Elevated 24-ghat Vishram Ghat riverfront along holy Yamuna'
        ],
        hi: [
          'प्रेम मंदिर — 30,000 टन नक्काशीदार श्वेत संगमरमर पर श्रीकृष्ण लीला झांकियां',
          '1590 गोविंद देव मंदिर का अद्भुत लाल पत्थर वाला गुंबद स्थापत्य',
          'यमुना विश्राम घाट के 24 ऐतिहासिक घाट'
        ]
      },
      architecturalNotes: {
        en: 'Vrindavan lanes follow intimate Parikrama cluster geometry linking 5,000+ historic kunjs and temples.',
        hi: 'वृंदावन की गलियां प्राचीन कुंज व पंचकोसी परिक्रमा पथ से जुड़ी हैं।'
      }
    },
    howToReach: {
      fromHub: { en: '58 km North of Agra via NH-19; 145 km South of Delhi via Yamuna Expressway', hi: 'आगरा से 58 किमी (NH-19); दिल्ली से यमुना एक्सप्रेसवे द्वारा 145 किमी' },
      nearestRail: { en: 'Mathura Junction (MTJ) — 12 km from Vrindavan; Vrindavan Road', hi: 'मथुरा जंक्शन (MTJ) — वृंदावन से 12 किमी' },
      nearestAir: { en: 'Agra Airport (60 km) or Jewar/Noida/Delhi IGI via Yamuna Expressway', hi: 'आगरा एयरपोर्ट (60 किमी) / दिल्ली-नोएडा (यमुना एक्सप्रेसवे)' },
      roadCondition: { en: 'Strict one-way e-rickshaw traffic corridors inside Vrindavan on weekends', hi: 'सप्ताहांत में वृंदावन के अंदर ई-रिक्शा वन-वे व्यवस्था लागू रहती है' },
      taxiEstimate: { en: 'Multi-level parking outside Vrindavan + ₹20-30 govt e-rickshaw inside', hi: 'बाहरी पार्किंग से मंदिर तक ई-रिक्शा ₹20-30' },
      returnFeasibility: { en: 'Weekend hotspot; plan weekday early mornings for calmest darshan.', hi: 'सप्ताह के मध्य (सोम-गुरु) प्रातःकाल भ्रमण अत्यंत सुगम रहता है।' }
    },
    practicalInfo: {
      timings: { en: 'Summer 7:45 AM-12 PM & 5:30 PM-9:30 PM • Winter 8:45 AM-1 PM & 4:30 PM-8:30 PM', hi: 'ग्रीष्म 7:45-12 व 5:30-9:30 • शीत 8:45-1 व 4:30-8:30 (सोमवार विशेष सावधानी)' },
      entryFee: { en: 'Free Entry across Bankey Bihari, Prem Mandir & Janmabhoomi', hi: 'सभी प्रमुख मंदिरों में प्रवेश पूर्णतः निःशुल्क' },
      bestSlot: { en: 'Weekday morning opening 7:45 AM (Bankey Bihari) + 6:30 PM Prem Mandir illumination', hi: 'मंगलवार-गुरुवार सुबह 8 बजे बांके बिहारी व शाम 6:30 बजे प्रेम मंदिर' },
      accessibilityScore: 7,
      accessibilityNotes: { en: 'Prem Mandir & ISKCON have spacious wheelchair ramps; Bankey Bihari lanes get very narrow and crowded on weekends.', hi: 'प्रेम मंदिर व इस्कॉन पूर्णतः व्हीलचेयर अनुकूल; बांके बिहारी गलियों में सप्ताहांत में भीड़ अधिक होती है।' },
      photographyTips: { en: 'Mobiles prohibited inside Krishna Janmabhoomi; Prem Mandir evening musical fountains light up beautifully at 7 PM.', hi: 'कृष्ण जन्मभूमि में फोन प्रतिबंधित; सायं 7 बजे प्रेम मंदिर के फव्वारे अत्यंत सुंदर दिखते हैं।' },
      safetyAdvisory: { en: 'Keep spectacles in pocket around Vrindavan monkeys and beware fake "VIP Darshan" agents outside gates.', hi: 'बंदरों से चश्मा व फोन बचाएं और बाहर मौजूद फर्जी VIP दर्शन दलालों से सावधान रहें।' }
    },
    evidenceSources: [
      { title: 'UP Braj Teerth Vikas Parishad', url: 'https://mathura.nic.in/', type: 'Official Board' },
      { title: 'UP Tourism Braj Circuit', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'bateshwar_agra_yamuna',
    upPlaceId: 'bateshwar_agra_yamuna',
    name: {
      en: 'Bateshwar 101 Yamuna Ghats (Bah, Agra)',
      hi: 'बटेश्वर 101 शिव मंदिर यमुना घाट (आगरा)'
    },
    tagline: {
      en: 'Crescent reverse-flowing Yamuna riverbend lined with 101 Bhadawar-era Shiva temples, far from crowds',
      hi: 'आगरा जिले में उल्टी दिशा में बहती यमुना के अर्धचंद्राकार तट पर स्थित 101 प्राचीन शिव मंदिरों की कतार'
    },
    badge: { en: 'Hidden UP Yamuna Gem', hi: 'यूपी अनदेखी यमुना धरोहर' },
    district: { en: 'Bah, Agra District, UP', hi: 'बाह (आगरा), उ.प्र.' },
    zone: 'braj_mughal',
    category: 'hidden_gem',
    isHiddenGem: true,
    coordinates: [26.9363, 78.5367],
    heroImage: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?w=1000&q=80', caption: { en: 'Twin-Spire Riverfront Ghats Along Crescent Yamuna', hi: 'यमुना के पावन अर्धचंद्राकार मोड़ पर मंदिर शृंखला' } },
      { url: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=1000&q=80', caption: { en: 'Serene Brick & Sandstone Shikhara Skyline', hi: 'शांत ऐतिहासिक शिखर श्रृंखला' } }
    ],
    history: {
      dynasty: { en: 'Shauripur Jain Lineage & Maharaja Badan Singh Bhadawar', hi: 'शौरीपुर जैन तीर्थ परंपरा एवं भदावर राजवंश' },
      period: { en: 'Ancient Surasena • Present 101 Temple String Built ~1646 CE', hi: 'प्राचीन शौरीपुर • वर्तमान 101 मंदिर 17वीं सदी (1646 ई.)' },
      chronicle: {
        en: 'Located 70 km southeast of Agra along a rare westward reverse turn of the Yamuna, Bateshwar (adjacent to Shauripur, birthplace of 22nd Jain Tirthankara Neminatha and ancestral home of Atal Bihari Vajpayee) displays 101 white and ochre Shiva temples curving unbroken along a 1.5 km ghat.',
        hi: 'आगरा से 70 किमी दूर यमुना के पश्चिमोन्मुख मोड़ पर महाराजा बदन सिंह भदावर द्वारा निर्मित 101 शिव मंदिर स्थित हैं; समीप ही 22वें जैन तीर्थंकर नेमिनाथ जी की जन्मभूमि शौरीपुर और भारतरत्न अटल बिहारी वाजपेयी का पैतृक ग्राम बटेश्वर है।'
      },
      asiSignificance: {
        en: 'Preserved under UP state riverfront & Eco-Heritage Bateshwar Chambal corridor alongside medieval Bhadawar architecture and nearby National Chambal Sanctuary.',
        hi: 'यूपी हेरिटेज व चंबल ईको-सर्किट के अंतर्गत संरक्षित भदावरकालीन नदी-तट स्थापत्य।'
      }
    },
    culture: {
      significance: {
        en: 'Hosts the legendary 300-year-old Bateshwar Mela during Kartik Purnima alongside peaceful Jain pilgrimage to Shauripur.',
        hi: 'कार्तिक पूर्णिमा पर लगने वाले विश्वप्रसिद्ध बटेश्वर मेले और शौरीपुर जैन दर्शन का संगम।'
      },
      mythology: {
        en: 'Believed to derive its name from an immortal Banyan tree (Vat) where Lord Shiva rested as Bateshwar Nath, reversing the Yamuna\'s current.',
        hi: 'मान्यतानुसार भगवान बटेश्वरनाथ के प्रताप से यहाँ यमुना नदी ने दिशा मोड़कर अर्धचंद्राकार रूप धारण किया।'
      },
      livingTradition: {
        en: 'Combine dawn river-ghat walks along all surviving Bhadawar temples with Shauripur Jain temples (2 km) and National Chambal river safari at Jarar/Pinahat (25 km).',
        hi: 'सुबह 101 घाटों के भ्रमण के बाद शौरीपुर जैन मंदिर और राष्ट्रीय चंबल अभयारण्य (घड़ियाल सफारी) की यात्रा करें।'
      }
    },
    architecture: {
      style: { en: 'Lakhori Brick Bhadawar Riverfront String & Multi-Domed Ghats', hi: 'लखौरी ईंट भदावर शैली घाट एवं 101 देवालय कतार' },
      engineeringHighlights: {
        en: [
          'Continuous 1.5 km crescent stone embankment anchoring 101 closely spaced riverside Shiva temples',
          'Central Bateshwar Nath sanctum flanked symmetrically by twin domes and ghat stairways',
          'Protected against monsoon eddies via stepped brick buttress walls'
        ],
        hi: [
          '1.5 किमी लंबे अर्धचंद्राकार तट पर कतारबद्ध शिव मंदिरों की अद्वितीय श्रृंखला',
          'यमुना के कटाव से बचाने वाली सीढ़ीदार ईंट बुर्ज प्राचीरें',
          'निकटवर्ती शौरीपुर व भदावर किला अवशेष'
        ]
      },
      architecturalNotes: {
        en: 'Unlike Agra\'s monumental Mughal forts, Bateshwar showcases intimate rural Braj-Chambal lakhori craftsmanship.',
        hi: 'भदावर राजपूत-ब्रज शैली की सुंदर लखौरी मेहराबें व चूना-सुर्खी कला।'
      }
    },
    howToReach: {
      fromHub: { en: '70 km South-East of Agra via Agra-Fatehabad-Bah Road or Lucknow Expressway (Shikohabad exit)', hi: 'आगरा से 70 किमी दक्षिण-पूर्व (फतेहाबाद-बाह मार्ग या शिकोहाबाद एक्सप्रेसवे द्वारा)' },
      nearestRail: { en: 'Bateshwar Halt (Agra-Etawah rail line) — 2 km; Shikohabad (SKB) — 26 km', hi: 'बटेश्वर स्टेशन — 2 किमी; शिकोहाबाद जंक्शन — 26 किमी' },
      nearestAir: { en: 'Agra Airport (AGR) — 78 km', hi: 'आगरा एयरपोर्ट — 78 किमी' },
      roadCondition: { en: 'Very smooth expressway approach via Agra-Lucknow Expressway Exit 53 -> Shikohabad -> Bateshwar', hi: 'आगरा-लखनऊ एक्सप्रेसवे से शिकोहाबाद होते हुए अत्यंत सुगम मार्ग' },
      taxiEstimate: { en: '₹2,000 round-trip cab from Agra; ₹300 from Shikohabad Station', hi: 'आगरा से राउंड-ट्रिप कैब ₹2,000' },
      returnFeasibility: { en: 'Peaceful 4-hour half-day excursion from Agra or Etawah Safari Park.', hi: 'आगरा या इटावा लायन सफारी से आधे दिन की शांत यात्रा।' }
    },
    practicalInfo: {
      timings: { en: 'Open Sunrise to Sunset (Temple Aarti ~6:00 AM & 7:00 PM)', hi: 'सूर्योदय से सूर्यास्त (आरती प्रातः 6:00 व सायं 7:00 बजे)' },
      entryFee: { en: 'Free Entry', hi: 'निःशुल्क प्रवेश' },
      bestSlot: { en: '6:30 AM - 9:30 AM misty morning boats or 4:30 PM - 6:00 PM golden ghat silhouettes', hi: 'सुबह 6:30-9:30 या शाम 4:30-6:00 बजे' },
      accessibilityScore: 7,
      accessibilityNotes: { en: 'Paved ghat promenade connects the main Bateshwar Nath temple easily; uneven steps down to water level.', hi: 'मुख्य मंदिर तक सुगम मार्ग व चौड़ा पक्का घाट चबूतरा।' },
      photographyTips: { en: 'Take a wooden rowboat mid-Yamuna at sunrise to fit dozens of scalloped shikharas in a single sweeping frame!', hi: 'प्रातःकाल नाव से मध्य यमुना जाकर दर्जनों मंदिर शिखरों की पंक्तिबद्ध तस्वीर लें!' },
      safetyAdvisory: { en: 'Do not swim into deep bend currents; carry cash as UPI reception can dip near rural riverfronts.', hi: 'यमुना के गहरे मोड़ में न उतरें और पर्याप्त नकद साथ रखें।' }
    },
    evidenceSources: [
      { title: 'UP Tourism Bateshwar Heritage', url: 'https://uptourism.gov.in/', type: 'UP Tourism' },
      { title: 'Agra District Heritage Directory', url: 'https://agra.nic.in/', type: 'District NIC' }
    ]
  },
  {
    id: 'jhansi_fort_up',
    upPlaceId: 'jhansi_fort',
    name: {
      en: 'Jhansi Fort & Rani Lakshmibai Mahal',
      hi: 'झांसी दुर्ग एवं महारानी लक्ष्मीबाई महल'
    },
    tagline: {
      en: 'Valorous 17th-century hilltop Bundela citadel echoing the First War of Indian Independence (1857)',
      hi: '1857 के प्रथम स्वाधीनता संग्राम की अमर महानायिका वीरांगना रानी लक्ष्मीबाई का अजेय पहाड़ी दुर्ग'
    },
    badge: { en: 'Bundelkhand Freedom Citadel', hi: 'बुंदेलखंड वीरता दुर्ग' },
    district: { en: 'Jhansi District, UP', hi: 'झांसी जिला, उ.प्र.' },
    zone: 'bundelkhand_up',
    category: 'heritage_fort',
    coordinates: [25.4578, 78.5775],
    heroImage: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=1000&q=80', caption: { en: 'Bangira Hill Stone Fortifications & Karak Bijli Cannon', hi: 'बंगिरा पहाड़ी पर स्थित दुर्ग प्राचीर एवं कड़क बिजली तोप' } },
      { url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1000&q=80', caption: { en: 'Rani Mahal & Courtyard Galleries', hi: 'रानी महल व बुंदेली भित्तिचित्र' } }
    ],
    history: {
      dynasty: { en: 'Bundela King Bir Singh Deo • Maratha Subah & Rani Lakshmibai', hi: 'राजा बीर सिंह देव बुंदेला • मराठा शासन व रानी लक्ष्मीबाई' },
      period: { en: 'Constructed 1613 CE • Historic 1857 Siege April 1858', hi: 'निर्माण 1613 ई. • अमर 1857 संग्राम (1858)' },
      chronicle: {
        en: 'Perched atop rocky Bangira hill, Jhansi Fort witnessed the legendary defiance of Rani Lakshmibai who defended the ramparts alongside Jhalkari Bai and leaped heroically on horseback from the towering Southern turret.',
        hi: 'बंगिरा पहाड़ी पर निर्मित झांसी किला उस ऐतिहासिक क्षण का साक्षी है जहाँ रानी लक्ष्मीबाई ने 1857 के संग्राम में ब्रिटिश सेना का डटकर मुकाबला किया।'
      },
      asiSignificance: {
        en: 'Protected by ASI featuring 10 historic gates, the Karak Bijli and Bhawani Shankar cannons, Panch Mahal, and the nearby Rani Mahal museum inside Old City.',
        hi: '10 ऐतिहासिक द्वार, कड़क बिजली तोप, पंचमहल व शहर के मध्य स्थित रानी महल संग्रहालय ASI द्वारा संरक्षित हैं।'
      }
    },
    culture: {
      significance: {
        en: 'Honored annually during Jhansi Mahotsav alongside nearby Bundela lakes at Barua Sagar (22 km) and Raja Gangadhar Rao Chhatri.',
        hi: 'झांसी महोत्सव, बरुआ सागर ताल व बुंदेली लोक परंपराओं का मुख्य गौरव केंद्र।'
      },
      mythology: {
        en: 'Jump point marker (Kadak Bijli to Southern wall) commemorates Rani Lakshmibai\'s historic horseback leap holding her son Damodar Rao.',
        hi: 'किले की दक्षिणी प्राचीर पर स्थित "कूँदने का स्थान" आज भी वीरांगना के साहस का प्रतीक है।'
      },
      livingTradition: {
        en: 'Start at the fort museum -> Karak Bijli cannon -> Evening Sound & Light Show -> Dinner & Rani Mahal heritage walk.',
        hi: 'किला भ्रमण, कड़क बिजली तोप, राजकीय संग्रहालय व सायं लाइट एंड साउंड शो।'
      }
    },
    architecture: {
      style: { en: 'Rocky Granite Bundela Hill Citadel with 16-ft Thick Battlements', hi: 'ग्रेनाइट चट्टानों पर खड़ी 16 फीट मोटी बुंदेली प्राचीरें' },
      engineeringHighlights: {
        en: [
          'Monumental 20-foot thick outer granite curtain wall anchored directly to bedrock',
          '10 defensive city gates (Khanderao, Datia, Unnao, Lakshmi, etc.) surrounding old Jhansi',
          'Subterranean cool-water cisterns & executioner gallery + 16th-c Panch Mahal courtyard'
        ],
        hi: [
          'चट्टान में जड़ी 16-20 फीट चौड़ी ग्रेनाइट दीवारें',
          '10 ऐतिहासिक नगर द्वार (लक्ष्मी गेट, दतिया गेट, खंडेराव गेट)',
          'भूमिगत जल कुंड एवं पंचमहल परिसर'
        ]
      },
      architecturalNotes: {
        en: 'Rani Mahal (1.5 km away inside city) preserves dazzling natural-mineral floral & Ramayana Bundela murals.',
        hi: 'शहर स्थित रानी महल में प्राकृतिक रंगों से बने अद्वितीय बुंदेली भित्तिचित्र सुरक्षित हैं।'
      }
    },
    howToReach: {
      fromHub: { en: '295 km South-West of Lucknow via Bundelkhand Expressway / NH-27', hi: 'लखनऊ से 295 किमी दक्षिण-पश्चिम (NH-27 / बुंदेलखंड एक्सप्रेसवे)' },
      nearestRail: { en: 'Virangana Lakshmibai Jhansi Jn (VGLJ) — 3 km (Major Indian Railways Trunk Junction)', hi: 'वीरांगना लक्ष्मीबाई झांसी जंक्शन (VGLJ) — मात्र 3 किमी' },
      nearestAir: { en: 'Gwalior Airport (105 km) / Upcoming Jhansi-Bundelkhand Hub', hi: 'ग्वालियर हवाईअड्डा (105 किमी)' },
      roadCondition: { en: 'Directly on 4-lane East-West Corridor NH-27 & Bundelkhand Expressway access', hi: '4-लेन NH-27 व बुंदेलखंड एक्सप्रेसवे से सीधी सुविधा' },
      taxiEstimate: { en: '₹60-80 e-rickshaw right up to fort entrance from VGLJ station', hi: 'स्टेशन से किले तक ई-रिक्शा ₹60-80' },
      returnFeasibility: { en: 'Fastest access via Shatabdi, Gatimaan, or Vande Bharat; base for Deogarh & Chitrakoot.', hi: 'शताब्दी व गतिमान एक्सप्रेस द्वारा सुगम; देवगढ़ और चित्रकूट यात्रा का प्रवेश द्वार।' }
    },
    practicalInfo: {
      timings: { en: '6:00 AM - 6:00 PM • Sound & Light Show 6:30 PM - 7:30 PM', hi: 'प्रातः 6:00 से सायं 6:00 बजे • लाइट एंड साउंड शो शाम 6:30 बजे' },
      entryFee: { en: '₹25 Indians, ₹300 Foreigners • Light & Sound Show ₹75', hi: 'भारतीय: ₹25, विदेशी: ₹300 • शो ₹75' },
      bestSlot: { en: '8:30 AM - 11:30 AM or 4:00 PM - 7:30 PM (Sunset + Light Show)', hi: 'सुबह 8:30-11:30 या शाम 4:00 से लाइट शो तक' },
      accessibilityScore: 7,
      accessibilityNotes: { en: 'Vehicles drop at outer plaza; stone paths ascend moderately inside ramparts.', hi: 'मुख्य द्वार तक वाहन उपलब्ध; ऊपर की ओर पक्का ढलान युक्त मार्ग।' },
      photographyTips: { en: 'Shoot golden-hour panoramic frames across Barasagar lake side and Karak Bijli gun emplacement.', hi: 'कड़क बिजली तोप व झांसी शहर के सूर्यास्त विहंगम दृश्य की फोटो लें।' },
      safetyAdvisory: { en: 'Wear sturdy walking shoes and carry water while walking uphill ramparts; combine with Govt Museum & Rani Mahal.', hi: 'आरामदायक जूते पहनें व साथ में राजकीय संग्रहालय और रानी महल भी अवश्य देखें।' }
    },
    evidenceSources: [
      { title: 'UP Tourism Bundelkhand', url: 'https://uptourism.gov.in/', type: 'UP Tourism' },
      { title: 'ASI Jhansi Circle Monuments', url: 'https://jhansi.nic.in/', type: 'District NIC' }
    ]
  },
  {
    id: 'kalinjar_fort_banda',
    upPlaceId: 'kalinjar_fort_banda',
    name: {
      en: 'Kalinjar Fort & Rock-Cut Neelkanth Temple',
      hi: 'अजेय कालिंजर दुर्ग एवं शैल-उत्कीर्ण नीलकंठ मंदिर (बांदा)'
    },
    tagline: {
      en: '800-ft unconquered Chandela hill fortress guarding rock-cut Shiva sculptures in southern UP',
      hi: 'उत्तर प्रदेश के बांदा में 800 फीट ऊंची विंध्य पहाड़ी पर स्थित अजेय चंदेल दुर्ग व अद्भुत नीलकंठ मंदिर'
    },
    badge: { en: 'Hidden UP Hill Fortress', hi: 'बुंदेलखंड अजेय दुर्ग' },
    district: { en: 'Banda District, UP', hi: 'बांदा जिला, उ.प्र.' },
    zone: 'bundelkhand_up',
    category: 'hidden_gem',
    isHiddenGem: true,
    coordinates: [24.9960, 80.4780],
    heroImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1000&q=80', caption: { en: 'Ancient Chandela Bastions & Vindhya Plateau Horizon', hi: 'चंदेलकालीन दुर्ग प्राचीर और विंध्य पर्वतमाला' } },
      { url: 'https://images.unsplash.com/photo-1545231027-637d2f6210f8?w=1000&q=80', caption: { en: 'Monumental Carved Kal Bhairav & Neelkanth Shrines', hi: 'प्राचीन कालभैरव व नीलकंठ शैल प्रतिमाएं' } }
    ],
    history: {
      dynasty: { en: 'Gupta-Era Cave Traditions • Imperial Chandela Dynasty • Raja Vidyadhar', hi: 'गुप्तकालीन गुफा कला • प्रतापी चंदेल राजवंश (राजा विद्याधर)' },
      period: { en: 'Vedic Mention in Mahabharata • Fortified 9th–11th Century CE', hi: 'महाभारत कालीन तीर्थ • 9वीं-11वीं सदी में चंदेलों द्वारा भव्य विस्तार' },
      chronicle: {
        en: 'Towering at the Vindhya escarpment in Banda (65 km from Chitrakoot), Kalinjar withstood Mahmud of Ghazni and saw Sher Shah Suri fatally wounded outside its gates in 1545 CE while remaining a revered Chandela citadel.',
        hi: 'महमूद गजनवी से लेकर शेरशाह सूरी (1545 ई.) तक की सेनाओं को चुनौती देने वाला अजेय कालिंजर दुर्ग अपनी सात प्रवेश द्वारों व शैल-कला के लिए विश्वप्रसिद्ध है।'
      },
      asiSignificance: {
        en: 'ASI-protected treasure home to the colossal 24-ft rock-cut Kal Bhairav relief, Gupta-Chandela Neelkanth temple cooled by perpetual natural cliff seepage, and Sita Sej cave.',
        hi: '24 फीट ऊंची एकाश्म कालभैरव प्रतिमा, पहाड़ी जलधारा से अभिषिक्त नीलकंठ महादेव व कोटि तीर्थ कुंड यहाँ सुरक्षित हैं।'
      }
    },
    culture: {
      significance: {
        en: 'Hosts the heritage 5-day Kalinjar Mahotsav on Kartik Purnima drawing Bundelkhand folk artists and rock-art scholars.',
        hi: 'कार्तिक पूर्णिमा पर प्रसिद्ध कालिंजर महोत्सव और बुंदेली लोक कला का संगम।'
      },
      mythology: {
        en: 'Lord Shiva rested upon Kalinjar\'s cooling plateau after consuming Halahala poison during Samudra Manthan ("Kala-jar" — vanquisher of Time/Death).',
        hi: 'समुद्र मंथन के हलाहल विष को कंठ में धारण कर भगवान शिव ने यहीं विश्राम किया, जिससे वे नीलकंठ व काल-जर (कालिंजर) कहलाए।'
      },
      livingTradition: {
        en: 'Trek through the Seven Gates (Alam Darwaza -> Bara Darwaza), descend to Neelkanth cliff temple, and explore Raja Aman Singh Palace museum.',
        hi: 'सात भव्य द्वारों से गुजरकर नीलकंठ मंदिर, पाताल गंगा व राजा अमन सिंह महल दर्शन।'
      }
    },
    architecture: {
      style: { en: 'Vindhya Flat-Topped Rock Citadel & Live-Rock Cave Temple', hi: 'सपाट विंध्य पर्वत दुर्ग एवं पहाड़ तराशकर बना गुफा मंदिर' },
      engineeringHighlights: {
        en: [
          '7 monumental progressive fortification gateways ascending steep vertical rock faces',
          'Perpetual natural rock-spring trickling cool water above Neelkanth Shivalinga year-round',
          'Stone cisterns (Koti Tirtha & Budhi Budha Tal) holding water atop dry sandstone plateau'
        ],
        hi: [
          'दुर्गम चढ़ाई पर बने सात क्रमिक सुरक्षा द्वार',
          'नीलकंठ शिवलिंग पर बारहमासी प्राकृतिक पर्वतीय जलधारा अभिषेक',
          'कोटि तीर्थ व बूढ़ी-बूढ़ा सरोवर जल संचयन प्रणाली'
        ]
      },
      architecturalNotes: {
        en: 'Notice delicate Chandela floral carvings rivaling their twin capitals Khajuraho and Mahoba.',
        hi: 'चंदेल वास्तुकला की सूक्ष्म मूर्तियाँ महोबा व खजुराहो की समकालीन परंपरा दर्शाती हैं।'
      }
    },
    howToReach: {
      fromHub: { en: '65 km East of Chitrakoot; 55 km South of Banda via Atarra-Naraini road; 245 km from Lucknow via Bundelkhand Expressway', hi: 'चित्रकूट से 65 किमी; बांदा से 55 किमी; लखनऊ से बुंदेलखंड एक्सप्रेसवे द्वारा 245 किमी' },
      nearestRail: { en: 'Atarra (ATE) — 36 km; Banda Junction (BNDA) — 58 km', hi: 'अतर्रा स्टेशन — 36 किमी; बांदा जंक्शन — 58 किमी' },
      nearestAir: { en: 'Khajuraho Airport (85 km) / Prayagraj (190 km)', hi: 'खजुराहो (85 किमी) / प्रयागराज (190 किमी)' },
      roadCondition: { en: 'Upgraded Bundelkhand Expressway & paved uphill ghat drive right up to main fort courtyard', hi: 'बुंदेलखंड एक्सप्रेसवे व किले के शीर्ष प्रांगण तक वाहन मार्ग' },
      taxiEstimate: { en: 'Private cab from Banda/Chitrakoot ₹1,800–2,200 round trip', hi: 'चित्रकूट/बांदा से कैब ₹1,800-2,200' },
      returnFeasibility: { en: 'Rich half-day adventure cleanly combinable with Chitrakoot spiritual circuit.', hi: 'चित्रकूट यात्रा के साथ 1 अतिरिक्त दिन में अवश्य जोड़ें।' }
    },
    practicalInfo: {
      timings: { en: '6:00 AM - 6:00 PM Daily', hi: 'प्रातः 6:00 से सायं 6:00 बजे' },
      entryFee: { en: '₹25 Indians, ₹300 Foreigners (ASI protected)', hi: 'भारतीय: ₹25, विदेशी: ₹300 (ASI संरक्षित)' },
      bestSlot: { en: 'Oct to March • 7:30 AM - 12:00 PM (carry good footwear for Neelkanth steps)', hi: 'अक्टूबर से मार्च • प्रातः 7:30 से दोपहर 12:00 बजे' },
      accessibilityScore: 5,
      accessibilityNotes: { en: 'Vehicles climb main hill to plateau courtyard; descending to Neelkanth cave temple requires steep stone stairs.', hi: 'ऊपरी मैदान तक गाड़ी जाती है; नीलकंठ मंदिर नीचे उतरने हेतु सीढ़ियां हैं।' },
      photographyTips: { en: 'Capture the dramatic cliff drop beside the seven gates and sunlit Vindhya plateaus.', hi: 'नीलकंठ प्रपात और सातों द्वारों के साथ विंध्य घाटी का विहंगम दृश्य।' },
      safetyAdvisory: { en: 'Very remote plateau—carry plenty of water, snacks, sun hat, and finish exploring by 5 PM.', hi: 'सुदूर पहाड़ी दुर्ग होने से पर्याप्त जल व नाश्ता साथ रखें; सूर्यास्त से पूर्व नीचे उतरें।' }
    },
    evidenceSources: [
      { title: 'ASI Lucknow Circle Kalinjar', url: 'https://asilucknowcircle.gov.in/', type: 'ASI Archive' },
      { title: 'Banda District Kalinjar Guide', url: 'https://banda.nic.in/', type: 'District NIC' }
    ]
  },
  {
    id: 'devgarh_dashavatara',
    upPlaceId: 'devgarh_dashavatara',
    name: {
      en: 'Deogarh Dashavatara Temple & Fort Hill',
      hi: 'देवगढ़ दशावतार गुप्त मंदिर एवं जैन पहाड़ी (ललितपुर)'
    },
    tagline: {
      en: 'Earliest surviving Nagara stone Shikhara temple of Golden Gupta Age (~500 CE) overlooking Betwa gorges',
      hi: '500 ई. का भारत के प्राचीनतम सुरक्षित गुप्तकालीन नागर मंदिरों में श्रेष्ठ दशावतार मंदिर और बेतवा घाटी'
    },
    badge: { en: '500 CE Golden Gupta Wonder', hi: 'गुप्तकालीन प्राचीन रत्न' },
    district: { en: 'Lalitpur District, UP', hi: 'ललितपुर जिला, उ.प्र.' },
    zone: 'bundelkhand_up',
    category: 'hidden_gem',
    isHiddenGem: true,
    coordinates: [24.5250, 78.2340],
    heroImage: 'https://images.unsplash.com/photo-1545231027-637d2f6210f8?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1545231027-637d2f6210f8?w=1000&q=80', caption: { en: 'Gupta-Age Stone Reliefs of Anantashayi Vishnu', hi: 'अनंतशायी विष्णु गुप्तकालीन शिल्प पट्ट' } },
      { url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1000&q=80', caption: { en: 'Quiet Betwa Gorge & Deogarh Forest Reserve', hi: 'बेतवा नदी घाटी व वन्य परिवेश' } }
    ],
    history: {
      dynasty: { en: 'Imperial Gupta Empire • Medieval Chandela-Jain Guilds', hi: 'स्वर्णयुगीन गुप्त साम्राज्य एवं मध्यकालीन जैन परंपरा' },
      period: { en: '~500 CE (Dashavatara Temple) • 9th–12th C.E. (31 Hill Jain Temples)', hi: 'लगभग 500 ई. (दशावतार मंदिर) • 9वीं-12वीं सदी जैन मंदिर' },
      chronicle: {
        en: 'Tucked quietly by the Betwa River in southern Lalitpur, Deogarh is a textbook treasure of Indian art history: its Vishnu Dashavatara Temple marks the exact birth of the North Indian curvilinear Shikhara temple form.',
        hi: 'उत्तर भारतीय मंदिर स्थापत्य के इतिहास का मील का पत्थर माना जाने वाला देवगढ़ मंदिर गुप्त स्वर्णयुग की जीवंत कला का अनुपम प्रमाण है।'
      },
      asiSignificance: {
        en: 'Famous worldwide for three monolithic sunken relief panels—Sheshashayi Vishnu, Gajendra Moksha, and Nara-Narayana Tapasya—plus 31 Jain Shantinatha hill temples.',
        hi: 'शेषशायी विष्णु, गजेन्द्र मोक्ष और नर-नारायण तपस्या की विश्व-प्रसिद्ध गुप्तकालीन प्रतिमाएं तथा पहाड़ी पर 31 प्राचीन जैन मंदिर।'
      }
    },
    culture: {
      significance: {
        en: 'Major Digambara Jain Tirtha (Karnali Fort complex) with over 2,000 ancient inscriptions and Betwa boat canyons (Rajghat).',
        hi: 'प्रमुख दिगंबर जैन अतिशय क्षेत्र (31 मंदिर व मानस्तंभ) और राजघाट-बेतवा प्राकृतिक सौंदर्य।'
      },
      mythology: {
        en: 'Rishi Varahamihira & Gupta poet-scholars inspired cosmic Vishnu depictions protecting Dharma across cosmic ages.',
        hi: 'गुप्तकालीन धर्मशास्त्रों से प्रेरित सृष्टि रचयिता भगवान विष्णु के दिव्य शिल्प रूपांकन।'
      },
      livingTradition: {
        en: 'Inspect Dashavatara reliefs at dawn, ascend nearby Karnali Fort to the 31 Jain temples & ASI sculpture museum, and view Betwa gorge at Naharghati cliff.',
        hi: 'सुबह दशावतार मंदिर, फिर पहाड़ी पर 31 जैन मंदिर व नाहरघाटी (गुप्तकालीन ब्रह्मी शिलालेख) देखें।'
      }
    },
    architecture: {
      style: { en: 'Earliest Gupta Panchayatana Five-Shrine Raised Jagati Temple', hi: 'भारत का प्रथम पंचायतन नागर शैली गुप्त मंदिर' },
      engineeringHighlights: {
        en: [
          'First archaeological example of Panchayatana five-shrine layout atop a sculpted plinth',
          'Exquisite Ganga & Yamuna doorway goddesses standing gracefully on makara and kurma',
          'Adjacent cliffside Siddh-ki-Gufa & Naharghati sandstone reliefs above River Betwa'
        ],
        hi: [
          'ऊंची जगती पर निर्मित पंचायतन वास्तुशैली का प्रथम सुरक्षित प्रमाण',
          'द्वार पर मकरवाहिनी गंगा व कच्छपवाहिनी यमुना प्रतिमाएं',
          'बेतवा चट्टानों पर उत्कीर्ण सिद्ध की गुफा व नाहरघाटी शिलालेख'
        ]
      },
      architecturalNotes: {
        en: 'Study the transition between flat-roofed Gupta shrines (like Sanchi 17) and Deogarh\'s rising stone shikhara.',
        hi: 'भारतीय शिखर वास्तुकला के उद्भव को समझने हेतु कला छात्रों का विश्वविख्यात स्थल।'
      }
    },
    howToReach: {
      fromHub: { en: '30 km West of Lalitpur; 120 km South of Jhansi via NH-44', hi: 'ललितपुर से 30 किमी पश्चिम; झांसी से 120 किमी दक्षिण (NH-44 द्वारा)' },
      nearestRail: { en: 'Lalitpur Junction (LAR) — 30 km (well connected from Jhansi/Bhopal)', hi: 'ललितपुर जंक्शन (LAR) — 30 किमी' },
      nearestAir: { en: 'Gwalior / Khajuraho / Bhopal hubs via rail to Lalitpur', hi: 'रेल द्वारा ललितपुर/झांसी सर्वाधिक सुगम' },
      roadCondition: { en: 'Good rural blacktop road traversing serene Betwa woodland plateau', hi: 'ललितपुर से सुंदर वन मार्ग द्वारा पक्की सड़क' },
      taxiEstimate: { en: 'Taxi from Lalitpur Station ₹1,000-1,200 round trip', hi: 'ललितपुर स्टेशन से राउंड-ट्रिप कैब ₹1,000-1,200' },
      returnFeasibility: { en: 'Best as a dedicated half-day heritage gem tour staying in Lalitpur or Jhansi.', hi: 'झांसी या ललितपुर प्रवास से आधे दिन की अप्रतिम सांस्कृतिक यात्रा।' }
    },
    practicalInfo: {
      timings: { en: '6:00 AM - 6:00 PM Daily (Hill Jain Museum 10 AM - 5 PM)', hi: 'प्रातः 6:00 से सायं 6:00 बजे' },
      entryFee: { en: 'Free Entry (ASI Protected)', hi: 'निःशुल्क प्रवेश (ASI संरक्षित)' },
      bestSlot: { en: '8:00 AM - 11:30 AM crisp slanted sun illuminating East/South carvings', hi: 'सुबह 8:00 से 11:30 बजे तक सूर्य किरणें मूर्तियों को उभारती हैं' },
      accessibilityScore: 6,
      accessibilityNotes: { en: 'Dashavatara courtyard is flat beside road; climbing up to the 31 Hill Jain temples has stone stairs or vehicle hillside track.', hi: 'दशावतार मंदिर समतल है; जैन पहाड़ी पर वाहन से भी जाया जा सकता है।' },
      photographyTips: { en: 'Side-lit morning sunlight captures depth on Sheshashayi Vishnu and Ganga-Yamuna jamb reliefs cleanly.', hi: 'प्रातः की तिरछी धूप में शेषशायी विष्णु पैनल की बारीकियां उभरकर आती हैं।' },
      safetyAdvisory: { en: 'Very quiet forest surroundings—travel with companion or taxi waiting and bring water/snacks from Lalitpur.', hi: 'शांत वन्य क्षेत्र होने से लौटते वाहन की व्यवस्था साथ रखें व पानी लेकर चलें।' }
    },
    evidenceSources: [
      { title: 'ASI Jhansi-Deogarh Dossier', url: 'https://lalitpur.nic.in/', type: 'District NIC' },
      { title: 'UP Tourism Heritage Gems', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'chitrakoot_kamadgiri',
    upPlaceId: 'kamadgiri_chitrakoot',
    name: {
      en: 'Chitrakoot Kamadgiri, Ramghat & Gupt Godavari',
      hi: 'चित्रकूट कामदगिरि, रामघाट एवं गुप्त गोदावरी'
    },
    tagline: {
      en: 'Sacred forested hills along Mandakini River where Lord Ram, Sita & Lakshman spent 11+ exile years',
      hi: 'मंदाकिनी तट की पावन वनस्थली जहां भगवान श्रीराम ने वनवास के 11 वर्ष व्यतीत किए'
    },
    badge: { en: 'Ramayana Vanvas Dham', hi: 'रामायण तपोभूमि' },
    district: { en: 'Chitrakoot District, UP', hi: 'चित्रकूट जिला, उ.प्र.' },
    zone: 'bundelkhand_up',
    category: 'sacred_shrine',
    coordinates: [25.1764, 80.8654],
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1000&q=80', caption: { en: 'Sacred Kamadgiri Parikrama Trail & Temples', hi: 'कामदगिरि परिक्रमा पथ एवं प्रमुख द्वार' } },
      { url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1000&q=80', caption: { en: 'Peaceful Evening Lamps at Ramghat Mandakini', hi: 'मंदाकिनी नदी के रामघाट पर संध्या दीपदान' } }
    ],
    history: {
      dynasty: { en: 'Treta Yuga Tapobhumi • Goswami Tulsidas & Bundela Heritage', hi: 'त्रेतायुग तपोभूमि • गोस्वामी तुलसीदास व बुंदेला संरक्षण' },
      period: { en: 'Epic Ramayana Era • Modern Parikrama Corridor', hi: 'रामायण कालीन प्राचीन तीर्थ' },
      chronicle: {
        en: 'Bounded by peaceful Vindhya hillocks and the emerald Mandakini River, Chitrakoot hosts the 5 km barefoot Kamadgiri Parikrama, Ramghat where Tulsidas received divine darshan, and mysterious Gupt Godavari limestone caverns.',
        hi: 'मंदाकिनी के शांत तट और कामदगिरि पर्वत की 5 किमी परिक्रमा में गोस्वामी तुलसीदास जी के दर्शन स्थल व गुप्त गोदावरी गुफाएं स्थित हैं।'
      },
      asiSignificance: {
        en: 'Protected eco-spiritual valley pairing Hanuman Dhara hillside springs, Bharat Milap Mandir footprints carved in rock, and Sphatik Shila.',
        hi: 'हनुमान धारा पहाड़ी जलस्रोत, भरत मिलाप मंदिर और मंदाकिनी तट स्थित स्फटिक शिला से सुसज्जित।'
      }
    },
    culture: {
      significance: {
        en: 'Diwali Deepavali lamps along Mandakini & Amavasya lakhs-strong Parikrama devotion.',
        hi: 'दीपावली पर मंदाकिनी दीपदान और सोमवती अमावस्या पर लाखों श्रद्धालुओं की पावन परिक्रमा।'
      },
      mythology: {
        en: 'Godavari River travelled underground to Chitrakoot caves to provide water for Ram & Sita inside Gupt Godavari.',
        hi: 'मान्यतानुसार माता गोदावरी भगवान राम के दर्शनार्थ गुप्त रूप से यहाँ कंदरा में प्रकट हुई थीं।'
      },
      livingTradition: {
        en: 'Dawn 5-km Kamadgiri Parikrama -> Boat ride & Evening Ramghat Aarti -> Hanuman Dhara ropeway next morning.',
        hi: 'भोर में कामदगिरि परिक्रमा, शाम को रामघाट मंदाकिनी आरती और अगले दिन हनुमान धारा।'
      }
    },
    architecture: {
      style: { en: 'Stepped Mandakini Stone Ghats, Covered Parikrama & Limestone Cave Springs', hi: 'मंदाकिनी पत्थर घाट, आच्छादित परिक्रमा व चूना-पत्थर गुफाएं' },
      engineeringHighlights: {
        en: [
          'Shaded 5 km continuous stone-flagged Kamadgiri circuit with 4 cardinal gates',
          'Modern aerial ropeway ascending steep 600-step Vindhya cliff to Hanuman Dhara',
          'Perennial clear spring flowing knee-deep inside Gupt Godavari twin cave'
        ],
        hi: [
          'चार मुख्य मुखारविंद द्वारों युक्त 5 किमी छायादार परिक्रमा मार्ग',
          'हनुमान धारा पहाड़ी हेतु आधुनिक रोपवे सेवा',
          'गुप्त गोदावरी गुफा के भीतर अविरल बहती जलधारा'
        ]
      },
      architecturalNotes: {
        en: 'Ramghat sandstone arch terraces capture serene evening lamp reflections on shallow emerald waters.',
        hi: 'रामघाट की मेहराबदार छतरियां शांत मंदाकिनी में सुंदर प्रतिबिंब रचती हैं।'
      }
    },
    howToReach: {
      fromHub: { en: '130 km South-West of Prayagraj; 230 km from Lucknow via Bundelkhand Expressway', hi: 'प्रयागराज से 130 किमी; लखनऊ से बुंदेलखंड एक्सप्रेसवे द्वारा 230 किमी' },
      nearestRail: { en: 'Chitrakoot Dham Karwi (CKTD) — 8 km (Trains from Jhansi, Prayagraj & Varanasi)', hi: 'चित्रकूट धाम कर्वी स्टेशन (CKTD) — 8 किमी' },
      nearestAir: { en: 'Prayagraj (IXD) — 125 km; Khajuraho — 145 km', hi: 'प्रयागराज (125 किमी)' },
      roadCondition: { en: 'Direct smooth Bundelkhand Expressway ramp reaches Chitrakoot cleanly', hi: 'बुंदेलखंड एक्सप्रेसवे से चित्रकूट की सीधी सुगम कनेक्टिविटी' },
      taxiEstimate: { en: 'Local full-day auto/cab covering 7 sites ₹800–1,400', hi: 'सभी 7 प्रमुख स्थलों के लिए स्थानीय ऑटो ₹800 / कैब ₹1,400' },
      returnFeasibility: { en: 'Perfect 1.5–2 day peaceful pilgrimage; pairable with Kalinjar Fort (65 km).', hi: '1-2 दिवसीय शांत यात्रा; साथ में कालिंजर दुर्ग आसानी से जोड़ा जा सकता है।' }
    },
    practicalInfo: {
      timings: { en: 'Ghats & Parikrama Open 24 hrs • Hanuman Dhara Ropeway 7 AM - 5 PM • Gupt Godavari 7 AM - 5 PM', hi: 'कामदगिरि 24 घंटे • रोपवे व गुप्त गोदावरी प्रातः 7:00 से सायं 5:00 बजे' },
      entryFee: { en: 'Temples Free • Hanuman Dhara Ropeway ~₹120 • Gupt Godavari ₹20', hi: 'मंदिर निःशुल्क • रोपवे ~₹120 • गुप्त गोदावरी ₹20' },
      bestSlot: { en: '5:30 AM Parikrama + 6:30 PM Ramghat Mandakini Aarti', hi: 'प्रातः 5:30 बजे परिक्रमा व सायं 6:30 बजे रामघाट आरती' },
      accessibilityScore: 7,
      accessibilityNotes: { en: 'Ropeway makes Hanuman Dhara accessible for seniors; Ramghat and Kamadgiri main gates have flat approach.', hi: 'रोपवे से बुजुर्गों को हनुमान धारा दर्शन सुलभ; रामघाट मार्ग सुगम।' },
      photographyTips: { en: 'Golden reflections of wooden boats and earthen diyas along calm Mandakini waters at dusk.', hi: 'संध्या के समय मंदाकिनी के शांत जल में रंगीन नौकाओं व दीपदान की तस्वीर लें।' },
      safetyAdvisory: { en: 'Watch belongings against mischievous monkeys along Kamadgiri & Hanuman Dhara.', hi: 'परिक्रमा पथ और हनुमान धारा में बंदरों से सामान सुरक्षित रखें।' }
    },
    evidenceSources: [
      { title: 'Chitrakoot District Portal', url: 'https://chitrakoot.nic.in/', type: 'District NIC' },
      { title: 'UP Tourism Ramayana Circuit', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'sarnath_buddhist_complex',
    upPlaceId: 'sarnath_stupa',
    name: {
      en: 'Sarnath Dhamek Stupa & UP Buddhist Circuit',
      hi: 'सारनाथ धमेख स्तूप एवं उत्तर प्रदेश बौद्ध परिपथ'
    },
    tagline: {
      en: 'Where Lord Buddha turned the Wheel of Dharma alongside Kushinagar, Shravasti & Kapilavastu',
      hi: 'भगवान बुद्ध की प्रथम उपदेश स्थली सारनाथ (अशोक स्तंभ) तथा कुशीनगर-श्रावस्ती बौद्ध विरासत'
    },
    badge: { en: 'Global Buddhist Heritage', hi: 'विश्व बौद्ध धरोहर' },
    district: { en: 'Varanasi (Sarnath) & East UP', hi: 'सारनाथ (वाराणसी) व पूर्वांचल, उ.प्र.' },
    zone: 'buddhist_terai',
    category: 'buddhist_trail',
    coordinates: [25.3811, 83.0214],
    heroImage: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=1000&q=80', caption: { en: 'Monumental 43m Cylindrical Dhamek Stupa & Deer Park', hi: '43 मीटर ऊंचा धमेख स्तूप व मृगदाव उद्यान' } },
      { url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1000&q=80', caption: { en: 'Serene Meditative Stupa Lawns & Terai Buddhist Trail', hi: 'ध्यानमग्न स्तूप उद्यान व बौद्ध परिपथ' } }
    ],
    history: {
      dynasty: { en: 'Gautama Buddha (528 BCE) • Emperor Ashoka (250 BCE) • Gupta Period (500 CE)', hi: 'भगवान बुद्ध • सम्राट अशोक (250 ई.पू.) • गुप्त साम्राज्य' },
      period: { en: '528 BCE First Sermon • Stupa Enlarged ~500 CE', hi: 'प्रथम धर्मचक्र प्रवर्तन 528 ई.पू. • वर्तमान स्तूप 500 ई.' },
      chronicle: {
        en: 'Uttar Pradesh cradles four of Buddhism\'s holiest sanctuaries: Sarnath (First Sermon), Kushinagar (Mahaparinirvana), Shravasti (Jetavana Monastic Rains), and Piprahwa Kapilavastu (Buddha\'s childhood home). The iconic Lion Capital of Ashoka—India\'s National Emblem—comes from Sarnath.',
        hi: 'उत्तर प्रदेश बौद्ध धर्म के प्रमुख केंद्रों का घर है: सारनाथ (प्रथम उपदेश), कुशीनगर (महापरिनिर्वाण), श्रावस्ती (जेतवन) और कपिलवस्तु (पिपरहवा)। यहीं से भारत का राजचिह्न अशोक स्तंभ प्राप्त हुआ।'
      },
      asiSignificance: {
        en: 'The Sarnath ASI Museum houses India\'s original Lion Capital of Ashoka and the world-famous 5th-century Gupta-era Preaching Buddha sculpture.',
        hi: 'सारनाथ पुरातत्व संग्रहालय में मूल अशोक सिंह शीर्ष और गुप्तकालीन धर्मचक्र प्रवर्तन बुद्ध प्रतिमा सुरक्षित हैं।'
      }
    },
    culture: {
      significance: {
        en: 'Monasteries crafted in authentic Sri Lankan, Thai, Tibetan, Japanese, Burmese & Korean styles border peaceful meditation parks.',
        hi: 'थाई, तिब्बती, जापानी, श्रीलंकाई व बर्मी बौद्ध विहार विश्व शांति व ध्यान केंद्र बने हुए हैं।'
      },
      mythology: {
        en: 'Buddha preached the Four Noble Truths & Eightfold Path to his five earliest companions inside Isipatana Deer Park.',
        hi: 'ऋषिपत्तन मृगदाव (सारनाथ) में ही बुद्ध ने पंचवर्गीय भिक्षुओं को चार आर्य सत्य व अष्टांगिक मार्ग का ज्ञान दिया।'
      },
      livingTradition: {
        en: 'Morning meditation around Dhamek Stupa -> Sarnath Museum (closed Fridays) -> Mulagandha Kuti Vihara murals -> Extend North to Kushinagar & Shravasti.',
        hi: 'धमेख स्तूप परिक्रमा, मूलगंध कुटी विहार, संग्रहालय तथा आगे कुशीनगर व श्रावस्ती यात्रा।'
      }
    },
    architecture: {
      style: { en: '43.6m Solid Stone-Brick Gupta Drum Stupa & Mauryan Polished Sandstone', hi: '43.6 मीटर ऊंचा गुप्तकालीन बेलनाकार स्तूप एवं मौर्य पॉलिश पाषाण' },
      engineeringHighlights: {
        en: [
          'Chunar sandstone lower drum carved with intricate swastika, lotus & floral medallions',
          'Glass-protected Chaukhandi Stupa marking where Buddha reunited with 5 disciples',
          '80-foot towering standing Buddha statue in Thai monastery & nearby Kusinagar Reclining Nirvana Shrine'
        ],
        hi: [
          'चुनार बलुआ पत्थर के आधार पर कमल व ज्यामितीय नक्काशी',
          'सम्राट अशोक का स्तंभ आधार व धर्मराजिका स्तूप',
          '80 फीट ऊंची खड़ी बुद्ध प्रतिमा और मूलगंध कुटी भित्तिचित्र'
        ]
      },
      architecturalNotes: {
        en: 'Examine the mirror-smooth Mauryan polish on the broken Ashoka pillar stump behind the main stupa.',
        hi: 'मुख्य स्तूप के पीछे स्थित अशोक स्तंभ पर 2,250 वर्ष पुरानी शीशे जैसी चमक आज भी दर्शनीय है।'
      }
    },
    howToReach: {
      fromHub: { en: '10 km North-East of Varanasi Cantt; Connected by Kushinagar International Airport & Highway to East UP Buddhist Circle', hi: 'वाराणसी से 10 किमी; कुशीनगर अंतर्राष्ट्रीय हवाईअड्डा (पूर्व यूपी सर्किट हेतु)' },
      nearestRail: { en: 'Sarnath (SRNT) — 1 km; Varanasi Cantt (BSB) — 10 km; Gorakhpur for Kushinagar', hi: 'सारनाथ स्टेशन — 1 किमी; वाराणसी कैंट — 10 किमी' },
      nearestAir: { en: 'Varanasi Airport (VNS) — 24 km; Kushinagar Airport (KBK) — 4 km to Parinirvana Stupa', hi: 'वाराणसी एयरपोर्ट (24 किमी) व कुशीनगर एयरपोर्ट' },
      roadCondition: { en: 'Wide smooth tree-lined Sarnath avenue & UP Buddhist Expressway corridor', hi: 'वृक्षाच्छादित सुगम मार्ग एवं यूपी बौद्ध परिपथ राजमार्ग' },
      taxiEstimate: { en: 'Auto from Varanasi Cantt ₹180; e-rickshaw inside Sarnath ₹20', hi: 'वाराणसी कैंट से ऑटो ₹180; स्थानीय ई-रिक्शा ₹20' },
      returnFeasibility: { en: 'Effortless 3-hour morning visit from Varanasi, or anchor a 3-day Varanasi -> Kushinagar -> Shravasti loop.', hi: 'वाराणसी से 3 घंटे में दर्शन संभव; 3 दिन में कुशीनगर व श्रावस्ती भी कवर करें।' }
    },
    practicalInfo: {
      timings: { en: 'Archaeological Park Sunrise–Sunset • ASI Museum 9:00 AM - 5:00 PM (Museum Closed Fridays)', hi: 'स्तूप उद्यान सूर्योदय से सूर्यास्त • संग्रहालय 9-5 (शुक्रवार बंद)' },
      entryFee: { en: 'Ruins ₹25 Indians (₹300 Foreigners) • ASI Museum ₹5 only', hi: 'स्तूप परिसर भारतीय ₹25 • संग्रहालय मात्र ₹5' },
      bestSlot: { en: '8:00 AM - 11:30 AM + Evening Chaukhandi Sound & Light Show', hi: 'सुबह 8:00-11:30 व शाम लाइट एंड साउंड शो' },
      accessibilityScore: 10,
      accessibilityNotes: { en: '100% flat manicured lawns and step-free concrete walkways throughout stupa park and museum.', hi: 'पूर्णतः समतल उद्यान, व्हीलचेयर अनुकूल रैंप व आरामदायक पथ।' },
      photographyTips: { en: 'Museum bans cameras (lockers ₹2); photograph Dhamek Stupa reflection over lotus lawn pools.', hi: 'संग्रहालय के भीतर कैमरा वर्जित; धमेख स्तूप उद्यान में अद्भुत फोटोग्राफी करें।' },
      safetyAdvisory: { en: 'Remember ASI Museum closes Fridays—plan Tuesdays/Wednesdays/Thursdays for full access.', hi: 'ध्यान रखें ASI संग्रहालय शुक्रवार को बंद रहता है।' }
    },
    evidenceSources: [
      { title: 'ASI Sarnath Museum & Ruins', url: 'https://asi.nic.in/', type: 'ASI Archive' },
      { title: 'UP Buddhist Circuit Guide', url: 'https://uptourism.gov.in/', type: 'UP Tourism' }
    ]
  },
  {
    id: 'dudhwa_national_park',
    upPlaceId: 'dudhwa_national_park',
    name: {
      en: 'Dudhwa National Park & Terai Tiger Sanctuary',
      hi: 'दुधवा राष्ट्रीय उद्यान एवं पीलीभीत तराई अभयारण्य'
    },
    tagline: {
      en: 'Uttar Pradesh\'s verdant Himalayan foothills wilderness home to Royal Bengal Tigers, Swamp Deer & One-Horned Rhinos',
      hi: 'हिमालय की तराई में फैला उत्तर प्रदेश का प्रमुख बाघ, बारहसिंगा व एक सींग वाला गैंडा अभयारण्य'
    },
    badge: { en: 'UP Eco & Wildlife Circuit', hi: 'यूपी तराई वन्यजीव' },
    district: { en: 'Lakhimpur Kheri & Pilibhit, UP', hi: 'लखीमपुर खीरी एवं पीलीभीत, उ.प्र.' },
    zone: 'buddhist_terai',
    category: 'hidden_gem',
    isHiddenGem: true,
    coordinates: [28.5133, 80.6472],
    heroImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1000&q=80', caption: { en: 'Dense Sal Forests & Tall Terai Phanta Grasslands', hi: 'घने साल वन एवं तराई के विस्तृत घास मैदान' } },
      { url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1000&q=80', caption: { en: 'Misty Dawn Trails Over Wetland Lakes', hi: 'प्राकृतिक झीलों पर भोर की धुंध' } }
    ],
    history: {
      dynasty: { en: 'Billy Arjan Singh Conservation Legacy • Dudhwa Project Tiger 1987', hi: 'बिली अर्जन सिंह संरक्षण विरासत • प्रोजेक्ट टाइगर 1987' },
      period: { en: 'Gazetted National Park 1977 • Tiger Reserve 1987', hi: 'राष्ट्रीय उद्यान 1977 • टाइगर रिज़र्व 1987' },
      chronicle: {
        en: 'Anchored beside Katarniaghat Gharial Reserve and Pilibhit Tiger Reserve ("Chuka Beach"), Dudhwa preserves the Indo-Nepal Terai grasslands harboring nearly half of the world\'s swamp deer (Barasingha).',
        hi: 'कतर्नियाघाट और पीलीभीत (चूका बीच) से जुड़ा दुधवा उद्यान उत्तर प्रदेश का सबसे समृद्ध जैव-विविधता क्षेत्र है।'
      },
      asiSignificance: {
        en: 'Features the iconic Dudhwa Sal canopy, 450+ migratory bird species, Bengal Florican grasslands, and successfully reintroduced Indian One-Horned Rhinoceroses.',
        hi: '450+ पक्षी प्रजातियाँ, दुर्लभ बारहसिंगा व एक सींग वाले गैंडों का सुरक्षित आश्रय।'
      }
    },
    culture: {
      significance: {
        en: 'Deeply interwoven with indigenous Tharu tribal handicraft, mud-relief cottages & eco-homestays in Chandan Chowki.',
        hi: 'तराई अंचल की पारंपरिक थारू जनजातीय हस्तकला व ईको-होमस्टे संस्कृति से जुड़ा क्षेत्र।'
      },
      mythology: {
        en: 'Ancient Gandaki-Sharda-Suheli river basins linking Himalayan snowstreams directly into UP plains.',
        hi: 'शारदा व सुहेली नदियों के मध्य बसा प्राचीन वनांचल।'
      },
      livingTradition: {
        en: 'Book morning and evening open-Gypsy safaris through Sathiana/Sonaipur ranges or pair with Chuka Beach huts at Pilibhit.',
        hi: 'प्रातः व सांध्य जिप्सी सफारी और थारू ग्राम भ्रमण।'
      }
    },
    architecture: {
      style: { en: 'UP Forest Eco-Tourism Heritage Tharu Cottages & Watchtowers', hi: 'ईको-टूरिज्म थारू कॉटेज एवं वन्य मचान' },
      engineeringHighlights: {
        en: [
          'Solar-protected Sonaripur Rhino Rehabilitation Area enclosure spanning marshland islands',
          'Wooden elevated Machan viewing towers across Banke Tal & Bhadi Tal lakes',
          'Historic Metre-Gauge Mailani–Nanpara Heritage Jungle Train corridor'
        ],
        hi: [
          'सोनारीपुर गैंडा पुनर्वास क्षेत्र',
          'बांके ताल के किनारे बने ऊंचे मचान टावर',
          'ऐतिहासिक मैलानी-नानपारा हेरिटेज जंगल ट्रेन मार्ग'
        ]
      },
      architecturalNotes: {
        en: 'Stay at Dudhwa Tourist Complex wooden log cabins nestled directly inside buffer woodland.',
        hi: 'बफ़र ज़ोन के शांत वातावरण में निर्मित पारंपरिक लॉग हट्स व थारू कुटीर।'
      }
    },
    howToReach: {
      fromHub: { en: '220 km North of Lucknow via Sitapur-Lakhimpur-Palia highway (4.5 hrs)', hi: 'लखनऊ से 220 किमी उत्तर (सीतापुर-लखीमपुर-पलिया मार्ग से 4.5 घंटे)' },
      nearestRail: { en: 'Dudhwa / Palia Kalan — 10 km; Lakhimpur / Mailani (MLN)', hi: 'पलिया कलां — 10 किमी; मैलानी/लखीमपुर — 45 किमी' },
      nearestAir: { en: 'Bareilly Airport (BEK) — 150 km; Lucknow (LKO) — 230 km', hi: 'बरेली एयरपोर्ट (150 किमी) / लखनऊ (230 किमी)' },
      roadCondition: { en: 'Smooth upgraded highway from Lucknow to Palia Kalan', hi: 'लखनऊ से पलिया तक पक्का राजमार्ग' },
      taxiEstimate: { en: 'Private cab from Lucknow ₹4,500; Gypsy Safari Permit ₹3,500–4,500/vehicle', hi: 'जंगल जिप्सी सफारी ₹3,500-4,500 प्रति वाहन (6 लोग)' },
      returnFeasibility: { en: 'Requires 2 days / 1–2 nights minimum for calm dawn & dusk safaris.', hi: 'कम से कम 2 दिन व 1-2 रात्रि विश्राम के लिए अनुशंसित।' }
    },
    practicalInfo: {
      timings: { en: 'Open Nov 15 – June 15 • Morning Safari 6:30–10 AM • Evening 3:00–6 PM', hi: '15 नवंबर से 15 जून तक खुला • सुबह 6:30-10 व शाम 3-6 बजे' },
      entryFee: { en: 'Park Permit + Gypsy Guide via upecotourism.in (~₹3,500 per 6-seater Gypsy)', hi: 'ऑनलाइन बुकिंग upecotourism.in (~₹3,500 प्रति जिप्सी)' },
      bestSlot: { en: 'Feb to April crisp misty mornings before grasslands grow tall', hi: 'फरवरी से अप्रैल (सफारी व वन्यजीव दर्शन का सर्वोत्तम समय)' },
      accessibilityScore: 7,
      accessibilityNotes: { en: 'Seated open-4x4 Gypsy safaris traverse park tracks smoothly without walking required.', hi: 'बिना पैदल चले जिप्सी सफारी द्वारा संपूर्ण उद्यान भ्रमण संभव।' },
      photographyTips: { en: 'Use 200-400mm telephoto lenses at Sathiana grassland dawn openings.', hi: 'सथियाना घास के मैदान में प्रातःकाल लंबी ज़ूम लेंस का उपयोग करें।' },
      safetyAdvisory: { en: 'Pre-book permits strictly on official upecotourism.in portal before departing Lucknow and carry winter woolens Dec–Feb.', hi: 'केवल आधिकारिक upecotourism.in पर परमिट बुक करें व सर्दियों में गर्म कपड़े साथ रखें।' }
    },
    evidenceSources: [
      { title: 'UP Eco-Tourism Board Safari Portal', url: 'https://upecotourism.in/', type: 'Official Portal' },
      { title: 'UP Forest & Dudhwa Reserve', url: 'https://upforest.gov.in/', type: 'UP Forest' }
    ]
  }
];

const ZONES: Array<{ id: 'all' | UPZoneId; label: { en: string; hi: string }; count?: number }> = [
  { id: 'all', label: { en: 'All UP Circuits', hi: 'समस्त यूपी परिपथ' } },
  { id: 'ayodhya_awadh', label: { en: 'Ayodhya & Awadh', hi: 'अयोध्या व अवध' } },
  { id: 'kashi_vindhya', label: { en: 'Kashi & Vindhya', hi: 'काशी व विंध्य' } },
  { id: 'braj_mughal', label: { en: 'Braj & Agra', hi: 'ब्रज व आगरा' } },
  { id: 'bundelkhand_up', label: { en: 'Bundelkhand UP', hi: 'बुंदेलखंड (यूपी)' } },
  { id: 'buddhist_terai', label: { en: 'Buddhist & Terai', hi: 'बौद्ध व तराई' } }
];

interface UPSitesShowcaseProps {
  theme: 'morning' | 'evening';
  language: 'en' | 'hi';
  onFocusMapLocation: (coords: [number, number]) => void;
  onAskAI: (prompt: string) => void;
  onAddPlaceToItinerary?: (place: UPPlace) => void;
}

export function UPSitesShowcase({
  theme,
  language,
  onFocusMapLocation,
  onAskAI,
  onAddPlaceToItinerary
}: UPSitesShowcaseProps) {
  const [selectedSiteId, setSelectedSiteId] = useState<string>(UP_HERITAGE_SITES[0].id);
  const [activeZone, setActiveZone] = useState<'all' | UPZoneId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showHiddenOnly, setShowHiddenOnly] = useState(false);
  const [activeTab, setActiveTab] = useState<'history' | 'culture' | 'architecture' | 'reach' | 'practical'>('history');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const selectedSite = useMemo(
    () => UP_HERITAGE_SITES.find(s => s.id === selectedSiteId) || UP_HERITAGE_SITES[0],
    [selectedSiteId]
  );

  const filteredSites = useMemo(() => {
    return UP_HERITAGE_SITES.filter(site => {
      const matchesZone = activeZone === 'all' || site.zone === activeZone;
      const matchesHidden = !showHiddenOnly || !!site.isHiddenGem;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        site.name.en.toLowerCase().includes(q) ||
        site.name.hi.toLowerCase().includes(q) ||
        site.district.en.toLowerCase().includes(q) ||
        site.tagline.en.toLowerCase().includes(q);
      return matchesZone && matchesHidden && matchesSearch;
    });
  }, [activeZone, showHiddenOnly, searchQuery]);

  const relatedPlacesInZone = useMemo(
    () => UP_HERITAGE_SITES.filter(s => s.zone === selectedSite.zone && s.id !== selectedSite.id),
    [selectedSite]
  );

  const handleShare = () => {
    const shareText = `${selectedSite.name[language]} — ${selectedSite.district[language]} | Darshan 360 Uttar Pradesh Travel Support System`;
    if (navigator.share) {
      navigator.share({ title: selectedSite.name.en, text: shareText, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(shareText);
      toast.success(language === 'hi' ? 'स्थल का विवरण कॉपी किया गया!' : 'Site summary copied to clipboard!');
    }
  };

  const handleAddToTrip = () => {
    if (!onAddPlaceToItinerary) return;
    const matched = UP_PLACES.find(
      p => p.id === selectedSite.upPlaceId || p.name.toLowerCase().includes(selectedSite.name.en.split(' ')[0].toLowerCase())
    );
    const placeToAdd: UPPlace = matched || {
      id: selectedSite.upPlaceId,
      name: selectedSite.name.en,
      hindiName: selectedSite.name.hi,
      city: selectedSite.district.en.split(',')[0].trim(),
      hindiCity: selectedSite.district.hi.split(',')[0].trim(),
      category: selectedSite.category === 'buddhist_trail' ? 'buddhist' : selectedSite.category === 'sacred_shrine' ? 'temple' : 'heritage',
      categoryLabel: selectedSite.badge,
      coordinates: selectedSite.coordinates,
      description: selectedSite.tagline,
      travelCause: selectedSite.culture.significance,
      deepHistory: selectedSite.history.chronicle,
      architecture: selectedSite.architecture.style,
      bestTime: selectedSite.practicalInfo.bestSlot,
      timings: selectedSite.practicalInfo.timings,
      entryFee: selectedSite.practicalInfo.entryFee,
      accessibilityRating: selectedSite.practicalInfo.accessibilityScore,
      accessibilityNotes: selectedSite.practicalInfo.accessibilityNotes,
      photographyTips: selectedSite.practicalInfo.photographyTips,
      safetyTips: selectedSite.practicalInfo.safetyAdvisory,
      images: [{ url: selectedSite.heroImage, title: selectedSite.name }],
      tags: ['uttar pradesh', selectedSite.zone]
    };
    onAddPlaceToItinerary(placeToAdd);
  };

  return (
    <div className="h-full overflow-y-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5 bg-[var(--bg-primary)]">
      {/* Top Heritage Atlas Header (Clean Architectural Surface) */}
      <div className="max-w-7xl mx-auto surface-card rounded-2xl p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              <Landmark className="w-3.5 h-3.5" />
              <span>
                {language === 'hi' ? 'दर्शन 360° • उत्तर प्रदेश हेरिटेज एटलस' : 'DARSHAN 360° • UTTAR PRADESH HERITAGE ATLAS'}
              </span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-[var(--text-secondary)] normal-case tracking-normal">
                {language === 'hi' ? '75 जिले • ASI व यूपी पर्यटन पुष्ट' : '75 Districts • ASI & UP Tourism'}
              </span>
            </div>

            <h2 className="text-xl sm:text-3xl font-semibold font-editorial tracking-tight text-[var(--text-primary)]">
              {language === 'hi'
                ? 'उत्तर प्रदेश के पावन धाम एवं अनदेखी ऐतिहासिक धरोहरें'
                : 'Sacred Shrines & Hidden Heritage of Uttar Pradesh'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {language === 'hi'
                ? 'अयोध्या, काशी और ताज महल के साथ-साथ कालिंजर किला, देवगढ़ दशावतार, अटाला मस्जिद जौनपुर, बटेश्वर (आगरा), नैमिषारण्य और दुधवा की प्रमाणित संदर्शिका।'
                : 'Explore Uttar Pradesh in full depth—from Ayodhya, Kashi & Taj Mahal to 500 CE Deogarh, Kalinjar Fort, Bateshwar (Agra), Atala Masjid Jaunpur & Naimisharanya.'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
            <div className="px-3 py-2 rounded-xl bg-[var(--bg-secondary)]/60 border border-[var(--glass-border)] text-center">
              <p className="text-base sm:text-lg font-bold tabular-nums text-[var(--text-primary)]">{UP_HERITAGE_SITES.length}</p>
              <p className="text-[10px] font-medium text-[var(--text-secondary)] uppercase tracking-wider">
                {language === 'hi' ? 'परिपथ' : 'Trails'}
              </p>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[var(--bg-secondary)]/60 border border-[var(--glass-border)] text-center">
              <p className="text-base sm:text-lg font-bold tabular-nums text-[var(--text-primary)]">70+</p>
              <p className="text-[10px] font-medium text-[var(--text-secondary)] uppercase tracking-wider">
                {language === 'hi' ? 'यूपी स्थल' : 'UP Sites'}
              </p>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[var(--bg-secondary)]/60 border border-[var(--glass-border)] text-center">
              <p className="text-base sm:text-lg font-bold tabular-nums text-[var(--text-primary)]">5</p>
              <p className="text-[10px] font-medium text-[var(--text-secondary)] uppercase tracking-wider">
                {language === 'hi' ? 'अंचल' : 'Regions'}
              </p>
            </div>
          </div>
        </div>

        {/* Regional Zone Filter Pills & Hidden Gems Toggle */}
        <div className="mt-4 pt-3.5 border-t border-[var(--glass-border)] flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {ZONES.map(zone => {
              const isSelected = activeZone === zone.id;
              return (
                <button
                  key={zone.id}
                  onClick={() => setActiveZone(zone.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                      : 'bg-[var(--bg-secondary)]/60 border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {language === 'hi' ? zone.label.hi : zone.label.en}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowHiddenOnly(v => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                showHiddenOnly
                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                  : 'bg-[var(--card-bg)] border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'अनदेखी धरोहर' : 'Hidden Gems'}</span>
            </button>

            <div className="relative flex-1 sm:w-52">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={language === 'hi' ? 'जिला या स्थल खोजें...' : 'Filter district or site...'}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--glass-border)] text-xs text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Interactive Dossier Layout (Horizontal Swipe Strip on Mobile -> Sticky List on Desktop) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Site Selector Strip (Swipeable Carousel on Mobile / Vertical Sidebar on Desktop) */}
        <div className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto snap-x snap-mandatory no-scrollbar -mx-3.5 px-3.5 lg:mx-0 lg:px-0 lg:sticky lg:top-2 lg:max-h-[calc(100vh-180px)] lg:pr-1">
          {filteredSites.length === 0 ? (
            <div className="w-full p-6 rounded-2xl surface-card text-center space-y-2">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {language === 'hi' ? 'कोई स्थल नहीं मिला' : 'No matching UP sites found'}
              </p>
              <button
                onClick={() => { setActiveZone('all'); setSearchQuery(''); setShowHiddenOnly(false); }}
                className="text-xs font-semibold text-[var(--accent-primary)] underline cursor-pointer"
              >
                {language === 'hi' ? 'सभी फ़िल्टर रीसेट करें' : 'Reset all filters'}
              </button>
            </div>
          ) : (
            filteredSites.map(site => {
              const isSelected = site.id === selectedSite.id;
              return (
                <button
                  key={site.id}
                  onClick={() => setSelectedSiteId(site.id)}
                  className={`snap-start flex-shrink-0 w-[68vw] sm:w-[44vw] lg:w-full text-left p-2.5 sm:p-3 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--card-bg)] border-[var(--accent-primary)] shadow-md ring-1 ring-[var(--accent-primary)]/20'
                      : 'bg-[var(--card-bg)]/80 border-[var(--glass-border)] hover:border-[var(--accent-primary)]/40'
                  }`}
                >
                  <img
                    src={site.heroImage}
                    alt={site.name.en}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover shrink-0 border border-[var(--glass-border)]"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)] truncate">
                        {language === 'hi' ? site.district.hi : site.district.en}
                      </span>
                      {site.isHiddenGem && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-[var(--bg-secondary)] text-[var(--text-secondary)] shrink-0">
                          {language === 'hi' ? 'रत्न' : 'Gem'}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-snug line-clamp-2">
                      {language === 'hi' ? site.name.hi : site.name.en}
                    </h3>
                    <div className="flex items-center justify-between text-[10px] text-[var(--text-secondary)]">
                      <span className="truncate">{language === 'hi' ? site.badge.hi : site.badge.en}</span>
                      <ChevronRight className={`w-3.5 h-3.5 hidden lg:block ${isSelected ? 'text-[var(--accent-primary)]' : ''}`} />
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Dossier Panel */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSite.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl glass border border-[var(--glass-border)] overflow-hidden shadow-xl"
            >
              {/* Hero Photo Banner */}
              <div className="relative h-60 sm:h-72 overflow-hidden group">
                <img
                  src={selectedSite.heroImage}
                  alt={selectedSite.name.en}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 cursor-zoom-in"
                  onClick={() => setLightboxImage(selectedSite.heroImage)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/60 backdrop-blur-md text-white border border-white/20 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-orange-400" />
                      {language === 'hi' ? selectedSite.district.hi : selectedSite.district.en}
                    </span>
                    {selectedSite.isHiddenGem && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/90 text-black flex items-center gap-1 shadow">
                        <Sparkles className="w-3 h-3" />
                        {language === 'hi' ? 'अनदेखी यूपी धरोहर' : 'Hidden UP Gem'}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={handleShare}
                    className="p-2 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/20 backdrop-blur-md cursor-pointer transition-colors"
                    title={language === 'hi' ? 'साझा करें' : 'Share destination'}
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-orange-300">
                    {language === 'hi' ? selectedSite.badge.hi : selectedSite.badge.en}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-display leading-tight">
                    {language === 'hi' ? selectedSite.name.hi : selectedSite.name.en}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 line-clamp-2">
                    {language === 'hi' ? selectedSite.tagline.hi : selectedSite.tagline.en}
                  </p>
                </div>
              </div>

              {/* Gallery Thumbnails + Action Buttons */}
              <div className="p-4 sm:p-5 bg-[var(--bg-secondary)]/60 border-b border-[var(--glass-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto">
                  {selectedSite.gallery.map((g, idx) => (
                    <button
                      key={idx}
                      onClick={() => setLightboxImage(g.url)}
                      className="relative w-16 h-12 rounded-xl overflow-hidden border border-[var(--glass-border)] hover:border-[var(--accent-primary)] transition-all shrink-0 cursor-zoom-in group"
                    >
                      <img src={g.url} alt={g.caption.en} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    </button>
                  ))}
                  <span className="text-[11px] text-[var(--text-secondary)] px-1 hidden md:inline">
                    {language === 'hi' ? 'फोटो बड़ा करने के लिए क्लिक करें' : 'Click thumbnails to zoom'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onFocusMapLocation(selectedSite.coordinates)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--accent-primary)] text-white shadow hover:opacity-95 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{language === 'hi' ? 'मैप पर देखें' : 'View on UP Map'}</span>
                  </button>

                  {onAddPlaceToItinerary && (
                    <button
                      onClick={handleAddToTrip}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold glass border border-[var(--glass-border)] text-[var(--text-primary)] hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5 text-teal-600" />
                      <span>{language === 'hi' ? 'यात्रा में जोड़ें' : 'Add to Copilot'}</span>
                    </button>
                  )}

                  <button
                    onClick={() =>
                      onAskAI(
                        language === 'hi'
                          ? `${selectedSite.name.hi} (${selectedSite.district.hi}) के दर्शन, इतिहास, भीड़ की स्थिति और वहां पहुंचने के संपूर्ण मार्ग बताएं।`
                          : `Tell me detailed travel tips, historical insights, live crowd status, and best itinerary around ${selectedSite.name.en} in ${selectedSite.district.en}.`
                      )
                    }
                    className="px-3.5 py-2 rounded-xl text-xs font-bold glass border border-[var(--glass-border)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    <span>{language === 'hi' ? 'दिशा AI से पूछें' : 'Ask Disha AI'}</span>
                  </button>
                </div>
              </div>

              {/* Detail Dossier Tabs */}
              <div className="p-4 sm:p-6 space-y-5">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[var(--glass-border)]">
                  {[
                    { id: 'history', icon: BookOpen, en: 'History & Chronicle', hi: 'इतिहास व विरासत' },
                    { id: 'culture', icon: HeartHandshake, en: 'Significance & Lore', hi: 'महत्व व संस्कृति' },
                    { id: 'architecture', icon: Layers, en: 'Architecture', hi: 'वास्तुकला' },
                    { id: 'reach', icon: Route, en: 'How to Reach', hi: 'कैसे पहुंचें' },
                    { id: 'practical', icon: Clock, en: 'Hours, Fees & Tips', hi: 'समय व सुझाव' }
                  ].map(tab => {
                    const TabIcon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as typeof activeTab)}
                        className={`px-3 py-2 rounded-t-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap border-b-2 transition-all cursor-pointer ${
                          active
                            ? 'border-[var(--accent-primary)] text-[var(--accent-primary)] bg-[var(--accent-primary)]/5'
                            : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <TabIcon className="w-3.5 h-3.5" />
                        <span>{language === 'hi' ? tab.hi : tab.en}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: History */}
                {activeTab === 'history' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          {language === 'hi' ? 'राजवंश / परंपरा' : 'Dynasty / Lineage'}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] mt-1">
                          {language === 'hi' ? selectedSite.history.dynasty.hi : selectedSite.history.dynasty.en}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          {language === 'hi' ? 'कालखंड एवं प्रमुख तिथियां' : 'Era & Key Period'}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-[var(--accent-primary)] mt-1">
                          {language === 'hi' ? selectedSite.history.period.hi : selectedSite.history.period.en}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[var(--bg-secondary)]/50 border border-[var(--glass-border)] space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                        {language === 'hi' ? 'ऐतिहासिक पृष्ठभूमि' : 'Historical Chronicle'}
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
                        {language === 'hi' ? selectedSite.history.chronicle.hi : selectedSite.history.chronicle.en}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20 space-y-1">
                      <h4 className="text-xs font-bold text-teal-700 dark:text-teal-300 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        <span>{language === 'hi' ? 'पुरातत्व एवं संरक्षण महत्व' : 'Conservation & ASI Significance'}</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                        {language === 'hi' ? selectedSite.history.asiSignificance.hi : selectedSite.history.asiSignificance.en}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Tab 2: Culture & Significance */}
                {activeTab === 'culture' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                    <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)] space-y-1">
                      <h4 className="text-xs font-bold text-[var(--accent-primary)] uppercase tracking-wider">
                        {language === 'hi' ? 'यात्रा उद्देश्य व सांस्कृतिक महत्व' : 'Cultural & Spiritual Purpose'}
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                        {language === 'hi' ? selectedSite.culture.significance.hi : selectedSite.culture.significance.en}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)] space-y-1">
                      <h4 className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                        {language === 'hi' ? 'पौराणिक एवं ऐतिहासिक प्रसंग' : 'Sacred Lore & Chronicles'}
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                        {language === 'hi' ? selectedSite.culture.mythology.hi : selectedSite.culture.mythology.en}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20 space-y-1">
                      <h4 className="text-xs font-bold text-orange-700 dark:text-orange-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{language === 'hi' ? 'जीवंत परंपरा एवं अनुभव' : 'Living Experience & Best Rituals'}</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                        {language === 'hi' ? selectedSite.culture.livingTradition.hi : selectedSite.culture.livingTradition.en}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Tab 3: Architecture */}
                {activeTab === 'architecture' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                    <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)]">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                        {language === 'hi' ? 'वास्तुशिल्प शैली' : 'Architectural Style'}
                      </span>
                      <p className="text-sm font-bold text-[var(--accent-primary)] mt-1">
                        {language === 'hi' ? selectedSite.architecture.style.hi : selectedSite.architecture.style.en}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)] space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                        {language === 'hi' ? 'प्रमुख शिल्प एवं इंजीनियरिंग विशेषताएं' : 'Engineering & Artistic Highlights'}
                      </h4>
                      <ul className="space-y-2">
                        {(language === 'hi'
                          ? selectedSite.architecture.engineeringHighlights.hi
                          : selectedSite.architecture.engineeringHighlights.en
                        ).map((pt, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-primary)]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic px-1">
                      {language === 'hi' ? selectedSite.architecture.architecturalNotes.hi : selectedSite.architecture.architecturalNotes.en}
                    </p>
                  </motion.div>
                )}

                {/* Tab 4: How to Reach */}
                {activeTab === 'reach' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)] space-y-1">
                      <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-orange-500" />
                        <span>{language === 'hi' ? 'प्रमुख नगर से दूरी' : 'Highway & City Hub Access'}</span>
                      </span>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {language === 'hi' ? selectedSite.howToReach.fromHub.hi : selectedSite.howToReach.fromHub.en}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)] space-y-1">
                      <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <Train className="w-3.5 h-3.5 text-blue-500" />
                        <span>{language === 'hi' ? 'निकटतम रेलवे स्टेशन' : 'Nearest Railway Station'}</span>
                      </span>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {language === 'hi' ? selectedSite.howToReach.nearestRail.hi : selectedSite.howToReach.nearestRail.en}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)] space-y-1">
                      <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <Plane className="w-3.5 h-3.5 text-teal-500" />
                        <span>{language === 'hi' ? 'निकटतम हवाई अड्डा' : 'Nearest Airport'}</span>
                      </span>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {language === 'hi' ? selectedSite.howToReach.nearestAir.hi : selectedSite.howToReach.nearestAir.en}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--glass-border)] space-y-1">
                      <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{language === 'hi' ? 'स्थानीय किराया व सड़क स्थिति' : 'Local Fare & Road Status'}</span>
                      </span>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {language === 'hi'
                          ? `${selectedSite.howToReach.roadCondition.hi} • ${selectedSite.howToReach.taxiEstimate.hi}`
                          : `${selectedSite.howToReach.roadCondition.en} • ${selectedSite.howToReach.taxiEstimate.en}`}
                      </p>
                    </div>

                    <div className="sm:col-span-2 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        {language === 'hi' ? 'दिन-प्रति-दिन यात्रा व्यावहारिकता:' : 'Return & Circuit Feasibility:'}
                      </span>
                      <p className="text-xs text-[var(--text-primary)] mt-1">
                        {language === 'hi' ? selectedSite.howToReach.returnFeasibility.hi : selectedSite.howToReach.returnFeasibility.en}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Tab 5: Practical Info */}
                {activeTab === 'practical' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--glass-border)]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          {language === 'hi' ? 'खुलने का समय' : 'Visiting Hours'}
                        </span>
                        <p className="text-xs font-bold text-[var(--text-primary)] mt-1">
                          {language === 'hi' ? selectedSite.practicalInfo.timings.hi : selectedSite.practicalInfo.timings.en}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--glass-border)]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          {language === 'hi' ? 'प्रवेश शुल्क' : 'Entry Ticket'}
                        </span>
                        <p className="text-xs font-bold text-[var(--text-primary)] mt-1">
                          {language === 'hi' ? selectedSite.practicalInfo.entryFee.hi : selectedSite.practicalInfo.entryFee.en}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--glass-border)]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          {language === 'hi' ? 'सर्वोत्तम समय स्लॉट' : 'Best Slot'}
                        </span>
                        <p className="text-xs font-bold text-orange-600 dark:text-orange-400 mt-1">
                          {language === 'hi' ? selectedSite.practicalInfo.bestSlot.hi : selectedSite.practicalInfo.bestSlot.en}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-secondary)] space-y-1">
                        <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                          <Camera className="w-3.5 h-3.5 text-blue-500" />
                          <span>{language === 'hi' ? 'फोटोग्राफी सुझाव' : 'Photography Advice'}</span>
                        </span>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {language === 'hi' ? selectedSite.practicalInfo.photographyTips.hi : selectedSite.practicalInfo.photographyTips.en}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-secondary)] space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                            <span>{language === 'hi' ? 'सुगमता स्कोर' : 'Accessibility'}</span>
                          </span>
                          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                            {selectedSite.practicalInfo.accessibilityScore}/10
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {language === 'hi' ? selectedSite.practicalInfo.accessibilityNotes.hi : selectedSite.practicalInfo.accessibilityNotes.en}
                        </p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
                      <h4 className="text-xs font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                        <Info className="w-4 h-4" />
                        <span>{language === 'hi' ? 'सुरक्षा एवं सावधानी परामर्श (UP 1090 / 1800-180-5145)' : 'Traveler Safety Advisory (UP Tourism 1800-180-5145)'}</span>
                      </h4>
                      <p className="text-xs text-[var(--text-primary)] mt-1">
                        {language === 'hi' ? selectedSite.practicalInfo.safetyAdvisory.hi : selectedSite.practicalInfo.safetyAdvisory.en}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Nearby in the same UP Region */}
                {relatedPlacesInZone.length > 0 && (
                  <div className="pt-4 border-t border-[var(--glass-border)] space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                      {language === 'hi' ? 'इसी अंचल के अन्य प्रमुख स्थल:' : 'Also in this UP Circuit:'}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {relatedPlacesInZone.map(rel => (
                        <button
                          key={rel.id}
                          onClick={() => setSelectedSiteId(rel.id)}
                          className="px-3 py-1.5 rounded-xl glass border border-[var(--glass-border)] hover:border-[var(--accent-primary)] text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <MapPin className="w-3 h-3 text-[var(--accent-primary)]" />
                          <span>{language === 'hi' ? rel.name.hi : rel.name.en}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Verified Sources Footer */}
                <div className="pt-3 border-t border-[var(--glass-border)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {language === 'hi' ? 'आधिकारिक स्रोत:' : 'Verified Portals:'}
                    </span>
                    {selectedSite.evidenceSources.map((source, idx) => (
                      <a
                        key={idx}
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-0.5 rounded-md glass border border-[var(--glass-border)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors inline-flex items-center gap-1"
                      >
                        <span>{source.title}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage}
              alt={selectedSite.name.en}
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
