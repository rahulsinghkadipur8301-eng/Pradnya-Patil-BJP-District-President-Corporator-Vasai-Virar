export const images = {
  campaignVehicle:
    "/images/pradnya/611622369_18341590537234450_5287416859331304890_n.webp",

  marketplace:
    "/images/pradnya/614891005_18341788432234450_5680478893223032546_n.webp",

  voting:
    "/images/pradnya/614940358_4426452927587276_4319382658808775212_n.webp",

  votingRedacted:
    "/images/pradnya/voting_redacted.webp",

  roadshow:
    "/images/pradnya/615223220_18341801770234450_6046590755960480951_n.webp",

  roadshowSafe:
    "/images/pradnya/roadshow_cropped.webp",

  communityWomen:
    "/images/pradnya/618889911_4437999469765955_1607304345872687878_n.webp",

  leadershipSpeech:
    "/images/pradnya/648918038_4484753638423871_648470933926053444_n.webp",

  documentSubmission:
    "/images/pradnya/648921633_4485408245025077_870372877551185032_n.webp",

  heroPortrait:
    "/images/pradnya/649197107_4485205585045343_5707573235625393514_n.webp",

  heroCutout:
    "/images/pradnya/Pradnya_Patil_Hero_4K.webp",

  heroCutoutResponsive: {
    w480: "/images/pradnya/Pradnya_Patil_Hero_480.webp",
    w768: "/images/pradnya/Pradnya_Patil_Hero_768.webp",
    w1024: "/images/pradnya/Pradnya_Patil_Hero_1024.webp",
    w4k: "/images/pradnya/Pradnya_Patil_Hero_4K.webp",
  },

  traditionalPortrait:
    "/images/pradnya/649832431_4484814298417805_8542528552905061970_n.webp",

  culturalPortrait:
    "/images/pradnya/650859651_4488894134676488_7043050773886363350_n.webp",

  leadershipMeeting:
    "/images/pradnya/660069742_4508263392739562_3252995181757706917_n.webp",

  audienceSpeech:
    "/images/pradnya/668648418_4516065455292689_3079828965364731556_n.webp",

  stageSpeech:
    "/images/pradnya/721602001_4577795435786357_4217407500033438029_n.webp",

  smilingPortrait:
    "/images/pradnya/732116435_1318533420348175_3806267125487044949_n.png",

  administrativeWork:
    "/images/pradnya/769182850_1038875699125756_8489728144656171883_n.png",

  lampLighting:
    "/images/pradnya/794144780_2266291017439226_8950362885613386806_n.png",

  youthEvent:
    "/images/pradnya/794460012_1372772354520531_7755982121004758595_n.png",

  youthAward:
    "/images/pradnya/797417844_1393698052182091_1875130739299095660_n.png",

  ceremonialEvent:
    "/images/pradnya/799171588_28351224074541046_4013541277849049911_n.png",

  ganeshFestival:
    "/images/pradnya/821507431_4690921737807059_8056750126593540825_n.webp",

  // Additional supplied archive photographs
  podiumAddress:
    "/images/pradnya/799308419_1015892268172100_3464165539497363335_n.png",

  ganeshOfferings:
    "/images/pradnya/821683115_4688724024693497_906900244171102870_n.webp",

  organisationalSabha:
    "/images/pradnya/836459662_1457530616237170_1820499362400739544_n.png",

  wardMeeting:
    "/images/pradnya/843117265_992075870581698_8867177492910024838_n.png",
} as const;

export type ImageKey = keyof typeof images;
