import { LiveSession, DoubtEntry } from '../types/study';
import {
  LIVE_STUDIO_IMAGE,
  HISTORY_IMAGE,
  POLSCI_IMAGE,
  GEOGRAPHY_IMAGE,
} from './subjectsData';

export const LIVE_SESSIONS: LiveSession[] = [
  {
    id: 'live-1',
    subjectId: 'history',
    title: 'महात्मा गांधी एवं राष्ट्रीय आंदोलन — Live Doubt & Q&A Class',
    teacher: 'आचार्य राजीव वर्मा',
    category: 'qa',
    categoryLabel: 'Live Question Answer',
    timeLabel: 'अभी लाइव चल रही है',
    dateLabel: 'आज · 06:30 PM',
    status: 'live',
    attendeesText: '428 students joined',
    image: LIVE_STUDIO_IMAGE,
    description:
      'चंपारण सत्याग्रह (1917), असहयोग आंदोलन और भारत छोड़ो आंदोलन से जुड़े बोर्ड परीक्षा के महत्वपूर्ण प्रश्नों पर सीधा संवाद एवं उत्तर लेखन अभ्यास।',
    agenda: [
      '1917–1947 तक की संपूर्ण समयरेखा का त्वरित रिवीजन',
      '5 अंक वाले दीर्घ उत्तरीय प्रश्न का सही ढाँचा',
      'विद्यार्थियों के लाइव प्रश्नों का समाधान',
    ],
  },
  {
    id: 'live-2',
    subjectId: 'polsci',
    title: 'स्वतंत्र भारत में राजनीति — Special Revision Live Class',
    teacher: 'डॉ. प्रिया सिंह',
    category: 'special',
    categoryLabel: 'Special Class',
    timeLabel: '07:45 PM – 08:45 PM',
    dateLabel: 'आज शाम',
    status: 'upcoming',
    attendeesText: '312 interested',
    image: POLSCI_IMAGE,
    description:
      'राष्ट्र निर्माण की चुनौतियाँ, आपातकाल 1975 और बिहार आंदोलन से जुड़े सबसे महत्वपूर्ण वस्तुनिष्ठ एवं लघु उत्तरीय प्रश्न।',
    agenda: [
      'विभाजन और रजवाड़ों के विलय के मुख्य बिंदु',
      'आपातकाल व लोकतांत्रिक व्यवस्था पर बोर्ड प्रश्न',
      'क्विज़ राउंड व लाइव पोल',
    ],
  },
  {
    id: 'live-3',
    subjectId: 'geography',
    title: 'भारत मानचित्र अभ्यास एवं प्रैक्टिकल Doubt Clearing Class',
    teacher: 'प्रो. अमित कुमार',
    category: 'doubt',
    categoryLabel: 'Doubt Clearing',
    timeLabel: '09:00 AM – 10:00 AM',
    dateLabel: 'कल सुबह',
    status: 'upcoming',
    attendeesText: '264 interested',
    image: GEOGRAPHY_IMAGE,
    description:
      'प्रमुख बंदरगाह, लौह-इस्पात उद्योग, खनिज क्षेत्र और जनसंख्या घनत्व को मानचित्र पर सही ढंग से दर्शाने का लाइव अभ्यास।',
    agenda: [
      'भारत के मानचित्र पर 15 निश्चित परीक्षा स्थल',
      'प्रैक्टिकल कॉपी और वाइवा की तैयारी',
      'विद्यार्थियों के व्यक्तिगत संदेहों का समाधान',
    ],
  },
  {
    id: 'live-4',
    subjectId: 'hindi',
    title: 'हिंदी दिगंत भाग-2 — व्याख्या और व्याकरण महा-अभ्यास',
    teacher: 'श्रीमती कविता मिश्रा',
    category: 'regular',
    categoryLabel: 'Live Class',
    timeLabel: '05:00 PM – 06:00 PM',
    dateLabel: 'कल शाम',
    status: 'upcoming',
    attendeesText: '389 interested',
    image: HISTORY_IMAGE,
    description:
      'गद्य एवं पद्य खंड से सप्रसंग व्याख्या लिखने की सरल तकनीक तथा संधि, समास व मुहावरे का त्वरित अभ्यास।',
    agenda: [
      '4 अंक व्याख्या के लिए 3-चरण सूत्र',
      'सबसे अधिक पूछे गए 20 मुहावरे व विलोम',
      'निबंध लेखन विषय चयन मार्गदर्शन',
    ],
  },
];

export const INITIAL_DOUBTS: DoubtEntry[] = [
  {
    id: 'doubt-1',
    studentName: 'अंजलि कुमारी',
    subjectId: 'history',
    chapterLabel: 'Chapter 5 · राष्ट्रीय आंदोलन',
    question: 'बोर्ड परीक्षा में 5 अंक के दीर्घ उत्तरीय प्रश्न का उत्तर कितने शब्दों में लिखना सबसे सही होता है?',
    createdAt: '2 घंटे पहले',
    reply: {
      teacher: 'आचार्य राजीव वर्मा',
      answer:
        '5 अंक के प्रश्न का आदर्श उत्तर लगभग 120–150 शब्दों में स्पष्ट बिंदुओं (Points) के साथ लिखें। पहले 2 पंक्ति की भूमिका, बीच में 4–5 मुख्य हेडिंग बिंदु, और अंत में 1–2 पंक्ति का निष्कर्ष जोड़ें।',
      repliedAt: '1 घंटा पहले',
    },
  },
  {
    id: 'doubt-2',
    studentName: 'रवि कुमार',
    subjectId: 'economics',
    chapterLabel: 'Chapter 4 · राष्ट्रीय आय',
    question: 'दोहरी गणना की समस्या (Problem of Double Counting) क्या है और इससे कैसे बचें?',
    createdAt: '5 घंटे पहले',
    reply: {
      teacher: 'प्रो. संजय पाठक',
      answer:
        'जब राष्ट्रीय आय की गणना में किसी वस्तु का मूल्य एक से अधिक बार जोड़ लिया जाता है, तो उसे दोहरी गणना कहते हैं। इससे बचने के लिए केवल अंतिम वस्तुओं का मूल्य लेना चाहिए अथवा मूल्य-वृद्धि विधि (Value Added Method) का प्रयोग करना चाहिए।',
      repliedAt: '3 घंटे पहले',
    },
  },
];
