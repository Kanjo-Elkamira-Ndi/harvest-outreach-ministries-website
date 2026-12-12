/**
 * Centralized site content.
 *
 * Source of truth: "Harvest Tribe Global — Official Website Content Guide",
 * v1.0, 02 December 2026 (repo root; supersedes earlier SRS copy where they
 * differ — see docs/REQUIREMENTS.md → Content guide changes). Copy below is
 * the guide's wording; headings are converted from ALL CAPS to sentence case
 * per docs/DESIGN_SYSTEM.md.
 *
 * Values wrapped in square brackets — "[ … ]" — are items the guide marks for
 * verification. <Pending> renders them visibly so they can't ship unnoticed.
 * Admin-managed content (events, branches, slides, announcements) lives in
 * the database; see prisma/seed.ts and prisma/content-2026-12.ts.
 */

export const site = {
  /** Approved official name (guide: "Name status"). */
  name: "Harvest Tribe Global",
  shortName: "HTG",
  tagline: "Raising People. Transforming Lives. Advancing God's Kingdom.",
  /** Guide: "Primary message". */
  primaryMessage:
    "Raising, equipping and releasing people to fulfil God's purpose and advance His Kingdom.",
  headquarters: "United States of America",
  branchesSummary: "Three established branches in Yaoundé, Cameroon",
  city: "Yaoundé",
  country: "Cameroon",
  /** Guide §11 — Home meta description. */
  description:
    "Welcome to Harvest Tribe Global, a Christ-centred ministry headquartered in the USA with established branches in Yaoundé, Cameroon.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  /** Service-time zone for the Cameroon branches (FR-66). */
  timezone: "Africa/Douala",
} as const;

/** Guide §11 — page titles and meta descriptions. */
export const seo = {
  home: { title: "Harvest Tribe Global | Raising People, Transforming Lives", description: site.description },
  about: {
    title: "About Harvest Tribe Global | Our Story and Leadership",
    description: "Discover the history, mission, vision, values and leadership of Harvest Tribe Global.",
  },
  ministries: {
    title: "Our Ministries | Harvest Tribe Global",
    description:
      "Explore ministry areas, opportunities to serve and grow, and announcements for scheduled School of Ministry sessions.",
  },
  branches: {
    title: "Our Branches | Harvest Tribe Global",
    description:
      "Find Harvest Tribe Global's USA headquarters and established branches in Acacia, Damas and Mendong, Yaoundé, Cameroon.",
  },
  events: {
    title: "Events and Programmes | Harvest Tribe Global",
    description: "Explore upcoming conferences, worship gatherings, prayer meetings and ministry programmes.",
  },
  charity: {
    title: "Charity and Community Outreach | Harvest Tribe Global",
    description:
      "Discover charity and outreach activities through which Harvest Tribe Global seeks to demonstrate Christian love and compassion.",
  },
  testimonies: {
    title: "Testimonies | Harvest Tribe Global",
    description: "Read approved testimonies shared by members and friends of Harvest Tribe Global.",
  },
  media: {
    title: "Watch on YouTube | Harvest Tribe Global",
    description:
      "Watch messages, services, worship, conferences and ministry updates on the official Harvest Tribe Global YouTube channel.",
  },
  contact: {
    title: "Contact Harvest Tribe Global",
    description:
      "Contact Harvest Tribe Global for branch information, events, prayer requests, charity enquiries and general questions.",
  },
} as const;

/**
 * Official logo (media team, December 2026), processed by
 * scripts/process-logo.mjs from public/media/founders/logo.jpg.
 */
export const brand = {
  emblem: "/brand/logo-emblem.png",
  /** 128px palette PNG (~10 KB) for places that bypass next/image. */
  emblemSmall: "/brand/logo-emblem-128.png",
  lockup: "/brand/logo-full.png",
  lockupWidth: 1131,
  lockupHeight: 224,
  tagline: "Harvest Outreach Ministries International",
} as const;

/** Guide §9.1 — headquarters contact (confirmed December 2026). */
export const contact = {
  country: "United States of America",
  address: "Maryland, USA",
  email: "wesleynjohmunyah@gmail.com",
  phone: "+1 (443) 243-1364 / 652 128 404 / 676 569 354 / 698 141 790",
  /** WhatsApp number in international format without "+", e.g. 2376XXXXXXXX. */
  whatsapp: "" as string,
} as const;

/**
 * Social accounts. Instagram and Facebook are the accounts the church gave us;
 * the guide asks for their official URLs to be (re)confirmed. Do not add
 * other platforms until they are supplied.
 */
export const socialLinks = [
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@harvestoutreachministriesintl",
    href: "https://www.instagram.com/harvestoutreachministriesintl/",
  },
  {
    platform: "facebook",
    label: "Facebook",
    handle: "Apostle Wesley / Harvest Outreach Ministries Int'l",
    href: "https://www.facebook.com/share/19tLzaRjkx/",
  },
] as const;

export type SocialPlatform = (typeof socialLinks)[number]["platform"] | "youtube";

/**
 * Official YouTube channel (guide §8). Leave `url` empty until supplied: every
 * "Watch on YouTube" button hides itself rather than linking nowhere.
 */
export const youtube = {
  url: "https://youtube.com/@harvestoutreachministriesintl?si=qvSnjbpxHdy84lcF" as string,
  label: "Watch on YouTube",
} as const;

/** Guide §2.3 — founders and leadership. */
export const leadership = {
  founder: {
    title: "Apostle",
    name: "Westley Munyah",
    role: "Founder",
    bio: "Apostle Westley Munyah is the Founder of Harvest Tribe Global. The ministry's vision and work are grounded in a commitment to the Gospel of Jesus Christ, the teaching of God's Word and the raising and equipping of believers for Kingdom service.",
    bioPending: "[Leadership-approved biography and ministry background to be added.]",
    imageUrl: "/media/founders/apostle-preaching.jpg" as string | null,
    imageAlt: "Apostle Westley Munyah preaching in ministerial robes",
    imagePosition: "64% 30%",
  },
  ethel: {
    title: "Pastor",
    name: "Ethel Wesley",
    role: "Ministry leadership and support",
    bio: "Pastor Ethel Wesley, wife of Apostle Westley Munyah, supports the vision and work of the ministry. She is part of the leadership and service that continues to strengthen the ministry and its assignment.",
    bioPending: "[Leadership-approved biography to be added.]",
    imageUrl: "/media/founders/rev-ethel.jpg" as string | null,
    imageAlt: "Pastor Ethel Wesley",
    imagePosition: "50% 25%",
  },
  leadPastor: {
    title: "Pastor Dr.",
    name: "Carine",
    role: "Lead Pastor",
    bio: "Pastor Dr. Carine serves as Lead Pastor, providing spiritual leadership and working with the wider pastoral team to nurture believers, strengthen the church family and support the ministry's vision across its branches.",
    bioPending: "[Approved biography and ministry responsibilities to be added.]",
    imageUrl: "/media/founders/pastor-carine.jpg" as string | null,
    imageAlt: "Pastor Dr. Carine",
    imagePosition: "50% 25%",
  },
  team: {
    heading: "Our pastors, ministers and elders",
    body: "Harvest Tribe Global is supported by pastors, ministers and elders who faithfully serve in different areas of the ministry. Together, they contribute through teaching, pastoral care, prayer, leadership, discipleship, administration and service. We honour their commitment and recognise that the work of ministry is a shared assignment.",
  },
  /**
   * Pastors and resident pastors photographed by the media team in December
   * 2026. Names follow the supplied filenames; roles marked for the branches
   * are the ones stated in the file names.
   */
  pastors: {
    heading: "Our pastors and resident pastors",
    body: "Meet some of the pastors who serve our branches and minister to our church family.",
    people: [
      {
        name: "Pastor Bishi Cyril",
        role: "Pastor",
        imageUrl: "/media/founders/Pastor Bishi Cyril.jpg",
        imageAlt: "Pastor Bishi Cyril",
        imagePosition: "50% 22%",
      },
      {
        name: "Pastor Rose",
        role: "Resident Pastor, Damas",
        imageUrl: "/media/founders/Pastor Rose Resident Pastor Damas.jpg",
        imageAlt: "Pastor Rose, Resident Pastor of the Damas branch",
        imagePosition: "50% 35%",
      },
      {
        name: "Pastor Shalom",
        role: "Pastor",
        imageUrl: "/media/founders/Pastor Shalom.jpg",
        imageAlt: "Pastor Shalom",
        imagePosition: "50% 22%",
      },
      {
        name: "Pastor Mama Eyongo",
        role: "Pastor",
        imageUrl: "/media/founders/Pst Mama Eyongo.jpg",
        imageAlt: "Pastor Mama Eyongo",
        imagePosition: "50% 22%",
      },
      {
        name: "Pastor Mama Eyoum",
        role: "Pastor",
        imageUrl: "/media/founders/Pst Mama Eyoum.jpg",
        imageAlt: "Pastor Mama Eyoum",
        imagePosition: "50% 22%",
      },
      {
        name: "Pastor Mama Jeanne",
        role: "Pastor",
        imageUrl: "/media/founders/Pst Mama Jeanne.jpg",
        imageAlt: "Pastor Mama Jeanne",
        imagePosition: "50% 25%",
      },
      {
        name: "Resident Pastor, Acacia",
        role: "Resident Pastor, Acacia",
        imageUrl: "/media/founders/resident Pastor Acacia.jpg",
        imageAlt: "Resident Pastor of the Acacia branch",
        imagePosition: "50% 22%",
      },
    ],
  },
  /** Studio portrait of Apostle Westley Munyah and Pastor Ethel Wesley. */
  portrait: {
    url: "/media/founders/founders-portrait.jpg",
    alt: "Apostle Westley Munyah and Pastor Ethel Wesley",
    width: 1080,
    height: 730,
  },
  /** Joint full-length photograph. */
  together: {
    url: "/media/founders/founders-together.jpg",
    alt: "Apostle Westley Munyah and Pastor Ethel Wesley standing together",
  },
} as const;

export type Leader = (typeof leadership)["founder" | "ethel" | "leadPastor"];

export function leaderName(l: { title: string; name: string }) {
  return `${l.title} ${l.name}`;
}

/** Guide §1 — Home page copy (the hero itself is the DB-managed carousel). */
export const home = {
  intro: [
    "Welcome to Harvest Tribe Global, a Christ-centred ministry committed to raising believers, transforming lives through the Word of God and equipping people to fulfil their God-given purpose.",
    "We are a growing family of faith with our headquarters in the United States of America and established branches in Yaoundé, Cameroon. Our heart is to see people encounter God, grow in spiritual maturity, discover their purpose and make a lasting impact in their communities and beyond.",
    "Wherever you are on your journey of faith, we invite you to worship, grow and serve with us.",
  ],
  /** §1.2 */
  letter: {
    label: "A message from our Founders",
    salutation: "Dear Friend,",
    paragraphs: [
      "Welcome to Harvest Tribe Global. We are grateful that you have taken a moment to connect with us.",
      "Our desire is to see lives transformed by the power of God's Word, believers established in their faith and individuals equipped to fulfil the purpose for which God has called them. We believe that the Church is more than a place where people gather; it is a family where people are nurtured, strengthened, equipped and released to serve God and others.",
      "Whether you are visiting us for the first time, searching for a church family or looking for opportunities to grow in your walk with God, we want you to know that you are welcome.",
      "We invite you to be part of what God is doing through Harvest Tribe Global. May your time with us strengthen your faith and encourage you to walk confidently in God's purpose.",
    ],
    closing: "With love and prayers,",
    signatures: [
      { name: "Apostle Westley Munyah", role: "Founder" },
      { name: "Pastor Ethel Wesley", role: "Supporting the vision and work of the ministry" },
    ],
  },
  /** §1.3 */
  mandate: {
    heading: "Our mandate",
    statement:
      "We are committed to raising a generation of believers who know God, are grounded in His Word, walk in the power of the Holy Spirit and are prepared to serve their communities and advance the Kingdom of God.",
    points: [
      "Preaching and teaching the Gospel of Jesus Christ.",
      "Building believers through biblical teaching, prayer, worship and discipleship.",
      "Equipping people to discover and use their God-given gifts.",
      "Developing servant-hearted leaders and ministers.",
      "Demonstrating the love of Christ through compassion, charity and practical service.",
      "Sharing testimonies that encourage faith and point people to God's goodness.",
    ],
  },
  /** §1.4 */
  discover: {
    heading: "Discover our ministry",
    body: "A ministry built on faith, prayer, the Word of God and a commitment to people. Discover our story, leadership and the vision that continues to guide our work.",
    cta: "Learn more about us",
  },
  /** §1.5 */
  branches: {
    heading: "One ministry. One vision. A growing family.",
    body: "From our headquarters in the United States of America to our established branches in Yaoundé, Cameroon, we are committed to creating places where people can worship, grow and serve.",
    cta: "Explore our branches",
  },
  /** §1.6 */
  events: {
    heading: "Gather with us",
    body: "There is always an opportunity to grow, connect and encounter God. Explore our upcoming services, conferences, prayer gatherings and special programmes.",
    cta: "View all events",
  },
  /** §1.7 */
  charity: {
    heading: "Faith expressed through love",
    body: "The love of Christ calls us not only to speak about compassion, but to demonstrate it. Through charity and acts of service, Harvest Tribe Global seeks to extend care, encouragement and practical support to people and communities.",
    note: "Visit our Charity page to learn about our initiatives and see updates from our activities.",
    cta: "See our charity work",
  },
  /** §1.8 */
  testimony: {
    heading: "Your story can inspire someone",
    body: "Every testimony is an opportunity to remember God's faithfulness and encourage another person to trust Him. Discover stories shared by members and friends of the ministry.",
    cta: "Read the testimonies",
  },
  /** §1.9 */
  media: {
    heading: "Watch, listen and grow",
    body: "Stay connected to the teaching, worship, services and special programmes of Harvest Tribe Global through our official YouTube channel.",
  },
  /** §1.10 */
  invitation: {
    heading: "There is a place for you at Harvest Tribe Global.",
    body: "Join us for worship, fellowship, prayer and the study of God's Word. We look forward to welcoming you.",
  },
} as const;

/** Guide §2 — About page. */
export const about = {
  heading: "Our story. Our faith. Our mandate.",
  intro: [
    "Harvest Tribe Global is a Christ-centred ministry committed to preaching the Gospel, transforming lives through God's Word, raising spiritually grounded believers and equipping people for Kingdom service.",
    "With its headquarters in the United States of America and established branches in Yaoundé, Cameroon, the ministry continues to serve people through worship, teaching, prayer, discipleship, outreach and acts of compassion.",
  ],
  historyHeading: "A journey of faith, obedience and growth",
  /** §2.2 — a genuine sequence, so it is presented as a dated timeline. */
  history: [
    {
      marker: "14 February 2007",
      title: "The beginning",
      body: "The journey began on 14 February 2007 with just me, Mommy and Brother Ernest, who is a pastor with the Redeemed Christian Church of God (RCCG). What began as a small gathering marked the start of a journey that would continue to grow through faith, prayer, commitment and God's grace.",
      /** Guide: editorial confirmation required before publication. */
      pending:
        "[Wording awaiting leadership confirmation: who “me” refers to, and whether to style him Brother or Pastor Ernest.]",
    },
    {
      marker: "Acacia",
      title: "The move to Acacia — House of Glory",
      body: "As the ministry continued to grow, the gathering later moved to Acacia, where the branch known as House of Glory was established. This became an important chapter in the ministry's journey, providing a place for worship, fellowship, teaching and spiritual growth.",
    },
    {
      marker: "2020",
      title: "Hand of God — Land of Grace and Mercy, Damas",
      body: "In 2020, a new branch was opened in Damas, Yaoundé, known as Hand of God – Land of Grace and Mercy. This expansion marked another significant step in the ministry's growth and its commitment to reaching and serving more people.",
    },
    {
      marker: "2026",
      title: "House of Transformation, Mendong",
      body: "In 2026, the ministry expanded further with the opening of House of Transformation in Mendong, Yaoundé. This became the third established branch in the city.",
    },
    {
      marker: "Today",
      title: "A global ministry",
      body: "Today, the ministry is known as Harvest Tribe Global, with its headquarters in the United States of America and three established branches in Yaoundé, Cameroon. From a small beginning in 2007 to a growing ministry with an international presence, the journey remains a testimony of faith, perseverance and God's faithfulness.",
    },
  ],
  mission:
    "Our mission is to preach the Gospel of Jesus Christ, transform lives through the Word of God, raise spiritually mature believers, equip Kingdom leaders and demonstrate the love of Christ through service, compassion and outreach.",
  vision:
    "Our vision is to raise a generation of believers who are deeply rooted in Christ, empowered by the Holy Spirit, established in their God-given purpose and equipped to influence their communities and the nations for the Kingdom of God.",
  coreValues: [
    { name: "Christ-centred living", body: "Jesus Christ is the foundation of our faith, message and service." },
    { name: "The authority of God's Word", body: "We uphold the Bible as our guide for faith, character and Christian living." },
    { name: "Prayer and intimacy with God", body: "We value a life of prayer, worship and fellowship with the Holy Spirit." },
    { name: "Discipleship and growth", body: "We help believers mature in faith, knowledge and character." },
    { name: "Love and compassion", body: "We seek to treat people with dignity, kindness and genuine Christian love." },
    { name: "Kingdom service", body: "We encourage believers to use their gifts and abilities to serve God and others." },
    { name: "Integrity and excellence", body: "We seek to carry out ministry with faithfulness, humility and accountability." },
  ],
  globalIdentity: {
    heading: "Our global identity",
    body: "Harvest Tribe Global is one ministry with a global vision. With its headquarters in the United States of America and established branches in Yaoundé, Cameroon, the ministry remains committed to reaching people across communities and nations with the Gospel of Jesus Christ.",
  },
  /** The Hand of God branch building in Damas (media team photo). */
  branchPhoto: {
    url: "/media/church/hand-of-god-damas.jpg",
    alt: "The Hand of God – Land of Grace and Mercy branch building in Damas, Yaoundé",
    caption: "Hand of God – Land of Grace and Mercy, Damas",
  },
} as const;

/** Guide §3 — Ministries page. */
export const ministriesPage = {
  heading: "Find your place. Develop your gifts. Serve with purpose.",
  intro:
    "At Harvest Tribe Global, we believe every believer has a place in the body of Christ and a role to play in advancing God's Kingdom. Our ministry areas create opportunities for worship, spiritual growth, service, fellowship and outreach.",
  /** Guide: proposed categories — leadership to confirm names and which are active. */
  pending: "[Department names and which areas are active are awaiting leadership confirmation.]",
  areas: [
    {
      name: "Prayer and Intercession",
      body: "Prayer is central to our relationship with God. This ministry encourages personal and corporate prayer, intercession and fasting, standing in prayer for the church, families, communities and nations.",
    },
    {
      name: "Worship and Praise",
      body: "This ministry helps lead the congregation in praise and worship, creating an atmosphere where people can express their love, gratitude and reverence to God.",
    },
    {
      name: "Evangelism and Outreach",
      body: "We are called to share the Gospel beyond the church gathering. Through outreach and evangelism, we seek to reach people with the message and love of Jesus Christ.",
    },
    {
      name: "Teaching and Discipleship",
      body: "This ministry supports believers as they learn, understand and apply God's Word, building strong foundations for Christian living and spiritual maturity.",
    },
    {
      name: "Media and Communications",
      body: "The Media and Communications team shares the ministry's message through photography, videography, graphics, livestream support, website updates and digital platforms.",
    },
    {
      name: "Hospitality and Ushering",
      body: "This service team helps create a welcoming and orderly environment for members and visitors, offering assistance and practical care during gatherings.",
    },
    {
      name: "Children, Youth and Family Ministry",
      body: "Where formally established, these teams support age-appropriate spiritual growth, family strengthening and meaningful participation in church life.",
    },
    {
      name: "Charity and Community Outreach",
      body: "This area expresses Christian compassion through approved charitable activities and practical service to individuals and communities.",
    },
    {
      name: "Leadership and Ministerial Development",
      body: "We encourage servant leadership, spiritual maturity and preparation for effective service within the church and wider community.",
    },
  ],
  schoolOfMinistry: {
    heading: "School of Ministry sessions",
    body: "Harvest Tribe Global periodically organises School of Ministry sessions to strengthen biblical understanding, deepen spiritual growth and equip believers for effective Kingdom service. These sessions are scheduled on announced dates. Details, including topics, dates, venues and registration information, will be shared through our Events page and official communication channels.",
    cta: "View announcements and events",
    image: {
      url: "/media/founders/school of ministry.jpg",
      alt: "A School of Ministry session in progress",
      position: "50% 40%",
    },
  },
  serve: {
    heading: "Serve with us",
    body: "Do you desire to serve, contribute your skills or become more involved in the life of the ministry? We welcome you to connect with the appropriate ministry team.",
  },
} as const;

/** Guide §4 — Our Branches page (branch records themselves are in the DB). */
export const branchesPage = {
  heading: "One ministry. One vision. Places to grow.",
  intro:
    "Harvest Tribe Global is headquartered in the United States of America and has three established branches in Yaoundé, Cameroon. Each branch is a place for worship, biblical teaching, prayer, fellowship and spiritual growth. We invite you to join the branch that is most convenient for you.",
  visit: {
    heading: "Visit us",
    body: "We would be delighted to welcome you. For updated service information, special programmes or directions, please contact the ministry or check the Events page before your visit.",
  },
} as const;

/** Guide §5 — Events page. */
export const eventsPage = {
  heading: "Gather. Encounter. Grow.",
  intro: [
    "Throughout the year, Harvest Tribe Global hosts worship services, conferences, prayer gatherings, teaching programmes and special events designed to strengthen faith, build fellowship and equip believers for Kingdom service.",
    "Explore upcoming events, make note of the dates and join us. Event details will be updated as information is confirmed.",
  ],
  other: {
    heading: "Other events and programmes",
    body: "In addition to major conferences, the ministry may announce special worship services, prayer meetings, fasting programmes, outreach activities, leadership gatherings and School of Ministry sessions. Please check this page and our official social media channels for confirmed dates and details.",
  },
  past: {
    heading: "Celebrating what God has done",
    body: "Explore highlights from previous gatherings, conferences and special services through approved photographs, videos and event recaps.",
    cta: "Watch event highlights on YouTube",
  },
} as const;

/** Guide §6 — Charity page. */
export const charityPage = {
  label: "Charity and community outreach",
  heading: "Love in action. Compassion that makes a difference.",
  intro: [
    "At Harvest Tribe Global, we believe that the love of Christ should be seen not only in what we say, but also in how we care for and serve others. Charity is an important part of the ministry's expression of Christian love and compassion.",
    "Through charitable activities and community outreach, we seek to encourage, support and serve people in practical ways. Our desire is to reflect the heart of Christ by treating every person with dignity, kindness and respect.",
  ],
  heart: {
    heading: "Our heart for charity",
    body: [
      "We recognise that people and communities face different needs. Our approach to charity is guided by compassion, responsible service and a desire to make a meaningful contribution where support is needed.",
      "Our charity work may include practical assistance, community support, care initiatives and other approved activities carried out in line with the ministry's capacity and priorities.",
    ],
  },
  work: {
    heading: "See our work",
    body: "We invite you to explore the stories, photographs and videos that document our charity activities. These updates are shared to provide a transparent account of the work being done and to encourage a culture of compassion and service.",
    /** Shown alongside the photographs until written activity reports are supplied. */
    empty: "More stories from our charity and community outreach activities will be published here as they are documented.",
    gallery: [
      {
        src: "/media/founders/charity 1.jpg",
        alt: "Members of the ministry gathered for a charity and community outreach activity",
        caption: "Reaching out with practical love and compassion.",
      },
      {
        src: "/media/founders/charity 2.jpg",
        alt: "A community gathering during a Harvest Tribe Global charity activity",
        caption: "Serving people and communities with the love of Christ.",
      },
    ],
  },
  enquire: {
    heading: "Partner or enquire",
    body: "Would you like to learn more about our charity initiatives, discuss a partnership or enquire about ways to support the work? We welcome you to contact the ministry.",
    cta: "Enquire about charity and outreach",
  },
} as const;

/** Guide §7 — Testimonies page. */
export const testimoniesPage = {
  heading: "Sharing God's goodness. Strengthening faith. Inspiring hope.",
  intro: [
    "We believe that every testimony is a reminder of God's faithfulness and an encouragement to someone else. The stories shared here reflect personal experiences of faith, prayer, answered prayer, transformation and God's work in people's lives.",
    "As you read these testimonies, may your faith be strengthened and your heart encouraged to continue trusting God.",
  ],
  community: {
    heading: "Testimonies from our community",
    body: "This section features testimonies voluntarily shared by members and friends of Harvest Tribe Global and approved for publication. Each story belongs to the person sharing it and should be presented respectfully, accurately and without exaggeration.",
    /** Never replace with sample stories: the guide forbids presenting fictional testimonies. */
    empty: "Approved testimonies will appear here once they have been reviewed and permission to publish has been given.",
  },
  share: {
    heading: "Has God done something you would like to share?",
    body: "Your story may be the encouragement someone else needs. If you would like to share a testimony, you can submit it to the ministry for review. Our team will contact you if clarification or permission is needed before publication.",
  },
  privacy: {
    heading: "Privacy and review",
    body: "Submitting a testimony does not mean it will automatically be published. Every submission is reviewed by an authorised ministry representative. Your contact details will not be displayed publicly. You may request that your testimony be published anonymously. Please do not include another person's private information without their permission.",
  },
} as const;

/** Guide §8 — Media / YouTube page. */
export const mediaPage = {
  heading: "Watch. Listen. Connect.",
  intro:
    "Stay connected with Harvest Tribe Global through our official YouTube channel. Watch selected messages, services, worship moments, conferences, testimonies and ministry updates, wherever you are.",
  channel: {
    heading: "Watch us on YouTube",
    body: "Visit our official YouTube channel for ministry videos, recorded services, teaching, special programmes and other approved content.",
    cta: "Visit our YouTube channel",
    pending: "[Official YouTube channel URL to be supplied]",
  },
  featured: {
    heading: "Featured videos",
    empty: "Selected messages and playlists from the official channel will be featured here.",
  },
  categories: [
    "Sermons and biblical teaching",
    "Worship and praise",
    "Conferences and special programmes",
    "Testimonies and stories",
    "Charity and community outreach highlights",
    "Announcements and ministry updates",
  ],
} as const;

/** Guide §9 — Contact page. */
export const contactPage = {
  heading: "We would love to hear from you.",
  intro: [
    "Whether you are visiting for the first time, looking for a place to worship, seeking information about an event, enquiring about our charity work or wishing to share a testimony, we would be glad to hear from you.",
    "At Harvest Tribe Global, you are welcome. Reach out to us and our team will direct your enquiry to the appropriate ministry representative.",
  ],
  /** Contact form reasons (guide §9.3) — used by the Phase 3 form. */
  reasons: ["General Enquiry", "Prayer Request", "Branch Information", "Events", "Charity", "Testimony", "Other"],
  confirmation:
    "Thank you for contacting Harvest Tribe Global. Your message has been received. Our team will review your enquiry and respond using the contact details you provided.",
  prayer: {
    heading: "Need prayer?",
    body: "If you would like the ministry to pray with you, you may share a prayer request through the contact form. Please share only information you are comfortable providing. Prayer requests are handled confidentially and are never displayed publicly without your explicit permission.",
  },
  social: "Stay connected with Harvest Tribe Global through our official social media platforms.",
} as const;

/** Guide §10 — global footer. */
export const footer = {
  tagline: "Raising people, transforming lives and advancing God's Kingdom.",
  body: "A Christ-centred ministry headquartered in the United States of America, with established branches in Yaoundé, Cameroon. We are committed to the Gospel of Jesus Christ, spiritual growth, Kingdom service and demonstrating God's love through compassion.",
  branches: [
    { label: "House of Glory – Acacia", href: "/branches#house-of-glory" },
    { label: "Hand of God – Land of Grace and Mercy, Damas", href: "/branches#land-of-grace-and-mercy" },
    { label: "House of Transformation – Mendong", href: "/branches#house-of-transformation" },
  ],
} as const;

/** Guide §10 — the ministry's scripture (now confirmed, shown in the footer and on the homepage). */
export const featuredScripture = {
  text: "Then saith he unto his disciples, The harvest truly is plenteous, but the labourers are few; Pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.",
  reference: "Matthew 9:37–38",
  version: "KJV",
} as const;

/** True when a content value is still a development placeholder. */
export function isPending(value: string | null | undefined): boolean {
  return !value || value.trim().startsWith("[");
}
