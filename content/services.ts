import { lashWork, nailWork, photos, portraits, type Photo } from './images';

// Prices mirror each artist's live booking page (snapshot October 2026).
// The booking page is always the source of truth; we show them as "from" prices.

export type ServiceSlug =
  | 'organic-spray-tanning'
  | 'lashes'
  | 'facials'
  | 'botox-fillers'
  | 'waxing'
  | 'nails'
  | 'hair-braiding'
  | 'teeth-whitening';

/** price is omitted when the artist prices it at the appointment (e.g. Botox by units). */
export type MenuItem = { name: string; price?: number; note?: string; addOn?: boolean };
export type MenuGroup = { title?: string; provider: string; items: MenuItem[] };
export type Faq = { q: string; a: string };

export type Service = {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  teaser: string;
  intro: string[];
  providers: string[];
  hero: Photo;
  gallery: Photo[];
  process: { title: string; body: string }[];
  menu: MenuGroup[];
  prep?: string[];
  aftercare?: string[];
  faqs: Faq[];
  related: ServiceSlug[];
  /** Shown instead of "from $X" when most of the menu is priced at the appointment. */
  priceSummary?: string;
};

export const services: Service[] = [
  {
    slug: 'organic-spray-tanning',
    name: 'Organic Spray Tanning',
    shortName: 'Spray Tan',
    eyebrow: 'The signature glow',
    h1: 'Organic spray tanning in Elyria, Ohio',
    metaTitle: 'Organic Spray Tan in Elyria, OH',
    metaDescription:
      'Custom airbrush spray tans with an organic, skin-loving solution. A natural glow, never orange. Book with Samantha at Bronze Beauties Beauty Bar in Elyria, Ohio.',
    lede: 'A custom airbrush tan with a natural, never-orange finish. It’s the service Bronze Beauties was built on.',
    teaser: 'Custom airbrush tans with a natural, never-orange finish.',
    intro: [
      'Bronze Beauties started in 2018 as a mobile spray-tan business, and the tan is still the heart of the studio. Every session is a custom airbrush application by Samantha, matched to your skin tone and the depth of glow you want, from a soft sun-kissed warmth to a deep vacation bronze.',
      'Our solution is made with natural and organic ingredients, hydrating moisturizers, botanical extracts, vitamins and antioxidants, so your skin is nourished while it develops. It’s a sunless glow with no UV exposure and no tanning bed.',
    ],
    providers: ['samantha-camel'],
    hero: photos.sprayTanSalon,
    gallery: [photos.sprayTanResults, photos.sprayTanEditorial],
    process: [
      { title: 'Prep at home', body: 'Shower, shave and exfoliate at least 4 hours before. Arrive with clean skin: no lotion, deodorant or makeup.' },
      { title: 'Choose your glow', body: 'We talk through the occasion, your skin tone and how deep you want to go, then customize the application.' },
      { title: 'Airbrush application', body: 'A quick, even airbrush session in a private room. Bring loose, dark clothing and flip-flops to change into.' },
      { title: 'Let it develop', body: 'Stay dry until your first rinse at least 4 hours later, and no more than 24 hours. Then follow the aftercare guide.' },
    ],
    menu: [
      {
        provider: 'samantha-camel',
        items: [
          { name: 'Custom spray tan', price: 60 },
          { name: 'Moisture Lock add-on', price: 5, addOn: true, note: 'Mixed into your solution to help prolong your tan.' },
          { name: 'Spray tan package: 4 tans', price: 140, note: 'Use within 60 days of purchase. Purchased in the studio.' },
        ],
      },
    ],
    prep: [
      'Shower, shave and exfoliate at least 4 hours before your appointment so your pores have time to close.',
      'Use an oil-free exfoliator. Oils create a barrier the solution can’t absorb through.',
      'Arrive with clean skin: no lotions, deodorant, perfume or makeup.',
      'Book waxing, nails, facials and massages before your tan. Wax at least 24 hours ahead.',
      'Bring loose, dark clothing and flip-flops. Skip denim, leggings and tight bras or underwear.',
    ],
    aftercare: [
      'Stay away from all moisture (showers, workouts, cleaning, lotions) until your first rinse.',
      'Take your first rinse at least 4 hours after your appointment, and no more than 24 hours after.',
      'Rinse with warm water, a gentle natural body wash and the palms of your hands. Pat dry, don’t rub.',
      'Keep your hair dry for 8 hours.',
      'Moisturize morning and night with an oil-free moisturizer.',
      'Skip swimming, long baths, steam rooms, saunas and anything that exfoliates until you’re ready to say goodbye.',
    ],
    faqs: [
      {
        q: 'Will my spray tan look orange?',
        a: 'No. Every tan is custom-mixed and applied by hand, and the solution is formulated for a natural bronze. Following the prep steps (clean, exfoliated, oil-free skin) is the biggest factor in an even result.',
      },
      {
        q: 'What should I wear to my spray tan?',
        a: 'Whatever you’re comfortable tanning in. Most clients tan without a bra; a strapless bra or bandeau works if you prefer. Afterward, change into loose, dark clothing and flip-flops: no denim, leggings, socks or tight straps until your first rinse.',
      },
      {
        q: 'When can I shower after my spray tan?',
        a: 'Wait at least 4 hours, and don’t go more than 24 hours. Use warm water and a gentle body wash, rinse with your palms, and pat dry. Some bronzer rinsing away is completely normal.',
      },
      {
        q: 'How far ahead should I tan before an event?',
        a: 'Book your tan after your other beauty services and give it time to develop and get your first rinse in before the big day. Not sure about timing? Call or text and Samantha will help you plan it.',
      },
      {
        q: 'Is spray tanning safer than a tanning bed?',
        a: 'Spray tanning doesn’t involve UV radiation, which is why dermatologists recommend sunless tanning over tanning beds. Keep wearing sunscreen outdoors, though: a spray tan doesn’t protect your skin from the sun.',
      },
    ],
    related: ['facials', 'lashes', 'teeth-whitening'],
  },
  {
    slug: 'lashes',
    name: 'Lashes',
    shortName: 'Lashes',
    eyebrow: 'Lashes that lift you up',
    h1: 'Lash extensions, lifts and clusters in Elyria',
    metaTitle: 'Lash Extensions & Lash Lifts in Elyria, OH',
    metaDescription:
      'Classic, hybrid and volume lash extensions, Korean lash lift & tint, and cluster lashes at Bronze Beauties Beauty Bar in Elyria, Ohio. Book with Samantha or Jazzmine.',
    lede: 'Classic, hybrid or volume extensions, a Korean lift and tint, or quick cluster lashes for a fresh-faced flutter.',
    teaser: 'Classic, hybrid and volume sets, lifts and clusters.',
    intro: [
      'Whether you want wake-up-ready extensions or a low-maintenance lift for your own lashes, there’s a lash service here for every routine. Samantha creates full classic, hybrid and volume extension sets and Korean lash lifts with tint. Jazzmine offers cluster lashes, a lighter-commitment option that lasts up to two weeks.',
      'Every set is mapped to your eye shape and the look you want, from natural and wispy to full and dramatic.',
    ],
    providers: ['samantha-camel', 'jazzmine-villegas'],
    hero: lashWork[0],
    gallery: lashWork,
    process: [
      { title: 'Arrive bare', body: 'Come with clean lashes and no eye makeup so the adhesive or lift solution bonds properly.' },
      { title: 'Map your look', body: 'We choose length, curl and fullness together based on your eye shape and everyday style.' },
      { title: 'Relax', body: 'You’ll lie back with your eyes closed while each lash is applied or lifted. Many clients fall asleep.' },
      { title: 'Maintain', body: 'Keep extensions full with fills every 2–3 weeks. A lash lift lasts about 5–8 weeks.' },
    ],
    menu: [
      {
        title: 'Lash extensions & lifts',
        provider: 'samantha-camel',
        items: [
          { name: 'Full set: classic, hybrid or volume', price: 120, note: 'Please arrive with no eye makeup.' },
          { name: '2-week lash fill', price: 75, note: 'Requires at least 50% of your lashes remaining.' },
          { name: '3-week lash fill', price: 80, note: 'Requires at least 50% of your lashes remaining.' },
          { name: 'Lash removal', price: 25, addOn: true },
          { name: 'Korean lash lift & tint', price: 65, note: 'A gentle, cysteamine-based lift from the root. Lasts 5–8 weeks.' },
        ],
      },
      {
        title: 'Cluster lashes',
        provider: 'jazzmine-villegas',
        items: [
          {
            name: 'Cluster lashes',
            price: 50,
            note: 'Semi-permanent clusters applied to your natural lashes, from natural to volume. Not extensions; lasts up to 2 weeks with care.',
          },
        ],
      },
    ],
    prep: [
      'Arrive with clean lashes and no mascara, liner or eye makeup.',
      'Skip caffeine right before if you tend to get fluttery eyes. You’ll be lying still with your eyes closed.',
      'Remove contact lenses before your appointment.',
    ],
    aftercare: [
      'Keep lashes dry for the first 24 hours.',
      'Avoid oil-based cleansers and makeup removers around the eyes.',
      'Brush extensions gently each morning with a clean spoolie.',
      'Don’t pull or pick. Let natural shedding happen and book fills on schedule.',
    ],
    faqs: [
      {
        q: 'What’s the difference between classic, hybrid and volume?',
        a: 'Classic places one extension on each natural lash for a clean, mascara-like look. Volume uses lightweight fans of several extensions per lash for maximum fullness. Hybrid mixes both for texture. Samantha will recommend a style based on your natural lashes.',
      },
      {
        q: 'What counts as a fill?',
        a: 'A fill refreshes your set by replacing grown-out extensions and filling empty spaces. You need at least 50% of your extensions remaining for it to count as a fill; otherwise it’s booked as a full set.',
      },
      {
        q: 'Are cluster lashes the same as extensions?',
        a: 'No. Clusters are small bundles applied to your natural lashes. They’re quicker to apply and last up to two weeks with proper care, which makes them great for events or trying out a fuller look.',
      },
      {
        q: 'How long does a Korean lash lift last?',
        a: 'Typically 5–8 weeks, as your natural lashes grow and shed. The tint deepens your own lashes so you can skip mascara.',
      },
    ],
    related: ['facials', 'waxing', 'organic-spray-tanning'],
  },
  {
    slug: 'facials',
    name: 'Facials & Skincare',
    shortName: 'Facials',
    eyebrow: 'Skin that glows naturally',
    h1: 'Facials and dermaplaning in Elyria, Ohio',
    metaTitle: 'Facials & Dermaplaning in Elyria, OH',
    metaDescription:
      'Signature, oxygen, peptide, microdermabrasion and hydrodermabrasion facials plus dermaplaning, customized to your skin. Book with Samantha at Bronze Beauties in Elyria.',
    lede: 'Results-driven facials built around your skin that day, from a quick lunch-break glow to a full hydrodermabrasion.',
    teaser: 'Facials, dermaplaning and clean skincare rituals.',
    intro: [
      'Every facial at Bronze Beauties starts with your skin: what it needs today, what you want it to do, and what’s been going on with it. Samantha combines clean, skin-friendly products with professional techniques such as enzymatic exfoliation, high frequency, LED, microdermabrasion and hydrodermabrasion, then finishes with hot towels and a relaxing massage.',
      'Short on time? The On-the-Go Facial packs a double cleanse, exfoliation and extractions into a quick visit. Want the full reset? Choose the Hydrodermabrasion or Peptide Tightening facial.',
    ],
    providers: ['samantha-camel'],
    hero: photos.facial,
    gallery: [],
    process: [
      { title: 'Skin consultation', body: 'A quick conversation about your concerns, routine and goals so the treatment fits your skin.' },
      { title: 'Cleanse & exfoliate', body: 'A double cleanse followed by enzymatic, mechanical or water-based exfoliation, depending on the facial.' },
      { title: 'Treat', body: 'Extractions, masks, serums and technology like high frequency or LED, tailored to what your skin needs.' },
      { title: 'Finish & protect', body: 'Moisturizer and SPF, with a scalp and shoulder massage to send you out relaxed.' },
    ],
    menu: [
      {
        provider: 'samantha-camel',
        items: [
          { name: 'On-the-Go Facial', price: 60, note: 'Double cleanse, exfoliation, extractions, hot towels, steam, serum, moisturizer and SPF.' },
          { name: 'Signature Facial', price: 75, note: 'Double cleanse, enzymatic exfoliation, hot towels, steam, high frequency and a scalp & shoulder massage.' },
          { name: 'Gentleman’s Facial', price: 80, note: 'Tailored to men’s skin, shaving irritation and environmental stress. Deep pore cleanse, exfoliation and custom mask.' },
          { name: 'Dermaplaning Facial', price: 80, note: 'Removes dead skin and peach fuzz with a sterile blade. Includes cleansing, extractions, LED and massage.' },
          { name: 'Oxygen Brightening Facial', price: 95, note: 'Oxygen, plant-derived stem cells, peptides and enzymatic botanicals to brighten. Add dermaplaning for $20.' },
          { name: 'Microdermabrasion Facial', price: 95, note: 'Exfoliates the outer layer of dead skin for a smoother, brighter, more even complexion.' },
          { name: 'Peptide Tightening Facial', price: 130, note: 'A firming peptide and antioxidant treatment. Includes dermaplaning if you’re a good candidate.' },
          { name: 'Hydrodermabrasion Facial', price: 150, note: 'Deep cleansing, gentle exfoliation and intense hydration with water-based technology. No downtime.' },
        ],
      },
    ],
    prep: [
      'Skip retinoids and exfoliating acids for 2–3 days before your facial.',
      'Come with a clean face if you can. If not, we’ll take care of it.',
      'Let us know about any new medications, sensitivities or recent treatments.',
    ],
    aftercare: [
      'Wear SPF daily, especially after dermaplaning, microdermabrasion or peels.',
      'Skip makeup for the rest of the day if you can, so your skin can breathe.',
      'Hold off on harsh exfoliants, saunas and intense workouts for 24 hours.',
    ],
    faqs: [
      {
        q: 'Which facial should I book?',
        a: 'For a first visit, the Signature Facial is a great all-rounder. Choose dermaplaning for smoothness and makeup that sits beautifully, Oxygen Brightening for dullness, Microdermabrasion for texture and uneven tone, and Hydrodermabrasion when you want the deepest clean and the most hydration. Not sure? Book the Signature and Samantha will guide you.',
      },
      {
        q: 'Is dermaplaning safe? Will my hair grow back thicker?',
        a: 'Dermaplaning is performed by hand with a sterile blade and removes dead skin and fine vellus hair (“peach fuzz”). The hair grows back the same; it doesn’t become thicker or darker.',
      },
      {
        q: 'Is there downtime?',
        a: 'Most facials have no downtime. You may look a little flushed for an hour or two after extractions or exfoliation. Wear SPF afterward.',
      },
      {
        q: 'Do you offer facials for men?',
        a: 'Yes. The Gentleman’s Facial is tailored to men’s skin, focusing on shaving irritation, congestion and environmental stress.',
      },
    ],
    related: ['botox-fillers', 'lashes', 'waxing'],
  },
  {
    slug: 'botox-fillers',
    name: 'Botox & Dermal Fillers',
    shortName: 'Botox & Fillers',
    eyebrow: 'A little enhancement, a lot of confidence',
    h1: 'Botox and lip filler in Elyria, Ohio',
    metaTitle: 'Botox & Lip Filler in Elyria, OH',
    metaDescription:
      'Botox, lip flips, lip filler and underarm sweat treatment by Alanna Williams, RN, of KKJ Aesthetics at Bronze Beauties Beauty Bar in Elyria, Ohio. Natural-looking results.',
    lede: 'Natural-looking Botox and dermal fillers from a registered nurse, designed to enhance your features, never change them.',
    teaser: 'Botox, lip flips and lip filler with a registered nurse.',
    intro: [
      'Alanna Williams is a registered nurse and the founder of KKJ Aesthetics. From her suite at Bronze Beauties she offers Botox for frown lines, forehead lines, crow’s feet, lip lines and the jaw, plus lip flips, lip filler and Botox for underarm sweating.',
      'Every treatment starts with your goals and your medical history, and is planned to keep you looking like yourself: refreshed, smoother and more confident.',
    ],
    providers: ['alanna-williams'],
    hero: portraits.alanna,
    gallery: [],
    process: [
      { title: 'Consultation', body: 'Talk through your goals, areas of concern, medical history, medications, allergies and any past cosmetic treatments.' },
      { title: 'Your plan', body: 'Alanna recommends the areas and amount that fit your goals, and confirms your price before you start.' },
      { title: 'Treatment', body: 'Quick, precise injections. Most Botox areas take about 15 minutes; lip filler takes about an hour.' },
      { title: 'Follow-up', body: 'Botox settles over the following days. A follow-up visit lets Alanna check your results.' },
    ],
    menu: [
      {
        title: 'Botox',
        provider: 'alanna-williams',
        items: [
          { name: 'Consultation', note: 'Goals, medical history, medications, allergies and past treatments. A $25 deposit holds your spot.' },
          { name: 'Frown lines (glabellar)', note: 'Typically 10–20 units. Priced by units at your appointment.' },
          { name: 'Forehead lines', note: 'Typically 10–30 units.' },
          { name: 'Crow’s feet', note: 'Typically 6–12 units.' },
          { name: 'Lip lines', note: 'Smoker’s or straw lines. Typically 2–10 units.' },
          { name: 'Masseter & temporalis (jaw)', note: 'For jaw clenching and teeth grinding. Typically 25–30 units per side.' },
          { name: 'Lip flip', price: 120, note: 'A few units above the lip for a softer, fuller-looking upper lip.' },
          { name: 'Underarm sweating (hyperhidrosis)', price: 500, note: 'Starting price. Usually about 50 units per side.' },
        ],
      },
      {
        title: 'Dermal filler',
        provider: 'alanna-williams',
        items: [{ name: 'Lip filler', price: 450, note: 'Enhances lip volume, shape and symmetry. About 60 minutes.' }],
      },
      {
        title: 'Botox parties',
        provider: 'alanna-williams',
        items: [
          {
            name: 'Host a Botox party',
            note: 'Gather at least 5 friends seeking treatment for a 2-hour group appointment. $50 flat hosting rate.',
          },
        ],
      },
    ],
    prep: [
      'Book a consultation first if you’re new to injectables.',
      'Tell Alanna about any medications, supplements, allergies and recent cosmetic treatments.',
      'Come with a clean face if you can, especially for lip filler.',
    ],
    aftercare: [
      'Follow the aftercare instructions Alanna gives you for your treatment.',
      'Don’t rub or massage treated areas unless you’re told to.',
      'Reach out to Alanna through KKJ Aesthetics with any questions after your visit.',
    ],
    faqs: [
      {
        q: 'Who performs Botox and filler at Bronze Beauties?',
        a: 'Alanna Williams, a registered nurse and the founder of KKJ Aesthetics. She runs her own suite inside Bronze Beauties and books through her own booking page.',
      },
      {
        q: 'How much does Botox cost?',
        a: 'Botox is priced by the number of units your areas need, so Alanna confirms your price at your consultation. Each area on the menu lists a typical unit range. A lip flip is $120 and lip filler is $450.',
      },
      {
        q: 'Will I still look like myself?',
        a: 'That’s the goal. Alanna focuses on enhancing your natural features, so you look refreshed and confident, not overdone.',
      },
      {
        q: 'What’s the difference between a lip flip and lip filler?',
        a: 'A lip flip uses a few units of Botox to relax the muscle above your lip so it rolls slightly outward. Lip filler adds actual volume and shape with dermal filler.',
      },
      {
        q: 'Can I host a Botox party?',
        a: 'Yes. Gather at least 5 friends who want treatment and pick a date. There’s a $50 flat hosting rate, and the appointment runs about 2 hours.',
      },
    ],
    related: ['facials', 'lashes', 'teeth-whitening'],
    priceSummary: 'Priced by treatment',
  },
  {
    slug: 'waxing',
    name: 'Waxing',
    shortName: 'Waxing',
    eyebrow: 'Smooth, start to finish',
    h1: 'Brazilian, brow and full-body waxing in Elyria',
    metaTitle: 'Brazilian, Brow & Full-Body Waxing in Elyria, OH',
    metaDescription:
      'Brazilian, bikini, brow, facial and full-body waxing with Jazzmine at Bronze Beauties Beauty Bar in Elyria, Ohio. Comfortable, judgment-free and thorough.',
    lede: 'Brazilians, brows and everything in between, in a calm, private suite where you’ll never feel rushed or judged.',
    teaser: 'Brazilians, brows and full-body waxing.',
    intro: [
      'Jazzmine specializes in full-body waxing, from brow shaping and facial waxing to bikini and Brazilian services. Her suite is designed to feel comfortable and private, with time built in so nothing feels rushed.',
      'Waxing removes hair from the root, so you stay smooth far longer than with shaving, often 2 to 6 weeks. With regular appointments, regrowth tends to come in finer and softer and the experience gets more comfortable.',
    ],
    providers: ['jazzmine-villegas'],
    hero: portraits.jazzmine,
    gallery: [],
    process: [
      { title: 'Grow it out', body: 'Let hair grow to about ¼ inch (roughly 2–3 weeks after shaving) so the wax can grip it properly.' },
      { title: 'Quick consult', body: 'Tell Jazzmine the look you want: a full Brazilian, a landing strip, a clean bikini line or a brow shape.' },
      { title: 'Wax & tidy', body: 'Precise, efficient waxing, with trimming and tweezing to finish. Brazilians include extractions.' },
      { title: 'Soothe', body: 'Calming post-wax care. Some redness for a few minutes to a few hours is normal.' },
    ],
    menu: [
      {
        title: 'Bikini & Brazilian',
        provider: 'jazzmine-villegas',
        items: [
          { name: 'Brazilian wax: first visit', price: 45, note: 'Front, back and in-between, with extractions. A landing strip or triangle on request.' },
          { name: 'Brazilian wax: returning clients', price: 58 },
          { name: 'Full bikini', price: 50, note: 'Front with optional customization; no butt strip. Extractions included.' },
          { name: 'Bikini line', price: 43, note: 'Outside the underwear line, about 2–3 fingers wide.' },
          { name: 'Full butt', price: 28 },
          { name: 'Butt strip', price: 20 },
        ],
      },
      {
        title: 'Face & brows',
        provider: 'jazzmine-villegas',
        items: [
          { name: 'Eyebrows', price: 20, note: 'Consultation, shaping, waxing, trimming and tweezing.' },
          { name: 'Full face', price: 52, note: 'Brows, hairline, nose, sideburns, cheeks, upper and lower lip and chin.' },
          { name: 'Upper lip', price: 8 },
          { name: 'Chin', price: 10 },
          { name: 'Chin & neck', price: 15 },
          { name: 'Cheeks', price: 10 },
        ],
      },
      {
        title: 'Body',
        provider: 'jazzmine-villegas',
        items: [
          { name: 'Underarms', price: 22 },
          { name: 'Stomach', price: 35 },
          { name: 'Stomach strip', price: 12 },
          { name: 'Chest (full)', price: 35 },
          { name: 'Back: full', price: 65 },
          { name: 'Back: upper', price: 35 },
          { name: 'Back: lower', price: 30 },
          { name: 'Inner thigh', price: 20 },
          { name: 'Full leg', price: 85 },
          { name: 'Upper legs', price: 50 },
          { name: 'Lower legs', price: 40 },
        ],
      },
    ],
    prep: [
      'Let hair grow to about ¼ inch (2–3 weeks after shaving).',
      'Gently exfoliate 1–2 days before, not the day of.',
      'Skip lotions and oils on the area the day of your appointment.',
      'Planning a spray tan? Wax at least 24 hours before tanning.',
    ],
    aftercare: [
      'Avoid hot baths, saunas, tanning and intense workouts for 24 hours.',
      'Wear loose, breathable clothing after bikini and Brazilian services.',
      'Start gentle exfoliation a few days later to help prevent ingrown hairs.',
    ],
    faqs: [
      {
        q: 'Does waxing hurt?',
        a: 'Everyone’s tolerance is different, but it’s generally very well tolerated. Expect a quick sting or tingle for a few seconds as the wax is removed. It gets noticeably easier when you stay on a regular schedule, which is why we recommend keeping up with bikini and Brazilian appointments.',
      },
      {
        q: 'How long do results last?',
        a: 'Because hair is removed from the root, most clients stay smooth for 2 to 6 weeks, depending on the area and your hair growth cycle.',
      },
      {
        q: 'Will my hair grow back thicker?',
        a: 'No. Waxing tends to make regrowth finer and softer over time. Shaving blunts the hair at skin level, which is why stubble can feel coarse.',
      },
      {
        q: 'Is waxing better than shaving for ingrown hairs?',
        a: 'Usually, yes. Waxed hair grows back with a tapered tip that’s less likely to get trapped under the skin. Light exfoliation between appointments helps even more.',
      },
    ],
    related: ['lashes', 'facials', 'organic-spray-tanning'],
  },
  {
    slug: 'nails',
    name: 'Nails',
    shortName: 'Nails',
    eyebrow: 'Flawless basics, next-level art',
    h1: 'Acrylic, Gel-X and custom nail art in Elyria',
    metaTitle: 'Acrylic Nails, Gel-X & Nail Art in Elyria, OH',
    metaDescription:
      'Acrylic sets and fills, Gel-X, builder gel, pedicures, acrylic toes and custom nail art by Jennifer of Nailed It By Jenny and Shaneece of Beauty By Nini in Elyria, Ohio.',
    lede: 'Clean solid sets or full custom art with gems, florals, chrome and hand-painted detail. Your nails are in the right hands.',
    teaser: 'Acrylics, Gel-X, builder gel and custom art.',
    intro: [
      'Two nail artists work from their own suites at Bronze Beauties. Jennifer Wiseman, a licensed nail technician, runs Nailed It By Jenny: from a crisp solid-color set to a fully custom design with gems, charms, florals and line work, every set is built to last and made to be noticed.',
      'Shaneece of Beauty By Nini brings 7 years of experience with acrylic sets, builder gel, manicures, acrylic toes and foot spas, plus kids’ sets for ages 3 to 13 and acrylics for seniors.',
      'The portfolio photos on this page are Jennifer’s work.',
    ],
    providers: ['jennifer-wiseman', 'shaneece'],
    hero: nailWork[0],
    gallery: nailWork,
    process: [
      { title: 'Pick your length & shape', body: 'Short, medium or long; square, coffin, almond and more. Bring inspiration photos if you have them.' },
      { title: 'Choose your design level', body: 'Solid color, minimal design or full design. Design level and length set your price.' },
      { title: 'Build & shape', body: 'Careful prep and a strong, balanced structure, whether it’s acrylic, Gel-X or builder gel.' },
      { title: 'Finish & maintain', body: 'Book a fill to keep your set fresh, or a soak-off when you’re ready for something new.' },
    ],
    menu: [
      {
        title: 'Acrylic full sets',
        provider: 'jennifer-wiseman',
        items: [
          { name: 'Short full set: solid color', price: 55 },
          { name: 'Short full set: minimal design', price: 65 },
          { name: 'Short full set: full design', price: 70 },
          { name: 'Medium full set: solid color', price: 60 },
          { name: 'Medium full set: minimal design', price: 65 },
          { name: 'Medium full set: full design', price: 75 },
          { name: 'Long full set: solid color', price: 70 },
          { name: 'Long full set: minimal design', price: 75 },
          { name: 'Long full set: full design', price: 80 },
        ],
      },
      {
        title: 'Fills, gel & extras',
        provider: 'jennifer-wiseman',
        items: [
          { name: 'Fill: solid color or minimal design', price: 50 },
          { name: 'Fill: full design', price: 60 },
          { name: 'Gel-X full set', price: 70 },
          { name: 'Builder gel manicure', price: 40 },
          { name: 'Gel manicure', price: 30 },
          { name: 'Men’s manicure', price: 30 },
          { name: 'Soak-off', price: 20, addOn: true },
        ],
      },
      {
        title: 'Pedicures & toes',
        provider: 'jennifer-wiseman',
        items: [
          { name: 'Gel pedicure', price: 50 },
          { name: 'Jelly mask pedicure', price: 60 },
          { name: 'Acrylic toes', price: 50 },
          { name: 'Toe polish change', price: 20, addOn: true },
        ],
      },
      {
        title: 'Acrylic sets & fills',
        provider: 'shaneece',
        items: [
          { name: 'Short full set: solid color', price: 55 },
          { name: 'Medium full set: solid color', price: 65 },
          { name: 'Long full set: solid color', price: 75 },
          { name: 'XL long full set: solid color', price: 85 },
          { name: 'Fill-in', price: 45, note: 'Plain polish only.' },
          { name: 'Acrylic overlay', price: 50 },
          { name: 'Senior acrylics (60+)', price: 40 },
        ],
      },
      {
        title: 'Gel & manicures',
        provider: 'shaneece',
        items: [
          { name: 'Builder gel', price: 45, note: 'Solid color. Add length for $10.' },
          { name: 'Builder gel fill-in', price: 35, note: 'Solid color.' },
          { name: 'Manicure', price: 40 },
          { name: 'Gel polish change', price: 25 },
          { name: 'Soak-off', price: 25, addOn: true },
          { name: 'Nail fix', price: 10, addOn: true },
        ],
      },
      {
        title: 'Toes & foot spa',
        provider: 'shaneece',
        items: [
          { name: 'Foot spa', price: 50 },
          { name: 'Gel toes (dry pedicure)', price: 30 },
          { name: 'Acrylic toes: plain', price: 55 },
          { name: 'Acrylic toes: design or French tip', price: 65 },
          { name: 'Acrylic big toe with gel polish', price: 40 },
          { name: 'Acrylic big toe fill with French tip', price: 35 },
        ],
      },
      {
        title: 'Nail art & extras',
        provider: 'shaneece',
        items: [
          { name: 'Minimal design or French tip', price: 10, addOn: true, note: 'Design on 2–4 nails.' },
          { name: 'Nail art on every nail', price: 20, addOn: true, note: 'Gems and charms not included.' },
          { name: 'Charms, gems or junk nails', price: 10, addOn: true, note: 'A few accent nails. Full bling on every nail is booked as nail art.' },
        ],
      },
      {
        title: 'Kids’ nails',
        provider: 'shaneece',
        items: [
          { name: 'Kids’ acrylic nails', price: 50, note: 'Ages 8–13, with designs. Gems and 3D art are extra.' },
          { name: 'Kids’ gel manicure', price: 20, note: 'Ages 3–13.' },
          { name: 'Kids’ gel toes (dry pedicure)', price: 20 },
        ],
      },
    ],
    aftercare: [
      'Use cuticle oil daily to keep the nail and surrounding skin healthy.',
      'Wear gloves for cleaning and dishes.',
      'Don’t pick or peel. Book a soak-off to protect your natural nails.',
      'Book fills about every 2–3 weeks to keep your set balanced.',
    ],
    faqs: [
      {
        q: 'Is there a deposit?',
        a: 'Jennifer asks for a $10 deposit when you book to secure your appointment, and it goes toward your service. Shaneece’s booking page shows any deposit or policy before you confirm.',
      },
      {
        q: 'Do you do kids’ nails?',
        a: 'Yes. Shaneece offers kids’ gel manicures and gel toes for ages 3–13 and kids’ acrylic sets with designs for ages 8–13.',
      },
      {
        q: 'What’s the difference between acrylic, Gel-X and builder gel?',
        a: 'Acrylic is a durable sculpted enhancement, great for length and bold designs. Gel-X uses soft-gel tips for a lightweight full set. Builder gel adds strength over your natural nails for a natural-length manicure that lasts.',
      },
      {
        q: 'How do I choose between minimal and full design?',
        a: 'Minimal design covers simple accents such as a French tip, a few accent nails or light detail. Full design is for detailed art across the set: charms, florals, 3D work and hand-painted designs.',
      },
      {
        q: 'Should I do my nails before or after a spray tan?',
        a: 'Before. Book nails ahead of your spray tan so the tan isn’t disturbed and there’s no residue on fresh polish.',
      },
    ],
    related: ['hair-braiding', 'organic-spray-tanning', 'lashes'],
  },
  {
    slug: 'hair-braiding',
    name: 'Hair Braiding',
    shortName: 'Braids',
    eyebrow: 'Neat parts, lasting style',
    h1: 'Knotless braids and hair braiding in Elyria, Ohio',
    metaTitle: 'Knotless Braids & Hair Braiding in Elyria, OH',
    metaDescription:
      'Knotless, Fulani, feed-in and kids’ braids by Shaneece, a licensed braider, at Bronze Beauties Beauty Bar in Elyria, Ohio. Braiding hair included on most knotless styles.',
    lede: 'Knotless, Fulani, feed-in and natural-hair styles for adults and kids, from a licensed braider who takes pride in every part.',
    teaser: 'Knotless, Fulani, feed-in and kids’ braids.',
    intro: [
      'Shaneece is a licensed braider and the owner of Beauty By Nini. She braids knotless styles in large, medium and smedium sizes, Fulani and tribal braids, feed-in and French braids, crochet, and men’s singles and twists, plus a full menu of kids’ styles.',
      'Synthetic braiding hair is included on most knotless and Fulani styles, so you can just show up. Each service on the menu notes what’s included.',
    ],
    providers: ['shaneece'],
    hero: portraits.shaneece,
    gallery: [],
    process: [
      { title: 'Pick your style', body: 'Choose the style, size and length. Check the menu note to see whether braiding hair is included.' },
      { title: 'Arrive ready', body: 'Unless Shaneece tells you otherwise, come with your hair washed, detangled and fully dry.' },
      { title: 'Settle in', body: 'Bigger styles take time, from about 1 hour for feed-ins to 5–7 hours for smedium knotless. Bring a snack and a charger.' },
      { title: 'Keep it fresh', body: 'Wrap your braids at night and book a knotless touch-up to extend your style.' },
    ],
    menu: [
      {
        title: 'Knotless & Fulani',
        provider: 'shaneece',
        items: [
          { name: 'Large knotless braids', price: 110, note: 'Hair included.' },
          { name: 'Medium knotless braids', price: 200, note: 'Synthetic hair included.' },
          { name: 'Smedium knotless braids', price: 270, note: 'Synthetic hair included, 26 inches.' },
          { name: 'Shoulder or bob-length knotless', price: 140, note: 'Synthetic hair included.' },
          { name: 'Fulani / tribal braids: medium', price: 165, note: 'Synthetic hair included.' },
          { name: 'Knotless touch-up', price: 60 },
        ],
      },
      {
        title: 'Braided styles',
        provider: 'shaneece',
        items: [
          { name: 'Two French braids', price: 30 },
          { name: 'Feed-in French braids', price: 40 },
          { name: 'Front half braided', price: 40 },
          { name: 'Braids to the scalp', price: 55 },
          { name: 'Crochet', price: 70, note: 'Hair not included.' },
          { name: 'Men’s singles or twists: shoulder length', price: 70 },
          { name: 'Men’s singles or twists: mid-back or longer', price: 85 },
          { name: 'Add boho to braids', price: 40, addOn: true },
          { name: 'Hair take-down', price: 65, addOn: true, note: 'Price may vary.' },
        ],
      },
      {
        title: 'Kids’ braids',
        provider: 'shaneece',
        items: [
          { name: 'Kids’ front half braided', price: 30, note: '4–8 braids in front on natural hair. Ages 3–13.' },
          { name: 'Kids’ braided ponytail', price: 50, note: 'Ages 3–12.' },
          { name: 'Kids’ natural hair braids', price: 55, note: 'Ages 3–10.' },
          { name: 'Kids’ natural hair with beads', price: 70, note: 'Beads and accessories included.' },
          { name: 'Kids’ large knotless', price: 90, note: 'Ages 3–16. Synthetic hair included.' },
          { name: 'Kids’ medium knotless', price: 115, note: 'Ages 3–16. Synthetic hair included.' },
          { name: 'Kids’ shoulder or bob-length knotless', price: 125 },
          { name: 'Kids’ Fulani / tribal braids', price: 125, note: 'Ages 3–12.' },
          { name: 'Kids’ smedium knotless', price: 150, note: 'Ages 3–16. Synthetic hair included.' },
          { name: 'Kids’ small knotless', price: 180, note: 'Ages 5–16. Hair included.' },
        ],
      },
    ],
    prep: [
      'Wash, detangle and fully dry your hair before your appointment unless you’ve arranged otherwise.',
      'Skip heavy oils and products on the day.',
      'For crochet styles, bring your hair. It isn’t included.',
    ],
    aftercare: [
      'Sleep in a satin scarf or bonnet to keep braids neat and reduce frizz.',
      'Keep your scalp clean and lightly moisturized.',
      'Don’t leave braids in too long. Book a touch-up or take-down when your new growth shows.',
    ],
    faqs: [
      {
        q: 'Is braiding hair included?',
        a: 'Synthetic braiding hair is included on most knotless and Fulani styles, for adults and kids. Crochet hair isn’t included. Each service on the menu says what’s included.',
      },
      {
        q: 'How long does a braiding appointment take?',
        a: 'Anywhere from about 40 minutes for two French braids to 5–7 hours for medium or smedium knotless. The booking page shows the time for each style.',
      },
      {
        q: 'Do you braid kids’ hair?',
        a: 'Yes. Shaneece has a full kids’ menu for ages 3–16: knotless, Fulani, natural-hair braids with or without beads, braided ponytails and front-half styles.',
      },
      {
        q: 'What’s the difference between knotless and traditional box braids?',
        a: 'Knotless braids start with your natural hair and gradually feed in braiding hair, so there’s no knot at the root. They’re lighter, lie flatter and put less tension on your scalp.',
      },
    ],
    related: ['nails', 'lashes', 'waxing'],
  },
  {
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    shortName: 'Teeth Whitening',
    eyebrow: 'A brighter smile, one session',
    h1: 'Cosmetic teeth whitening in Elyria, Ohio',
    metaTitle: 'Teeth Whitening in Elyria, OH',
    metaDescription:
      'Cosmetic teeth whitening sessions with Samantha at Bronze Beauties Beauty Bar in Elyria, Ohio. A brighter smile in one comfortable visit.',
    lede: 'A comfortable, one-visit whitening session to brighten everyday staining from coffee, tea and wine.',
    teaser: 'A brighter smile in a single, comfortable session.',
    intro: [
      'Coffee, tea, wine and everyday life all leave their mark on your smile. A cosmetic whitening session with Samantha is a simple, comfortable way to brighten it, with visible results after one visit.',
      'Results vary from person to person because everyone’s teeth and habits are different. We’ll talk through what to expect at the start of your appointment.',
    ],
    providers: ['samantha-camel'],
    hero: photos.teeth2,
    gallery: [photos.teeth1, photos.teeth2],
    process: [
      { title: 'Consultation', body: 'A quick chat about your goals and any sensitivity, so the session is tailored to you.' },
      { title: 'Prep', body: 'Your teeth are prepped so the whitening gel can work evenly.' },
      { title: 'Whitening session', body: 'Sit back and relax while the whitening treatment works.' },
      { title: 'Rinse & reveal', body: 'Rinse and see your brighter smile, with tips to keep it that way.' },
    ],
    menu: [
      {
        provider: 'samantha-camel',
        items: [{ name: 'Teeth whitening session', price: 100, note: 'Price is per session. All sales are final.' }],
      },
    ],
    aftercare: [
      'For the first 24–48 hours, limit coffee, tea, red wine, dark sauces and smoking.',
      'Drink staining beverages through a straw when you can.',
      'Keep up with brushing, flossing and regular dental checkups.',
    ],
    faqs: [
      {
        q: 'How long do results last?',
        a: 'With good care, many clients enjoy a brighter smile for months. How long it lasts depends on your habits: coffee, tea, wine and smoking all bring stains back faster.',
      },
      {
        q: 'Does it hurt? Are there side effects?',
        a: 'Most clients feel no discomfort. Some experience slight, temporary sensitivity.',
      },
      {
        q: 'Can anyone get their teeth whitened?',
        a: 'Almost everyone can. Whitening works on natural enamel, not crowns, veneers or fillings. We’ll confirm you’re a good fit during your consultation. If you have dental concerns, check with your dentist first.',
      },
    ],
    related: ['organic-spray-tanning', 'facials', 'lashes'],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Lowest listed price among items (ignoring add-ons unless that's all there is). */
export const minPrice = (items: MenuItem[]) => {
  const priced = items.filter((i): i is MenuItem & { price: number } => i.price !== undefined);
  const main = priced.filter((i) => !i.addOn);
  return Math.min(...(main.length ? main : priced).map((i) => i.price));
};

export const fromPrice = (s: Service) => minPrice(s.menu.flatMap((g) => g.items));

/** "from $55", or the service's own price summary when it's priced at the appointment. */
export const fromLabel = (s: Service) => s.priceSummary ?? `from $${fromPrice(s)}`;
