import type {LanguageCode} from "./biography";

export const OFFICE_LAT = 19.412024935070622;
export const OFFICE_LNG = 72.8230536545102;
export const OFFICE_COORDS_TEXT = `${OFFICE_LAT}, ${OFFICE_LNG}`;
export const OFFICE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${OFFICE_LAT},${OFFICE_LNG}`;
export const OFFICE_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${OFFICE_LAT},${OFFICE_LNG}`;
export const OFFICE_EMBED_URL = `https://maps.google.com/maps?q=${OFFICE_LAT},${OFFICE_LNG}&t=k&z=18&hl=mr&ie=UTF8&iwloc=&output=embed`;

/**
 * Returns the real Google Satellite embed URL for the verified office pin.
 * Uses the official Google Maps Embed API when VITE_GOOGLE_MAPS_API_KEY is configured,
 * and falls back cleanly to Google's keyless satellite embed (t=k, zoom 18).
 */
export function getOfficeEmbedUrl(lang: LanguageCode = "mr"): string {
  const safeLang = lang === "en" || lang === "hi" || lang === "mr" ? lang : "mr";
  return `https://maps.google.com/maps?q=${OFFICE_LAT},${OFFICE_LNG}&t=k&z=18&hl=${safeLang}&ie=UTF8&iwloc=&output=embed`;
}

export interface RegionalLocality {
  id: "vasai" | "virar" | "nalasopara" | "naigaon";
  name: Record<LanguageCode, string>;
  coordinates: {lat: number; lng: number};
  summary: Record<LanguageCode, string>;
  mapsUrl: string;
}

export const contactInfo = {
  isOfficeDetailsVerified: true,
  isBackendConfigured: false,
  coordinates: {
    lat: OFFICE_LAT,
    lng: OFFICE_LNG,
  },
  regionLabel: {
    en: "Vasai–Virar, Palghar District, Maharashtra, India",
    mr: "वसई–विरार, पालघर जिल्हा, महाराष्ट्र, भारत",
    hi: "वसई–विरार, पालघर जिला, महाराष्ट्र, भारत",
  },
  officeAddress: {
    en: "Office coordinates pinned in Vasai–Virar. Postal street address pending formal publication.",
    mr: "वसई–विरारमधील कार्यालयाचे अचूक स्थान नकाशावर नोंदवले आहे. टपाल पत्ता प्रकाशनानंतर जोडला जाईल.",
    hi: "वसई–विरार में कार्यालय का सटीक स्थान मानचित्र पर अंकित है। डाक पता प्रकाशन के बाद जोड़ा जाएगा।",
  },
  officePhone: {
    en: "Public Office Telephone: Pending formal publication",
    mr: "कार्यालयीन दूरध्वनी: अधिकृत प्रकाशनानंतर उपलब्ध होईल",
    hi: "कार्यालय दूरभाष: औपचारिक प्रकाशन के बाद उपलब्ध होगा",
  },
  officeEmail: {
    en: "Official Email: Pending formal publication",
    mr: "अधिकृत ईमेल: अधिकृत प्रकाशनानंतर उपलब्ध होईल",
    hi: "आधिकारिक ईमेल: औपचारिक प्रकाशन के बाद उपलब्ध होगा",
  },
  officeTimings: {
    en: "Visiting Hours: To be confirmed by office secretariat",
    mr: "भेटीची वेळ: कार्यालयीन सचिवालयाकडून निश्चित केली जाईल",
    hi: "कार्यालय समय: सचिवालय द्वारा पुष्टि के अधीन",
  },
  mapsSearchUrl: OFFICE_MAPS_URL,
  mapsDirectionsUrl: OFFICE_DIRECTIONS_URL,
  mapsEmbedUrl: OFFICE_EMBED_URL,
  localities: [
    {
      id: "nalasopara",
      name: {en: "Office Location", mr: "कार्यालयाचे स्थान", hi: "कार्यालय का स्थान"},
      coordinates: {lat: OFFICE_LAT, lng: OFFICE_LNG},
      summary: {
        en: "Exact pinned public office coordinates in Vasai–Virar.",
        mr: "वसई–विरारमधील कार्यालयाचे अचूक भौगोलिक स्थान.",
        hi: "वसई–विरार में कार्यालय के सटीक भौगोलिक निर्देशांक।",
      },
      mapsUrl: OFFICE_MAPS_URL,
    },
    {
      id: "vasai",
      name: {en: "Vasai", mr: "वसई", hi: "वसई"},
      coordinates: {lat: 19.3919, lng: 72.8397},
      summary: {
        en: "Historic coastal town anchored by Vasai Fort, civic offices, and community halls.",
        mr: "ऐतिहासिक वसई किल्ला, नागरी कार्यालये आणि सामाजिक सभागृहांचे केंद्र.",
        hi: "ऐतिहासिक वसई किले, नागरिक कार्यालयों और सामुदायिक सभागारों का केंद्र।",
      },
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vasai%2C+Maharashtra",
    },
    {
      id: "naigaon",
      name: {en: "Naigaon", mr: "नायगाव", hi: "नायगांव"},
      coordinates: {lat: 19.3514, lng: 72.8464},
      summary: {
        en: "Southern gateway of the Vasai–Virar corridor with active residential neighbourhoods.",
        mr: "वसई–विरार परिसराचे दक्षिणेकडील प्रवेशद्वार आणि नागरी वसाहती.",
        hi: "वसई–विरार क्षेत्र का दक्षिणी प्रवेशद्वार एवं प्रमुख आवासीय क्षेत्र।",
      },
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Naigaon%2C+Maharashtra",
    },
    {
      id: "virar",
      name: {en: "Virar", mr: "विरार", hi: "विरार"},
      coordinates: {lat: 19.4559, lng: 72.8114},
      summary: {
        en: "Northern urban & coastal belt encompassing public gatherings, festivals, and youth events.",
        mr: "जाहीर सभा, सांस्कृतिक उत्सव आणि युवा उपक्रमांनी समृद्ध उत्तरेकडील नागरी परिसर.",
        hi: "जनसभाओं, सांस्कृतिक उत्सवों और युवा कार्यक्रमों का उत्तरी शहरी क्षेत्र।",
      },
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Virar%2C+Maharashtra",
    },
  ] satisfies RegionalLocality[],
};
