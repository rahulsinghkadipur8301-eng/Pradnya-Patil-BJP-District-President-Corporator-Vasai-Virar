import type {LanguageCode} from "./biography";
import {images} from "./images";
import type {EventCategory} from "./events";

export interface GalleryPhoto {
  id: string;
  src: string;
  category: Exclude<EventCategory, "all">;
  maxNaturalWidth?: number;
  title: Record<LanguageCode, string>;
  caption: Record<LanguageCode, string>;
  dateLabel: Record<LanguageCode, string>;
  location: Record<LanguageCode, string>;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "gal-traditional-portrait",
    src: images.traditionalPortrait,
    maxNaturalWidth: 593, // Never enlarge beyond original 593 x 599
    category: "culture",
    title: {
      en: "Traditional Saree Portrait",
      mr: "पारंपरिक वेशभूषेतील छायाचित्र",
      hi: "पारंपरिक साड़ी पोर्ट्रेट",
    },
    caption: {
      en: "Portrait in traditional Maharashtrian pink and purple silk saree.",
      mr: "पारंपरिक गुलाबी आणि जांभळ्या रेशमी साडीतील छायाचित्र.",
      hi: "पारंपरिक गुलाबी और बैंगनी रेशमी साड़ी में पोर्ट्रेट।",
    },
    dateLabel: {
      en: "Profile Archive",
      mr: "प्रोफाइल संग्रह",
      hi: "प्रोफ़ाइल अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-podium-address",
    src: images.podiumAddress,
    category: "addresses",
    title: {
      en: "District Podium Address",
      mr: "जिल्हा बैठक व्यासपीठ संबोधन",
      hi: "जिला बैठक मंच संबोधन",
    },
    caption: {
      en: "Delivering remarks from the podium during a Vasai–Virar district meeting.",
      mr: "वसई–विरार जिल्हा बैठकीत व्यासपीठावरून मार्गदर्शन करताना.",
      hi: "वसई–विरार जिला बैठक में मंच से संबोधन करते हुए।",
    },
    dateLabel: {
      en: "Organisational Archive",
      mr: "संघटनात्मक संग्रह",
      hi: "संगठनात्मक अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-community-women",
    src: images.communityWomen,
    category: "community",
    title: {
      en: "Women's Neighbourhood Gathering",
      mr: "महिला संवाद मेळावा",
      hi: "महिला संवाद सभा",
    },
    caption: {
      en: "Speaking warmly with women residents during an evening mohalla dialogue.",
      mr: "सायंकाळच्या परिसर संवादादरम्यान महिला भगिनींशी चर्चा करताना.",
      hi: "संध्याकालीन मोहल्ला संवाद के दौरान स्थानीय महिलाओं से बातचीत करते हुए।",
    },
    dateLabel: {
      en: "Community Archive",
      mr: "सामाजिक संग्रह",
      hi: "सामुदायिक अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-marketplace",
    src: images.marketplace,
    category: "community",
    title: {
      en: "Local Market Outreach",
      mr: "स्थानिक बाजारपेठ जनसंपर्क",
      hi: "स्थानीय बाजार जनसंपर्क",
    },
    caption: {
      en: "Interacting directly with vendors and shoppers in a busy neighbourhood market.",
      mr: "बाजारपेठेतील विक्रेते आणि नागरिकांशी थेट संवाद साधताना.",
      hi: "व्यस्त स्थानीय बाजार में विक्रेताओं और नागरिकों से प्रत्यक्ष संवाद।",
    },
    dateLabel: {
      en: "Outreach Archive",
      mr: "जनसंपर्क संग्रह",
      hi: "जनसंपर्क अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-leadership-speech",
    src: images.leadershipSpeech,
    category: "addresses",
    title: {
      en: "Organisational Meeting Address",
      mr: "संघटनात्मक बैठकीतील संवाद",
      hi: "संगठनात्मक बैठक संबोधन",
    },
    caption: {
      en: "Presenting key observations with documents in hand during a regional meeting.",
      mr: "प्रादेशिक बैठकीत कागदपत्रांसह मुद्दे मांडताना.",
      hi: "क्षेत्रीय बैठक में दस्तावेजों के साथ प्रमुख बिंदु प्रस्तुत करते हुए।",
    },
    dateLabel: {
      en: "Leadership Archive",
      mr: "नेतृत्व संग्रह",
      hi: "नेतृत्व अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-ward-meeting",
    src: images.wardMeeting,
    category: "organisational",
    title: {
      en: "Ward Coordination Discussion",
      mr: "प्रभाग समन्वय बैठक",
      hi: "वार्ड समन्वय चर्चा",
    },
    caption: {
      en: "Coordinating local tasks with colleagues in a ward-level planning session.",
      mr: "प्रभागस्तरीय नियोजन बैठकीत सहकाऱ्यांशी समन्वय साधताना.",
      hi: "वार्ड-स्तरीय योजना सत्र में सहयोगियों के साथ समन्वय करते हुए।",
    },
    dateLabel: {
      en: "Organisational Archive",
      mr: "संघटनात्मक संग्रह",
      hi: "संगठनात्मक अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-lamp-lighting",
    src: images.lampLighting,
    category: "culture",
    title: {
      en: "Ceremonial Deep Prajwalan",
      mr: "दीपप्रज्वलन सोहळा",
      hi: "दीप प्रज्वलन समारोह",
    },
    caption: {
      en: "Lighting the traditional brass lamp at the opening of a ceremonial gathering.",
      mr: "कार्यक्रमाच्या प्रारंभी पारंपरिक समईचे दीपप्रज्वलन करताना.",
      hi: "समारोह के शुभारंभ पर पारंपरिक पीतल का दीप प्रज्वलित करते हुए।",
    },
    dateLabel: {
      en: "Ceremonial Archive",
      mr: "सांस्कृतिक संग्रह",
      hi: "सांस्कृतिक अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-ganesh-offerings",
    src: images.ganeshOfferings,
    category: "culture",
    title: {
      en: "Ganeshotsav Pandal Respects",
      mr: "गणेशोत्सव दर्शन आणि सत्कार",
      hi: "गणेशोत्सव दर्शन एवं सम्मान",
    },
    caption: {
      en: "Participating in Ganeshotsav darshan with local mandal office-bearers.",
      mr: "स्थानिक गणेशोत्सव मंडळाच्या पदाधिकाऱ्यांसह दर्शन आणि सत्कार स्वीकारताना.",
      hi: "स्थानीय गणेशोत्सव मंडल पदाधिकारियों के साथ दर्शन एवं सम्मान।",
    },
    dateLabel: {
      en: "Festival Archive",
      mr: "उत्सव संग्रह",
      hi: "उत्सव अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-youth-award",
    src: images.youthAward,
    category: "community",
    title: {
      en: "Community Award Ceremony",
      mr: "सामाजिक पारितोषिक वितरण",
      hi: "सामुदायिक पुरस्कार समारोह",
    },
    caption: {
      en: "Presenting prizes to local Dahi Handi participants on the community stage.",
      mr: "सामाजिक व्यासपीठावर स्थानिक दहीहंडी सहभागींना पारितोषिक प्रदान करताना.",
      hi: "सामुदायिक मंच पर स्थानीय दही हांडी प्रतिभागियों को पुरस्कार भेंट करते हुए।",
    },
    dateLabel: {
      en: "Festival Archive",
      mr: "उत्सव संग्रह",
      hi: "उत्सव अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-ceremonial-group",
    src: images.ceremonialEvent,
    category: "meetings",
    title: {
      en: "Inaugural Gathering Ceremony",
      mr: "उद्घाटन समारंभ आणि दीपप्रज्वलन",
      hi: "उद्घाटन समारोह एवं दीप प्रज्वलन",
    },
    caption: {
      en: "Joining colleagues at the inaugural lamp lighting inside a district convention hall.",
      mr: "जिल्हा संमेलन सभागृहात सहकाऱ्यांसह उद्घाटन दीपप्रज्वलन प्रसंगी.",
      hi: "जिला सम्मेलन सभागार में सहयोगियों के साथ उद्घाटन दीप प्रज्वलन के अवसर पर।",
    },
    dateLabel: {
      en: "Meeting Archive",
      mr: "बैठक संग्रह",
      hi: "बैठक अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-audience-hall",
    src: images.audienceSpeech,
    category: "addresses",
    title: {
      en: "Hall Public Address",
      mr: "सभागृहातील जाहीर संबोधन",
      hi: "सभागार जन संबोधन",
    },
    caption: {
      en: "Addressing a packed hall of citizens and party representatives from the lectern.",
      mr: "नागरिक आणि प्रतिनिधींनी भरलेल्या सभागृहात व्यासपीठावरून संबोधन करताना.",
      hi: "नागरिकों और प्रतिनिधियों से भरे सभागार में मंच से संबोधित करते हुए।",
    },
    dateLabel: {
      en: "Address Archive",
      mr: "संबोधन संग्रह",
      hi: "संबोधन अभिलेख",
    },
    location: {
      en: "Vasai–Virar",
      mr: "वसई–विरार",
      hi: "वसई–विरार",
    },
  },
  {
    id: "gal-document-submission",
    src: images.documentSubmission,
    category: "meetings",
    title: {
      en: "Konkan Commissionerate Delegation",
      mr: "कोकण आयुक्त कार्यालयातील शिष्टमंडळ",
      hi: "कोंकण आयुक्तालय प्रतिनिधिमंडल",
    },
    caption: {
      en: "Submitting a collective written memorandum at the Konkan Divisional Commissionerate.",
      mr: "कोकण विभागीय आयुक्त कार्यालयात एकत्रित निवेदन सादर करताना.",
      hi: "कोंकण संभागीय आयुक्तालय में सामूहिक लिखित ज्ञापन सौंपते हुए।",
    },
    dateLabel: {
      en: "Official Archive",
      mr: "अधिकृत संग्रह",
      hi: "आधिकारिक अभिलेख",
    },
    location: {
      en: "Konkan Division",
      mr: "कोकण विभाग",
      hi: "कोंकण संभाग",
    },
  },
];
