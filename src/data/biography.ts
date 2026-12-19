export type LanguageCode = "en" | "mr" | "hi";

export interface BiographySection {
  id: string;
  title: Record<LanguageCode, string>;
  body: Record<LanguageCode, string>;
}

export const biographyData = {
  lead: {
    en: "Rooted in the coastal region of Vasai–Virar, Maharashtra, Pradnya Patil's public life centres on direct citizen engagement, disciplined administrative preparation, and grassroots organisational work across local wards and neighbourhoods.",
    mr: "महाराष्ट्रातील वसई–विरारच्या किनारपट्टी भागात मुळे असलेल्या प्रज्ञा पाटील यांचे सार्वजनिक जीवन थेट नागरिक संवाद, शिस्तबद्ध प्रशासकीय तयारी आणि स्थानिक प्रभागांमधील तळागाळातील संघटनात्मक कार्यावर केंद्रित आहे.",
    hi: "महाराष्ट्र के वसई–विरार के तटीय क्षेत्र से जुड़ीं प्रज्ञा पाटील का सार्वजनिक जीवन प्रत्यक्ष नागरिक संवाद, अनुशासित प्रशासनिक तैयारी और स्थानीय वार्डों में जमीनी संगठनात्मक कार्य पर केंद्रित है।",
  },
  sections: [
    {
      id: "introduction",
      title: {
        en: "Personal Introduction",
        mr: "वैयक्तिक परिचय",
        hi: "व्यक्तिगत परिचय",
      },
      body: {
        en: "Working closely with families, women's groups, youth participants, and local civic representatives across Vasai, Virar, Nalasopara, and Naigaon, her approach pairs attentive listening with documented follow-through.",
        mr: "वसई, विरार, नालासोपारा आणि नायगाव येथील कुटुंबे, महिला गट, युवा सहभागी आणि स्थानिक प्रतिनिधींसोबत काम करताना त्यांचे कार्य लक्षपूर्वक ऐकणे आणि नोंदीनिशी पाठपुरावा करणे यावर आधारित आहे.",
        hi: "वसई, विरार, नालासोपारा और नायगांव में परिवारों, महिला समूहों, युवाओं और स्थानीय प्रतिनिधियों के साथ काम करते हुए उनका दृष्टिकोण ध्यानपूर्वक सुनने और व्यवस्थित अनुवर्ती कार्रवाई पर आधारित है।",
      },
    },
    {
      id: "public-responsibilities",
      title: {
        en: "Public & Organisational Responsibilities",
        mr: "सार्वजनिक आणि संघटनात्मक जबाबदाऱ्या",
        hi: "सार्वजनिक एवं संगठनात्मक दायित्व",
      },
      body: {
        en: "Serving in organisational leadership with the Bharatiya Janata Party in Vasai–Virar (configurable draft designation pending formal verification), she convenes ward-level coordination meetings, public addresses, and formal civic representations.",
        mr: "वसई–विरार येथील भारतीय जनता पार्टीच्या संघटनात्मक नेतृत्वात कार्यरत राहून (औपचारिक पडताळणीच्या अधीन मसुदा पदनाम), त्या प्रभागस्तरीय समन्वय बैठका, जाहीर संबोधने आणि औपचारिक निवेदनांचे नेतृत्व करतात.",
        hi: "वसई–विरार में भारतीय जनता पार्टी के संगठनात्मक नेतृत्व में कार्य करते हुए (औपचारिक सत्यापन के अधीन प्रारूप पदनाम), वे वार्ड-स्तरीय समन्वय बैठकों, जन-संबोधनों और औपचारिक नागरिक अभ्यावेदनों का संचालन करती हैं।",
      },
    },
    {
      id: "documentation",
      title: {
        en: "Administrative Preparation",
        mr: "प्रशासकीय तयारी आणि अभ्यास",
        hi: "प्रशासनिक तैयारी एवं अध्ययन",
      },
      body: {
        en: "Beyond public gatherings and podium addresses, significant time is dedicated to desk review, maintaining handwritten records, preparing formal memorandums, and coordinating with regional officials.",
        mr: "जाहीर सभा आणि मंचावरील संबोधनांपलीकडे, त्या कार्यालयीन अभ्यास, हस्तलिखित नोंदी ठेवणे, औपचारिक निवेदने तयार करणे आणि विभागीय अधिकाऱ्यांशी समन्वय साधण्यासाठी वेळ देतात.",
        hi: "जनसभाओं और मंचीय संबोधनों से परे, वे कार्यालयीन अध्ययन, हस्तलिखित अभिलेख संधारण, औपचारिक ज्ञापन तैयार करने और क्षेत्रीय अधिकारियों के साथ समन्वय में समय समर्पित करती हैं।",
      },
    },
    {
      id: "culture-community",
      title: {
        en: "Cultural & Community Engagement",
        mr: "सांस्कृतिक आणि सामाजिक सहभाग",
        hi: "सांस्कृतिक एवं सामुदायिक सहभागिता",
      },
      body: {
        en: "From Ganeshotsav and Dahi Handi celebrations to neighbourhood mahila samvad gatherings and marketplace outreach, cultural traditions and community solidarity remain integral to her public schedule.",
        mr: "गणेशोत्सव आणि दहीहंडी उत्सवांपासून ते महिला संवाद उपक्रम आणि बाजारपेठांमधील थेट भेटीपर्यंत, सांस्कृतिक परंपरा आणि सामाजिक एकोपा हा त्यांच्या उपक्रमांचा अविभाज्य भाग आहे.",
        hi: "गणेशोत्सव और दही हांडी उत्सवों से लेकर महिला संवाद सभाओं और स्थानीय बाजारों में जनसंपर्क तक, सांस्कृतिक परंपराएं और सामुदायिक एकता उनके सार्वजनिक कार्यक्रमों का अभिन्न हिस्सा हैं।",
      },
    },
    {
      id: "verification-note",
      title: {
        en: "Archival Verification Notice",
        mr: "माहिती पडताळणी सूचना",
        hi: "अभिलेख सत्यापन सूचना",
      },
      body: {
        en: "Educational credentials, exact chronological appointment dates, and personal biographical milestones will be added directly here upon formal publication approval.",
        mr: "शैक्षणिक पात्रता, अचूक कार्यकाळ तारखा आणि वैयक्तिक टप्पे औपचारिक प्रकाशन मंजुरीनंतर या विभागात अद्ययावत केले जातील.",
        hi: "शैक्षणिक योग्यता, सटीक कार्यकाल तिथियां और व्यक्तिगत जीवन के पड़ाव औपचारिक प्रकाशन स्वीकृति के बाद यहां जोड़े जाएंगे।",
      },
    },
  ] satisfies BiographySection[],
  responsibilitiesList: {
    en: [
      "Organisational coordination across Vasai, Virar, Nalasopara, and Naigaon wards",
      "Formal civic representations and memorandum submissions at administrative offices",
      "Women's outreach, neighbourhood dialogues, and local market interactions",
      "Cultural festival participation and youth community encouragement",
    ],
    mr: [
      "वसई, विरार, नालासोपारा आणि नायगाव प्रभागांमध्ये संघटनात्मक समन्वय",
      "प्रशासकीय कार्यालयांमध्ये औपचारिक निवेदने आणि पाठपुरावा",
      "महिला संवाद, परिसर भेटी आणि बाजारपेठांमधील थेट नागरिक संपर्क",
      "सांस्कृतिक उत्सवांमध्ये सहभाग आणि युवा उपक्रमांना प्रोत्साहन",
    ],
    hi: [
      "वसई, विरार, नालासोपारा और नायगांव वार्डों में संगठनात्मक समन्वय",
      "प्रशासनिक कार्यालयों में औपचारिक नागरिक अभ्यावेदन और ज्ञापन प्रस्तुति",
      "महिला संवाद, मोहल्ला बैठकें और स्थानीय बाजारों में प्रत्यक्ष जनसंपर्क",
      "सांस्कृतिक उत्सवों में सहभागिता और युवा सामुदायिक कार्यक्रमों का प्रोत्साहन",
    ],
  },
};
