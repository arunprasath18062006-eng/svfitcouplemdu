export type Language = 'en' | 'ta';

export type NavSectionId =
  | 'home'
  | 'about'
  | 'evaluation'
  | 'programmes'
  | 'coaching'
  | 'contact';

export const ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDqZCQ3jMZ7MoHm_Z1qRxpAXRzmh7chT9ctM1HpEqJy0e8OKwSRTXRBkcT1-AmU8uF02l3hv2B9EVb0P8TTnVeii8tIC1Wwcozy_HiBJ6m3nYXw4N4sXOiGyFi4i9ibzecWPhXPBMZFC3G_hW97K658fan0kxTXdRPNdcOgyxF9pWgmTGbs1Jq3KaKsPX85mV480CmrT5ODS2YvE0Azs3waonGVeSKHkG-X8L3txkDCPyhaEeMWjAfZKQru',
  heroBg: 'https://lh3.googleusercontent.com/aida/ALJJyrDdxYy3-FcLbk1OifQT7VHJtw9Sh8evo2Zt2anbqBjDxUlKWFK8w6voWBEYVNk1aaTnWUN6vCpeqGcD5UNzWvEZdhOTvjsBuLRyjgHrcaY8q_FxW2H6CAHCRxmwp1NmtobMTOT1lUGDPdWFxueUtVsYJUsuMoghR_22-vDZYwMazddNHxKKYzM4VvGMJ90y4X0YBCc_JrrzSj2blPcTNSFg70Jm4jxSAni0qprGQz6EX_BURrvDS6pbFvFu',
  heroPortrait: 'https://lh3.googleusercontent.com/aida/ALJJyrDfauM0CI0c-bdK1-UHVyAd68owl-itD1Cmasm9AfJyraN2EOdACtKh-90Dr5fnImrrS2u-l49Rz_VlJ9ySclegdrUPfbp3Gf60hI-iVIhWhfz7momkQd2Qfn6a461qIz6dLWaDKxGq05vXmulOjQF2vMUamUiE3Ea5DDHXtrgfzR96XWhqUXJqYLrLLxfy2nNnUrvFWKx6B5DSSg2LGkpP_2eDq8juFMy5wcSDC4kcmdrb6Riy4NHKuXBu',
  aboutBg: 'https://lh3.googleusercontent.com/aida/ALJJyrBqcI0nlp7sZte45h9t6OrhS0d4412vs0cnPt7N_I9ZAs2CpAzvM9PoqAM--43Qu9HiLROW7axOCyIae6_DLKU-uuQa7Mu6RbcPWc3bLMDpUGjWkGM1kWKxoYQnOsSafI7ZBwnAg8h9JWs8OaFnQLcMZ9EqnPIZmArhMV5CJw3y0UpZP5DZaJCB0hnBPVAuI1e1BepPEItKIUA7EnGmkVHS9wkMTn-6JYIro74a7swkQOm_xVFFraiM1t_w',
  aboutPortrait: 'https://lh3.googleusercontent.com/aida/ALJJyrBHTXP3Jx4CiW300CXtGxc3N2FKf7f8PkyRoSX9KAVov2_aV_HlXjrx6uNrXN2tPoOiFq5I-W2obCb2MLIwUNDC-x5fykCrB0GbB1AzEbvle1nDrk-8ddLEMddh2EaLUUa4dgnvVtyl-0XqW21EXPSQF9PUZByl5eZxBav1raJsyaqYc4YeL4pIj2sCYykC61ztigSxGpR_pV9Yple8L_PVA3H2fV0tE26WXQb_Dfs80ymIxzZ_M3k-lazW',
  leafBg: 'https://lh3.googleusercontent.com/aida/ALJJyrCq0sysS_527Kq5dYA3LMkb86Z1Muq0i89Jh71TWbIV9Yjm87A9QqWcEjeqb0aIsxosNGwpaT01e4tkK6fmnXbCYuJWMSrO-JP6m3JSMjbKoCW3KT-xArLKxgU1NebxPv1Dyggf8wVid_C16X1BDhk7-Ich-vnInCBkIGTWON55KklWqv0QPJF0p13hKQ8jVLZthGoBqJ8zfTI649q22o60ZefLK74gprluKF7QMMe5ulIwZ27I3Zdf3phd',
  forestBg: 'https://lh3.googleusercontent.com/aida/ALJJyrCM9O1FYUH45PHt2OvX6noHTBFld48pfkOnmRST_6fMic_HojI5vdosUS4tfUdlRA_qPioekzLFSEmRENAPIP9W8vRxDv6CF62bCagADhlEmdNVL1KGH350gnjrNJDBOrTILoveCnhSYmqVmBSz6JtHFyKHDO5rTz_PmL8cYq953nxjc9Q2fh2gfY2VEv3gz6KQYZPshWbX8xR2k_tXQh9-04ZhJVX172d3AeHTkFtyvha0w5BvNRHsdnw',
  mandalaBg: 'https://lh3.googleusercontent.com/aida/ALJJyrAYfQU-Ti6W2yeRcUtH_zGomjV7pX_Ln2uXCbFMlJKldHDRw2yTcI4X6zkQw0oh1BpALawZctXfQKTPQiCBEwINz7__-G47LxDD5hC3_OZnD_Wv9S_hhGG4TId7eIiv387m_egLsRIvEsBhAWMbFgHhIcbkoa0hDkqczGpZcwOL5cB62HhmsrFKDfqA11gEJuWZGOOsYyNh_Q2F899uteQulSm91niQCG4RyAMmyfC-rJnGcHX-JC7i__mY',
  coachCounselling: 'https://lh3.googleusercontent.com/aida/ALJJyrBnCoZAcFtJESdd_NU9emeBssUU3LeH_aWH1pXFZc_583jhnRnEaRCa3JWeLLxx5ev7sFLtp_BqNy3DR93zkw1fkItP9SoLxBpIUn1Vtkgmv5O1nr_mKoryL1KofWBlNUREL8NxYz-MqxKAeFEfO7iOfhlAf9B5HFkUKOs1l5Pv_2Jx3QpFLUq_C-nz0ITVp9BE1GpuFqMVFzzCp58nPDn8ggD5dSNhrlWIuxjUXAVNkIh3ZmGPZDw-om5rlw',
  coachLifestyle: 'https://lh3.googleusercontent.com/aida/ALJJyrCEFjg_OVWNljcOUO576MSyrq3BSE_r-ELnGI4TLbilEVN9QmxicP5jsxLUMNmstvQFmde6GnXvDpxh0RswMjNtBiYnxX-UFswwAZ-dbF_2SJx2mL7iPGIkUHN56BN0LB4Wul66eiEuHOXZXRfIhlM3CrlieRlRpU5ffPI3u9RKIJPkkKSiizBOf1CchvJFoKJtKpKUAD-NH8cd-8IRU4X5Gqrr4iwuNCAQl0F5opnYlbzsV44Wy6aujnAa',
  lifestyleEmotional: 'https://lh3.googleusercontent.com/aida/ALJJyrB85a5r4bw57x-DO-AoO6m4fqcZoD7wYtSHz4FsXhsDeXxDdQfABHVDBnxDy60M5lXIgw1i1X3Z5-8RquO-2Rx9S1LAlmdN6DXdgdFb01h51khdMQgDsW2R7czG48nFwY0obQPsvzO-VpRw4gxa7z-uenV-hE7PLSH-H1ru_bIOZV3aWIsnDgvE7Mae83wrdc8E9nScZ1tqdUkJ6zz1RjTu1KiFc0a9WlrPpXvXtR0G8ZbAK-Vujs_VOthKErk',
  progDailyDiet: 'https://lh3.googleusercontent.com/aida/ALJJyrDjRF7Vig_ABiMlYpx-QXnJ51J94AXvzTkvFTFZHPi3SpBC7Bgxnees7d1lS3j9i_HzowKmBqdj0X8TKQMyWo_MsoQnG1RoumhlwG3N5WONpGr9TSXP7ov4nGHZYaR3S_6zn_nBS60SkOKRG1L-aLEiIRD1OEwz-aohrvWIwDmufFkj_DKoC3NRT43vnOOKN-UuEwmyAprW4l0joJPmAQWSqXjVlI7THvPGjhD8bue12aymNH2FQFczWQ4',
  progWeightManagement: 'https://lh3.googleusercontent.com/aida/ALJJyrAC1l3FKsf-9nuBX4oKEe0K7rKJctdJ-yLcpfN-wBUn8-epUcI50U7SY9iFKU-TX54GYXNRLk1Bc3Y3Bz6s65avy6C-HsPgf3sjk3j7jjMYzOrUk1bw9eBcQaNHIfTgPfpzU3b2g2jul-edpf94OY4qHfjsWzvYzsYC9RoAy2HTn0rG9HQLGVBu1bgwoBhgpVaw-Ahas8YOjCYKa2mUagLNnEKYU78j_2YKlhblALZu4-AFVBl2U0JJ5Nex23OdCSGG',
  progInchLoss: 'https://lh3.googleusercontent.com/aida/ALJJyrAwteR3TyfEMiBpzezNMrWodYjvq1BmVVlfjtDJ1pvF9rlcdaoQi0qNUHVWF0OyCaHT9JP4gz4li4lsA-8Fd-18CdoIuVYrW5F50t1mfkyFB0z64pJHbwOXOm7wGB5Z_qagrVTVfDJ6RfX1qFdliPL8vKYEfb4EzjCSrwjWtGXDh9wGSHz5HI6JrAcdM7KTdhBYvTlgnatPgxCjxPnO1B5WRdpwwM1notZeG2VsaAtuxt_KjyKAQzwytA',
  progImmunity: 'https://lh3.googleusercontent.com/aida/ALJJyrDNdlocrQAypfUuSKgh_4YGMfEU2deXEE4HWc8evNFGm_F0eP-uKL6SbFYcI73eullkOVxDBu3fky0wWSH32-vy4iUWzqp-S5ng-RzRWO-Q_vbM5pWX9H0q_NuXewNKDCQUWCvN9yANl6c3FvVB5vANwwK8lXDnVItp1D7VCkM6cHLVzCa_rHXmp4uXQF7wDVQSUbDfYuIikZOdxhaSFQDbn3mlTIuvS2Cq9xOdLdT7wBuew1i4VWCq',
  progSportsNutrition: 'https://lh3.googleusercontent.com/aida/ALJJyrDJCV4vhTNuJYqxK07HbZ4n3OHjR5BmKaHBlEBpv8nSPq1LsHqXuSGc-69AvaZyjMGc_94lCb-FZKi2cbBSOyg5Hlb6THfOav5TIcmb3Sc0rNnvuS7iq_ZcjsB0fQcKvgdBY_UGcZ_mxovxoOeGV7HWhkWa3AQXsmmCKcxlTFwBimOfUNARhjQ7o6m6_eJ55ehpuTacpDCnaos44yazMvnvZCWPUzMZC40g9izS80ciBr78r7CR429YANPldjQRKqg',
  progBoneJoint: 'https://lh3.googleusercontent.com/aida/ALJJyrDiEBtf_O01Lh-a53i-a-JrBgTH_lX_ftbPx1-ICIMjfujCWumoJhIvXAragXHQUTOGLJOL2l9-fBFCkzVr-q5HlPry8z1Z0Pu1a7AafjQwnA_GILARgcKzSVlL8ayiN41w8-Rr7A69BQbP7ajrawMGLNyZEP6lGkEg0G_xShNFv8Ix-6JxkItYVU-kueUSZV9uDfSNBsn1DedQXIv5pn0e0xHUEXUfG2iuIBXzOpa8u70tl_VV2rZqWSg',
  progDigestive: 'https://lh3.googleusercontent.com/aida/ALJJyrBwqXLPTfvGCFaElVn29qdqWy__O9sGrbZZ86FAZJRXLvZhg6JnxJ7Czaos5rhEoyu5A5yvSx0bVVfrwAnASEjMAT-akthjlNSawFrJkKIE0smke-xWX0r-gvlFsl57e5tNyl72Z7R_PysroEq_jyyipYN7g4ExfRnQVgJOffKfo1W2fEa8QTjkQWO11jmMToQqiyDc1umjE-errP6TCgTMdCR7uupwLlgZIbM5GrK7tTuryDY4ZM3z',
  progHeartHealth: 'https://lh3.googleusercontent.com/aida/ALJJyrD_1UbFFdL47kjrI1xQnleuchG8-Pw-HuXt068Y8wJBa8Y_8cD_WpN2U6OwB1wMJidNlL_YxAQag8KRU6MM5IvQABZ7F1pyZldDpiNGqJg9k4gn5_4FzqPYWHNeKk4X0QxQYwN0nWkZD209BZR0QBfwILl-Mifups6ii9WXKBl-o71jAv0cmG3qAx1EyeFD2grLrhlj5XDoxGd6azslqKPMnT_YNLZcTjRm0hhuYRl1muwe-CjWcUgSd6FlBg',
  progBrainHealth: 'https://lh3.googleusercontent.com/aida/ALJJyrCZlAiNzaR8l-aNgHFve8lbfCohgzwFvNePeaJRn52EudWKm8q3CSfZIgXO6mZ5stQQOizVLV9yykkZ7gnHmuifUChaQDFgpG7vO_EuYXslW7tvtVRxwhR5A6sxaWs2bUf5uQo8bMWCWIrgQ6nxOop-SbzD9qS1C865W8j6hMNpzTuXQRtO9ZvUWXV5V7KKya_RQ5BDwmFvZp_7t0TrKpn_8wAUg1nmvJYF0SdxeD38_yvqHRae1NVtbUif',
  progKidsNutrition: 'https://lh3.googleusercontent.com/aida/ALJJyrAx5qffWl1nm_WrGtXoljguwMCnrkiuofNmD9K__oWrXUdBk5BO4NrfHL_mrDXOIpyVismUhDR4HbWvg7TTwrrWs3Kfu4NEvqeY5fnhT7ktshlSgGeJXGcrNbi_PKnqF--MkyPpusTU5VtrZ-E2R0yGj4eeYyyY_P_vYu25FuCWPd_qe3D1nvpi2K14PzH7icYzb0cX-QAQgdj-yza-ZGDDFTpGM56CGVuaMFHTbjy38XQLy8HB3LJ7XFGkoBT5',
  progEyeHealth: 'https://lh3.googleusercontent.com/aida/ALJJyrCCuZnSK7J9PsgTosshGic-zakf1QPTydcS8_h4Gi_XHlNoqEncp8xXrBoMjLbGH7wcM1J4GVK68H9MlyVCMPH04cgapnVb6bY6MBM1_ryYUgoqZtQxFEezL7auIKuXj5mCpSf73gB0fqiQKAj1iZzQERmt4xe2OUw-4JQwmsl92svqP1rEb1-KN73hsL2K4C0zRISSNfx6y_sNqTEgPG6vdslC46B0Rng2f9iuaOiTDTZ4Uy7hk9fEgt8',
  progOuterNutrition: 'https://lh3.googleusercontent.com/aida/ALJJyrDC19f4GOOtt6f7Y7wWPxU22OMKBRfxX6RxtbUcxIwVNDRxMWqigcEPocnQMW7Orj9IBFoH3f9AmhDfbnMfQqR9LHE2H6gjTLFJtP5Yutv4jcVia_LfnSLP2wBG4Cs-1XP7-V3LHuYmkHiAQT-LI01wrM_gJxYNB8iP4Yh3Yg3GtkBghwKVHKJVel2QtwJ46bqgJqEr0bnZTMqE7EoDOcY5tS03obI1DJYHldWFdv4cS0JSZ5pNBhTB7L4fLwJK',
} as const;

export const CONTACT = {
  phones: [
    { display: '8148282822', href: 'tel:+918148282822' },
    { display: '9952203441', href: 'tel:+919952203441' },
  ],
  whatsappNumber: '918148282822',
  whatsappUrl: 'https://wa.me/918148282822',
  instagramHandle: '@vk07wellnesscoach',
  instagramUrl: 'https://www.instagram.com/vk07wellnesscoach/',
} as const;

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface PillarItem {
  icon: 'dumbbell' | 'apple' | 'sparkles';
  title: string;
  description: string;
}

export interface EvaluationItem {
  number: string;
  icon:
    | 'droplets'
    | 'accessibility'
    | 'pieChart'
    | 'bone'
    | 'dumbbell'
    | 'heartPulse'
    | 'hourglass'
    | 'zap'
    | 'ruler';
  title: string;
  description: string;
}

export interface ProgrammeItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  topicValue: string;
}

export interface LivingItem {
  icon:
    | 'shield'
    | 'apple'
    | 'baby'
    | 'footprints'
    | 'leaf'
    | 'heart'
    | 'eye'
    | 'brain'
    | 'sparkles'
    | 'activity'
    | 'scale'
    | 'trophy'
    | 'sun';
  title: string;
}

export interface CoachingCardItem {
  label: string;
  title: string;
  description: string;
  tone: 'gold' | 'emerald';
}

export interface WhyChooseItem {
  icon: 'users' | 'barChart' | 'utensils' | 'footprints';
  title: string;
  description: string;
  dark: boolean;
}

export interface SiteContent {
  metaTitle: string;
  brandTagline: [string, string, string];
  bookCta: string;
  nav: NavItem[];
  hero: {
    kicker: string;
    titleStart: string;
    titleItalic: string;
    titleEnd: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    footnote: string;
    coachKicker: string;
    coachNames: string;
    coachNote: string;
  };
  pillars: PillarItem[];
  about: {
    kicker: string;
    heading: string;
    p1Start: string;
    p1Bold: string;
    p1End: string;
    p2Start: string;
    p2Bold: string;
    p2End: string;
    p3: string;
    p4: string;
    quote: string;
    coaches: { name: string; role: string }[];
    cta: string;
  };
  evaluation: {
    kicker: string;
    heading: string;
    description: string;
    items: EvaluationItem[];
    cta: string;
    disclaimer: string;
  };
  programmes: {
    kicker: string;
    heading: string;
    description: string;
    items: ProgrammeItem[];
  };
  living: {
    kicker: string;
    heading: string;
    description: string;
    items: LivingItem[];
    statement: string;
  };
  coaching: {
    kicker: string;
    heading: string;
    description: string;
    cards: CoachingCardItem[];
    quote: string;
    cta: string;
    img1Alt: string;
    img2Alt: string;
  };
  whyChoose: {
    heading: string;
    description: string;
    items: WhyChooseItem[];
  };
  emotional: {
    heading: string;
    subheading: string;
    body: string;
    brand: string;
    tagline: string;
    imageAlt: string;
  };
  contact: {
    kicker: string;
    heading: string;
    description: string;
    callTitle: string;
    callDesc: string;
    whatsappTitle: string;
    whatsappDesc: string;
    whatsappCta: string;
    followTitle: string;
    followDesc: string;
    form: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      dateLabel: string;
      topicLabel: string;
      topics: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      submitCta: string;
      successTitle: string;
      successBody: string;
      sendWhatsappCta: string;
      newEnquiryCta: string;
      invalidPhone: string;
      invalidEmail: string;
      invalidName: string;
    };
  };
  footer: {
    brandTagline: string;
    coachNames: string;
    coachRole: string;
    quickLinksTitle: string;
    followTitle: string;
    instagramPrefix: string;
    contactTitle: string;
    copyright: string;
    disclaimer: string;
    creditPrefix: string;
    creditName: string;
    creditSuffix: string;
  };
}

export const CONTENT: Record<Language, SiteContent> = {
  en: {
    metaTitle: 'SV FITCOUPLE MDU | Personal Wellness, Nutrition & Fitness Coaching',
    brandTagline: ['Fitness', 'Nutrition', 'Transformation'],
    bookCta: 'BOOK FREE EVALUATION',
    nav: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About Us' },
      { id: 'evaluation', label: 'Wellness Evaluation' },
      { id: 'programmes', label: 'Programmes' },
      { id: 'coaching', label: 'Personal Coaching' },
      { id: 'contact', label: 'Contact' },
    ],
    hero: {
      kicker: 'YOUR JOURNEY TO BETTER LIVING BEGINS HERE',
      titleStart: 'FEEL BETTER.',
      titleItalic: 'LIVE HEALTHIER.',
      titleEnd: 'BE HAPPIER.',
      subtitle:
        "A healthier life doesn't happen overnight. It begins with small choices, better habits and the right guidance.",
      primaryCta: 'Book Your Free Wellness Evaluation',
      secondaryCta: 'Explore Our Programmes',
      footnote: 'A Better You Begins With One Small Step.',
      coachKicker: 'PERSONAL WELLNESS COACHING',
      coachNames: 'Seetha & Vinoth',
      coachNote: 'Healthy Living Starts Here.',
    },
    pillars: [
      {
        icon: 'dumbbell',
        title: 'FITNESS',
        description: 'Practical movement routines tailored to your lifestyle.',
      },
      {
        icon: 'apple',
        title: 'NUTRITION',
        description: 'Balanced daily eating awareness for lasting energy.',
      },
      {
        icon: 'sparkles',
        title: 'TRANSFORMATION',
        description: 'Change Your Mindset. Change Your Lifestyle.',
      },
    ],
    about: {
      kicker: 'GET TO KNOW US',
      heading: 'YOUR WELLNESS MATTERS. YOUR JOURNEY INSPIRES US.',
      p1Start: 'Welcome to ',
      p1Bold: 'SV FITCOUPLE MDU',
      p1End: ', where every wellness journey begins with understanding, care and personal attention.',
      p2Start: 'Led by ',
      p2Bold: 'Seetha and Vinoth',
      p2End:
        ', our approach is built around a simple belief: a healthier lifestyle starts with the choices we make every day.',
      p3: 'We help individuals become more aware of their wellness needs through body wellness evaluation, nutrition guidance, fitness awareness and practical lifestyle support.',
      p4: 'Whether you are beginning your wellness journey or looking to improve your everyday habits, we are here to guide you one step at a time.',
      quote:
        '"We don\'t believe in one lifestyle for everyone. We believe in finding a healthier approach that works for you."',
      coaches: [
        { name: 'Seetha', role: 'Personal Wellness Coach' },
        { name: 'Vinoth', role: 'Personal Wellness Coach' },
      ],
      cta: 'GET TO KNOW YOUR COACHES',
    },
    evaluation: {
      kicker: 'KNOW YOUR BODY BETTER',
      heading: 'UNDERSTANDING YOUR BODY IS THE FIRST STEP TOWARDS BETTER WELLNESS.',
      description:
        "Every individual is different. Understanding your body's composition can help you become more aware of your wellness and lifestyle goals. Our wellness evaluation introduces you to important body composition measurements and helps you understand where to begin.",
      items: [
        {
          number: '01',
          icon: 'droplets',
          title: 'Body Water',
          description: "Understand your body's water composition.",
        },
        {
          number: '02',
          icon: 'accessibility',
          title: 'Physique Rating',
          description: 'Explore your overall body composition profile.',
        },
        {
          number: '03',
          icon: 'pieChart',
          title: 'Body Fat',
          description: 'Understand your body fat measurement.',
        },
        {
          number: '04',
          icon: 'bone',
          title: 'Bone Mass',
          description: 'Explore your bone mass measurement.',
        },
        {
          number: '05',
          icon: 'dumbbell',
          title: 'Muscle Mass',
          description: 'Understand your muscle composition.',
        },
        {
          number: '06',
          icon: 'heartPulse',
          title: 'Visceral Fat',
          description: 'Learn about fat stored around internal organs.',
        },
        {
          number: '07',
          icon: 'hourglass',
          title: 'Metabolic Age',
          description: 'Explore your estimated metabolic age.',
        },
        {
          number: '08',
          icon: 'zap',
          title: 'Metabolic Rate',
          description: 'Understand your estimated energy expenditure.',
        },
        {
          number: '09',
          icon: 'ruler',
          title: 'Height & Weight',
          description: 'Review your basic body measurements.',
        },
      ],
      cta: 'BOOK YOUR FREE WELLNESS EVALUATION',
      disclaimer:
        'Body composition measurements are for general wellness awareness and are not a medical diagnosis.',
    },
    programmes: {
      kicker: 'WELLNESS FOR EVERYDAY LIFE',
      heading: 'A HEALTHIER LIFESTYLE HAS MANY DIMENSIONS.',
      description:
        'Wellness is more than a number on a weighing scale. It is about how you eat, move, feel and care for yourself. Explore our wellness-focused programmes designed around different lifestyle and nutrition needs.',
      items: [
        {
          id: 'daily-diet',
          image: ASSETS.progDailyDiet,
          alt: 'Balanced daily Indian wellness meal bowl',
          title: 'Daily Balanced Diet',
          description: 'Build better eating habits with balanced nutrition awareness.',
          topicValue: 'Daily Balanced Diet & Weight Management',
        },
        {
          id: 'weight-management',
          image: ASSETS.progWeightManagement,
          alt: 'Mindful nutrition and herbal tea for sustainable weight management',
          title: 'Weight Management',
          description: 'Work towards sustainable weight-related lifestyle goals.',
          topicValue: 'Daily Balanced Diet & Weight Management',
        },
        {
          id: 'inch-loss',
          image: ASSETS.progInchLoss,
          alt: 'Morning stretching and healthy body composition habits',
          title: 'Inch / Fat Loss',
          description: 'Understand body composition and healthy lifestyle habits.',
          topicValue: 'Daily Balanced Diet & Weight Management',
        },
        {
          id: 'immunity',
          image: ASSETS.progImmunity,
          alt: 'Fresh botanicals, turmeric, ginger, and herbal infusion for immunity',
          title: 'Strong Immunity',
          description: 'Learn everyday habits that support general wellbeing.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'sports-nutrition',
          image: ASSETS.progSportsNutrition,
          alt: 'Active lifestyle nutrition and post-run hydration',
          title: 'Sports Nutrition',
          description: 'Explore nutrition awareness for active lifestyles.',
          topicValue: 'Personal Wellness Coaching',
        },
        {
          id: 'bone-joint',
          image: ASSETS.progBoneJoint,
          alt: 'Outdoor mobility and gentle yoga for bone and joint health',
          title: 'Bone & Joint Health',
          description: 'Discover nutrition and movement habits for everyday mobility.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'digestive',
          image: ASSETS.progDigestive,
          alt: 'Fresh probiotic foods, mint, and fiber-rich greens for digestive wellness',
          title: 'Digestive Health',
          description: 'Build awareness around balanced eating and digestive wellness.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'heart-health',
          image: ASSETS.progHeartHealth,
          alt: 'Heart-conscious whole foods including walnuts, berries, and leafy greens',
          title: 'Heart Health',
          description: 'Explore heart-conscious lifestyle and nutrition habits.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'brain-health',
          image: ASSETS.progBrainHealth,
          alt: 'Calm morning ritual with green tea and almonds for brain health',
          title: 'Brain Health',
          description: 'Support everyday wellbeing through healthy lifestyle practices.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'kids-nutrition',
          image: ASSETS.progKidsNutrition,
          alt: 'Indian mother and child preparing colorful fresh fruits',
          title: 'Kids Nutrition',
          description: 'Encourage healthy food habits during childhood.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'eye-health',
          image: ASSETS.progEyeHealth,
          alt: 'Fresh carrots, blueberries, and spinach for everyday eye care',
          title: 'Eye Health',
          description: 'Learn about nutrition and everyday eye-care habits.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'outer-nutrition',
          image: ASSETS.progOuterNutrition,
          alt: 'Minimalist botanical skincare routine essentials',
          title: 'Outer Nutrition',
          description: 'Discover simple skincare and personal care routines.',
          topicValue: 'Outer Nutrition & Skincare',
        },
      ],
    },
    living: {
      kicker: 'LIVE WELL. EVERY DAY.',
      heading: 'SMALL HEALTHY HABITS. A LIFETIME OF BETTER LIVING.',
      description:
        'True wellness is not about following a temporary routine. It is about building habits that stay with you. Our Wellness Living Programme brings together different aspects of everyday health, nutrition and lifestyle awareness.',
      items: [
        { icon: 'shield', title: 'Strong Immunity' },
        { icon: 'apple', title: 'Daily Balanced Diet' },
        { icon: 'baby', title: 'Kids Nutrition' },
        { icon: 'footprints', title: 'Energy & Fitness' },
        { icon: 'leaf', title: 'Digestive Health' },
        { icon: 'heart', title: 'Heart Health' },
        { icon: 'eye', title: 'Eye Health' },
        { icon: 'brain', title: 'Brain Health' },
        { icon: 'sparkles', title: 'Skin Health' },
        { icon: 'activity', title: 'Bone & Joint Health' },
        { icon: 'scale', title: 'Weight Loss & Gain' },
        { icon: 'trophy', title: 'Sports Nutrition' },
        { icon: 'sun', title: 'Healthy Aging' },
      ],
      statement:
        'Because living well should never be a short-term goal. It should become your way of life.',
    },
    coaching: {
      kicker: 'GUIDANCE THAT UNDERSTANDS YOU',
      heading: 'PERSONAL GUIDANCE. A MORE CONFIDENT YOU.',
      description:
        "Every person has a different starting point, different challenges and different wellness goals. That's why personal guidance matters. Seetha and Vinoth focus on understanding individual needs, sharing practical lifestyle guidance and helping people develop healthier everyday routines.",
      cards: [
        {
          label: '01 — PERSONAL WELLNESS COUNSELLING',
          title: 'Friendly Conversations & Clarity',
          description:
            'Understand your wellness goals through friendly conversations and individual guidance.',
          tone: 'gold',
        },
        {
          label: '02 — FOOD & LIFESTYLE GUIDANCE',
          title: 'Thoughtful Everyday Habits',
          description:
            'Make everyday food choices and lifestyle habits more thoughtful and balanced.',
          tone: 'emerald',
        },
        {
          label: '03 — PERSONAL FITNESS TRAINING',
          title: 'Practical Movement Routines',
          description:
            'Explore practical movement and fitness routines suited to your activity level.',
          tone: 'emerald',
        },
        {
          label: '04 — HEALTH AWARENESS PROGRAMMES',
          title: 'Everyday Wellness Education',
          description:
            'Learn more about everyday wellness, nutrition and healthy lifestyle practices.',
          tone: 'gold',
        },
      ],
      quote: '"Your goals are personal. Your guidance should be personal too."',
      cta: 'CONNECT WITH OUR COACHES',
      img1Alt: 'Seetha providing personal wellness counselling',
      img2Alt: 'Seetha and Vinoth — fitness and nutrition lifestyle',
    },
    whyChoose: {
      heading: 'BECAUSE YOUR WELLNESS DESERVES PERSONAL ATTENTION.',
      description:
        'A healthier lifestyle begins with the right understanding and continues with the right support. At SV FITCOUPLE MDU, we focus on four important parts of your wellness journey.',
      items: [
        {
          icon: 'users',
          title: 'PERSONALIZED WELLNESS GUIDANCE',
          description: 'Guidance that starts by understanding your individual needs.',
          dark: false,
        },
        {
          icon: 'barChart',
          title: 'BODY WELLNESS EVALUATION',
          description: 'Become more aware of your body composition and measurements.',
          dark: true,
        },
        {
          icon: 'utensils',
          title: 'NUTRITION & LIFESTYLE AWARENESS',
          description: 'Discover practical ways to make healthier everyday choices.',
          dark: false,
        },
        {
          icon: 'footprints',
          title: 'FITNESS & HEALTHY LIVING SUPPORT',
          description: 'Build positive habits through movement, fitness awareness and guidance.',
          dark: true,
        },
      ],
    },
    emotional: {
      heading: "DON'T WAIT FOR TOMORROW TO FEEL BETTER.",
      subheading: 'START WITH TODAY.',
      body: 'Your health is part of every dream, every relationship and every beautiful moment in life. Make time for yourself. Choose better habits. Give your wellness the attention it deserves.',
      brand: 'SV FITCOUPLE MDU',
      tagline: 'Healthy Life... Happy Life...',
      imageAlt: 'Happy Indian couple enjoying an active healthy morning walk',
    },
    contact: {
      kicker: 'YOUR NEXT CHAPTER STARTS HERE',
      heading: "LET'S TAKE THE FIRST STEP TOGETHER.",
      description:
        'Thinking about improving your lifestyle? Want to understand your body better? Or simply looking for guidance to build healthier everyday habits? We would love to hear from you.',
      callTitle: 'CALL US',
      callDesc: 'Connect with our wellness team.',
      whatsappTitle: 'WHATSAPP US',
      whatsappDesc: 'Start a direct conversation.',
      whatsappCta: 'Chat on WhatsApp',
      followTitle: 'FOLLOW US',
      followDesc: 'Explore our wellness updates on Instagram.',
      form: {
        fullNameLabel: 'Full Name',
        fullNamePlaceholder: 'Enter your full name',
        phoneLabel: 'Phone Number',
        phonePlaceholder: 'e.g. 9876543210',
        emailLabel: 'Email Address (optional)',
        emailPlaceholder: 'you@example.com',
        dateLabel: 'Preferred Consultation Date',
        topicLabel: 'What would you like to know about?',
        topics: [
          { value: 'Free Wellness Evaluation', label: 'Free Wellness Evaluation' },
          {
            value: 'Daily Balanced Diet & Weight Management',
            label: 'Daily Balanced Diet & Weight Management',
          },
          { value: 'Personal Wellness Coaching', label: 'Personal Wellness Coaching' },
          { value: 'Wellness Living Programme', label: 'Wellness Living Programme' },
          { value: 'Outer Nutrition & Skincare', label: 'Outer Nutrition & Skincare' },
        ],
        messageLabel: 'Message',
        messagePlaceholder: 'Share your wellness goals or any questions you have...',
        submitCta: 'BEGIN MY WELLNESS JOURNEY',
        successTitle: 'Enquiry Saved',
        successBody: 'Thank you for reaching out! Our wellness team will connect with you soon.',
        sendWhatsappCta: 'Send Details on WhatsApp',
        newEnquiryCta: 'Submit Another Enquiry',
        invalidName: 'Please enter your full name (at least 2 characters).',
        invalidPhone: 'Please enter a valid 10-digit phone number.',
        invalidEmail: 'Please enter a valid email address.',
      },
    },
    footer: {
      brandTagline: 'Healthy Life... Happy Life...',
      coachNames: 'Seetha & Vinoth',
      coachRole: 'Personal Wellness Coaches',
      quickLinksTitle: 'QUICK LINKS',
      followTitle: 'FOLLOW US',
      instagramPrefix: 'Instagram',
      contactTitle: 'CONTACT',
      copyright: '© 2026 SV FITCOUPLE MDU. All Rights Reserved.',
      disclaimer:
        'Wellness education and lifestyle guidance. Not a substitute for professional medical advice.',
      creditPrefix: 'Created, Designed, and Developed By: ',
      creditName: 'C.ArunPrasath',
      creditSuffix: ' B.Sc (DS) and Master Full Stack',
    },
  },
  ta: {
    metaTitle: 'SV FITCOUPLE MDU | தனிநபர் ஆரோக்கியம், ஊட்டச்சத்து & உடற்பயிற்சி',
    brandTagline: ['உடற்பயிற்சி', 'ஊட்டச்சத்து', 'மாற்றம்'],
    bookCta: 'இலவச மதிப்பீடு பதிவு',
    nav: [
      { id: 'home', label: 'முகப்பு' },
      { id: 'about', label: 'எங்களைப் பற்றி' },
      { id: 'evaluation', label: 'உடல்நல மதிப்பீடு' },
      { id: 'programmes', label: 'திட்டங்கள்' },
      { id: 'coaching', label: 'தனிநபர் பயிற்சி' },
      { id: 'contact', label: 'தொடர்பு' },
    ],
    hero: {
      kicker: 'சிறந்த வாழ்க்கைக்கான உங்கள் பயணம் இங்கே தொடங்குகிறது',
      titleStart: 'சிறப்பாக உணருங்கள்.',
      titleItalic: 'ஆரோக்கியமாக வாழுங்கள்.',
      titleEnd: 'மகிழ்ச்சியாக இருங்கள்.',
      subtitle:
        'ஆரோக்கியமான வாழ்க்கை ஒரே இரவில் உருவாகாது. அது சிறிய தேர்வுகள், நல்ல பழக்கங்கள் மற்றும் சரியான வழிகாட்டுதலுடன் தொடங்குகிறது.',
      primaryCta: 'உங்கள் இலவச உடல்நல மதிப்பீட்டைப் பதிவு செய்யுங்கள்',
      secondaryCta: 'எங்கள் திட்டங்களைப் பாருங்கள்',
      footnote: 'சிறந்த நீங்களாக மாறுவது ஒரு சிறிய அடியிலிருந்து தொடங்குகிறது.',
      coachKicker: 'தனிநபர் ஆரோக்கியப் பயிற்சி',
      coachNames: 'சீதா & வினோத்',
      coachNote: 'ஆரோக்கியமான வாழ்க்கை இங்கே தொடங்குகிறது.',
    },
    pillars: [
      {
        icon: 'dumbbell',
        title: 'உடற்பயிற்சி',
        description: 'உங்கள் வாழ்க்கை முறைக்கு ஏற்ப எளிய உடற்பயிற்சி முறைகள்.',
      },
      {
        icon: 'apple',
        title: 'ஊட்டச்சத்து',
        description: 'நீடித்த ஆற்றலுக்கான சமச்சீர் தினசரி உணவு விழிப்புணர்வு.',
      },
      {
        icon: 'sparkles',
        title: 'வாழ்க்கை மாற்றம்',
        description: 'உங்கள் எண்ணத்தை மாற்றுங்கள். உங்கள் வாழ்க்கை முறையை மாற்றுங்கள்.',
      },
    ],
    about: {
      kicker: 'எங்களைப் பற்றி அறிந்து கொள்ளுங்கள்',
      heading: 'உங்கள் ஆரோக்கியம் முக்கியம். உங்கள் பயணம் எங்களுக்கு உத்வேகம் அளிக்கிறது.',
      p1Start: 'வரவேற்கிறோம் ',
      p1Bold: 'SV FITCOUPLE MDU',
      p1End: ' — ஒவ்வொரு ஆரோக்கியப் பயணமும் புரிதல், அக்கறை மற்றும் தனிப்பட்ட கவனத்துடன் தொடங்குகிறது.',
      p2Start: 'வழிநடத்துவது ',
      p2Bold: 'சீதா மற்றும் வினோத்',
      p2End:
        ', எங்கள் அணுகுமுறை ஒரு எளிய நம்பிக்கையை அடிப்படையாகக் கொண்டது: ஆரோக்கியமான வாழ்க்கை முறை நாம் தினமும் எடுக்கும் முடிவுகளில் இருந்து தொடங்குகிறது.',
      p3: 'உடல்நல மதிப்பீடு, ஊட்டச்சத்து வழிகாட்டுதல், உடற்பயிற்சி விழிப்புணர்வு மற்றும் நடைமுறை வாழ்க்கை ஆதரவு மூலம் ஒவ்வொருவரும் தங்கள் ஆரோக்கியத் தேவைகளை உணர உதவுகிறோம்.',
      p4: 'நீங்கள் உங்கள் ஆரோக்கியப் பயணத்தைத் தொடங்கினாலும் அல்லது தினசரி பழக்கங்களை மேம்படுத்த விரும்பினாலும், ஒவ்வொரு அடியிலும் உங்களுக்கு வழிகாட்ட நாங்கள் இருக்கிறோம்.',
      quote:
        '"அனைவருக்கும் ஒரே வாழ்க்கை முறை பொருந்தும் என்று நாங்கள் நம்பவில்லை. உங்களுக்குப் பொருத்தமான ஆரோக்கிய வழியைக் கண்டறிவதே எங்கள் நம்பிக்கை."',
      coaches: [
        { name: 'சீதா', role: 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்' },
        { name: 'வினோத்', role: 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்' },
      ],
      cta: 'உங்கள் பயிற்சியாளர்களைப் பற்றி அறியுங்கள்',
    },
    evaluation: {
      kicker: 'உங்கள் உடலை நன்கு அறிந்து கொள்ளுங்கள்',
      heading: 'உங்கள் உடலைப் புரிந்துகொள்வது சிறந்த ஆரோக்கியத்திற்கான முதல் படியாகும்.',
      description:
        'ஒவ்வொரு மனிதரும் வேறுபட்டவர்கள். உங்கள் உடலின் அமைப்பைப் புரிந்துகொள்வது உங்கள் ஆரோக்கியம் மற்றும் வாழ்க்கை முறை இலக்குகளை அறிய உதவும். எங்கள் மதிப்பீடு முக்கிய உடல் அளவீடுகளை அறிமுகப்படுத்தி, எங்கிருந்து தொடங்க வேண்டும் என்பதைக் காட்டுகிறது.',
      items: [
        {
          number: '01',
          icon: 'droplets',
          title: 'உடல் நீர்ச்சத்து',
          description: 'உங்கள் உடலின் நீர்ச்சத்து அளவைப் புரிந்து கொள்ளுங்கள்.',
        },
        {
          number: '02',
          icon: 'accessibility',
          title: 'உடல் அமைப்பு மதிப்பீடு',
          description: 'உங்கள் ஒட்டுமொத்த உடல் அமைப்பு நிலையை அறிந்து கொள்ளுங்கள்.',
        },
        {
          number: '03',
          icon: 'pieChart',
          title: 'உடல் கொழுப்பு',
          description: 'உங்கள் உடல் கொழுப்பு அளவீட்டைப் புரிந்து கொள்ளுங்கள்.',
        },
        {
          number: '04',
          icon: 'bone',
          title: 'எலும்பு நிறை',
          description: 'உங்கள் எலும்பு நிறை அளவீட்டை அறிந்து கொள்ளுங்கள்.',
        },
        {
          number: '05',
          icon: 'dumbbell',
          title: 'தசை நிறை',
          description: 'உங்கள் தசை அமைப்பைப் புரிந்து கொள்ளுங்கள்.',
        },
        {
          number: '06',
          icon: 'heartPulse',
          title: 'உள்ளுறுப்பு கொழுப்பு',
          description: 'உள் உறுப்புகளைச் சுற்றி சேரும் கொழுப்பைப் பற்றி அறியுங்கள்.',
        },
        {
          number: '07',
          icon: 'hourglass',
          title: 'வளர்சிதை மாற்ற வயது',
          description: 'உங்கள் மதிப்பிடப்பட்ட வளர்சிதை மாற்ற வயதை அறியுங்கள்.',
        },
        {
          number: '08',
          icon: 'zap',
          title: 'வளர்சிதை மாற்ற விகிதம்',
          description: 'உங்கள் மதிப்பிடப்பட்ட ஆற்றல் செலவைப் புரிந்து கொள்ளுங்கள்.',
        },
        {
          number: '09',
          icon: 'ruler',
          title: 'உயரம் & எடை',
          description: 'உங்கள் அடிப்படை உடல் அளவீடுகளைப் பாருங்கள்.',
        },
      ],
      cta: 'உங்கள் இலவச உடல்நல மதிப்பீட்டைப் பதிவு செய்யுங்கள்',
      disclaimer:
        'உடல் அமைப்பு அளவீடுகள் பொது ஆரோக்கிய விழிப்புணர்வுக்காக மட்டுமே; இவை மருத்துவப் பரிசோதனை அல்ல.',
    },
    programmes: {
      kicker: 'தினசரி வாழ்க்கைக்கான ஆரோக்கியம்',
      heading: 'ஆரோக்கியமான வாழ்க்கை முறைக்கு பல பரிமாணங்கள் உள்ளன.',
      description:
        'ஆரோக்கியம் என்பது எடை இயந்திரத்தின் எண் மட்டுமல்ல. அது நீங்கள் உண்ணும் விதம், இயங்கும் விதம், உணரும் விதம் மற்றும் உங்களைப் பராமரிக்கும் விதம் பற்றியது. பல்வேறு வாழ்க்கை முறை மற்றும் ஊட்டச்சத்து தேவைகளுக்காக வடிவமைக்கப்பட்ட எங்கள் திட்டங்களைப் பாருங்கள்.',
      items: [
        {
          id: 'daily-diet',
          image: ASSETS.progDailyDiet,
          alt: 'சமச்சீர் தினசரி இந்திய உணவு கிண்ணம்',
          title: 'தினசரி சமச்சீர் உணவு',
          description: 'சமச்சீர் ஊட்டச்சத்து விழிப்புணர்வுடன் சிறந்த உணவுப் பழக்கங்களை உருவாக்குங்கள்.',
          topicValue: 'Daily Balanced Diet & Weight Management',
        },
        {
          id: 'weight-management',
          image: ASSETS.progWeightManagement,
          alt: 'எடை மேலாண்மைக்கான மூலிகை தேநீர் மற்றும் ஆரோக்கிய உணவு',
          title: 'எடை மேலாண்மை',
          description: 'நிலையான எடை மேலாண்மை வாழ்க்கை முறை இலக்குகளை நோக்கிச் செயல்படுங்கள்.',
          topicValue: 'Daily Balanced Diet & Weight Management',
        },
        {
          id: 'inch-loss',
          image: ASSETS.progInchLoss,
          alt: 'காலை உடற்பயிற்சி மற்றும் ஆரோக்கிய உடல் அமைப்பு பழக்கங்கள்',
          title: 'அங்குலம் / கொழுப்பு குறைப்பு',
          description: 'உடல் அமைப்பு மற்றும் ஆரோக்கிய வாழ்க்கை பழக்கங்களைப் புரிந்து கொள்ளுங்கள்.',
          topicValue: 'Daily Balanced Diet & Weight Management',
        },
        {
          id: 'immunity',
          image: ASSETS.progImmunity,
          alt: 'மஞ்சள், இஞ்சி மற்றும் மூலிகை பானம்',
          title: 'வலுவான நோய் எதிர்ப்பு சக்தி',
          description: 'பொது நலனை ஆதரிக்கும் தினசரி பழக்கங்களைக் கற்றுக்கொள்ளுங்கள்.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'sports-nutrition',
          image: ASSETS.progSportsNutrition,
          alt: 'சுறுசுறுப்பான வாழ்க்கைக்கான விளையாட்டு ஊட்டச்சத்து',
          title: 'விளையாட்டு ஊட்டச்சத்து',
          description: 'சுறுசுறுப்பான வாழ்க்கை முறைக்கான ஊட்டச்சத்து விழிப்புணர்வை அறியுங்கள்.',
          topicValue: 'Personal Wellness Coaching',
        },
        {
          id: 'bone-joint',
          image: ASSETS.progBoneJoint,
          alt: 'எலும்பு மற்றும் மூட்டு ஆரோக்கியத்திற்கான யோகா',
          title: 'எலும்பு & மூட்டு ஆரோக்கியம்',
          description: 'தினசரி இயக்கத்திற்கான ஊட்டச்சத்து மற்றும் உடற்பயிற்சி பழக்கங்களை அறியுங்கள்.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'digestive',
          image: ASSETS.progDigestive,
          alt: 'செரிமான ஆரோக்கியத்திற்கான நார்ச்சத்து மற்றும் புதினா உணவுகள்',
          title: 'செரிமான ஆரோக்கியம்',
          description: 'சமச்சீர் உணவு மற்றும் செரிமான ஆரோக்கியம் குறித்த விழிப்புணர்வை உருவாக்குங்கள்.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'heart-health',
          image: ASSETS.progHeartHealth,
          alt: 'இதய ஆரோக்கியத்திற்கான பாதாம், பெர்ரி மற்றும் கீரைகள்',
          title: 'இதய ஆரோக்கியம்',
          description: 'இதயத்திற்கு உகந்த வாழ்க்கை முறை மற்றும் ஊட்டச்சத்து பழக்கங்களை அறியுங்கள்.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'brain-health',
          image: ASSETS.progBrainHealth,
          alt: 'மூளை ஆரோக்கியத்திற்கான பசுமை தேநீர் மற்றும் பாதாம்',
          title: 'மூளை ஆரோக்கியம்',
          description: 'ஆரோக்கியமான வாழ்க்கை முறை பழக்கங்கள் மூலம் தினசரி நலனை ஆதரியுங்கள்.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'kids-nutrition',
          image: ASSETS.progKidsNutrition,
          alt: 'தாய் மற்றும் குழந்தை பழங்கள் தயாரித்தல்',
          title: 'குழந்தைகள் ஊட்டச்சத்து',
          description: 'குழந்தைப் பருவத்தில் ஆரோக்கியமான உணவுப் பழக்கங்களை ஊக்குவிக்குங்கள்.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'eye-health',
          image: ASSETS.progEyeHealth,
          alt: 'கண் ஆரோக்கியத்திற்கான கேரட் மற்றும் கீரைகள்',
          title: 'கண் ஆரோக்கியம்',
          description: 'ஊட்டச்சத்து மற்றும் தினசரி கண் பராமரிப்பு பழக்கங்களைப் பற்றி அறியுங்கள்.',
          topicValue: 'Wellness Living Programme',
        },
        {
          id: 'outer-nutrition',
          image: ASSETS.progOuterNutrition,
          alt: 'எளிய இயற்கை சரும பராமரிப்பு பொருட்கள்',
          title: 'வெளிப்புற ஊட்டச்சத்து (சரும பராமரிப்பு)',
          description: 'எளிய சருமம் மற்றும் தனிநபர் பராமரிப்பு முறைகளைக் கண்டறியுங்கள்.',
          topicValue: 'Outer Nutrition & Skincare',
        },
      ],
    },
    living: {
      kicker: 'தினமும் நலமுடன் வாழுங்கள்.',
      heading: 'சிறிய ஆரோக்கியப் பழக்கங்கள். வாழ்நாள் முழுவதும் சிறந்த வாழ்க்கை.',
      description:
        'உண்மையான ஆரோக்கியம் என்பது தற்காலிகமான ஒன்றல்ல. அது உங்களுடன் நிலைத்திருக்கும் பழக்கங்களை உருவாக்குவதாகும். எங்கள் ஆரோக்கிய வாழ்க்கைத் திட்டம் தினசரி உடல்நலம், ஊட்டச்சத்து மற்றும் வாழ்க்கை முறை விழிப்புணர்வை ஒருங்கிணைக்கிறது.',
      items: [
        { icon: 'shield', title: 'வலுவான நோய் எதிர்ப்பு சக்தி' },
        { icon: 'apple', title: 'தினசரி சமச்சீர் உணவு' },
        { icon: 'baby', title: 'குழந்தைகள் ஊட்டச்சத்து' },
        { icon: 'footprints', title: 'ஆற்றல் & உடற்பயிற்சி' },
        { icon: 'leaf', title: 'செரிமான ஆரோக்கியம்' },
        { icon: 'heart', title: 'இதய ஆரோக்கியம்' },
        { icon: 'eye', title: 'கண் ஆரோக்கியம்' },
        { icon: 'brain', title: 'மூளை ஆரோக்கியம்' },
        { icon: 'sparkles', title: 'சரும ஆரோக்கியம்' },
        { icon: 'activity', title: 'எலும்பு & மூட்டு ஆரோக்கியம்' },
        { icon: 'scale', title: 'எடை குறைப்பு & அதிகரிப்பு' },
        { icon: 'trophy', title: 'விளையாட்டு ஊட்டச்சத்து' },
        { icon: 'sun', title: 'ஆரோக்கியமான முதுமை' },
      ],
      statement:
        'நலமுடன் வாழ்வது ஒரு குறுகிய கால இலக்காக இருக்கக்கூடாது; அது உங்கள் வாழ்க்கை முறையாக மாற வேண்டும்.',
    },
    coaching: {
      kicker: 'உங்களைப் புரிந்துகொள்ளும் வழிகாட்டுதல்',
      heading: 'தனிப்பட்ட வழிகாட்டுதல். தன்னம்பிக்கையான நீங்கள்.',
      description:
        'ஒவ்வொருவருக்கும் வெவ்வேறு தொடக்கப் புள்ளி, சவால்கள் மற்றும் ஆரோக்கிய இலக்குகள் உள்ளன. அதனால்தான் தனிப்பட்ட வழிகாட்டுதல் முக்கியமானது. சீதா மற்றும் வினோத் தனிப்பட்ட தேவைகளைப் புரிந்துகொண்டு ஆரோக்கியமான தினசரி பழக்கங்களை வளர்க்க உதவுகிறார்கள்.',
      cards: [
        {
          label: '01 — தனிநபர் ஆரோக்கிய ஆலோசனை',
          title: 'நட்பான உரையாடல் & தெளிவு',
          description:
            'நட்பான உரையாடல்கள் மற்றும் தனிப்பட்ட வழிகாட்டுதல் மூலம் உங்கள் ஆரோக்கிய இலக்குகளைப் புரிந்து கொள்ளுங்கள்.',
          tone: 'gold',
        },
        {
          label: '02 — உணவு & வாழ்க்கை முறை வழிகாட்டுதல்',
          title: 'சிந்தனைமிக்க தினசரி பழக்கங்கள்',
          description:
            'தினசரி உணவுத் தேர்வுகள் மற்றும் வாழ்க்கை முறை பழக்கங்களைச் சமச்சீராக மாற்றுங்கள்.',
          tone: 'emerald',
        },
        {
          label: '03 — தனிநபர் உடற்பயிற்சிப் பயிற்சி',
          title: 'நடைமுறை உடற்பயிற்சி முறைகள்',
          description:
            'உங்கள் செயல்பாட்டு நிலைக்கு ஏற்ற நடைமுறை உடற்பயிற்சிகளை ஆராயுங்கள்.',
          tone: 'emerald',
        },
        {
          label: '04 — ஆரோக்கிய விழிப்புணர்வுத் திட்டங்கள்',
          title: 'தினசரி ஆரோக்கியக் கல்வி',
          description:
            'தினசரி ஆரோக்கியம், ஊட்டச்சத்து மற்றும் ஆரோக்கியமான வாழ்க்கை முறைகளைப் பற்றி மேலும் அறியுங்கள்.',
          tone: 'gold',
        },
      ],
      quote: '"உங்கள் இலக்குகள் தனிப்பட்டவை. உங்கள் வழிகாட்டுதலும் தனிப்பட்டதாகவே இருக்க வேண்டும்."',
      cta: 'எங்கள் பயிற்சியாளர்களுடன் இணையுங்கள்',
      img1Alt: 'சீதா தனிநபர் ஆரோக்கிய ஆலோசனை வழங்குகிறார்',
      img2Alt: 'சீதா மற்றும் வினோத் — உடற்பயிற்சி மற்றும் ஊட்டச்சத்து வாழ்க்கை',
    },
    whyChoose: {
      heading: 'உங்கள் ஆரோக்கியம் தனிப்பட்ட கவனத்திற்குத் தகுதியானது.',
      description:
        'ஆரோக்கியமான வாழ்க்கை முறை சரியான புரிதலுடன் தொடங்கி சரியான ஆதரவுடன் தொடர்கிறது. SV FITCOUPLE MDU-வில், உங்கள் பயணத்தின் நான்கு முக்கிய அம்சங்களில் கவனம் செலுத்துகிறோம்.',
      items: [
        {
          icon: 'users',
          title: 'தனிப்பயனாக்கப்பட்ட ஆரோக்கிய வழிகாட்டுதல்',
          description: 'உங்கள் தனிப்பட்ட தேவைகளைப் புரிந்துகொண்டு தொடங்கும் வழிகாட்டுதல்.',
          dark: false,
        },
        {
          icon: 'barChart',
          title: 'உடல் ஆரோக்கிய மதிப்பீடு',
          description: 'உங்கள் உடல் அமைப்பு மற்றும் அளவீடுகள் குறித்து அதிக விழிப்புணர்வு பெறுங்கள்.',
          dark: true,
        },
        {
          icon: 'utensils',
          title: 'ஊட்டச்சத்து & வாழ்க்கை முறை விழிப்புணர்வு',
          description: 'தினமும் ஆரோக்கியமான தேர்வுகளைச் செய்வதற்கான நடைமுறை வழிகளைக் கண்டறியுங்கள்.',
          dark: false,
        },
        {
          icon: 'footprints',
          title: 'உடற்பயிற்சி & ஆரோக்கிய வாழ்க்கை ஆதரவு',
          description: 'இயக்கம், உடற்பயிற்சி விழிப்புணர்வு மற்றும் வழிகாட்டுதல் மூலம் நல்ல பழக்கங்களை உருவாக்குங்கள்.',
          dark: true,
        },
      ],
    },
    emotional: {
      heading: 'நன்றாக உணர நாளை வரை காத்திருக்காதீர்கள்.',
      subheading: 'இன்றே தொடங்குங்கள்.',
      body: 'உங்கள் ஆரோக்கியம் வாழ்க்கையின் ஒவ்வொரு கனவிலும், உறவிலும், அழகான தருணத்திலும் உள்ளது. உங்களுக்காக நேரம் ஒதுக்குங்கள். சிறந்த பழக்கங்களைத் தேர்ந்தெடுங்கள்.',
      brand: 'SV FITCOUPLE MDU',
      tagline: 'ஆரோக்கியமான வாழ்க்கை... மகிழ்ச்சியான வாழ்க்கை...',
      imageAlt: 'காலை நடைப்பயிற்சி செய்யும் மகிழ்ச்சியான தம்பதியர்',
    },
    contact: {
      kicker: 'உங்கள் அடுத்த அத்தியாயம் இங்கே தொடங்குகிறது',
      heading: 'முதல் அடியை ஒன்றாக எடுத்து வைப்போம்.',
      description:
        'உங்கள் வாழ்க்கை முறையை மேம்படுத்த விரும்புகிறீர்களா? உங்கள் உடலை நன்கு புரிந்துகொள்ள விரும்புகிறீர்களா? உங்களிடமிருந்து கேட்க நாங்கள் ஆவலாக உள்ளோம்.',
      callTitle: 'அழையுங்கள்',
      callDesc: 'எங்கள் ஆரோக்கியக் குழுவுடன் இணையுங்கள்.',
      whatsappTitle: 'வாட்ஸ்அப் செய்யுங்கள்',
      whatsappDesc: 'நேரடி உரையாடலைத் தொடங்குங்கள்.',
      whatsappCta: 'வாட்ஸ்அப்பில் உரையாடுங்கள்',
      followTitle: 'பின்தொடருங்கள்',
      followDesc: 'இன்ஸ்டாகிராமில் எங்கள் ஆரோக்கியப் பதிவுகளைப் பாருங்கள்.',
      form: {
        fullNameLabel: 'முழுப் பெயர்',
        fullNamePlaceholder: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
        phoneLabel: 'தொலைபேசி எண்',
        phonePlaceholder: 'எ.கா. 9876543210',
        emailLabel: 'மின்னஞ்சல் முகவரி (விருப்பம்)',
        emailPlaceholder: 'you@example.com',
        dateLabel: 'விரும்பும் ஆலோசனைத் தேதி',
        topicLabel: 'எதைப் பற்றி அறிய விரும்புகிறீர்கள்?',
        topics: [
          { value: 'Free Wellness Evaluation', label: 'இலவச உடல்நல மதிப்பீடு' },
          {
            value: 'Daily Balanced Diet & Weight Management',
            label: 'தினசரி சமச்சீர் உணவு & எடை மேலாண்மை',
          },
          { value: 'Personal Wellness Coaching', label: 'தனிநபர் ஆரோக்கியப் பயிற்சி' },
          { value: 'Wellness Living Programme', label: 'ஆரோக்கிய வாழ்க்கைத் திட்டம்' },
          { value: 'Outer Nutrition & Skincare', label: 'வெளிப்புற ஊட்டச்சத்து & சரும பராமரிப்பு' },
        ],
        messageLabel: 'செய்தி',
        messagePlaceholder: 'உங்கள் ஆரோக்கிய இலக்குகள் அல்லது கேள்விகளைப் பகிரவும்...',
        submitCta: 'என் ஆரோக்கியப் பயணத்தைத் தொடங்குங்கள்',
        successTitle: 'பதிவு செய்யப்பட்டது',
        successBody: 'தொடர்பு கொண்டமைக்கு நன்றி! எங்கள் ஆரோக்கியக் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.',
        sendWhatsappCta: 'வாட்ஸ்அப்பில் விவரங்களை அனுப்புங்கள்',
        newEnquiryCta: 'மற்றொரு விண்ணப்பம் அனுப்புங்கள்',
        invalidName: 'தயவுசெய்து உங்கள் முழுப் பெயரை உள்ளிடவும்.',
        invalidPhone: 'தயவுசெய்து சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்.',
        invalidEmail: 'தயவுசெய்து சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      },
    },
    footer: {
      brandTagline: 'ஆரோக்கியமான வாழ்க்கை... மகிழ்ச்சியான வாழ்க்கை...',
      coachNames: 'சீதா & வினோத்',
      coachRole: 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்கள்',
      quickLinksTitle: 'விரைவு இணைப்புகள்',
      followTitle: 'பின்தொடருங்கள்',
      instagramPrefix: 'இன்ஸ்டாகிராம்',
      contactTitle: 'தொடர்புக்கு',
      copyright: '© 2026 SV FITCOUPLE MDU. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      disclaimer:
        'ஆரோக்கியக் கல்வி மற்றும் வாழ்க்கை முறை வழிகாட்டுதல் மட்டுமே. இது மருத்துவ ஆலோசனைக்கு மாற்றல்ல.',
      creditPrefix: 'Created, Designed, and Developed By: ',
      creditName: 'C.ArunPrasath',
      creditSuffix: ' B.Sc (DS) and Master Full Stack',
    },
  },
};
