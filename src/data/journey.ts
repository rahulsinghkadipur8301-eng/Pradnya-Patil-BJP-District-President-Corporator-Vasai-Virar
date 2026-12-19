import type {LanguageCode} from "./biography";
import {images} from "./images";

export interface JourneyMilestone {
  id: string;
  archiveTag: Record<LanguageCode, string>;
  phaseLabel: Record<LanguageCode, string>;
  roleOrContext: Record<LanguageCode, string>;
  title: Record<LanguageCode, string>;
  location: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  image: string;
  privacyNote?: Record<LanguageCode, string>;
  eventId?: string;
}

// Categorized verified archive (avoids fabricating unverified exact dates)
export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "campaign-outreach-vehicle",
    archiveTag: {
      en: "Outreach Archive",
      mr: "जनसंपर्क संग्रह",
      hi: "जनसंपर्क अभिलेख",
    },
    phaseLabel: {
      en: "Public Outreach",
      mr: "थेट जनसंपर्क",
      hi: "प्रत्यक्ष जनसंपर्क",
    },
    roleOrContext: {
      en: "Neighbourhood Outreach Convoy",
      mr: "परिसर जनसंपर्क रॅली",
      hi: "क्षेत्रीय जनसंपर्क यात्रा",
    },
    title: {
      en: "Ward-to-Ward Citizen Outreach",
      mr: "प्रभागनिहाय नागरिक संवाद यात्रा",
      hi: "वार्ड-स्तरीय नागरिक संवाद यात्रा",
    },
    location: {
      en: "Vasai–Virar Urban Corridors",
      mr: "वसई–विरार नागरी परिसर",
      hi: "वसई–विरार शहरी क्षेत्र",
    },
    description: {
      en: "Connecting directly with commuters, shopkeepers, and residential societies across Vasai–Virar neighbourhoods.",
      mr: "वसई–विरारमधील प्रवासी, दुकानदार आणि गृहनिर्माण सोसायट्यांमधील नागरिकांशी थेट संवाद.",
      hi: "वसई–विरार के विभिन्न क्षेत्रों में यात्रियों, दुकानदारों और आवासीय परिसरों के नागरिकों से प्रत्यक्ष संवाद।",
    },
    image: images.campaignVehicle,
  },
  {
    id: "roadshow-archive",
    archiveTag: {
      en: "Roadshow Archive",
      mr: "प्रचारफेरी संग्रह",
      hi: "रोडशो अभिलेख",
    },
    phaseLabel: {
      en: "Roadshow",
      mr: "जनसंपर्क फेरी",
      hi: "जनसंपर्क रोडशो",
    },
    roleOrContext: {
      en: "Community Campaign Trail",
      mr: "नागरिक प्रचार मोहीम",
      hi: "सामुदायिक अभियान",
    },
    title: {
      en: "Street-Level Public Engagement",
      mr: "नागरी मार्गांवरून जनसंवाद",
      hi: "सड़क-स्तरीय जन-संपर्क",
    },
    location: {
      en: "Vasai–Virar Municipal Wards",
      mr: "वसई–विरार प्रभाग क्षेत्र",
      hi: "वसई–विरार नगर वार्ड",
    },
    description: {
      en: "Greeting residents along local avenues during scheduled neighbourhood campaign rounds.",
      mr: "नियोजित जनसंपर्क फेरीदरम्यान परिसरातील रहिवाशांना अभिवादन आणि संवाद.",
      hi: "निर्धारित जनसंपर्क अभियान के दौरान स्थानीय मार्गों पर निवासियों का अभिवादन एवं संवाद।",
    },
    image: images.roadshowSafe,
    privacyNote: {
      en: "Cropped frame to respect minor privacy.",
      mr: "लहान मुलाच्या गोपनीयतेसाठी कापलेले छायाचित्र.",
      hi: "बच्चे की निजता के सम्मान हेतु क्रॉप किया गया चित्र।",
    },
  },
  {
    id: "stage-address-archive",
    archiveTag: {
      en: "Public Address",
      mr: "जाहीर सभा",
      hi: "जनसभा संबोधन",
    },
    phaseLabel: {
      en: "Organisational Stage",
      mr: "जाहीर व्यासपीठ",
      hi: "सार्वजनिक मंच",
    },
    roleOrContext: {
      en: "Ward & District Public Rally",
      mr: "प्रभाग आणि जिल्हा सभा",
      hi: "वार्ड एवं जिला जनसभा",
    },
    title: {
      en: "Addressing Citizens & Karyakartas",
      mr: "नागरिक आणि कार्यकर्त्यांना जाहीर संबोधन",
      hi: "नागरिकों एवं कार्यकर्ताओं को संबोधन",
    },
    location: {
      en: "Vasai–Virar District",
      mr: "वसई–विरार जिल्हा",
      hi: "वसई–विरार जिला",
    },
    description: {
      en: "Speaking from the community stage alongside local ward leaders and party workers.",
      mr: "स्थानिक प्रभाग नेते आणि कार्यकर्त्यांसह जाहीर व्यासपीठावरून नागरिकांशी संवाद.",
      hi: "स्थानीय वार्ड प्रतिनिधियों और कार्यकर्ताओं के साथ सामुदायिक मंच से जन-संबोधन।",
    },
    image: images.stageSpeech,
    eventId: "district-karyakarini-address",
  },
  {
    id: "civic-election-archive",
    archiveTag: {
      en: "Election Archive",
      mr: "निवडणूक संग्रह",
      hi: "निर्वाचन अभिलेख",
    },
    phaseLabel: {
      en: "Civic Participation",
      mr: "लोकशाही सहभाग",
      hi: "लोकतांत्रिक सहभागिता",
    },
    roleOrContext: {
      en: "Vasai–Virar Municipal Civic Duty",
      mr: "वसई–विरार महानगरपालिका निवडणूक सहभाग",
      hi: "वसई–विरार नगर निगम निर्वाचन सहभागिता",
    },
    title: {
      en: "Exercising Democratic Franchise",
      mr: "मतदानाचा लोकशाही हक्क बजावताना",
      hi: "लोकतांत्रिक मताधिकार का प्रयोग",
    },
    location: {
      en: "Polling Centre, Vasai–Virar",
      mr: "मतदान केंद्र, वसई–विरार",
      hi: "मतदान केंद्र, वसई–विरार",
    },
    description: {
      en: "Participating in the municipal democratic process and encouraging civic voter turnout.",
      mr: "महानगरपालिका लोकशाही प्रक्रियेत सहभाग आणि नागरिकांना मतदानासाठी प्रोत्साहन.",
      hi: "नगर निगम लोकतांत्रिक प्रक्रिया में सहभागिता एवं नागरिकों को मतदान हेतु प्रेरित करना।",
    },
    image: images.voting,
  },
];
