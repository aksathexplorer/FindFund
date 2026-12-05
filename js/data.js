/*
 * FindFund — mock data
 * --------------------------------------------------------------
 * Everything in this file is FICTIONAL sample data. Organizations,
 * universities, companies and figures are invented for the prototype.
 *
 * Ordering note: the order of FF_EVENTS is a manually curated order.
 * No scores, popularity metrics or recommendation logic are computed
 * anywhere in this project. Homepage sections are defined statically
 * in FF_SECTIONS below, so a future recommendation service only needs
 * to supply a list of event ids per section.
 */

const FF_CATEGORIES = [
  "Technology & Innovation",
  "Business & Entrepreneurship",
  "Social Impact",
  "Education",
  "Arts & Culture",
  "Science & Research",
  "Sports",
  "Environmental Sustainability",
];

/* Sponsorship status keys → display labels */
const FF_STATUS = {
  seeking: "Looking for Sponsors",
  partial: "Partially Sponsored",
  secured: "Fully Sponsored",
};

/* Helper for the common Bronze / Silver / Gold structure.
   Pass null for a price to show "Negotiable". */
function ffPackages(bronze, silver, gold, extras = {}) {
  return [
    {
      tier: "Bronze",
      price: bronze,
      benefits: [
        "Logo placement on posters and digital promotional materials",
        "Social media acknowledgment across organizer channels",
        ...(extras.bronze || []),
      ],
    },
    {
      tier: "Silver",
      price: silver,
      benefits: [
        "Everything included in Bronze",
        "Exhibition booth during the event",
        "Distribution of promotional materials to attendees",
        ...(extras.silver || []),
      ],
    },
    {
      tier: "Gold",
      price: gold,
      benefits: [
        "Everything included in Silver",
        "Speaking opportunity (5–10 minutes) on the main stage",
        "Premium brand placement on stage, lanyards and website",
        ...(extras.gold || []),
      ],
    },
  ];
}

const IMG = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;

const FF_EVENTS = [
  {
    id: "ai-innovation-summit-2027",
    title: "AI Innovation Summit 2027",
    organization: "Lakeshore University Technology Society",
    category: "Technology & Innovation",
    featured: true,
    shortDescription:
      "An annual university conference bringing together students, researchers, and technology professionals to explore emerging AI technologies.",
    fullDescription:
      "The AI Innovation Summit is a one-day conference featuring keynote talks, applied research showcases and hands-on workshops on machine learning, generative AI and responsible AI deployment. Now in its fourth edition, the summit has grown from a departmental seminar into one of the largest student-run technology events on campus.",
    objectives: [
      "Connect students with practitioners building AI products today",
      "Showcase undergraduate and graduate applied AI research",
      "Promote responsible and ethical use of AI in industry",
    ],
    whyOrganized:
      "Students consistently report a gap between classroom theory and how AI is actually built and deployed. The summit closes that gap by putting working engineers, founders and researchers in the same room as the next generation of talent.",
    valueHighlights: [
      "Highly technical audience: 70% computer science, data science and engineering students",
      "Strong graduate recruiting pipeline for internships and new-grad roles",
      "Workshop slots available for sponsors to demo developer tools and APIs",
    ],
    image: IMG("1540575467063-178a50c2df87"),
    date: "2027-03-15",
    dateAdded: "2026-10-02",
    location: "Innovation Hall, Lakeshore University — Toronto, ON",
    expectedAttendance: 500,
    projectedOnlineReach: 12000,
    targetAudience: ["Undergraduate students", "Graduate students", "Early-career professionals"],
    disciplines: ["Computer Science", "Data Science", "Engineering", "Cognitive Science"],
    participatingUniversities: ["Lakeshore University", "Northgate Institute of Technology", "Riverside University"],
    historicalAttendance: [
      { year: 2024, attendance: 220 },
      { year: 2025, attendance: 340 },
      { year: 2026, attendance: 410 },
    ],
    previousEdition: {
      organizations: 14,
      onlineReach: 8600,
      achievements: [
        "Sold out registration two weeks before the 2026 edition",
        "Featured 22 student research posters",
        "Livestream viewed by 1,900 unique viewers",
      ],
    },
    previousSponsors: ["Northwind Labs", "Brightpath Analytics", "Cobalt Cloud"],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(1500, 3500, 7500, {
      gold: ["Branded workshop session for up to 60 attendees"],
    }),
    contactInformation: {
      name: "Priya Raman",
      role: "VP Partnerships",
      email: "partnerships@lakeshoretech.example",
      phone: "+1 (416) 555-0142",
    },
    organizer: {
      description:
        "The Lakeshore University Technology Society is a student-run organization of 400+ members that runs workshops, hackathons and industry nights for students interested in software and emerging technology.",
      eventsOrganized: ["AI Innovation Summit (2024–2026)", "Lakeshore Dev Nights", "Intro to ML Bootcamp"],
      socials: ["Instagram", "LinkedIn", "Discord"],
    },
    keywords: ["artificial intelligence", "machine learning", "AI", "conference", "research", "generative AI"],
  },
  {
    id: "buildweek-hackathon-2027",
    title: "BuildWeek 36-Hour Hackathon",
    organization: "Northgate Institute Developer Club",
    category: "Technology & Innovation",
    featured: true,
    shortDescription:
      "A 36-hour build sprint where student teams prototype software and hardware projects, mentored by engineers from local startups.",
    fullDescription:
      "BuildWeek is a weekend-long hackathon where teams of up to four students design, build and demo a working prototype. Tracks include developer tools, health tech, fintech and hardware. Sponsors can host API challenges, mentor teams and judge final demos.",
    objectives: [
      "Give students a practical, high-intensity product-building experience",
      "Encourage interdisciplinary teams across engineering, design and business",
      "Connect builders with startups that are actively hiring",
    ],
    whyOrganized:
      "Hackathons are one of the most effective ways for students to build portfolios and meet employers. BuildWeek focuses on beginner-friendly mentoring so first-time hackers can participate alongside experienced builders.",
    valueHighlights: [
      "Direct product feedback from hundreds of developers using your API or platform",
      "Sponsored challenge tracks with branded prizes",
      "Access to project submissions and opt-in résumé book",
    ],
    image: IMG("1504384308090-c894fdcc538d"),
    date: "2027-02-20",
    dateAdded: "2026-09-18",
    location: "Engineering Atrium, Northgate Institute of Technology — Waterloo, ON",
    expectedAttendance: 350,
    projectedOnlineReach: 9000,
    targetAudience: ["Undergraduate students", "Graduate students"],
    disciplines: ["Software Engineering", "Computer Engineering", "Design", "Mathematics"],
    participatingUniversities: ["Northgate Institute of Technology", "Lakeshore University", "Westbrook College", "Riverside University"],
    historicalAttendance: [
      { year: 2025, attendance: 180 },
      { year: 2026, attendance: 260 },
    ],
    previousEdition: {
      organizations: 9,
      onlineReach: 5400,
      achievements: [
        "71 projects submitted in 2026",
        "Three teams continued their projects as early-stage startups",
      ],
    },
    previousSponsors: ["Cobalt Cloud", "Quillstack", "Harbor Devices"],
    sponsorshipStatus: "partial",
    sponsorshipPackages: ffPackages(1000, 2500, 6000, {
      silver: ["Sponsor-branded challenge track"],
      gold: ["Title sponsorship of the final demo ceremony"],
    }),
    contactInformation: {
      name: "Marcus Oyelaran",
      role: "Sponsorship Lead",
      email: "sponsor@buildweek.example",
      phone: "Not provided",
    },
    organizer: {
      description:
        "The Northgate Institute Developer Club helps students learn to ship software through project nights, open-source sprints and an annual hackathon.",
      eventsOrganized: ["BuildWeek (2025–2026)", "Open Source Fridays", "Git & Cloud Workshops"],
      socials: ["Instagram", "LinkedIn", "GitHub"],
    },
    keywords: ["hackathon", "coding", "software", "hardware", "developers", "API"],
  },
  {
    id: "mindmatters-wellness-fair-2027",
    title: "MindMatters Student Wellness Fair",
    organization: "Riverside Student Wellness Council",
    category: "Social Impact",
    featured: false,
    shortDescription:
      "A campus-wide fair connecting students with mental health resources, wellness services and community support organizations.",
    fullDescription:
      "MindMatters is a free, drop-in wellness fair held in the main student centre during the stressful mid-winter term. Exhibitors include counselling services, peer-support groups, fitness programs and health and wellness companies offering student-focused products.",
    objectives: [
      "Reduce stigma around seeking mental health support",
      "Make campus and community wellness resources easy to discover",
      "Encourage healthy routines during exam-heavy periods",
    ],
    whyOrganized:
      "Student surveys at Riverside show that many students do not know which wellness services are available to them. The fair brings those services into one high-traffic space.",
    valueHighlights: [
      "One of the highest-traffic events on campus each year",
      "Positive brand association with student wellbeing",
      "Booth space in the main student centre with steady foot traffic",
    ],
    image: IMG("1523240795612-9a054b0db644"),
    date: "2027-02-11",
    dateAdded: "2026-08-30",
    location: "Student Centre Great Hall, Riverside University — Ottawa, ON",
    expectedAttendance: 800,
    projectedOnlineReach: 6000,
    targetAudience: ["Undergraduate students", "Graduate students", "University staff"],
    disciplines: ["All disciplines"],
    participatingUniversities: ["Riverside University"],
    historicalAttendance: [
      { year: 2024, attendance: 520 },
      { year: 2025, attendance: 640 },
      { year: 2026, attendance: 710 },
    ],
    previousEdition: {
      organizations: 26,
      onlineReach: 4800,
      achievements: [
        "26 exhibitors in 2026, including 8 community organizations",
        "Recognized by the student union as Event of the Year (2025)",
      ],
    },
    previousSponsors: ["Evergreen Health Co.", "Stillwater Meditation App"],
    sponsorshipStatus: "partial",
    sponsorshipPackages: ffPackages(800, 2000, 4500),
    contactInformation: {
      name: "Hannah Lefebvre",
      role: "Events Coordinator",
      email: "mindmatters@riversidewellness.example",
      phone: "+1 (613) 555-0187",
    },
    organizer: {
      description:
        "The Riverside Student Wellness Council is an elected student body that advocates for accessible mental and physical health services on campus.",
      eventsOrganized: ["MindMatters Fair (2024–2026)", "Exam Season De-Stress Week", "Peer Support Training"],
      socials: ["Instagram", "TikTok"],
    },
    keywords: ["mental health", "wellness", "health", "community", "fair"],
  },
  {
    id: "lumen-film-arts-festival-2027",
    title: "Lumen Student Film & Digital Arts Festival",
    organization: "Riverside Media Arts Collective",
    category: "Arts & Culture",
    featured: false,
    shortDescription:
      "A three-day festival screening student short films, animation and interactive digital art, followed by an industry awards night.",
    fullDescription:
      "Lumen showcases the best student-made short films, animation, game art and interactive installations from across the region. The festival includes screenings, a juried exhibition, portfolio reviews with industry professionals and a closing awards ceremony.",
    objectives: [
      "Give emerging filmmakers and digital artists a public platform",
      "Connect creative students with studios, agencies and toolmakers",
      "Celebrate diverse storytelling from student communities",
    ],
    whyOrganized:
      "Creative students have fewer structured industry-networking opportunities than students in business or engineering. Lumen provides a professional-quality venue to exhibit work and meet employers.",
    valueHighlights: [
      "Ideal audience for creative software, hardware and camera brands",
      "Named awards (e.g. \"Best Animation presented by…\")",
      "Pre-roll brand placement before every screening block",
    ],
    image: IMG("1492684223066-81342ee5ff30"),
    date: "2027-05-21",
    dateAdded: "2026-09-05",
    location: "Riverside Arts Centre — Ottawa, ON",
    expectedAttendance: 650,
    projectedOnlineReach: 15000,
    targetAudience: ["Undergraduate students", "Graduate students", "Local creative community"],
    disciplines: ["Film Studies", "Animation", "Visual Arts", "Game Design", "Media Studies"],
    participatingUniversities: ["Riverside University", "Westbrook College", "Lakeshore University"],
    historicalAttendance: [
      { year: 2024, attendance: 400 },
      { year: 2025, attendance: 500 },
      { year: 2026, attendance: 560 },
    ],
    previousEdition: {
      organizations: 11,
      onlineReach: 11200,
      achievements: [
        "142 film and art submissions in 2026",
        "Two award-winning shorts later screened at regional film festivals",
      ],
    },
    previousSponsors: ["Framewise Studios", "Pixelcraft Software"],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(700, 1800, 4000, {
      gold: ["Named festival award presented by your company"],
    }),
    contactInformation: {
      name: "Diego Navarro",
      role: "Festival Director",
      email: "hello@lumenfest.example",
      phone: "Not provided",
    },
    organizer: {
      description:
        "The Riverside Media Arts Collective supports student filmmakers, animators and digital artists with equipment loans, critique nights and an annual festival.",
      eventsOrganized: ["Lumen Festival (2024–2026)", "48-Hour Film Challenge", "Animation Critique Nights"],
      socials: ["Instagram", "YouTube", "Vimeo"],
    },
    keywords: ["film", "animation", "digital art", "festival", "creative", "media"],
  },
  {
    id: "founders-pitch-night-2027",
    title: "Founders Pitch Night: Spring Showcase",
    organization: "Lakeshore Entrepreneurship Society",
    category: "Business & Entrepreneurship",
    featured: true,
    shortDescription:
      "Twelve student-founded startups pitch to a panel of investors and operators, competing for seed grants and mentorship.",
    fullDescription:
      "The Spring Showcase is the flagship event of the Lakeshore Entrepreneurship Society. Selected student startups deliver five-minute pitches to a panel of angel investors, founders and venture partners, followed by a networking reception with the wider startup community.",
    objectives: [
      "Help student founders practise pitching to real investors",
      "Award non-dilutive seed grants to promising early-stage ventures",
      "Build connections between campus founders and the local startup ecosystem",
    ],
    whyOrganized:
      "Many promising student ventures stall due to a lack of early capital and mentorship. Pitch Night creates a structured path from idea to first funding.",
    valueHighlights: [
      "Audience of founders, aspiring founders and early-stage investors",
      "Ideal for banking, legal, cloud and SaaS tools targeting startups",
      "Opportunity to sponsor a named seed grant",
    ],
    image: IMG("1475721027785-f74eccf877e2"),
    date: "2027-03-04",
    dateAdded: "2026-10-12",
    location: "Rotman Commons Auditorium, Lakeshore University — Toronto, ON",
    expectedAttendance: 260,
    projectedOnlineReach: 7000,
    targetAudience: ["Undergraduate students", "Graduate students", "Startup founders", "Investors"],
    disciplines: ["Business", "Engineering", "Computer Science", "Economics"],
    participatingUniversities: ["Lakeshore University", "Northgate Institute of Technology"],
    historicalAttendance: [
      { year: 2025, attendance: 150 },
      { year: 2026, attendance: 210 },
    ],
    previousEdition: {
      organizations: 8,
      onlineReach: 4100,
      achievements: [
        "$25,000 in seed grants awarded in 2026",
        "Two pitching teams later accepted into accelerator programs",
      ],
    },
    previousSponsors: ["Maple Ventures", "Ledgerly", "Northwind Labs"],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(1200, 3000, null, {
      gold: ["Named seed grant awarded by your company on stage"],
    }),
    contactInformation: {
      name: "Aisha Mensah",
      role: "Co-President",
      email: "team@lakeshorefounders.example",
      phone: "+1 (416) 555-0119",
    },
    organizer: {
      description:
        "The Lakeshore Entrepreneurship Society runs workshops, founder office hours and pitch competitions for students building their own ventures.",
      eventsOrganized: ["Founders Pitch Night (2025–2026)", "Startup Office Hours", "Idea Lab Weekend"],
      socials: ["LinkedIn", "Instagram"],
    },
    keywords: ["startup", "pitch", "investors", "venture capital", "entrepreneurship", "founders"],
  },
  {
    id: "undergraduate-research-expo-2027",
    title: "Undergraduate Research Expo 2027",
    organization: "Northgate Science Undergraduate Society",
    category: "Science & Research",
    featured: false,
    shortDescription:
      "A poster and lightning-talk showcase of undergraduate research across physics, chemistry, biology and environmental science.",
    fullDescription:
      "The Research Expo gives undergraduate researchers a chance to present their work to faculty, peers and industry visitors. The day combines a juried poster session, three-minute lightning talks and a careers panel on research-focused roles in industry.",
    objectives: [
      "Celebrate and recognize undergraduate research",
      "Help students develop scientific communication skills",
      "Introduce students to research careers outside academia",
    ],
    whyOrganized:
      "Undergraduate research often goes unseen outside individual labs. The Expo makes this work visible and connects it to employers and graduate programs.",
    valueHighlights: [
      "Access to students with hands-on lab and data analysis experience",
      "Relevant for lab equipment, scientific software and R&D-focused employers",
      "Sponsor-named poster prizes",
    ],
    image: IMG("1532094349884-543bc11b234d"),
    date: "2027-03-26",
    dateAdded: "2026-09-27",
    location: "Science Complex, Northgate Institute of Technology — Waterloo, ON",
    expectedAttendance: 600,
    projectedOnlineReach: null,
    targetAudience: ["Undergraduate students", "Faculty", "Graduate program recruiters"],
    disciplines: ["Physics", "Chemistry", "Biology", "Environmental Science", "Mathematics"],
    participatingUniversities: ["Northgate Institute of Technology", "Riverside University"],
    historicalAttendance: [
      { year: 2025, attendance: 480 },
      { year: 2026, attendance: 540 },
    ],
    previousEdition: {
      organizations: 6,
      onlineReach: null,
      achievements: ["118 research posters presented in 2026"],
    },
    previousSponsors: ["Helix Instruments"],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(600, 1500, 3500),
    contactInformation: {
      name: "Tomás Herrera",
      role: "Expo Chair",
      email: "expo@northgatescience.example",
      phone: "Not provided",
    },
    organizer: {
      description:
        "The Northgate Science Undergraduate Society represents more than 3,000 science students and organizes academic, career and social programming.",
      eventsOrganized: ["Research Expo (2025–2026)", "Science Careers Night", "Lab Skills Workshops"],
      socials: ["Instagram", "LinkedIn"],
    },
    keywords: ["research", "science", "posters", "physics", "chemistry", "biology"],
  },
  {
    id: "northgate-case-challenge-2027",
    title: "Northgate Business Case Challenge",
    organization: "Northgate Commerce Students' Association",
    category: "Business & Entrepreneurship",
    featured: false,
    shortDescription:
      "An inter-university case competition where teams solve a real business problem in 24 hours and present to a panel of executives.",
    fullDescription:
      "Teams of four receive a live business case on Friday evening and present their recommendations Saturday afternoon. Sponsors can supply the case itself, giving their company fresh strategic thinking while engaging top commerce students.",
    objectives: [
      "Develop strategic thinking and presentation skills",
      "Bring together top business students from multiple universities",
      "Give sponsoring companies fresh perspectives on real challenges",
    ],
    whyOrganized:
      "Case competitions are a key recruiting channel for consulting, finance and strategy roles. The Challenge offers a well-run, inter-university format for students outside major business schools.",
    valueHighlights: [
      "Option to author the competition case using your company's real challenge",
      "Judging seats for your team members",
      "Concentrated access to high-performing business students",
    ],
    image: IMG("1542744173-8e7e53415bb0"),
    date: "2027-01-30",
    dateAdded: "2026-07-21",
    location: "Commerce Building, Northgate Institute of Technology — Waterloo, ON",
    expectedAttendance: 300,
    projectedOnlineReach: 3500,
    targetAudience: ["Undergraduate students"],
    disciplines: ["Commerce", "Finance", "Economics", "Accounting"],
    participatingUniversities: ["Northgate Institute of Technology", "Lakeshore University", "Riverside University", "Westbrook College"],
    historicalAttendance: [
      { year: 2023, attendance: 190 },
      { year: 2024, attendance: 230 },
      { year: 2025, attendance: 260 },
      { year: 2026, attendance: 280 },
    ],
    previousEdition: {
      organizations: 12,
      onlineReach: 3100,
      achievements: ["24 competing teams from 6 universities in 2026"],
    },
    previousSponsors: ["Crestline Consulting", "Ledgerly", "Harborview Bank"],
    sponsorshipStatus: "secured",
    sponsorshipPackages: ffPackages(1000, 2500, 5000, {
      gold: ["Author the official competition case"],
    }),
    contactInformation: {
      name: "Grace Liu",
      role: "VP External",
      email: "external@northgatecommerce.example",
      phone: "+1 (519) 555-0163",
    },
    organizer: {
      description:
        "The Northgate Commerce Students' Association is the official student government for the business program, running academic, professional and social events.",
      eventsOrganized: ["Business Case Challenge (2023–2026)", "Finance Week", "Commerce Gala"],
      socials: ["LinkedIn", "Instagram"],
    },
    keywords: ["case competition", "consulting", "strategy", "business", "finance"],
  },
  {
    id: "greencampus-climate-conference-2027",
    title: "GreenCampus Climate Action Conference",
    organization: "Westbrook Environmental Alliance",
    category: "Environmental Sustainability",
    featured: true,
    shortDescription:
      "A two-day conference on campus sustainability, clean technology and climate careers, featuring student-led project showcases.",
    fullDescription:
      "GreenCampus brings students, researchers, municipal leaders and clean-tech companies together to discuss practical climate solutions. Sessions cover renewable energy, circular economy, sustainable food systems and climate-focused careers, alongside a showcase of student-led sustainability projects.",
    objectives: [
      "Accelerate practical sustainability projects on university campuses",
      "Connect students with clean-tech and climate-focused employers",
      "Share research on climate adaptation and mitigation",
    ],
    whyOrganized:
      "Students are increasingly looking for careers with climate impact but struggle to find entry points. GreenCampus bridges students and organizations working on climate solutions.",
    valueHighlights: [
      "Values-aligned audience for sustainable brands and clean-tech companies",
      "Booth space in the solutions expo hall",
      "Option to sponsor a student sustainability project grant",
    ],
    image: IMG("1466611653911-95081537e5b7"),
    date: "2027-09-18",
    dateAdded: "2026-11-08",
    location: "Westbrook College Conference Centre — Vancouver, BC",
    expectedAttendance: 420,
    projectedOnlineReach: 10000,
    targetAudience: ["Undergraduate students", "Graduate students", "Researchers", "Municipal staff"],
    disciplines: ["Environmental Science", "Engineering", "Urban Planning", "Public Policy"],
    participatingUniversities: ["Westbrook College", "Riverside University", "Lakeshore University"],
    historicalAttendance: [
      { year: 2025, attendance: 300 },
      { year: 2026, attendance: 360 },
    ],
    previousEdition: {
      organizations: 15,
      onlineReach: 7300,
      achievements: [
        "Funded four campus composting and energy-saving pilots",
        "Zero-waste certified event in 2026",
      ],
    },
    previousSponsors: ["Solace Energy", "Terra Loop Packaging"],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(900, 2200, 5000, {
      gold: ["Named student project grant"],
    }),
    contactInformation: {
      name: "Noah Whitehorse",
      role: "Partnerships Director",
      email: "partners@greencampus.example",
      phone: "+1 (604) 555-0128",
    },
    organizer: {
      description:
        "The Westbrook Environmental Alliance is a coalition of student sustainability clubs coordinating campus climate initiatives and advocacy.",
      eventsOrganized: ["GreenCampus Conference (2025–2026)", "Campus Clean-Up Days", "Sustainable Food Week"],
      socials: ["Instagram", "LinkedIn"],
    },
    keywords: ["climate", "sustainability", "clean tech", "renewable energy", "environment"],
  },
  {
    id: "campus-classic-5k-2027",
    title: "Campus Classic 5K & Wellness Run",
    organization: "Lakeshore Athletics Council",
    category: "Sports",
    featured: false,
    shortDescription:
      "An annual charity 5K run and wellness festival open to students, alumni and the local community.",
    fullDescription:
      "The Campus Classic is a timed 5K run through campus and the waterfront, followed by a wellness festival with fitness demos, food vendors and live music. Proceeds support student athletic scholarships.",
    objectives: [
      "Promote active, healthy lifestyles among students",
      "Raise funds for student athletic scholarships",
      "Bring students, alumni and local residents together",
    ],
    whyOrganized:
      "The Campus Classic is a long-standing tradition that unites the campus community around fitness while funding scholarships for student athletes.",
    valueHighlights: [
      "Largest audience of any event on this list",
      "Brand visibility on race bibs, finish-line banners and participant kits",
      "Sampling opportunities for food, beverage and fitness brands",
    ],
    image: IMG("1461896836934-ffe607ba8211"),
    date: "2027-10-02",
    dateAdded: "2026-11-20",
    location: "Lakeshore University Main Campus & Waterfront Trail — Toronto, ON",
    expectedAttendance: 1200,
    projectedOnlineReach: 8000,
    targetAudience: ["Undergraduate students", "Alumni", "Local community"],
    disciplines: ["All disciplines"],
    participatingUniversities: ["Lakeshore University"],
    historicalAttendance: [
      { year: 2025, attendance: 850 },
      { year: 2026, attendance: 1000 },
    ],
    previousEdition: {
      organizations: 10,
      onlineReach: 5200,
      achievements: ["$18,000 raised for athletic scholarships in 2026"],
    },
    previousSponsors: ["Stride Athletic", "Evergreen Health Co."],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(1000, 2500, 6000, {
      silver: ["Product sampling at the finish-line festival"],
      gold: ["Logo on official race bibs and finisher medals"],
    }),
    contactInformation: {
      name: "Jordan Blake",
      role: "Race Director",
      email: "run@lakeshoreathletics.example",
      phone: "+1 (416) 555-0177",
    },
    organizer: {
      description:
        "The Lakeshore Athletics Council coordinates intramural sports, varsity fan events and community fitness programming.",
      eventsOrganized: ["Campus Classic 5K (2025–2026)", "Intramural Championships", "Varsity Homecoming"],
      socials: ["Instagram", "Strava Club"],
    },
    keywords: ["running", "5K", "fitness", "charity", "sports", "wellness"],
  },
  {
    id: "women-in-fintech-forum-2027",
    title: "Women in FinTech Leadership Forum",
    organization: "Riverside University Women in Business",
    category: "Business & Entrepreneurship",
    featured: false,
    shortDescription:
      "A half-day forum featuring women leaders in financial technology, with panels, mentorship circles and a recruiting fair.",
    fullDescription:
      "The Forum highlights the careers of women building and leading in financial technology. The programme includes a keynote, two panels on product and engineering leadership, small-group mentorship circles and a recruiting fair.",
    objectives: [
      "Increase representation of women in fintech careers",
      "Provide mentorship from experienced industry leaders",
      "Create a direct recruiting channel for diverse talent",
    ],
    whyOrganized:
      "Women remain under-represented in technical and leadership roles in finance. The Forum gives students visible role models and practical career guidance.",
    valueHighlights: [
      "Diversity-focused recruiting channel for fintech and banking",
      "Panel speaking opportunity for your leadership team",
      "Mentorship circle hosting",
    ],
    image: IMG("1515187029135-18ee286d815b"),
    date: "2027-05-08",
    dateAdded: "2026-11-14",
    location: "Riverside University Business School — Ottawa, ON",
    expectedAttendance: 220,
    projectedOnlineReach: 5000,
    targetAudience: ["Undergraduate students", "Graduate students", "Early-career professionals"],
    disciplines: ["Finance", "Computer Science", "Economics", "Business"],
    participatingUniversities: ["Riverside University", "Lakeshore University"],
    historicalAttendance: [{ year: 2026, attendance: 150 }],
    previousEdition: {
      organizations: 7,
      onlineReach: null,
      achievements: ["Inaugural 2026 edition reached full capacity"],
    },
    previousSponsors: ["Harborview Bank", "Ledgerly"],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(800, 2000, 4500, {
      gold: ["Keynote or panel seat for a company leader"],
    }),
    contactInformation: {
      name: "Fatima Siddiqui",
      role: "President",
      email: "wib@riverside.example",
      phone: "Not provided",
    },
    organizer: {
      description:
        "Riverside University Women in Business empowers women students through networking, mentorship and leadership development programming.",
      eventsOrganized: ["Women in FinTech Forum (2026)", "Mentorship Program", "Resume Review Nights"],
      socials: ["LinkedIn", "Instagram"],
    },
    keywords: ["fintech", "women in business", "finance", "diversity", "leadership", "recruiting"],
  },
  {
    id: "impact-weekend-2027",
    title: "Impact Weekend: Community Solutions Sprint",
    organization: "Westbrook Social Innovation Hub",
    category: "Social Impact",
    featured: false,
    shortDescription:
      "A weekend design sprint where students partner with local nonprofits to prototype solutions to real community challenges.",
    fullDescription:
      "Impact Weekend pairs student teams with local nonprofits facing operational or outreach challenges. Over two days, teams research, design and present practical solutions, with the best ideas receiving implementation support.",
    objectives: [
      "Deliver practical solutions to local nonprofit partners",
      "Teach human-centred design and social innovation methods",
      "Grow students' civic engagement",
    ],
    whyOrganized:
      "Local nonprofits often lack capacity for innovation projects, while students want meaningful hands-on experience. Impact Weekend connects the two.",
    valueHighlights: [
      "Visible community-impact partnership for CSR programmes",
      "Employee volunteer mentoring opportunities",
      "Smaller, highly engaged audience",
    ],
    image: IMG("1559027615-cd4628902d4a"),
    date: "2027-04-24",
    dateAdded: "2026-10-25",
    location: "Westbrook Social Innovation Hub — Vancouver, BC",
    expectedAttendance: 150,
    projectedOnlineReach: 2500,
    targetAudience: ["Undergraduate students", "Nonprofit staff"],
    disciplines: ["Social Work", "Design", "Business", "Public Policy"],
    participatingUniversities: ["Westbrook College"],
    historicalAttendance: [
      { year: 2025, attendance: 90 },
      { year: 2026, attendance: 120 },
    ],
    previousEdition: {
      organizations: 9,
      onlineReach: null,
      achievements: ["Six nonprofit partners implemented student proposals in 2026"],
    },
    previousSponsors: ["Common Thread Foundation"],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(500, 1200, null, {
      gold: ["Implementation fund for the winning project, named for your company"],
    }),
    contactInformation: {
      name: "Leah Okafor",
      role: "Program Manager",
      email: "impact@westbrookhub.example",
      phone: "+1 (604) 555-0150",
    },
    organizer: {
      description:
        "The Westbrook Social Innovation Hub supports students and community partners working on social and environmental challenges.",
      eventsOrganized: ["Impact Weekend (2025–2026)", "Changemaker Speaker Series"],
      socials: ["Instagram", "LinkedIn"],
    },
    keywords: ["nonprofit", "community", "design sprint", "social innovation", "volunteering"],
  },
  {
    id: "cyberdefense-ctf-2027",
    title: "Campus CyberDefense CTF 2027",
    organization: "Westbrook College Security Collective",
    category: "Technology & Innovation",
    featured: false,
    shortDescription:
      "A beginner-friendly capture-the-flag cybersecurity competition with workshops on web security, forensics and cryptography.",
    fullDescription:
      "CyberDefense CTF is a full-day competition where teams solve security challenges in web exploitation, digital forensics, cryptography and reverse engineering. Morning workshops prepare first-time players, and the afternoon competition runs on a scored leaderboard.",
    objectives: [
      "Introduce students to cybersecurity careers",
      "Build practical defensive and offensive security skills in a legal, controlled environment",
      "Connect players with security teams that are hiring",
    ],
    whyOrganized:
      "There is a significant shortage of cybersecurity talent. This first-edition event aims to make the field approachable for students who have never competed before.",
    valueHighlights: [
      "Niche, highly skilled audience for security employers and tool vendors",
      "Sponsor-authored challenges",
      "Recruiting table at the awards ceremony",
    ],
    image: IMG("1550751827-4bd374c3f58b"),
    date: "2027-04-10",
    dateAdded: "2026-11-28",
    location: "Westbrook College Computing Labs — Vancouver, BC",
    expectedAttendance: 180,
    projectedOnlineReach: 3000,
    targetAudience: ["Undergraduate students", "Graduate students"],
    disciplines: ["Computer Science", "Information Technology", "Computer Engineering"],
    participatingUniversities: ["Westbrook College", "Northgate Institute of Technology"],
    historicalAttendance: [],
    previousEdition: null,
    previousSponsors: [],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(500, 1200, 3000, {
      silver: ["Sponsor-authored challenge category"],
    }),
    contactInformation: {
      name: "Ethan Park",
      role: "Founder & Organizer",
      email: "ctf@westbrooksec.example",
      phone: "Not provided",
    },
    organizer: {
      description:
        "The Westbrook College Security Collective is a new student club focused on ethical hacking, security research and career preparation.",
      eventsOrganized: ["Weekly CTF Practice Nights", "Intro to Security Workshops"],
      socials: ["Discord", "LinkedIn"],
    },
    keywords: ["cybersecurity", "CTF", "security", "hacking", "cryptography"],
  },
  {
    id: "edtech-futures-symposium-2027",
    title: "EdTech Futures Teaching Symposium",
    organization: "Lakeshore Education Graduate Society",
    category: "Education",
    featured: false,
    shortDescription:
      "A symposium on technology in the classroom, bringing together future teachers, education researchers and EdTech companies.",
    fullDescription:
      "EdTech Futures explores how digital tools are changing teaching and learning. The programme includes research talks, hands-on product demos and a panel of practising teachers discussing which tools work in real classrooms.",
    objectives: [
      "Prepare teacher candidates to evaluate and use classroom technology",
      "Share evidence-based research on digital learning",
      "Give EdTech companies direct feedback from educators",
    ],
    whyOrganized:
      "Teacher candidates often enter classrooms with limited exposure to the tools schools are adopting. The symposium provides hands-on experience before they graduate.",
    valueHighlights: [
      "Direct access to future teachers who influence classroom tool adoption",
      "Product demo stations",
      "Pilot partnership opportunities with education researchers",
    ],
    image: IMG("1524178232363-1fb2b075b655"),
    date: "2027-06-03",
    dateAdded: "2026-11-24",
    location: "Faculty of Education, Lakeshore University — Toronto, ON",
    expectedAttendance: 200,
    projectedOnlineReach: null,
    targetAudience: ["Graduate students", "Teacher candidates", "Education researchers"],
    disciplines: ["Education", "Educational Psychology", "Instructional Design"],
    participatingUniversities: ["Lakeshore University"],
    historicalAttendance: [],
    previousEdition: null,
    previousSponsors: [],
    sponsorshipStatus: "seeking",
    sponsorshipPackages: ffPackages(null, null, null),
    contactInformation: {
      name: "Dr. Samuel Osei",
      role: "Faculty Advisor",
      email: "edtechfutures@lakeshoreedu.example",
      phone: "Not provided",
    },
    organizer: {
      description:
        "The Lakeshore Education Graduate Society represents graduate students and teacher candidates in the Faculty of Education.",
      eventsOrganized: ["Graduate Research Colloquium", "New Teacher Networking Night"],
      socials: ["LinkedIn"],
    },
    keywords: ["edtech", "education", "teaching", "learning technology", "classroom"],
  },
  {
    id: "bioinnovate-symposium-2027",
    title: "BioInnovate Life Sciences Symposium",
    organization: "Riverside Biotechnology Association",
    category: "Science & Research",
    featured: false,
    shortDescription:
      "A symposium on biotechnology, health innovation and life-science careers, featuring researchers and biotech founders.",
    fullDescription:
      "BioInnovate features talks from academic researchers and biotech founders on gene therapy, diagnostics and computational biology, followed by a careers fair focused on lab, regulatory and data roles in the life sciences.",
    objectives: [
      "Expose students to cutting-edge life-science research",
      "Highlight diverse career paths in biotechnology",
      "Foster collaboration between students and biotech startups",
    ],
    whyOrganized:
      "Life-science students often see academia as their only path. BioInnovate showcases the range of industry roles available to them.",
    valueHighlights: [
      "Specialized audience for biotech, pharma and lab-equipment companies",
      "Careers fair booth",
      "Speaker slot for your research or founding team",
    ],
    image: IMG("1532187863486-abf9dbad1b69"),
    date: "2027-04-16",
    dateAdded: "2026-11-01",
    location: "Health Sciences Building, Riverside University — Ottawa, ON",
    expectedAttendance: 280,
    projectedOnlineReach: 4000,
    targetAudience: ["Undergraduate students", "Graduate students", "Postdoctoral researchers"],
    disciplines: ["Biology", "Biochemistry", "Biomedical Engineering", "Bioinformatics"],
    participatingUniversities: ["Riverside University", "Northgate Institute of Technology"],
    historicalAttendance: [{ year: 2026, attendance: 210 }],
    previousEdition: {
      organizations: 8,
      onlineReach: 2900,
      achievements: ["Inaugural 2026 edition hosted 12 speakers"],
    },
    previousSponsors: ["Helix Instruments", "GenoPath Diagnostics"],
    sponsorshipStatus: "partial",
    sponsorshipPackages: ffPackages(700, 1800, 4000),
    contactInformation: {
      name: "Mei Tanaka",
      role: "Director of Events",
      email: "bioinnovate@riversidebio.example",
      phone: "+1 (613) 555-0134",
    },
    organizer: {
      description:
        "The Riverside Biotechnology Association connects students interested in biotech with research labs, startups and industry professionals.",
      eventsOrganized: ["BioInnovate Symposium (2026)", "Lab Tour Series", "Biotech Case Night"],
      socials: ["Instagram", "LinkedIn"],
    },
    keywords: ["biotech", "life sciences", "health", "research", "genomics", "pharma"],
  },
];

/*
 * Homepage / browse sections.
 * Each section is either a STATIC list of event ids (manually curated)
 * or a simple FILTER on an event attribute. Nothing here is ranked or
 * personalised. A future recommendation service can replace `ids`.
 */
const FF_SECTIONS = [
  {
    key: "trending",
    title: "Trending Events",
    note: "Manually selected for this prototype.",
    ids: [
      "ai-innovation-summit-2027",
      "mindmatters-wellness-fair-2027",
      "buildweek-hackathon-2027",
      "lumen-film-arts-festival-2027",
      "founders-pitch-night-2027",
      "undergraduate-research-expo-2027",
      "campus-classic-5k-2027",
    ],
  },
  {
    key: "recommended",
    title: "Recommended for You",
    note: "Placeholder selection — personalised recommendations are not available yet.",
    placeholder: true,
    ids: [
      "greencampus-climate-conference-2027",
      "women-in-fintech-forum-2027",
      "bioinnovate-symposium-2027",
      "impact-weekend-2027",
      "cyberdefense-ctf-2027",
      "northgate-case-challenge-2027",
    ],
  },
  { key: "technology", title: "Technology & Innovation", category: "Technology & Innovation" },
  { key: "business", title: "Business & Entrepreneurship", category: "Business & Entrepreneurship" },
  { key: "social", title: "Social Impact & Community", category: "Social Impact" },
  {
    key: "recent",
    title: "Recently Added",
    note: "Manually selected for this prototype.",
    ids: [
      "cyberdefense-ctf-2027",
      "edtech-futures-symposium-2027",
      "campus-classic-5k-2027",
      "women-in-fintech-forum-2027",
      "greencampus-climate-conference-2027",
      "bioinnovate-symposium-2027",
    ],
  },
  { key: "seeking", title: "Events Looking for Sponsors", status: "seeking" },
];
