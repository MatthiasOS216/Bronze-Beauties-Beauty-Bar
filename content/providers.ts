import { portraits, type Photo } from './images';
import type { ServiceSlug } from './services';
import { bookingNoticeHref } from './booking-notice';

export type BookingPlatform = 'square' | 'glossgenius' | 'backbar' | 'phone';

export type Provider = {
  slug: string;
  name: string;
  firstName: string;
  role: string;
  relationship: 'owner' | 'independent';
  businessName?: string;
  portrait: Photo;
  specialties: string[];
  services: ServiceSlug[];
  summary: string;
  bio: string[];
  /**
   * paused: online booking is off for now. Her Book buttons open the booking notice
   * (components/site/BookingNotice.tsx) instead of a booking page.
   */
  booking: { platform: BookingPlatform; url: string; note?: string; paused?: boolean };
  hoursNote?: string;
};

export const platformLabel: Record<BookingPlatform, string> = {
  square: 'Square',
  glossgenius: 'GlossGenius',
  backbar: 'BackBar',
  phone: 'call or text',
};

const utm = (url: string) =>
  `${url}${url.includes('?') ? '&' : '?'}utm_source=bronzebeautiesbeautybar.com&utm_medium=referral&utm_campaign=booking`;

export const providers: Provider[] = [
  {
    slug: 'samantha-camel',
    name: 'Samantha Camel',
    firstName: 'Samantha',
    role: 'Founder & Organic Beauty Specialist',
    relationship: 'owner',
    portrait: portraits.samantha,
    specialties: ['Organic spray tans', 'Lash extensions', 'Facials & skincare', 'Teeth whitening'],
    services: ['organic-spray-tanning', 'lashes', 'facials', 'teeth-whitening'],
    summary:
      'Samantha founded Bronze Beauties in 2018 as a mobile spray-tan service. Today she leads the studio, specializing in organic spray tans, clean skincare, brightening treatments and lash extensions.',
    bio: [
      'Samantha started Bronze Beauties in 2018 as a mobile spray-tanning business, driving her airbrush to clients across Lorain County. Word spread, the client list grew, and the business grew with it into the full-service beauty bar it is today.',
      'Before beauty became her full-time work, she was a group exercise instructor and a dental assistant, and she competed in pageants when she was younger. Those years taught her how much the way you feel about yourself shows up in everything you do. That idea still shapes every appointment.',
      'Her approach is simple: clean, skin-friendly products paired with results-driven technique. Whether it’s a custom spray tan, a full set of lashes or a facial built around your skin that day, she wants you to leave confident, glowing and cared for.',
      'When she’s not in the studio, Samantha is at home with her husband and their five children.',
    ],
    // Online booking paused 2026-12 while Samantha moves to a new booking system.
    // Guests call or text the studio line until it's integrated.
    booking: {
      platform: 'phone',
      url: bookingNoticeHref,
      paused: true,
      note: 'Online booking is paused while Samantha moves to a new booking system. Call or text to book.',
    },
  },
  {
    slug: 'jennifer-wiseman',
    name: 'Jennifer Wiseman',
    firstName: 'Jennifer',
    role: 'Licensed Nail Technician',
    relationship: 'independent',
    businessName: 'Nailed It By Jenny',
    portrait: portraits.jennifer,
    specialties: ['Acrylic full sets & fills', 'Gel-X', 'Builder gel', 'Custom nail art', 'Gel pedicures'],
    services: ['nails'],
    summary:
      'Flawless basics meet next-level artistry. Whether you keep it simple or go all out with custom designs, gems and florals, your nails are in the right hands.',
    bio: [
      'Jennifer is a licensed nail technician and the owner of Nailed It By Jenny, which she runs from her suite inside Bronze Beauties.',
      'Her work ranges from clean solid-color sets to fully custom designs: hand-painted line work, chrome, gems, florals and seasonal sets. Her portfolio below is all her own work.',
      'Jennifer books through her own booking page and asks for a $10 deposit when you book, which goes toward your service.',
    ],
    booking: {
      platform: 'glossgenius',
      url: utm('https://jenniferwiseman1.glossgenius.com/services'),
      note: 'A $10 deposit secures your appointment and goes toward your service.',
    },
    hoursNote: 'Monday–Friday 10am–5pm · Saturday 9am–3pm · Sunday closed',
  },
  {
    slug: 'jazzmine-villegas',
    name: 'Jazzmine Villegas',
    firstName: 'Jazzmine',
    role: 'Esthetician & Wax Specialist',
    relationship: 'independent',
    businessName: 'Bare Beauti Avenue',
    portrait: portraits.jazzmine,
    specialties: ['Brazilian & bikini waxing', 'Full-body waxing', 'Facial & brow waxing', 'Cluster lashes'],
    services: ['waxing', 'lashes'],
    summary:
      'Jazzmine is an esthetician specializing in full-body waxing and lash clusters. From Brazilians to brows, she makes sure you leave every session looking and feeling your best.',
    bio: [
      'Hi friends, I’m Jazzmine, an esthetician specializing in full-body waxing and lash clusters. From Brazilians to facial waxing to full-body services, I love all things beauty. My goal is to make sure you leave each session looking and feeling your best.',
      'My suite is a comfortable, relaxed space where you’ll never feel rushed or judged. Before going solo I worked at a waxing chain, where I built my experience and technique.',
      'I’m accepting new clients and I can’t wait to meet you.',
    ],
    booking: {
      // BackBar redirects /book/<slug> to /?slug=<slug> and drops query strings, so no UTM tags here.
      platform: 'backbar',
      url: 'https://backbarhq.com/book/barebeautiavenue',
    },
  },
  {
    slug: 'alanna-williams',
    name: 'Alanna Williams, RN',
    firstName: 'Alanna',
    role: 'Nurse Injector',
    relationship: 'independent',
    businessName: 'KKJ Aesthetics',
    portrait: portraits.alanna,
    specialties: ['Botox & wrinkle relaxers', 'Lip filler', 'Lip flip', 'Jaw & masseter Botox', 'Underarm sweating (hyperhidrosis)'],
    services: ['botox-fillers'],
    summary:
      'Alanna is a registered nurse and the founder of KKJ Aesthetics. She specializes in Botox and dermal fillers that enhance your natural features, with personalized treatment and a welcoming, luxury experience.',
    bio: [
      'Hi, I’m Alanna Williams, RN, owner and founder of KKJ Aesthetics.',
      'As a registered nurse, my passion has always been helping others feel confident, comfortable and cared for. I created KKJ Aesthetics to bring out the natural beauty in every client through personalized treatments and a welcoming, luxury experience.',
      'I specialize in Botox and dermal fillers, with a focus on enhancing your natural features while helping you feel like the best version of yourself.',
      'Thank you for being part of this journey and trusting me with your beauty. A little enhancement, a lot of confidence.',
    ],
    booking: {
      platform: 'glossgenius',
      url: utm('https://kkjaesthetics.glossgenius.com/'),
      note: 'A $25–$50 deposit secures your appointment. New to injectables? Start with a consultation.',
    },
  },
  {
    slug: 'shaneece',
    name: 'Shaneece',
    firstName: 'Shaneece',
    role: 'Nail Technician & Licensed Braider',
    relationship: 'independent',
    businessName: 'Beauty By Nini',
    portrait: portraits.shaneece,
    specialties: ['Acrylic & builder gel nails', 'Acrylic toes & pedicures', 'Knotless braids', 'Fulani & feed-in braids', 'Kids’ nails & braids'],
    services: ['nails', 'hair-braiding'],
    summary:
      'Shaneece is a nail technician with 7 years of experience and a licensed braider. From acrylic sets and builder gel to knotless and Fulani braids for adults and kids, she brings creativity and attention to detail to every appointment.',
    bio: [
      'Hey everyone! I’m Shaneece, owner of Beauty By Nini, and I’m a beauty professional specializing in nail care and hair braiding.',
      'I’m a nail technician with 7 years of experience and a licensed braider. I take pride in my work, my creativity and my attention to detail. Beauty is something I truly enjoy, and I love helping others feel confident, beautiful and good about themselves.',
      'My goal is to provide quality services, create beautiful looks and make every client feel special. I’m excited to keep growing, perfecting my craft and sharing my passion for beauty with everyone.',
      'Thank you for being a part of my journey!',
    ],
    booking: {
      platform: 'square',
      url: utm('https://beauty-by-nini-105860.square.site/'),
    },
    hoursNote: 'Mon 10am–4pm · Tue 9am–1pm & 4–7pm · Wed 10am–2pm & 4–7pm · Thu 10am–5pm · Fri 10am–2pm · Sat 8am–5pm · Sun closed',
  },
];

/** Where a general "Book now" goes: Samantha's booking (currently the booking notice). */
export const mainBookingUrl = providers[0].booking.url;

export const getProvider = (slug: string) => providers.find((p) => p.slug === slug);
