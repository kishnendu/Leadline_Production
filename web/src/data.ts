// All site content lives here, so copy and photos can change without touching layouts.
// To swap a placeholder for a real photo, give the item an `image`/`src` path.

export const contact = {
  phones: ['+91 7557885442', '+91 7810962073'],
  email: 'leadlineproduction@gmail.com',
  whatsapp: '7810962073',
  place: 'Durgapur, West Bengal, India',
}

export const whatsappUrl = (text: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export type Service = {
  slug: string
  name: string
  channel: string
  summary: string
  items: string[]
  gels: [string, string]
  image?: string
  slotLabel: string
  gallery?: { src: string; alt: string }[]
  videos?: { heading: string; text: string; clips: Clip[] }
}

export const services: Service[] = [
  {
    slug: 'corporate-events',
    name: 'Corporate Events & Conferences',
    channel: 'Corporate',
    summary:
      'Professional planning and execution for product launches, corporate seminars, team-building activities, and company galas that inspire and engage your stakeholders.',
    items: ['Product launches', 'Corporate seminars', 'Team-building activities', 'Company galas'],
    gels: ['#3b9dff', '#dcecff'],
    image: '/media/corporate.jpg',
    slotLabel: 'Corporate event, wide shot of stage and audience',
    gallery: [
      { src: '/media/work/corporate-banquet.jpg', alt: 'Banquet hall set with blue and orange table settings' },
      { src: '/media/work/corporate-conference.jpg', alt: 'Conference stage with panel speakers and a seated audience' },
      { src: '/media/work/awards-night.jpg', alt: 'Corporate awards night with lit tables and a stage screen' },
    ],
  },
  {
    slug: 'wedding-planning',
    name: 'Wedding Planning & Design',
    channel: 'Weddings',
    summary:
      'From intimate ceremonies to grand destination weddings, we create your perfect day with meticulous attention to every detail, turning your dreams into lasting memories.',
    items: ['Intimate ceremonies', 'Grand destination weddings', 'Wedding design', 'Every detail of the day'],
    gels: ['#ff9a2e', '#e8326f'],
    image: '/media/wedding.jpg',
    slotLabel: 'Wedding, mandap or couple on stage',
    gallery: [
      { src: '/media/work/wedding-floral-walkway.jpg', alt: 'Floral wedding walkway under pink flower canopies' },
      { src: '/media/work/wedding-lantern-walkway.jpg', alt: 'Candlelit wedding walkway with hanging lanterns' },
      { src: '/media/work/wedding-stage.jpg', alt: 'Wedding stage with a red and gold floral backdrop' },
      { src: '/media/work/wedding-night-mandap.jpg', alt: 'White floral mandap lit up at night' },
      { src: '/media/work/wedding-mehendi-lounge.jpg', alt: 'Colourful mehendi lounge with a pink floral backdrop' },
      { src: '/media/work/wedding-photography.jpg', alt: 'Photographer at work in a red and white decorated wedding venue' },
    ],
    videos: {
      heading: 'The baraat, live.',
      text: 'Lit umbrellas, a full brass band and a groom\'s arrival the whole street turned out for. Tap any clip for sound.',
      clips: [
        { src: '/media/wedding/baraat-lights.mp4', poster: '/media/wedding/baraat-lights-poster.jpg', title: 'The lights', caption: 'Lit umbrellas lead the procession' },
        { src: '/media/wedding/baraat-arrival.mp4', poster: '/media/wedding/baraat-arrival-poster.jpg', title: 'The arrival', caption: "The groom's car arrives with the band" },
        { src: '/media/wedding/baraat-band.mp4', poster: '/media/wedding/baraat-band-poster.jpg', title: 'The band', caption: 'Brass band in full uniform' },
        { src: '/media/wedding/baraat-dhol.mp4', poster: '/media/wedding/baraat-dhol-poster.jpg', title: 'The dhol', caption: 'Drums and dancing on the road' },
      ],
    },
  },
  {
    slug: 'political-events',
    name: 'Political Events & Government Affairs',
    channel: 'Political',
    summary:
      'Expert coordination of political conferences, diplomatic receptions, policy forums, government meetings, and official events requiring the highest level of professionalism and protocol.',
    items: ['Political conferences', 'Diplomatic receptions', 'Policy forums', 'Government meetings', 'Official events'],
    gels: ['#ff7a3d', '#3b9dff'],
    image: '/media/political.jpg',
    slotLabel: 'Political conference, stage and seated audience',
  },
  {
    slug: 'concert-production',
    name: 'Concert & Festival Production',
    channel: 'Concerts',
    summary:
      'Full-scale production management for music festivals, live concerts, artist showcases, and cultural events, ensuring flawless execution from concept to curtain call.',
    items: ['Music festivals', 'Live concerts', 'Artist showcases', 'Cultural events'],
    gels: ['#e02bff', '#2f8fff'],
    image: '/media/concert.jpg',
    slotLabel: 'Concert, crowd and full stage lighting',
    gallery: [
      { src: '/media/work/concert-lights.jpg', alt: 'Crowd with hands raised under purple concert lights' },
      { src: '/media/work/concert-crowd.jpg', alt: 'Packed outdoor crowd facing a lit concert stage' },
      { src: '/media/work/concert-night-stage.jpg', alt: 'Outdoor concert stage lit up at night' },
      { src: '/media/work/college-fest.jpg', alt: 'Large crowd at an outdoor college fest' },
      { src: '/media/work/comedy-show.jpg', alt: 'Comedian performing on a lit stage for a seated audience' },
    ],
  },
  {
    slug: 'trade-shows',
    name: 'Trade Shows & Exhibitions',
    channel: 'Expos',
    summary:
      'Strategic booth design, expo coordination, and attendee engagement strategies for B2B events, product showcases, and industry conventions that drive results.',
    items: ['Booth design', 'Expo coordination', 'Attendee engagement', 'Product showcases', 'Industry conventions'],
    gels: ['#27d7b0', '#3b9dff'],
    image: '/media/exhibition.jpg',
    slotLabel: 'Exhibition booth with visitors',
  },
  {
    slug: 'social-galas',
    name: 'Social Galas & Celebrations',
    channel: 'Galas',
    summary:
      'Elegant planning for charity galas, milestone celebrations, fundraising dinners, and award ceremonies that leave lasting impressions on your guests.',
    items: ['Charity galas', 'Milestone celebrations', 'Fundraising dinners', 'Award ceremonies'],
    gels: ['#ffc24a', '#ff5e7e'],
    image: '/media/social.jpg',
    slotLabel: 'Gala or celebration, guests in the room',
    gallery: [
      { src: '/media/work/gala-dance.jpg', alt: 'Dancers performing on a gala stage under purple lights' },
      { src: '/media/work/awards-night.jpg', alt: 'Awards night dinner with lit tables and a stage screen' },
      { src: '/media/birthday/magician.jpg', alt: 'Magician performing at a jungle-themed birthday' },
      { src: '/media/birthday/cover.jpg', alt: 'Subhodip Ganguly at the jungle-themed birthday backdrop with balloon arches' },
    ],
  },
]

export type SceneKey = 'wedding' | 'corporate' | 'concert' | 'political' | 'trade' | 'gala'

export const askEvents: { key: SceneKey; label: string; phrase: string }[] = [
  { key: 'wedding', label: 'Wedding', phrase: 'wedding' },
  { key: 'corporate', label: 'Corporate', phrase: 'corporate event' },
  { key: 'concert', label: 'Concert', phrase: 'concert' },
  { key: 'political', label: 'Political', phrase: 'political conference' },
  { key: 'trade', label: 'Trade show', phrase: 'trade show' },
  { key: 'gala', label: 'Gala', phrase: 'gala' },
]

export const askGuests: { label: string; heads: number }[] = [
  { label: '50', heads: 14 },
  { label: '150', heads: 30 },
  { label: '300', heads: 48 },
  { label: '500', heads: 68 },
  { label: '1000+', heads: 96 },
]

export const askMoods: { key: string; label: string; article: string; gels: [string, string]; tempo: string }[] = [
  { key: 'royal', label: 'Royal', article: 'A royal', gels: ['#ff8a1f', '#d6246e'], tempo: '7s' },
  { key: 'elegant', label: 'Elegant', article: 'An elegant', gels: ['#ffd9a8', '#f29bb2'], tempo: '9s' },
  { key: 'electric', label: 'Electric', article: 'An electric', gels: ['#2f8fff', '#e02bff'], tempo: '2.6s' },
  { key: 'sleek', label: 'Sleek', article: 'A sleek', gels: ['#7fc4ff', '#ffffff'], tempo: '6s' },
]

// Draft wording, to be confirmed against how LeadLine really runs a project.
export const cues = [
  { title: 'The ask', text: 'You tell us the occasion, the guests and the feeling you want in the room.' },
  { title: 'The design', text: 'We turn that into a concept: staging, lighting, decor and the flow of the event.' },
  { title: 'The plan', text: 'Venues, vendors, logistics and permissions are lined up into one schedule.' },
  { title: 'The show', text: 'Our crew runs the day cue by cue, so you can stay in the moment.' },
  { title: 'Curtain call', text: 'We wrap the venue, close out vendors and hand you the memories.' },
]

export const testimonials = [
  {
    quote:
      "LeadLine Production executed our annual corporate conference flawlessly. From logistics to entertainment, every detail was perfect. Truly 'Your Ask Is Our Task'!",
    who: 'KAA Ventures',
  },
  {
    quote:
      "Our wedding was everything we dreamed of and more! LeadLine Production handled every detail with grace and creativity. We couldn't have asked for a better team.",
    who: 'Sourab & Payel',
  },
  {
    quote:
      'LeadLine Production managed our political summit with exceptional professionalism and diplomatic sensitivity. They understand protocol and deliver excellence.',
    who: 'Government Affairs Executive',
  },
]

export const workItems: { category: string; label: string; src?: string; alt?: string }[] = [
  // The first six cover one service each and appear on the home page
  { category: 'Weddings', label: 'Wedding mandap', src: '/media/wedding.jpg', alt: 'Bride and groom under a floral mandap' },
  { category: 'Concerts', label: 'Concert stage', src: '/media/concert.jpg', alt: 'Crowd facing a large lit concert stage' },
  { category: 'Political', label: 'Political conference', src: '/media/political.jpg', alt: 'Political conference stage with large screens above a seated audience' },
  { category: 'Corporate', label: 'Corporate summit', src: '/media/corporate.jpg', alt: 'Speaker on a conference stage above seated guests' },
  { category: 'Galas', label: 'Fashion gala', src: '/media/social.jpg', alt: 'Models on a runway under bright stage lights' },
  { category: 'Expos', label: 'Exhibition booth', src: '/media/exhibition.jpg', alt: 'Visitors at an exhibition booth' },
  { category: 'Weddings', label: 'Floral walkway', src: '/media/work/wedding-floral-walkway.jpg', alt: 'Floral wedding walkway under pink flower canopies' },
  { category: 'Concerts', label: 'Night concert', src: '/media/work/concert-night-stage.jpg', alt: 'Outdoor concert stage lit up at night' },
  { category: 'Corporate', label: 'Banquet setup', src: '/media/work/corporate-banquet.jpg', alt: 'Banquet hall set with blue and orange table settings' },
  { category: 'Galas', label: 'Stage performance', src: '/media/work/gala-dance.jpg', alt: 'Dancers performing on a gala stage under purple lights' },
  { category: 'Weddings', label: 'Lantern walkway', src: '/media/work/wedding-lantern-walkway.jpg', alt: 'Candlelit wedding walkway with hanging lanterns' },
  { category: 'Concerts', label: 'Concert crowd', src: '/media/work/concert-lights.jpg', alt: 'Crowd with hands raised under purple concert lights' },
  { category: 'Corporate', label: 'Conference', src: '/media/work/corporate-conference.jpg', alt: 'Conference stage with panel speakers and a seated audience' },
  { category: 'Galas', label: 'Awards night', src: '/media/work/awards-night.jpg', alt: 'Awards night dinner with lit tables and a stage screen' },
  { category: 'Weddings', label: 'Wedding stage', src: '/media/work/wedding-stage.jpg', alt: 'Wedding stage with a red and gold floral backdrop' },
  { category: 'Concerts', label: 'Outdoor crowd', src: '/media/work/concert-crowd.jpg', alt: 'Packed outdoor crowd facing a lit concert stage' },
  { category: 'Weddings', label: 'Night mandap', src: '/media/work/wedding-night-mandap.jpg', alt: 'White floral mandap lit up at night' },
  { category: 'Concerts', label: 'College fest', src: '/media/work/college-fest.jpg', alt: 'Large crowd at an outdoor college fest' },
  { category: 'Weddings', label: 'Mehendi lounge', src: '/media/work/wedding-mehendi-lounge.jpg', alt: 'Colourful mehendi lounge with a pink floral backdrop' },
  { category: 'Concerts', label: 'Comedy show', src: '/media/work/comedy-show.jpg', alt: 'Comedian performing on a lit stage for a seated audience' },
  { category: 'Weddings', label: 'Wedding shoot', src: '/media/work/wedding-photography.jpg', alt: 'Photographer at work in a red and white decorated wedding venue' },
  { category: 'Concerts', label: "Children's Day live band", src: '/media/childrens-day/band-stage.jpg', alt: "Talash Band performing at the Children's Day celebration" },
  { category: 'Galas', label: "Children's Day full house", src: '/media/childrens-day/auditorium.jpg', alt: "Students filling Shrijoni Auditorium for Children's Day" },
  { category: 'Galas', label: 'Birthday magic show', src: '/media/birthday/magician.jpg', alt: 'Magician performing at a jungle-themed birthday' },
  { category: 'Galas', label: 'Birthday cake', src: '/media/birthday/cake.jpg', alt: 'Flower-decorated birthday cake' },
]

// Recent work case studies. Add new events to the top of this list.
export type Clip = { src: string; poster: string; title: string; caption: string; rotate?: 90 }
export type RecentWork = {
  slug: string
  title: string
  kicker: string
  tags: string[]
  summary: string
  cover: string
  coverAlt: string
  highlight: Clip & { heading: string; text: string }
  delivered: string[]
  moments: Clip[]
  photos: { src: string; alt: string; tall?: boolean }[]
  sidePhoto: { src: string; alt: string; caption: string }
  /** LeadLine's credited role, shown as a badge, e.g. "Event Partner" */
  role?: string
  stats?: { value: string; label: string }[]
  cta: { title: string; text: string }
  whatsappText: string
}

const B = '/media/birthday'
const C = '/media/childrens-day'

export const recentWorks: RecentWork[] = [
  {
    slug: 'childrens-day-durgapur',
    title: "Durgapur's Biggest Children's Day Celebration",
    kicker: "Recent work · Children's Day · Shrijoni Auditorium, Durgapur",
    role: 'Event Partner',
    tags: ['Event Partner', "Children's Day", 'Nearly 2,000 students'],
    summary:
      "LeadLine Production was the Event Partner for Durgapur's biggest Children's Day celebration, as nearly 2,000 students filled Shrijoni Auditorium. As partner, we delivered the lamp-lighting opening, the opening dance, a live set by Talash Band, the stage and LED screen, and 1,200 food packets within 2 days.",
    cover: `${C}/cover.jpg`,
    coverAlt: "Guests lighting the ceremonial lamp on stage to open the Children's Day celebration",
    highlight: {
      src: `${C}/reel.mp4`,
      poster: `${C}/reel-poster.jpg`,
      title: 'The full reel',
      caption: "Children's Day celebration highlight reel",
      heading: 'The whole day in two minutes.',
      text: 'From the lamp lighting to a hall full of phone lights, watch how the day came together. Turn the sound on.',
    },
    stats: [
      { value: '2,000', label: 'students' },
      { value: '1,200', label: 'food packets' },
      { value: '2', label: 'days to deliver' },
    ],
    delivered: [
      'Opening ceremony with lamp lighting',
      'Stage, lighting and LED screen',
      'Opening dance performance',
      'Live performance by Talash Band',
      'Seating and hosting for nearly 2,000 students',
      '1,200 food packets delivered within 2 days',
    ],
    moments: [
      { src: `${C}/opening.mp4`, poster: `${C}/opening-poster.jpg`, title: 'The opening', caption: 'Lighting the lamp to begin the day' },
      { src: `${C}/dance.mp4`, poster: `${C}/dance-poster.jpg`, title: 'The dance', caption: 'The opening dance performance' },
      { src: `${C}/band.mp4`, poster: `${C}/band-poster.jpg`, title: 'Talash Band', caption: 'The live set that lit up the crowd' },
      { src: `${C}/crowd.mp4`, poster: `${C}/crowd-poster.jpg`, title: 'The crowd', caption: '100% crowd involvement' },
      { src: `${C}/food.mp4`, poster: `${C}/food-poster.jpg`, title: 'The food drive', caption: '1,200 food packets, packed in 2 days' },
    ],
    photos: [
      { src: `${C}/cover.jpg`, alt: 'Guests lighting the ceremonial lamp on stage', tall: true },
      { src: `${C}/band-stage.jpg`, alt: 'Talash Band on stage beside the LED screen', tall: true },
      { src: `${C}/auditorium.jpg`, alt: 'Students filling the seats of Shrijoni Auditorium', tall: true },
      { src: `${C}/audience.jpg`, alt: 'Students and teachers in the audience', tall: true },
      { src: `${C}/stage-led.jpg`, alt: 'The stage and LED screen during the show', tall: true },
      { src: `${C}/food-packets.jpg`, alt: 'Food packets ready for the students', tall: true },
    ],
    sidePhoto: { src: `${C}/shrijoni-auditorium.jpg`, alt: 'Front of Shrijoni Auditorium in Durgapur', caption: 'The venue: Shrijoni Auditorium, Durgapur' },
    cta: { title: 'Your event next?', text: 'School celebrations, community days and large audiences. Tell us your ask.' },
    whatsappText: "Hi LeadLine Production! I saw your work as Event Partner for the Children's Day celebration. I'd like to talk about an event for a school or community.",
  },
  {
    slug: 'jungle-safari-birthday',
    title: 'Jungle Safari 5th Birthday',
    kicker: 'Recent work · Birthday celebration',
    tags: ['Birthday', 'Jungle theme', 'Live magic show'],
    summary:
      'A jungle-themed 5th birthday, produced end to end: themed decor and balloon arches, a custom backdrop, a lit entrance, a host on stage and a live magic show that had every child on their feet.',
    cover: `${B}/cover.jpg`,
    coverAlt: 'Subhodip Ganguly at the jungle-themed birthday backdrop with balloon arches and a LeadLine Production banner',
    highlight: {
      src: `${B}/magic-show.mp4`,
      poster: `${B}/magic-show-poster.jpg`,
      title: 'The magic show',
      caption: 'Live magic show on stage',
      heading: 'The highlight: a live magic show.',
      text: 'The magician brought the kids up on stage and turned the party into a show. Turn the sound on and see the reactions for yourself.',
    },
    delivered: [
      'Jungle-themed decor and balloon arches',
      'Custom photo backdrop',
      'Lit entrance and red carpet',
      'Stage, lighting and LED props',
      'Cake-cutting setup',
      'Host on stage',
      'Live magic show',
    ],
    moments: [
      { src: `${B}/setup.mp4`, poster: `${B}/setup-poster.jpg`, title: 'The setup', caption: 'Our crew dressing the venue before guests arrive' },
      { src: `${B}/arrival.mp4`, poster: `${B}/arrival-poster.jpg`, title: 'The arrival', caption: 'From the lit entrance, down the red carpet', rotate: 90 },
      { src: `${B}/decor-2.mp4`, poster: `${B}/decor-2-poster.jpg`, title: 'The stage', caption: 'Jungle stage and balloon arches' },
      { src: `${B}/host.mp4`, poster: `${B}/host-poster.jpg`, title: 'The host', caption: 'Opening the show on stage' },
      { src: `${B}/cake.mp4`, poster: `${B}/cake-poster.jpg`, title: 'The cake', caption: 'Cake cutting with the family' },
      { src: `${B}/decor-1.mp4`, poster: `${B}/decor-1-poster.jpg`, title: 'The details', caption: 'Themed props around the hall' },
    ],
    photos: [
      { src: `${B}/magician.jpg`, alt: 'Magician in a top hat performing beside a lit number 5', tall: true },
      { src: `${B}/cake.jpg`, alt: 'Birthday cake decorated with flowers and jungle animals' },
      { src: `${B}/setup.jpg`, alt: 'Crew member checking the stage setup before guests arrive', tall: true },
      { src: `${B}/cover.jpg`, alt: 'Subhodip Ganguly at the custom jungle backdrop with balloon arches' },
    ],
    sidePhoto: { src: `${B}/crew.jpg`, alt: 'The LeadLine Production crew standing in front of the birthday backdrop', caption: 'The crew behind the show' },
    cta: { title: 'Your celebration next?', text: 'Birthdays, milestones and family celebrations. Tell us your ask.' },
    whatsappText: "Hi LeadLine Production! I saw the Jungle Safari birthday on your website. I'd like to plan a birthday party.",
  },
]

// Events the LeadLine crew has worked on (crew credits, not LeadLine productions).
export const crewCredits: { src: string; event: string; detail: string; tone: string }[] = [
  { src: '/media/credits/sunburn-pass.jpg', event: 'Sunburn Festival', detail: 'Arena crew pass', tone: '#ff6b35' },
  { src: '/media/credits/igt-pass.jpg', event: "India's Got Talent", detail: 'Sony TV · Crew', tone: '#ffc24a' },
  { src: '/media/credits/sunburn-stage.jpg', event: 'Sunburn Festival', detail: 'Main stage build', tone: '#2f8fff' },
  { src: '/media/credits/ioacon-pass.jpg', event: 'IOACON 2021', detail: 'Goa · Event crew', tone: '#27d7b0' },
  { src: '/media/credits/big-picture-crew.jpg', event: 'The Big Picture', detail: 'Colors TV · Crew', tone: '#e02bff' },
  { src: '/media/credits/sunburn-live-stage.jpg', event: 'Sunburn Festival', detail: 'Live stage', tone: '#ff6b35' },
  { src: '/media/credits/ikfw-crew.jpg', event: 'India Kids Fashion Week', detail: 'Show crew', tone: '#f29bb2' },
  { src: '/media/credits/crew-conference.jpg', event: 'Conference', detail: 'Event crew', tone: '#3b9dff' },
]

export const creditNames = ['Sunburn Festival', "India's Got Talent", 'The Big Picture', 'India Kids Fashion Week', 'IOACON 2021']

// Upcoming events, shown on the Our Work page and at the end of the birthday story.
export const upcoming: { title: string; kicker: string; text: string; posters: { src: string; alt: string }[]; whatsappText: string }[] = [
  {
    title: 'A Winter Princess 6th Birthday',
    kicker: 'Coming up · Birthday celebration',
    text: 'Snow-white castles, sparkling crowns and a princess-themed welcome. Our crew is already designing the next celebration.',
    posters: [
      { src: '/media/upcoming/winter-princess-1.jpg', alt: 'Welcome poster for a winter princess themed 6th birthday celebration' },
      { src: '/media/upcoming/winter-princess-2.jpg', alt: 'Second welcome poster design for the same 6th birthday celebration' },
    ],
    whatsappText: "Hi LeadLine Production! I saw your upcoming princess birthday on the website. I'd like to book a date for a celebration.",
  },
]
