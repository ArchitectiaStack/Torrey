export interface Residence {
  id: string;
  title: string;
  location: string;
  image: string;
  description: string;
  specs: {
    area: string;
    bedrooms: number;
    bathrooms: number;
    year: number;
    materials: string[];
  };
  highlights: string[];
}

export interface MaterialItem {
  id: string;
  step: string;
  name: string;
  description: string;
  properties: string[];
}

export interface ProcessStep {
  id: string;
  step: string;
  name: string;
  tagline: string;
  description: string;
  checklists: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  details: string;
  iconName: 'Home' | 'Layers' | 'RefreshCw' | 'Compass';
}

export const services: ServiceItem[] = [
  {
    id: 'custom-homes',
    name: 'CUSTOM HOMES',
    description: 'Bespoke residences, designed and built around your lifestyle and the land.',
    details: 'Every TerraForma home is a unique, client-driven response to a specific site. We integrate luxurious open-concept layouts with passive-solar design, structural stone walls, and deep-set vistas that emphasize the rugged high-desert horizons.',
    iconName: 'Home'
  },
  {
    id: 'design-build',
    name: 'DESIGN + BUILD',
    description: 'A seamless, collaborative process from concept to completion.',
    details: 'By joining architecture, interior design, and construction under a single vision, we eliminate the friction of traditional multi-agency projects. This unified process guarantees aesthetic cohesion, absolute material precision, and transparent financial stewardship.',
    iconName: 'Layers'
  },
  {
    id: 'renovations',
    name: 'RENOVATIONS',
    description: 'Thoughtful transformations that respect the architecture and site.',
    details: 'We specialize in mid-century and modern architectural restorations in the desert. Our renovation philosophy focuses on updating building systems, enhancing energy performance, and opening living volumes to the exterior while preserving historic or architectural character.',
    iconName: 'RefreshCw'
  },
  {
    id: 'land-planning',
    name: 'LAND + PLANNING',
    description: 'Guidance in selecting and planning the perfect setting for your home.',
    details: 'Siting is everything in the desert. We help clients analyze prospective land parcels before purchase, evaluating views, natural washes, solar exposure, geology, and access roads to uncover the true architectural potential of the site.',
    iconName: 'Compass'
  }
];

export const residences: Residence[] = [
  {
    id: 'ocotillo-ridge',
    title: 'OCOTILLO RIDGE',
    location: 'Scottsdale, Arizona',
    image: '/src/assets/images/ocotillo_ridge_1782757727029.jpg',
    description: 'Sited on a gentle desert slope overlooking the valley, Ocotillo Ridge is a masterclass in horizontal architecture. The home features massive cantilevered rooflines, raw concrete elements that mirror the gray-gold desert floor, and pocketing glass doors that merge indoor lounge spaces with the surrounding saguaro forest.',
    specs: {
      area: '5,200 SQ FT',
      bedrooms: 4,
      bathrooms: 4.5,
      year: 2024,
      materials: ['Natural Limestone', 'Rammed Earth', 'Raw Concrete', 'Dark Bronze']
    },
    highlights: [
      '50-foot glass pocket door system',
      'Negative-edge pool floating over desert wash',
      'Off-grid solar capability with battery backup',
      'Sustainably harvested cedar ceiling accents'
    ]
  },
  {
    id: 'black-mountain',
    title: 'BLACK MOUNTAIN HOUSE',
    location: 'Carefree, Arizona',
    image: '/src/assets/images/black_mountain_1782757740133.jpg',
    description: 'Nestled directly into the jagged boulders of Black Mountain, this residence is designed as an architectural outcropping. Constructed with deep-hued weathered steel and charred timber, it shifts from dark charcoal to rich rust-amber depending on the sun, fully camouflaging the structure into the rocky hillside.',
    specs: {
      area: '4,600 SQ FT',
      bedrooms: 3,
      bathrooms: 3.5,
      year: 2023,
      materials: ['Weathered Corten Steel', 'Charred Shou Sugi Ban Wood', 'Basalt Stone']
    },
    highlights: [
      'Built directly around a natural, giant granite boulder',
      'Stunning 360-degree desert and city-light views',
      'Suspended master bedroom wing extending over rock face',
      'Rainwater collection and greywater treatment system'
    ]
  },
  {
    id: 'saguaro-view',
    title: 'SAGUARO VIEW',
    location: 'Tucson, Arizona',
    image: '/src/assets/images/saguaro_view_1782757752650.jpg',
    description: 'Saguaro View utilizes thick, thermal-mass rammed earth walls made directly from soil excavated on site. This elemental construction technique keeps the interiors naturally cool under the southern Arizona sun while creating beautiful, layered earthen textures that are soft to the touch and incredibly solid.',
    specs: {
      area: '6,100 SQ FT',
      bedrooms: 5,
      bathrooms: 5.5,
      year: 2025,
      materials: ['Site-sourced Rammed Earth', 'Arizona Sandstone', 'Brushed Brass']
    },
    highlights: [
      'Three-foot-thick solid rammed earth walls',
      'Central open-air courtyard with native desert flora',
      'Geothermal climate regulation',
      'Custom brass-framed skylights tracking solar movements'
    ]
  }
];

export const materials: MaterialItem[] = [
  {
    id: 'natural-stone',
    step: '01',
    name: 'NATURAL STONE',
    description: 'Sourced directly from local Arizona quarries, our limestone and quartzite blocks anchor our homes. Their colossal thermal mass naturally insulates interiors by storing the desert heat during the intense afternoon and slowly releasing it during cold nights.',
    properties: ['Local Sourcing (Low carbon)', 'Excellent Thermal Performance', 'Organic Geological Textures']
  },
  {
    id: 'weathered-steel',
    step: '02',
    name: 'WEATHERED STEEL',
    description: 'Corten steel is chosen for its self-protecting patina. Over time in the high desert, it develops a highly-textured, deep-rust protective oxidation layer. This rich amber-brown shade perfectly mimics the iron-rich soil and rocks of the surrounding mountains.',
    properties: ['Zero maintenance required', '100% recyclable', 'Corrosion resistant in arid climates']
  },
  {
    id: 'rammed-earth',
    step: '03',
    name: 'RAMMED EARTH',
    description: 'Rammed earth is our signature sustainable build method. By packing a damp mixture of site-excavated soil, gravel, sand, and a tiny binder percentage into rigid forms, we create walls that are literally a refined version of the earth they stand on. Beautifully layered, soundproof, and fire-resistant.',
    properties: ['Minimal embodied energy', 'Extraordinary sound dampening', 'Naturally beautiful layered aesthetic']
  },
  {
    id: 'charred-wood',
    step: '04',
    name: 'CHARRED WOOD',
    description: 'We use the ancient Japanese technique of Shou Sugi Ban to preserve exterior siding. By burning the surface of cedar or cypress planks, we form a carbonized charcoal layer that shields the wood from intense UV rays, pests, dry rot, and wildfires common to the arid Southwest.',
    properties: ['Natural pest and fire resistance', 'Extremely high UV stability', 'Sleek, deep charcoal finish']
  },
  {
    id: 'bronze-brass',
    step: '05',
    name: 'BRONZE + BRASS',
    description: 'Selected for bespoke structural accents and custom-machined handrails, hardware, and fixtures. Over time, raw bronze and brass react to weather, touch, and air, developing an organic, dark, lived-in luster that showcases a human touch against raw stone.',
    properties: ['Antibacterial surfaces', 'Ages with stunning dark patina', 'High-end custom-machined detailing']
  }
];

export const processSteps: ProcessStep[] = [
  {
    id: 'discover',
    step: '01',
    name: 'DISCOVER',
    tagline: 'Site mapping, vision alignment, and deep site discovery.',
    description: 'We begin with a thorough exploration of your goals and a deep study of the land. We map your site\'s topography, microclimates, wind paths, solar angles, and unique vegetation (like heritage saguaros) to ensure the layout integrates organically with the geography.',
    checklists: [
      'Drone-aided 3D topographic mapping',
      'Solar sun-path & shadow projection studies',
      'Detailed lifestyle & programming questionnaire',
      'Preliminary zoning and feasibility checks'
    ]
  },
  {
    id: 'design',
    step: '02',
    name: 'DESIGN',
    tagline: 'Translating geography into striking architectural concepts.',
    description: 'Our architectural team drafts initial concepts, focusing on site lines, thermal strategies, and material connections. We model the project in 3D, allowing you to walk through interior volumes and observe how natural light flows into rooms throughout the seasons.',
    checklists: [
      'Initial spatial layouts & hand-sketched renderings',
      'Fully-immersive 3D walkthrough models',
      'Detailed material mood board curated for your site',
      'Structural engineering concepts integration'
    ]
  },
  {
    id: 'plan',
    step: '03',
    name: 'PLAN',
    tagline: 'Rigorous engineering and detailed documentation.',
    description: 'True craft is backed by immaculate planning. We detail every joint, material intersection, and utility routing. During this phase, we secure all building permits, compile construction documents, and outline transparent budgets with guaranteed maximum price thresholds.',
    checklists: [
      'Complete, permit-ready construction documentation',
      'HVAC and high-performance building envelope engineering',
      'Bespoke interior cabinetry and custom fixture detailing',
      'Comprehensive budget commitment and project scheduling'
    ]
  },
  {
    id: 'build',
    step: '04',
    name: 'BUILD',
    tagline: 'Uncompromising handcraft and expert project management.',
    description: 'Our internal construction crew takes the helm, working with master stonemasons, carpenters, and rammed-earth artisans. We utilize state-of-the-art building science to assemble walls, seal thermal envelopes, and integrate custom architectural details with micrometer precision.',
    checklists: [
      'Excavation and site-driven grading footprint respect',
      'Artisan rammed-earth packing and master masonry',
      'Regular HD camera progress updates and client reports',
      'Rigorous air-barrier, thermal, and acoustic testing'
    ]
  },
  {
    id: 'live',
    step: '05',
    name: 'LIVE',
    tagline: 'Handover, system orientation, and lifelong structural warranty.',
    description: 'Moving into a custom high-performance home is a seamless event. We conduct a full white-glove walkthrough, orienting you to geothermal systems, smart home automation, and material care, and hand over the keys to a structure built to endure for a century.',
    checklists: [
      'Comprehensive HVAC & geothermal systems tuning',
      'Smart home and energy management orientation',
      'Artisanal material care guide and structural records',
      'Uncompromising multi-decade structural warranty handover'
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'marshall',
    quote: 'TerraForma brought our dream to life with integrity, creativity, and an incredible attention to detail. We couldn\'t imagine building with anyone else. Our home feels like a natural outcropping of the desert, exactly as we envisioned.',
    author: 'THE MARSHALL FAMILY',
    location: 'Carefree, Arizona',
    image: '/src/assets/images/desert_terrace_sunset_1782757780377.jpg'
  },
  {
    id: 'henderson',
    quote: 'The rammed earth walls are an absolute marvel. In the height of Scottsdale\'s summer heat, the home remains cool, quiet, and peaceful. The transition from our living room to the desert patio is so fluid it feels like one vast living space.',
    author: 'DR. MARCUS & ELENA HENDERSON',
    location: 'Scottsdale, Arizona',
    image: '/src/assets/images/hero_residence_1782757713123.jpg'
  },
  {
    id: 'vance',
    quote: 'Their design-build approach saved us months of coordinate-loop headaches. Every craftsman on site acted like a true artist. We are constantly in awe of the shadow patterns cast by the weathered steel panels throughout the day.',
    author: 'SARAH VANCE',
    location: 'Tucson, Arizona',
    image: '/src/assets/images/saguaro_view_1782757752650.jpg'
  }
];
