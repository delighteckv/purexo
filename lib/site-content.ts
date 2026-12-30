export const publishVerifiedSite = false

// Supply this at build time on AWS; metadata and prerendered pages use it.
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://purexo.example').origin

export const business = {
  name: 'Purexo Catering Services',
  serviceArea: ['Pune', 'Pimpri-Chinchwad (PCMC)', 'Maharashtra'],
  previewNotice: 'Draft service area and sample menus — confirm all business details before publishing.',
}

export type Occasion = 'Wedding' | 'Corporate event' | 'Birthday & family celebration'
export type Dish = { name: string; course: string; note?: string }
export type MenuSample = { id: string; occasion: Occasion; title: string; dishes: Dish[]; image: string; imageAlt: string }

export const menus: MenuSample[] = [
  {
    id: 'wedding', occasion: 'Wedding', title: 'Maharashtrian wedding lunch',
    dishes: [
      { name: 'Kothimbir vadi', course: 'Welcome & starters' },
      { name: 'Batata bhaji', course: 'Mains' },
      { name: 'Masale bhaat', course: 'Mains' },
      { name: 'Mattha', course: 'Accompaniments' },
      { name: 'Puran poli with katachi amti', course: 'Dessert & sweets' },
    ], image: '/images/puran-poli-thali.png', imageAlt: 'Ghee being poured over puran poli on a brass thali',
  },
  {
    id: 'corporate', occasion: 'Corporate event', title: 'Corporate buffet',
    dishes: [
      { name: 'Paneer tikka', course: 'Welcome & starters' }, { name: 'Dal tadka', course: 'Mains' },
      { name: 'Seasonal vegetables', course: 'Mains' }, { name: 'Phulka', course: 'Breads & rice' },
      { name: 'Jeera rice', course: 'Breads & rice' }, { name: 'Cucumber raita', course: 'Accompaniments' },
      { name: 'Gulab jamun', course: 'Dessert & sweets' },
    ], image: '/images/corporate-buffet.png', imageAlt: 'A tidy Indian buffet with brass serving dishes',
  },
  {
    id: 'birthday', occasion: 'Birthday & family celebration', title: 'Birthday gathering',
    dishes: [
      { name: 'Mini idlis', course: 'Welcome & starters' }, { name: 'Pav bhaji', course: 'Mains' },
      { name: 'Corn chaat', course: 'Welcome & starters' }, { name: 'Fruit cups', course: 'Dessert & sweets' },
      { name: 'Ice cream', course: 'Dessert & sweets' },
    ], image: '/images/celebration-table.png', imageAlt: 'Indian dishes laid out for a family celebration',
  },
]

export const servicePages = [
  {
    slug: 'wedding-catering', title: 'Wedding catering', h1: 'A wedding meal, planned around your day.',
    answer: 'Purexo Catering Services offers wedding catering planning for families in Pune and Pimpri-Chinchwad (PCMC), with sample menus to help you explore a seated meal or buffet.',
    insight: 'Plan the meal around the ceremony: timings, guest movement and the venue’s serving space all shape what feels effortless.',
    questions: [
      ['Should we choose a seated wedding meal or a buffet?', 'A seated meal gives guests a coordinated dining moment; a buffet offers more choice and can suit a flexible event flow. Venue space, ceremony timing and guest movement help determine which fits.'],
      ['What should I include in a wedding catering enquiry?', 'Share the event date or flexibility, approximate guest count, venue area, service style and any menu preferences. Those details help shape a useful conversation.'],
      ['What affects the catering cost per plate in Pune?', 'Guest count, number and type of dishes, service style, staffing and venue logistics can all affect a quote. Purexo does not publish rates here; request a quote for your event details.'],
    ], menuId: 'wedding',
  },
  {
    slug: 'corporate-catering', title: 'Corporate catering', h1: 'Good lunch. A smoother workday.',
    answer: 'Purexo Catering Services offers corporate catering planning for teams in Pune and Pimpri-Chinchwad (PCMC), with sample buffet menus and service options to discuss.',
    insight: 'For a lunch that works around the day, note headcount, staggered breaks, building access and the space available for serving.',
    questions: [
      ['What details help plan an office lunch in PCMC?', 'Start with headcount, lunch-break windows, venue area, building access and serving space. Include service style and menu preferences if you have them.'],
      ['Can lunch service work across staggered breaks?', 'Share the break schedule and expected flow in your enquiry. The service plan can then be discussed around how your team uses the space.'],
      ['What affects the catering cost per plate in Pune?', 'Guest count, menu selection, service style, staffing and venue logistics influence a quote. Ask for an event-specific estimate rather than relying on a generic rate.'],
    ], menuId: 'corporate',
  },
  {
    slug: 'birthday-catering', title: 'Birthday catering', h1: 'A celebration with something for everyone.',
    answer: 'Purexo Catering Services offers birthday and family celebration catering planning in Pune and Pimpri-Chinchwad (PCMC), with sample dishes for children and adults to explore.',
    insight: 'For children, familiar, easy-to-serve bites can keep the table moving. For adults, add a few fuller dishes and clear serving flow.',
    questions: [
      ['What food works for children and adults at a birthday?', 'A mix can make the table easy to navigate: smaller familiar bites for children and fuller dishes for adults. Share age range and event timing when planning.'],
      ['Can I change dishes in a sample menu?', 'Yes. These menus are examples, not fixed packages. Use the planner to add or remove dishes and include your preferences in the quote request.'],
      ['What affects the catering cost per plate in Pune?', 'Guest count, menu choices, serving style, staffing and venue logistics affect the estimate. Request a quote with your event details.'],
    ], menuId: 'birthday',
  },
] as const

export const faqs = [
  ['Can I change dishes in a sample menu?', 'Yes. Sample menus are starting points; build your own menu and include it with your quote request.'],
  ['What affects the catering cost per plate in Pune?', 'Guest count, dishes, service style, staffing and venue logistics all shape the quote. Share the event details for an estimate.'],
  ['Which areas do you serve?', 'Pune and Pimpri-Chinchwad (PCMC), Maharashtra are the proposed service areas. Coverage is draft content pending owner confirmation.'],
]
