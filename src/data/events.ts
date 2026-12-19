import type {LanguageCode} from "./biography";
import {images} from "./images";

export type EventCategory =
  | "all"
  | "community"
  | "meetings"
  | "culture"
  | "organisational"
  | "addresses";

export interface PublicEventItem {
  id: string;
  category: Exclude<EventCategory, "all">;
  image: string;
  secondaryImage?: string;
  title: Record<LanguageCode, string>;
  dateLabel: Record<LanguageCode, string>;
  location: Record<LanguageCode, string>;
  summary: Record<LanguageCode, string>;
  details: Record<LanguageCode, string>;
  featuredInMeetings?: boolean;
}

export const eventsData: PublicEventItem[] = [
  {
    id: "formal-bouquet-meeting",
    category: "meetings",
    image: images.leadershipMeeting,
    featuredInMeetings: true,
    title: {
      en: "Formal Administrative Courtesy Meeting",
      mr: "औपचारिक प्रशासकीय सदिच्छा भेट",
      hi: "औपचारिक प्रशासनिक शिष्टाचार भेंट",
    },
    dateLabel: {
      en: "Archived Engagement · Date Pending Publication Review",
      mr: "संग्रहित उपक्रम · तारीख पडताळणी प्रलंबित",
      hi: "संग्रहीत कार्यक्रम · तिथि सत्यापन लंबित",
    },
    location: {
      en: "Maharashtra Administrative Office",
      mr: "महाराष्ट्र प्रशासकीय कार्यालय",
      hi: "महाराष्ट्र प्रशासनिक कार्यालय",
    },
    summary: {
      en: "Presenting a floral bouquet and formal correspondence during an official courtesy interaction.",
      mr: "अधिकृत सदिच्छा भेटीदरम्यान पुष्पगुच्छ आणि निवेदन सादर करताना.",
      hi: "आधिकारिक शिष्टाचार भेंट के दौरान पुष्पगुच्छ और औपचारिक पत्र भेंट करते हुए।",
    },
    details: {
      en: "Photographic documentation of a formal courtesy meeting and correspondence handover. Specific meeting minutes and administrative outcomes are published only where officially documented.",
      mr: "औपचारिक सदिच्छा भेट आणि निवेदन सुपूर्द करतानाचे छायाचित्रण. बैठकीचे अधिकृत तपशील व निर्णय केवळ अधिकृत नोंदींनुसारच प्रसिद्ध केले जातात.",
      hi: "औपचारिक शिष्टाचार भेंट और पत्राचार सौंपने का छायाचित्रण। बैठक के विशिष्ट विवरण केवल आधिकारिक अभिलेख उपलब्ध होने पर ही प्रकाशित किए जाते हैं।",
    },
  },
  {
    id: "konkan-commissionerate-submission",
    category: "meetings",
    image: images.documentSubmission,
    featuredInMeetings: true,
    title: {
      en: "Delegation Memorandum at Konkan Divisional Commissionerate",
      mr: "कोकण विभागीय आयुक्त कार्यालयात निवेदन सादरीकरण",
      hi: "कोंकण संभागीय आयुक्तालय में ज्ञापन प्रस्तुति",
    },
    dateLabel: {
      en: "Archived Engagement · Date Pending Publication Review",
      mr: "संग्रहित उपक्रम · तारीख पडताळणी प्रलंबित",
      hi: "संग्रहीत कार्यक्रम · तिथि सत्यापन लंबित",
    },
    location: {
      en: "Divisional Commissionerate, Konkan",
      mr: "विभागीय आयुक्त कार्यालय, कोकण",
      hi: "संभागीय आयुक्त कार्यालय, कोंकण",
    },
    summary: {
      en: "Group delegation presenting a written representation at the Konkan Divisional Commissioner's office.",
      mr: "कोकण विभागीय आयुक्त कार्यालयात शिष्टमंडळासह लेखी निवेदन सादर करताना.",
      hi: "कोंकण संभागीय आयुक्त कार्यालय में प्रतिनिधिमंडल के साथ लिखित अभ्यावेदन प्रस्तुत करते हुए।",
    },
    details: {
      en: "Regional representatives and party colleagues accompanied the formal submission of a written memorandum at the Divisional Commissionerate, Konkan.",
      mr: "विभागीय आयुक्त कार्यालय, कोकण येथे प्रादेशिक प्रतिनिधी आणि सहकाऱ्यांच्या उपस्थितीत औपचारिक लेखी निवेदन सादर करण्यात आले.",
      hi: "संभागीय आयुक्त कार्यालय, कोंकण में क्षेत्रीय प्रतिनिधियों और सहयोगियों के साथ औपचारिक लिखित ज्ञापन प्रस्तुत किया गया।",
    },
  },
  {
    id: "dahi-handi-youth-award",
    category: "community",
    image: images.youthEvent,
    secondaryImage: images.youthAward,
    title: {
      en: "Dahi Handi Community & Youth Felicitation",
      mr: "दहीहंडी उत्सव आणि युवा पथक सन्मान",
      hi: "दही हांडी उत्सव एवं युवा पथक सम्मान",
    },
    dateLabel: {
      en: "Festival Archive · Vasai–Virar",
      mr: "उत्सव संग्रह · वसई–विरार",
      hi: "उत्सव अभिलेख · वसई–विरार",
    },
    location: {
      en: "Vasai–Virar, Maharashtra",
      mr: "वसई–विरार, महाराष्ट्र",
      hi: "वसई–विरार, महाराष्ट्र",
    },
    summary: {
      en: "Presenting commemorative trophies to participating Govinda teams during local Dahi Handi celebrations.",
      mr: "स्थानिक दहीहंडी उत्सवात सहभागी गोविंदा पथकांना सन्मानचिन्ह प्रदान करताना.",
      hi: "स्थानीय दही हांडी समारोह में सहभागी गोविंदा दलों को सम्मान चिन्ह प्रदान करते हुए।",
    },
    details: {
      en: "Community felicitation held during the Vasai–Virar Dahi Handi festivities, recognising teamwork and cultural participation alongside local organisers and Maharana Pratap Smarak Samiti.",
      mr: "वसई–विरार दहीहंडी उत्सवादरम्यान स्थानिक आयोजक आणि महाराणा प्रताप स्मारक समितीच्या सहकार्याने गोविंदा पथकांचा सत्कार करण्यात आला.",
      hi: "वसई–विरार दही हांडी उत्सव के दौरान स्थानीय आयोजकों और महाराणा प्रताप स्मारक समिति के सहयोग से गोविंदा दलों का सम्मान किया गया।",
    },
  },
  {
    id: "district-karyakarini-address",
    category: "addresses",
    image: images.podiumAddress,
    secondaryImage: images.audienceSpeech,
    title: {
      en: "Vasai–Virar District Executive Address",
      mr: "वसई–विरार जिल्हा कार्यकारिणी बैठक संबोधन",
      hi: "वसई–विरार जिला कार्यकारिणी बैठक संबोधन",
    },
    dateLabel: {
      en: "Organisational Address · Vasai–Virar",
      mr: "संघटनात्मक संबोधन · वसई–विरार",
      hi: "संगठनात्मक संबोधन · वसई–विरार",
    },
    location: {
      en: "Vasai–Virar District Hall",
      mr: "वसई–विरार जिल्हा सभागृह",
      hi: "वसई–विरार जिला सभागार",
    },
    summary: {
      en: "Addressing district office-bearers and delegates from the podium during the Vasai–Virar executive meeting.",
      mr: "वसई–विरार जिल्हा कार्यकारिणी बैठकीत व्यासपीठावरून पदाधिकारी आणि कार्यकर्त्यांना संबोधित करताना.",
      hi: "वसई–विरार जिला कार्यकारिणी बैठक में मंच से पदाधिकारियों एवं कार्यकर्ताओं को संबोधित करते हुए।",
    },
    details: {
      en: "Formal organisational address from the podium before district colleagues, followed by open hall deliberations documented in the Vasai–Virar assembly session.",
      mr: "जिल्ह्यातील सहकाऱ्यांसमोर व्यासपीठावरून केलेले औपचारिक संघटनात्मक संबोधन आणि सभागृहातील चर्चासत्र.",
      hi: "जिला सहयोगियों के समक्ष मंच से औपचारिक संगठनात्मक संबोधन और सभागार में आयोजित विचार-विमर्श सत्र।",
    },
  },
  {
    id: "organisational-sabha-vasai",
    category: "organisational",
    image: images.organisationalSabha,
    secondaryImage: images.wardMeeting,
    title: {
      en: "Vasai Vidhan Sabha Organisational Meeting",
      mr: "वसई विधानसभा संघटनात्मक बैठक",
      hi: "वसई विधानसभा संगठनात्मक बैठक",
    },
    dateLabel: {
      en: "Organisational Archive · Vasai",
      mr: "संघटनात्मक संग्रह · वसई",
      hi: "संगठनात्मक अभिलेख · वसई",
    },
    location: {
      en: "Vasai, Palghar",
      mr: "वसई, पालघर",
      hi: "वसई, पालघर",
    },
    summary: {
      en: "Leading planning deliberations and reviewing ward-level coordination with senior colleagues.",
      mr: "वरिष्ठ सहकाऱ्यांसह संघटनात्मक नियोजन आणि प्रभाग समन्वयाचा आढावा घेताना.",
      hi: "वरिष्ठ सहयोगियों के साथ संगठनात्मक योजना और वार्ड समन्वय की समीक्षा करते हुए।",
    },
    details: {
      en: "Interactive organisational meeting bringing together Vasai Assembly representatives and booth coordinators to align upcoming community programmes.",
      mr: "वसई विधानसभा क्षेत्रातील प्रतिनिधी आणि बूथ समन्वयकांसोबत आगामी उपक्रमांच्या नियोजनासाठी आयोजित संघटनात्मक बैठक.",
      hi: "वसई विधानसभा क्षेत्र के प्रतिनिधियों और बूथ समन्वयकों के साथ आगामी सामुदायिक कार्यक्रमों की योजना हेतु संगठनात्मक बैठक।",
    },
  },
  {
    id: "ganeshotsav-pandals-visit",
    category: "culture",
    image: images.ganeshFestival,
    secondaryImage: images.ganeshOfferings,
    title: {
      en: "Ganeshotsav Cultural Pandal Visits",
      mr: "गणेशोत्सव मंडळ भेट आणि दर्शन",
      hi: "गणेशोत्सव मंडल भेंट एवं दर्शन",
    },
    dateLabel: {
      en: "Cultural Archive · Vasai–Virar",
      mr: "सांस्कृतिक संग्रह · वसई–विरार",
      hi: "सांस्कृतिक अभिलेख · वसई–विरार",
    },
    location: {
      en: "Vasai–Virar Region",
      mr: "वसई–विरार परिसर",
      hi: "वसई–विरार क्षेत्र",
    },
    summary: {
      en: "Visiting community Ganeshotsav mandals, offering traditional shraddha, and greeting local organisers.",
      mr: "सार्वजनिक गणेशोत्सव मंडळांना भेट देऊन श्रीफळ अर्पण करताना व आयोजकांशी संवाद साधताना.",
      hi: "सार्वजनिक गणेशोत्सव मंडलों का दौरा कर पारंपरिक श्रीफल भेंट और आयोजकों से संवाद करते हुए।",
    },
    details: {
      en: "Traditional festival darshan and cultural visits with local sarvajanik Ganeshotsav committees across Vasai–Virar.",
      mr: "वसई–विरार परिसरातील विविध सार्वजनिक गणेशोत्सव मंडळांना दिलेल्या सदिच्छा भेटी आणि सांस्कृतिक सहभाग.",
      hi: "वसई–विरार क्षेत्र के विभिन्न सार्वजनिक गणेशोत्सव मंडलों में पारंपरिक दर्शन और सांस्कृतिक सहभागिता।",
    },
  },
];
