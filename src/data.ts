export const whatsapp = 'https://wa.me/2347035932509';

export type ProductImage = { src: string; alt: string };
export type Product = {
  slug: string;
  name: string;
  category: 'Food & Treats' | 'Beads';
  description: string;
  detailDescription: string;
  image: string;
  gallery: ProductImage[];
  makes: string[];
  options: string[];
  perfectFor: string;
  delivery: string;
  orderAhead: string;
  customDesigns: string;
  payment: string;
};

const photos = (
  folder: string,
  names: string[],
  subject: string,
): ProductImage[] =>
  names.map((name, index) => ({
    src: `/images/${folder}/${name}`,
    alt: `${subject} — photo ${index + 1}`,
  }));

export const products: Product[] = [
  {
    slug: 'cakes-pastries',
    name: 'Cakes & Pastries',
    category: 'Food & Treats',
    description:
      "Birthday and celebration cakes made to order, plus pastries for gifts, surprises and get-togethers. Tell us the occasion, the colours and the message, and we'll bake it fresh for your day.",
    detailDescription:
      'Freshly baked cakes and pastries made for your occasion. Share your date, preferred size, colours and design idea, and Grace will help you plan a sweet centrepiece.',
    image: '/images/Cakes/cake-6.jpeg',
    gallery: photos(
      'Cakes',
      [
        'cake-6.jpeg',
        'cake-5.jpeg',
        'cake-7.jpeg',
        'cake-8.jpeg',
        'cakepastrie-9.jpeg',
      ],
      'Cakes and pastries',
    ),
    makes: [
      'Birthday cakes',
      'Celebration cakes',
      'Pastries',
      'Custom cake designs',
    ],
    options: ['6-inch, 8-inch, 2-tier', 'Flavours by request'],
    perfectFor:
      'Birthdays · Weddings · Anniversaries · Surprise packages · Office celebrations',
    delivery: 'Within Ibadan',
    orderAhead: 'Order a few days ahead',
    customDesigns: 'Send a picture or idea',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'breakfast',
    name: 'Breakfast',
    category: 'Food & Treats',
    description:
      "Breakfast trays and surprise packages to start someone's special day. Choose a mix of breakfast favourites and let us deliver a thoughtful morning treat.",
    detailDescription:
      'A ready-to-enjoy breakfast made fresh for gifting or a relaxed morning. Tell us the delivery date and who it is for, and we will help put together the right tray.',
    image: '/images/Break-fast/breakfast-A.jpeg',
    gallery: photos(
      'Break-fast',
      [
        'breakfast-A.jpeg',
        'breakfast-B.jpeg',
        'breakfast-C.jpeg',
        'breakfast-D.jpeg',
      ],
      'Breakfast trays',
    ),
    makes: ['Breakfast trays', 'Surprise packages', 'Breakfast plates'],
    options: ['Tray size by request', 'Menu options by request'],
    perfectFor: 'Birthdays · Anniversaries · Thank-you gifts · Slow mornings',
    delivery: 'Within Ibadan',
    orderAhead: 'Arrange your delivery date',
    customDesigns: 'Choose a personal message',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'food-packs',
    name: 'Food Packs',
    category: 'Food & Treats',
    description:
      'Packed lunches and meal packs prepared for offices, events and busy days. Ask us about meal choices and quantities for your group.',
    detailDescription:
      'Freshly prepared individual meal packs for convenient serving at work, events or at home. Share your guest count, date and preferred menu for a quote.',
    image: '/images/lunch/lunchpack-11.jpg.jpeg',
    gallery: photos(
      'lunch',
      [
        'lunchpack-11.jpg.jpeg',
        'lunchpack-12.jpeg',
        'lunchpack-13.jpeg',
        'lunchpack-14.jpeg',
        'lunch-A.jpeg',
        'luch B.jpg',
      ],
      'Food packs',
    ),
    makes: ['Packed lunches', 'Event meal packs', 'Office meals'],
    options: ['Menu by request', 'Quantity to suit your group'],
    perfectFor: 'Office lunches · Meetings · Parties · Events · Busy days',
    delivery: 'Within Ibadan',
    orderAhead: 'Share your date and guest count',
    customDesigns: 'Menu can be planned with you',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'soup-in-bowls',
    name: 'Soup in Bowls',
    category: 'Food & Treats',
    description:
      'Nigerian soups cooked with care and packed in bowls, ready for your table. Message us to ask about the soups available for your order.',
    detailDescription:
      'Home-style Nigerian soups prepared fresh and packed for easy collection or delivery. Ask about the available soups, bowl sizes and date before ordering.',
    image: '/images/soup-in-bowls/soup-11.jpeg',
    gallery: photos(
      'soup-in-bowls',
      [
        'soup-11.jpeg',
        'soup-12.jpeg',
        'soup-13.jpeg',
        'soup-14.jpeg',
        'soup-15.jpeg',
        'soupinbowl-A.jpeg',
      ],
      'Nigerian soups',
    ),
    makes: ['Nigerian soups', 'Family-size bowls', 'Freshly prepared orders'],
    options: ['Bowl sizes by request', 'Available soups vary'],
    perfectFor: 'Family meals · Hosting · Gifting · Stocking the freezer',
    delivery: 'Within Ibadan',
    orderAhead: 'Ask about availability',
    customDesigns: 'Tell us your preferred soup',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'small-chops-grills',
    name: 'Small Chops & Grills',
    category: 'Food & Treats',
    description:
      'Party-favourite small chops and grills for celebrations and gatherings. Build a tray around your event and the number of guests.',
    detailDescription:
      'A crowd-pleasing mix of small chops and grilled favourites, prepared for your celebration. Tell us what you have in mind and how many guests you are serving.',
    image: '/images/chop and grill/smallchops-11.jpeg',
    gallery: photos(
      'chop and grill',
      [
        'smallchops-11.jpeg',
        'smallchops-12.jpeg',
        'smallchops-13.jpeg',
        'smallchops-2.jpeg',
        'smallchops.jpeg',
        'chop-grill-1.jpg',
        'chop-grill-2.jpg',
        'chop-grill-3.jpg',
        'smallchops-D.jpeg',
        'smallchops-E.jpeg',
      ],
      'Small chops and grills',
    ),
    makes: ['Small chops', 'Grilled items', 'Party trays', 'Mixed platters'],
    options: ['Tray size by guest count', 'Selection by request'],
    perfectFor:
      'Birthdays · Weddings · Owambe · Office events · Family gatherings',
    delivery: 'Within Ibadan',
    orderAhead: 'Share the event date early',
    customDesigns: 'Build your platter with us',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'food-trays',
    name: 'Food Trays',
    category: 'Food & Treats',
    description:
      'Thoughtful food trays for gifting, celebrations and surprise deliveries. Share who it is for and we can help plan a memorable tray.',
    detailDescription:
      'A generous, beautifully arranged food tray prepared to make someone feel special. Menu and presentation can be discussed when you enquire.',
    image: '/images/foodtray/foodtray-11.jpg.jpeg',
    gallery: photos(
      'foodtray',
      [
        'foodtray-11.jpg.jpeg',
        'foodtray-12.jpg.jpeg',
        'foodtray-13.jpg.jpeg',
        'foodtray-4.jpg',
        'foodtray-A.jpg',
      ],
      'Food trays',
    ),
    makes: ['Food trays', 'Gift trays', 'Celebration trays'],
    options: ['Tray size by request', 'Menu planned together'],
    perfectFor:
      'Birthdays · Thank-you gifts · Celebrations · Surprise deliveries',
    delivery: 'Within Ibadan',
    orderAhead: 'Arrange your delivery date',
    customDesigns: 'Personal touches by request',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'bracelets',
    name: 'Bracelets',
    category: 'Beads',
    description:
      'Handmade bead bracelets for everyday wear, thoughtful gifts and matching sets. Ask about available styles or request your colours.',
    detailDescription:
      'Hand-strung bead bracelets made with care, from everyday pieces to coordinated gifts. Share your wrist size and preferred colour palette when you enquire.',
    image: '/images/bracelet/bracelet-1.jpg',
    gallery: photos(
      'bracelet',
      [
        'bracelet-1.jpg',
        'bracelet.jpeg',
        'bracelet-12.jpeg',
        'bracelet-13.jpeg',
        'bracelet-14.jpeg',
        'handbead-A.jpeg',
      ],
      'Handmade bracelets',
    ),
    makes: ['Everyday bracelets', 'Statement bracelets', 'Matching sets'],
    options: ['Colour by request', 'Sizing by request'],
    perfectFor: 'Everyday wear · Birthdays · Gifts · Matching looks',
    delivery: 'Delivered nationwide',
    orderAhead: 'Allow time for custom sets',
    customDesigns: 'Choose colours and style',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'neckpieces',
    name: 'Neckpieces',
    category: 'Beads',
    description:
      'Handmade statement neckpieces to finish your outfit. Tell us the occasion and colours you have in mind and we can suggest a style.',
    detailDescription:
      'A distinctive handcrafted neckpiece made to complement your look. Ask about available designs or request a custom colour combination.',
    image: '/images/neckpiece/neckpiece-1.jpg',
    gallery: photos(
      'neckpiece',
      [
        'neckpiece-1.jpg',
        'neckpiece-2.jpg',
        'neckpiece-3.jpg',
        'neck-piece-A.jpeg',
      ],
      'Beaded neckpieces',
    ),
    makes: [
      'Statement neckpieces',
      'Traditional styles',
      'Matching jewellery sets',
    ],
    options: ['Colour by request', 'Length by request'],
    perfectFor: 'Weddings · Owambe · Celebrations · Statement outfits',
    delivery: 'Delivered nationwide',
    orderAhead: 'Allow time for custom designs',
    customDesigns: 'Share your outfit or colour idea',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'anklets',
    name: 'Anklets',
    category: 'Beads',
    description:
      'Light, handmade bead anklets in playful and classic styles. Ask about available colours or request a pair made for you.',
    detailDescription:
      'Handmade anklets designed for a comfortable fit and a little colour. Share your ankle measurement and preferred style when placing a custom request.',
    image: '/images/anklet/anklet-3.jpg',
    gallery: photos(
      'anklet',
      ['anklet-3.jpg', 'anklet-1.jpg', 'anklet-2.jpg'],
      'Handmade anklets',
    ),
    makes: ['Beaded anklets', 'Matching pairs', 'Custom colour styles'],
    options: ['Sizing by request', 'Colours by request'],
    perfectFor: 'Everyday wear · Holidays · Gifts · Matching sets',
    delivery: 'Delivered nationwide',
    orderAhead: 'Allow time for custom colours',
    customDesigns: 'Choose colours and fit',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'waist-beads',
    name: 'Waist Beads',
    category: 'Beads',
    description:
      'Traditional waist beads, strung by hand in colours and styles chosen for you. Ask about sizing and custom combinations.',
    detailDescription:
      'Hand-strung waist beads made to your preferred length and colour story. Share your waist measurement and the look you want for a comfortable custom fit.',
    image: '/images/waistbead/waistbead-11.jpeg',
    gallery: photos(
      'waistbead',
      [
        'waistbead-11.jpeg',
        'waistbead-1.jpg',
        'waistbead-2.jpg',
        'waistbead-12.jpeg',
        'waistbead-13.jpeg',
      ],
      'Waist beads',
    ),
    makes: [
      'Traditional waist beads',
      'Layered sets',
      'Custom colour combinations',
    ],
    options: ['Made to your measurement', 'Colours by request'],
    perfectFor: 'Personal wear · Gifts · Celebrations · Matching sets',
    delivery: 'Delivered nationwide',
    orderAhead: 'Allow time for a custom fit',
    customDesigns: 'Send your measurement and colours',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'owambe-coral',
    name: 'Owambe Coral',
    category: 'Beads',
    description:
      'Coral bead sets for weddings, owambe parties and special occasions. Coordinate your look or arrange matching pieces for your group.',
    detailDescription:
      'A bold coral-inspired set for traditional celebrations. Ask about available pieces or send your outfit colours for a coordinated custom set.',
    image: '/images/Owambe/0wambe-1.jpg',
    gallery: photos(
      'Owambe',
      [
        '0wambe-1.jpg',
        'owambe-2.jpg',
        'owambe-4.jpg',
        'owambe-7.jpg',
        'owambe-11.jpeg',
        'owambe-12.jpeg',
        'owambe-13.jpeg',
        'owambe-14.jpeg',
        'owambe-B.jpeg',
      ],
      'Owambe coral bead sets',
    ),
    makes: ['Coral bead sets', 'Statement neckpieces', 'Matching family sets'],
    options: ['Colours coordinated by request', 'Set pieces by request'],
    perfectFor: 'Weddings · Owambe · Aso-ebi · Traditional celebrations',
    delivery: 'Delivered nationwide',
    orderAhead: 'Order ahead of your event',
    customDesigns: 'Share your outfit or group colours',
    payment: 'Confirmed with your quote',
  },
  {
    slug: 'bead-bags',
    name: 'Bead Bags',
    category: 'Beads',
    description:
      'Handmade beaded bags designed to bring a little extra detail to your look. Ask about available colours or request a custom piece.',
    detailDescription:
      'A handcrafted beaded bag made with patience and care. Get in touch about current styles, colour options and custom designs for your occasion.',
    image: '/images/Bead-bag/beadbag-1.jpg',
    gallery: photos(
      'Bead-bag',
      ['beadbag-1.jpg', 'beadbag-2.jpg', 'beadbag-3.jpg', 'beadbag-4.jpg'],
      'Handmade bead bags',
    ),
    makes: ['Handmade bead bags', 'Occasion bags', 'Custom colour designs'],
    options: ['Style by request', 'Colour by request'],
    perfectFor: 'Weddings · Parties · Gifts · Special occasions',
    delivery: 'Delivered nationwide',
    orderAhead: 'Allow time for handmade designs',
    customDesigns: 'Share a colour or style reference',
    payment: 'Confirmed with your quote',
  },
];

export const foodProducts = products.filter(
  (product) => product.category === 'Food & Treats',
);
export const beadProducts = products.filter(
  (product) => product.category === 'Beads',
);

export const eventGallery = [
  { src: '/images/lunch/lunchpack-12.jpeg', alt: 'Branded food packs' },
  { src: '/images/chop and grill/smallchops-11.jpeg', alt: 'Small Chops' },
  { src: '/images/Owambe/owambe-11.jpeg', alt: 'Guests at an owambe' },
  { src: '/images/Cakes/cake-7.jpeg', alt: 'Celebration cake' },
  { src: '/images/chop and grill/chop-grill-3.jpg', alt: 'Small chops tray' },
  {
    src: '/images/Event-catering/eventcatering-E.jpeg',
    alt: 'Event catering spread',
  },
  { src: '/images/chop and grill/smallchops-2.jpeg', alt: 'Small Chops' },
  { src: '/images/Cakes/cakepastrie-9.jpeg', alt: 'Celebration cake' },
  { src: '/images/soup-in-bowls/soup-11.jpeg', alt: 'Soup Bowl' },
  { src: '/images/lunch/lunch-A.jpeg', alt: 'Branded food packs' },
];
