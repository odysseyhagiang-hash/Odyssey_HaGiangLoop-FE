import type {
  BlogPost,
  Destination,
  ExperienceStep,
  FaqItem,
  Feature,
  GalleryItem,
  GoogleReview,
  Testimonial,
  TripAdvisorReview,
  Tour,
  Vehicle
} from
  './types';
import { luxuryTourCard } from './luxuryTour';

export const images = {
  hero: "/de0f5d36-05b7-4559-bee0-506bdbfebc80.webp",
  tourClassic: "/1785766209044_7647185241213986356_7647185241213986356_ba8afa444fcf8adf9fca751ed95f66bd.webp",
  tourLuxury: "/1785766209035_7647185241213986356_7647185241213986356_52e725fe1e33ce63d3c694ac298a6f55.webp",
  tourPhoto: "/1785766208918_7647185241213986356_7647185241213986356_eca7997beaec8762a6717bc3cb251f4b.webp",
  tourJeep: "/Popup/jeep-tour.webp",
  tourCaoBang: "/Popup/hagiang-caobang.webp",
  canyon: "/a2bb3ebc-e48c-4b3d-9344-243d50a37d5f.webp",
  terraces: "/24688cd8-1340-4eb3-95ce-6d875dbaeebc.webp",
  village: "/c61ef9d6-c30b-414a-a8dc-279814141893.webp",
  experience: "/26365bbb-62f0-4ca3-945e-f697bbf1954b.webp",
  market: "/1785766225036_7647185241213986356_7647185241213986356_2c5ef16bfc0db67306a888e11cb98583.webp",
  blogHero: "/backgrounds_section/1786031389395_3683928261827800120_g7095732901554789214_b455bad3d0e01e3e42101a1a2b70e3a9.webp",
  galleryCliffRoad: "/1785766209135_7647185241213986356_7647185241213986356_0d50e4860e58636b30ad3b2bf5db108b.webp",
  pass: "/backgrounds_section/1786031377076_3683928261827800120_g7095732901554789214_ff8a793b2403510e63665af108617ad8.webp",
  fleetHero: "/9314b2e7-25ab-41b4-9d49-f1673a7633c7.webp",
  workshop: "/c792873e-3e7c-4bf5-980c-d1231f0e0735.webp",
  bikeSemi: "/honda-blade.webp",
  bikeManual: "/winner.webp",
  bikeDualSport: "/honda-xr.webp",
  bikeYmhWr: "/ymh-wr.webp",
};

/** Home hero background film. Swap this URL for your own MP4 — the hero falls back
 *  to the poster image automatically if the file is unavailable. */
// Hosted on Cloudinary (cloud ize5h4fj, public_id "hero-video") so Vercel doesn't serve it.
// q_auto,w_1280 → Cloudinary re-encodes the 2560×1440 / 15 MB original to ~1.5 MB.
export const heroVideo =
  'https://res.cloudinary.com/ize5h4fj/video/upload/q_auto,w_1280/v1794194620/hero-video.mp4';

export const brand = {
  name: 'Odyssey Ha Giang Loop',
  tagline: 'Slow journeys through the northern highlands of Vietnam',
  email: 'odyssey.hagiang@gmail.com',
  phone: '+84 357292323',
  address: 'No 11, Lane 29, Group 18, Nguyen Trai Ward, Ha Giang City',
  hours: 'Every day · 07:00 – 23:00 (ICT)'
};

export const tours: Tour[] = [
  // ─── PRIVATE TOUR ────────────────────────────────────────────────────────────
  {
    slug: 'private-tour',
    name: 'Private Tour',
    tagline: 'Personalized Ha Giang experience with private guide & easy rider',
    image: images.tourLuxury,
    duration: '2–4 days',
    groupSize: 'Private group',
    difficulty: 'Gentle',
    price: 3550000,
    rating: 5,
    reviews: 86,
    style: 'Private',
    summary:
      'Your own certified English speaking guide, your own easy rider, and a private room every night. Built for travellers who want the highlands without compromising on comfort or pace.',
    highlights: [
      'Personalize your experience with private services',
      'Professional English speaking tour guide, attentive to introduce the features, interesting and impressive points',
      'Easy Rider for each person, ensuring safety and freedom to admire the landscape',
      'Rest comfortably with your own space in Single/Double Private room',
    ],
    inclusions: [
      'English speaking tour guide',
      'Easy Rider (Optional)',
      'High Quality of Accommodation: Private Ensuite room (Double Bed or Twin Bed)',
      'Local Specialties',
      'Gasoline',
      'Entrance Tickets',
    ],
    exclusions: ['Tip for drivers', 'Drinks', 'Border pass fee: 260,000 VND / person'],
    priceNote: [
      'Border pass fee: 260.000 VND / person (not included)',
      'For safety reasons, the total weight (passenger + luggage) must not exceed 100kg. If it exceed 100kg, we recommend upgrading to a Honda XR motorcycle for an additional 550.000VND per day.',
    ],
    pricing: [
      {
        duration: '2D1N',
        behindEasyrider: 4240000,
        selfDrive: 3900000,
        behindPartner: 3550000,
        itinerary: [
          {
            day: 1,
            title: 'Ha Giang → Quan Ba Heaven\'s Gate → Tham Ma Pass → H\'Mong King Palace → Dong Van Ancient Town',
            summary: '- Start from Ha Giang City\n- Visit Quan Ba Heaven\'s Gate\n- Have lunch in Yen Minh, take rest\n- Visit Tham Ma Pass\n- Visit H\'Mong King Palace\n- Go to Dong Van center town, check in & have dinner at homestay',
            highlights: ['Quan Ba Heaven\'s Gate', 'Tham Ma Pass', 'H\'Mong King Palace', 'Dong Van Ancient Town'],
          },
          {
            day: 2,
            title: 'Dong Van Ancient Town → Ma Pi Leng Pass → Nho Que River → Ha Giang City',
            summary: '- Have breakfast at homestay\n- Go to Ma Pi Leng Pass\n- Go on boat trip on Nho Que River\n- Have lunch at Meo Vac\n- Start go back to Ha Giang city\n- In Ha Giang city, take rest. End of the tour.',
            highlights: ['Ma Pi Leng Pass', 'Nho Que River', 'Meo Vac'],
          },
        ],
      },
      {
        duration: '3D2N',
        behindEasyrider: 5650000,
        selfDrive: 4900000,
        behindPartner: 4500000,
        itinerary: [
          {
            day: 1,
            title: 'Khau Lan Waterfall → Twin Mountains → Duong Thuong\n→ Lung Ho → Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will check out, make the payment, and prepare your luggage for the trip. Then, our tour guide will introduce the itinerary and the places we will visit. The tour officially begins.\n- Explore and enjoy swimming at Khau Lan Waterfall, a peaceful natural spot surrounded by beautiful mountains.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Stop at Twin Mountains to take photos and enjoy the beautiful scenery of Ha Giang.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang. Enjoy the fresh air, beautiful landscape, and peaceful atmosphere.\nThe first night of the trip will be spent at a homestay in Du Gia, where you can relax and experience the local way of life.',
            highlights: ['Khau Lan Waterfall & swim', 'Authentic local lunch', 'Duong Thuong – Lung Ho route', 'Fairy Twin Mountains', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long River → Lung Phin → Ma Pi Leng Pass\n→ Dong Van',
            summary: 'The second day of the trip offers amazing landscapes and exciting activities for you to enjoy.\n- Enjoy a relaxing bamboo boat trip on the river, surrounded by beautiful natural scenery.\n- Continue the journey into a natural cave, where you can explore the cave and enjoy swimming in the clear water.\n- Have a special lunch on the bamboo boat while enjoying the peaceful surroundings.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in Ha Giang.\n- If you want more adventure, you can take a challenging walk to conquer the Sky Walk and enjoy breathtaking views from above.\n- Stop and relax in Dong Van Town. In the evening, explore Dong Van Old Quarter, enjoy the local atmosphere, and discover the town at night.',
            highlights: ['Ngoc Long River bamboo boat', 'Cave exploration & swimming', 'Lunch on bamboo boat', 'Lung Phin village life', 'Ma Pi Leng Pass', 'Sky Walk experience', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Vuong Family Mansion → Tham Ma Pass\n→ Lao Chai → Ha Giang',
            summary: 'On the final day, we will visit some famous destinations on the way back to Ha Giang.\n- Explore the Vuong Family Mansion, also known as the Hmong King’s Palace, and discover its unique and impressive architecture.\n- Stop at the famous Tham Ma Pass to take photos and enjoy the beautiful mountain views.\n- Experience the local culture of the H’Mong people in Lao Chai Village and learn more about their traditional way of life.\n- Visit Lao Xa Village, where you can meet local people and learn about the long standing traditional silver making craft.\nWe will finish our journey at Odyssey Hostel in Ha Giang.',
            highlights: ['Vuong Family Mansion (Hmong King Palace)', 'Tham Ma Pass', 'Lao Chai Village', 'Lao Xa Village & Silversmithing', 'Odyssey Hostel'],
          },
        ],
      },
      {
        duration: '4D3N',
        behindEasyrider: 7050000,
        selfDrive: 6540000,
        behindPartner: 5800000,
        itinerary: [
          {
            day: 1,
            title: 'Khau Lan Waterfall → Twin Mountains → Duong Thuong\n→ Lung Ho → Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will check out, make the payment, and prepare your luggage for the journey. Our tour guide will then introduce the itinerary and the places we will visit. The tour officially begins.\n- Explore and enjoy swimming at Khau Lan Waterfall.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Stop at the Twin Mountains to take photos and enjoy the beautiful scenery.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang.\nThe first night will be spent at a homestay in Du Gia, where you can relax and experience local life.',
            highlights: ['Khau Lan Waterfall & swim', 'Local family lunch', 'Twin Mountains photo stop', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long River → Lung Phin → Ma Pi Leng Pass\n→ Dong Van',
            summary: 'The second day offers beautiful landscapes and exciting activities throughout the journey.\n- Enjoy a bamboo boat trip on the river and admire the surrounding scenery.\n- Continue into a natural cave, where you can explore and enjoy swimming.\n- Have a special lunch on the bamboo boat while enjoying the peaceful surroundings.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in Ha Giang.\n- If you are looking for more adventure, you can take a challenging walk to the Sky Walk and enjoy breathtaking mountain views.\n- Stop and relax in Dong Van Town and explore Dong Van Old Quarter in the evening.',
            highlights: ['Bamboo boat trip', 'Cave swim & explore', 'Lunch on bamboo boat', 'Ma Pi Leng Pass', 'Sky Walk experience', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Lung Cu Flag Tower → Vuong Family Mansion\n→ Tham Ma Pass → Yen Minh',
            summary: 'Enjoy a full day of exciting experiences and discover the unique culture and landscapes of Ha Giang.\n- Explore Lung Cu Flag Tower, located on the top of Dragon Mountain, and enjoy the panoramic views.\n- Visit the Vuong Family Mansion, also known as the Hmong King’s Palace, and discover its unique architecture.\n- Stop at Tham Ma Pass to take memorable photos and enjoy the mountain scenery.\n- Continue to Yen Minh and relax after a day of exploring.',
            highlights: ['Lung Cu Flag Tower', 'Dragon Mountain views', 'Vuong Family Mansion (Hmong King Palace)', 'Tham Ma Pass', 'Yen Minh'],
          },
          {
            day: 4,
            title: 'Yen Minh → Lao Chai → Lung Tam Traditional Weaving Village\n→ Po Ly Cave → Ha Giang',
            summary: 'On the final day, discover a traditional weaving village and explore a natural cave before returning to Ha Giang.\n- Visit Lao Chai and enjoy the beautiful mountain scenery and local atmosphere.\n- Explore Lung Tam Traditional Weaving Village and learn about the long standing weaving traditions of the local people.\n- Discover Po Ly Cave, a natural cave with interesting rock formations.\n- Stop at several scenic viewpoints along the way and enjoy the beautiful landscapes of Ha Giang.\nOur journey will end at Odyssey Hostel in Ha Giang.',
            highlights: ['Lao Chai Village', 'Lung Tam Traditional Weaving', 'Po Ly Cave exploration', 'Scenic viewpoints', 'Odyssey Hostel'],
          },
        ],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Ha Giang → Khau Lan Waterfall → Twin Mountains → Du Gia',
        summary: 'Breakfast at Odyssey Hostel. Swim at Khau Lan Waterfall, local lunch with villagers, photo stop at Twin Mountains, and afternoon at Du Gia Waterfall. Overnight at Du Gia Homestay.',
        highlights: ['Khau Lan Waterfall', 'Twin Mountains', 'Du Gia Waterfall', 'Du Gia Homestay'],
      },
      {
        day: 2,
        title: 'Du Gia → Ngoc Long River → Ma Pi Leng Pass → Dong Van Ancient Town',
        summary: 'Bamboo boat ride on Ngoc Long River, cave swim, lunch on bamboo raft. Conquer Ma Pi Leng Pass and optional Sky Walk hike. Night at Dong Van Ancient Town.',
        highlights: ['Bamboo boat ride', 'Cave swim', 'Ma Pi Leng Pass', 'Sky Walk hike', 'Dong Van Ancient Town'],
      },
      {
        day: 3,
        title: 'Dong Van → H\'Mong King Palace → Tham Ma Pass → Lao Chai & Lao Xa → Ha Giang',
        summary: 'Tour H\'Mong King Palace, Tham Ma Pass photos, Lao Chai village culture, and Lao Xa traditional silversmith craft. Farewell at Odyssey Hostel.',
        highlights: ['H\'Mong King Palace', 'Tham Ma Pass', 'Lao Chai Village', 'Lao Xa silversmithing', 'Odyssey Hostel'],
      },
      {
        day: 4,
        title: 'Yen Minh → Lung Tam Weaving Village → Po Ly Cave → Ha Giang',
        summary: 'Visit Lung Tam traditional linen weaving village and explore Po Ly Cave before returning to Odyssey Hostel.',
        highlights: ['Lung Tam Weaving Village', 'Po Ly Cave', 'Farewell return'],
      },
    ],
  },

  // ─── GROUP TOUR ──────────────────────────────────────────────────────────────
  {
    slug: 'group-tour',
    name: 'Group Tour',
    tagline: 'The most budget friendly way to ride the loop with fellow travellers',
    image: images.tourClassic,
    duration: '3–4 days',
    groupSize: 'Small group',
    difficulty: 'Balanced',
    price: 3050000,
    rating: 4.9,
    reviews: 214,
    style: 'Group',
    summary:
      'The most cost efficient option: share the loop with travellers from around the world, enjoy lively evenings and make friends that last long after the ride.',
    highlights: [
      'The cost is optimized and saved the most',
      'Many interesting night activities ',
      'Connect more companions with new passions',
      'Have the opportunity to exchange culture with many tourists from different countries',
    ],
    inclusions: [
      'Accommodation (Bunk Bed in homestay, can be upgraded to private room)',
      'Easy rider (optional)',
      'Daily Meals',
      'Gasoline',
      'Entrance Fee',
      'Motorbike & insurance of motorbike',
    ],
    exclusions: ['Tip for drivers', 'Drinks', 'Border pass fee: 260,000 VND / person'],
    priceNote: [
      'Border pass fee: 260.000 VND / person (not included)',
      'For safety reasons, the total weight (passenger + luggage) must not exceed 100kg. If it exceed 100kg, we recommend upgrading to a Honda XR motorcycle for an additional 550.000VND per day.',
    ],
    pricing: [
      {
        duration: '3D2N',
        behindEasyrider: 4450000,
        selfDrive: 3550000,
        behindPartner: 3050000,
        upgrades: [
          { label: 'Upgrade to private room', price: 1000000 },
        ],
        itinerary: [
          {
            day: 1,
            title: 'Khau Lan Waterfall → Twin Mountains → Duong Thuong\n→ Lung Ho → Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will check out, make the payment, and prepare your luggage for the trip. Then, our tour guide will introduce the itinerary and the places we will visit. The tour officially begins.\n- Explore and enjoy swimming at Khau Lan Waterfall, a peaceful natural spot surrounded by beautiful mountains.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Stop at Twin Mountains to take photos and enjoy the beautiful scenery of Ha Giang.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang. Enjoy the fresh air, beautiful landscape, and peaceful atmosphere.\nThe first night of the trip will be spent at a homestay in Du Gia, where you can relax and experience the local way of life.',
            highlights: ['Khau Lan Waterfall & swim', 'Authentic local lunch', 'Duong Thuong – Lung Ho route', 'Fairy Twin Mountains', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long River → Lung Phin → Ma Pi Leng Pass\n→ Dong Van',
            summary: 'The second day of the trip offers amazing landscapes and exciting activities for you to enjoy.\n- Enjoy a relaxing bamboo boat trip on the river, surrounded by beautiful natural scenery.\n- Continue the journey into a natural cave, where you can explore the cave and enjoy swimming in the clear water.\n- Have a special lunch on the bamboo boat while enjoying the peaceful surroundings.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in Ha Giang.\n- If you want more adventure, you can take a challenging walk to conquer the Sky Walk and enjoy breathtaking views from above.\n- Stop and relax in Dong Van Town. In the evening, explore Dong Van Old Quarter, enjoy the local atmosphere, and discover the town at night.',
            highlights: ['Ngoc Long River bamboo boat', 'Cave exploration & swimming', 'Lunch on bamboo boat', 'Lung Phin village life', 'Ma Pi Leng Pass', 'Sky Walk experience', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Vuong Family Mansion → Tham Ma Pass\n→ Lao Chai → Ha Giang',
            summary: 'On the final day, we will visit some famous destinations on the way back to Ha Giang.\n- Explore the Vuong Family Mansion, also known as the Hmong King’s Palace, and discover its unique and impressive architecture.\n- Stop at the famous Tham Ma Pass to take photos and enjoy the beautiful mountain views.\n- Experience the local culture of the H’Mong people in Lao Chai Village and learn more about their traditional way of life.\n- Visit Lao Xa Village, where you can meet local people and learn about the long standing traditional silver making craft.\nWe will finish our journey at Odyssey Hostel in Ha Giang.',
            highlights: ['Vuong Family Mansion (Hmong King Palace)', 'Tham Ma Pass', 'Lao Chai Village', 'Lao Xa Village & Silversmithing', 'Odyssey Hostel'],
          },
        ],
      },
      {
        duration: '4D3N',
        behindEasyrider: 5550000,
        selfDrive: 4650000,
        behindPartner: 4150000,
        upgrades: [
          { label: 'Upgrade to private room', price: 1400000 },
        ],
        itinerary: [
          {
            day: 1,
            title: 'Khau Lan Waterfall → Twin Mountains → Duong Thuong\n→ Lung Ho → Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will check out, make the payment, and prepare your luggage for the journey. Our tour guide will then introduce the itinerary and the places we will visit. The tour officially begins.\n- Explore and enjoy swimming at Khau Lan Waterfall.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Stop at the Twin Mountains to take photos and enjoy the beautiful scenery.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang.\nThe first night will be spent at a homestay in Du Gia, where you can relax and experience local life.',
            highlights: ['Khau Lan Waterfall & swim', 'Local family lunch', 'Twin Mountains photo stop', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long River → Lung Phin → Ma Pi Leng Pass\n→ Dong Van',
            summary: 'The second day offers beautiful landscapes and exciting activities throughout the journey.\n- Enjoy a bamboo boat trip on the river and admire the surrounding scenery.\n- Continue into a natural cave, where you can explore and enjoy swimming.\n- Have a special lunch on the bamboo boat while enjoying the peaceful surroundings.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in Ha Giang.\n- If you are looking for more adventure, you can take a challenging walk to the Sky Walk and enjoy breathtaking mountain views.\n- Stop and relax in Dong Van Town and explore Dong Van Old Quarter in the evening.',
            highlights: ['Bamboo boat trip', 'Cave swim & explore', 'Lunch on bamboo boat', 'Ma Pi Leng Pass', 'Sky Walk experience', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Lung Cu Flag Tower → Vuong Family Mansion\n→ Tham Ma Pass → Yen Minh',
            summary: 'Enjoy a full day of exciting experiences and discover the unique culture and landscapes of Ha Giang.\n- Explore Lung Cu Flag Tower, located on the top of Dragon Mountain, and enjoy the panoramic views.\n- Visit the Vuong Family Mansion, also known as the Hmong King’s Palace, and discover its unique architecture.\n- Stop at Tham Ma Pass to take memorable photos and enjoy the mountain scenery.\n- Continue to Yen Minh and relax after a day of exploring.',
            highlights: ['Lung Cu Flag Tower', 'Dragon Mountain views', 'Vuong Family Mansion (Hmong King Palace)', 'Tham Ma Pass', 'Yen Minh'],
          },
          {
            day: 4,
            title: 'Yen Minh → Lao Chai → Lung Tam Traditional Weaving Village\n→ Po Ly Cave → Ha Giang',
            summary: 'On the final day, discover a traditional weaving village and explore a natural cave before returning to Ha Giang.\n- Visit Lao Chai and enjoy the beautiful mountain scenery and local atmosphere.\n- Explore Lung Tam Traditional Weaving Village and learn about the long standing weaving traditions of the local people.\n- Discover Po Ly Cave, a natural cave with interesting rock formations.\n- Stop at several scenic viewpoints along the way and enjoy the beautiful landscapes of Ha Giang.\nOur journey will end at Odyssey Hostel in Ha Giang.',
            highlights: ['Lao Chai Village', 'Lung Tam Traditional Weaving', 'Po Ly Cave exploration', 'Scenic viewpoints', 'Odyssey Hostel'],
          },
        ],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Ha Giang → Khau Lan Waterfall → Twin Mountains → Du Gia',
        summary: 'Breakfast at Odyssey Hostel. Swim at Khau Lan Waterfall, local lunch with villagers, photo stop at Twin Mountains, and afternoon at Du Gia Waterfall. Overnight at Du Gia Homestay.',
        highlights: ['Khau Lan Waterfall', 'Twin Mountains', 'Du Gia Waterfall', 'Du Gia Homestay'],
      },
      {
        day: 2,
        title: 'Du Gia → Ngoc Long River → Ma Pi Leng Pass → Dong Van Ancient Town',
        summary: 'Bamboo boat ride on Ngoc Long River, cave swim, lunch on bamboo raft. Conquer Ma Pi Leng Pass and optional Sky Walk hike. Night at Dong Van Ancient Town.',
        highlights: ['Bamboo boat ride', 'Cave swim', 'Ma Pi Leng Pass', 'Sky Walk hike', 'Dong Van Ancient Town'],
      },
      {
        day: 3,
        title: 'Dong Van → H\'Mong King Palace → Tham Ma Pass → Lao Chai & Lao Xa → Ha Giang',
        summary: 'Tour H\'Mong King Palace, Tham Ma Pass photos, Lao Chai village culture, and Lao Xa traditional silversmith craft. Farewell at Odyssey Hostel.',
        highlights: ['H\'Mong King Palace', 'Tham Ma Pass', 'Lao Chai Village', 'Lao Xa silversmithing', 'Odyssey Hostel'],
      },
      {
        day: 4,
        title: 'Yen Minh → Lung Tam Weaving Village → Po Ly Cave → Ha Giang',
        summary: 'Visit Lung Tam traditional linen weaving village and explore Po Ly Cave before returning to Odyssey Hostel.',
        highlights: ['Lung Tam Weaving Village', 'Po Ly Cave', 'Farewell return'],
      },
    ],
  },

  // ─── HA GIANG - CAO BANG TOUR ────────────────────────────────────────────────
  {
    slug: 'ha-giang-cao-bang',
    name: 'Ha Giang — Cao Bang Tour',
    tagline: 'The ultimate northern grand loop from Dong Van karst plateau to Ban Gioc Waterfall',
    image: images.tourCaoBang,
    duration: '5–6 days',
    groupSize: 'Private / Small group (2–3 guests)',
    difficulty: 'Adventurous',
    price: 11000000,
    rating: 5,
    reviews: 68,
    style: 'Expedition',
    partnerLabel: 'Ride with a Partner',
    summary:
      'Combine Vietnam\'s two most spectacular northern provinces in one unforgettable overland journey. From the towering karst peaks of the Ha Giang Loop to the thunderous cascades of Ban Gioc Waterfall and the subterranean wonder of Nguom Ngao Cave in Cao Bang.',
    highlights: [
      'Comprehensive grand loop: Ha Giang Karst Plateau + Cao Bang UNESCO Geopark',
      'Visit Ban Gioc Waterfall, Southeast Asia\'s largest trans border waterfall',
      'Explore Ma Pi Leng Pass, Tu San Canyon, Nguom Ngao Cave & Pac Bo historical site',
      'Flexible options: Motorbike or Private Car with 100% private rooms',
    ],
    inclusions: [
      'Motorbike with Easy Rider or private car transport & all fuel',
      'Dedicated professional English speaking guide',
      'Full accommodation (100% Private Ensuite rooms & boutique homestays)',
      'All daily meals with regional culinary specialties',
      'All sightseeing tickets, boat trips at Nho Que & Ban Gioc Waterfall',
      'Free luggage storage and rest facilities before/after tour',
    ],
    exclusions: ['Tip for drivers & guide', 'Drinks & personal expenses', 'Border pass fee: 260,000 VND / person'],
    priceNote: [
      'Private car tour packages include 100% private ensuite rooms throughout the tour',
      'Border pass fee: 260.000 VND / person (not included)',
      'Includes all transport, boat tours and transfers between Ha Giang and Cao Bang',
    ],
    pricing: [
      {
        duration: '5D4N',
        behindEasyrider: 11500000,
        selfDrive: 11000000,
        behindPartner: 14000000,
        perPerson: [
          { persons: 2, price: 40500000 },
          { persons: 3, price: 48000000 },
        ],
        itinerary: [
          {
            day: 1,
            title: 'Ha Giang → Khau Lan Waterfall → Lung Tam Weaving Village\n→ Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will complete the check out process, check your luggage, and prepare for the journey. If you choose the Easy Rider option, you will meet your driver and tour guide. They will introduce the itinerary and explain the places we will visit during the trip.\n- Explore Khau Lan Waterfall and enjoy the beautiful natural surroundings.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Visit the Lung Tam Weaving Village, a long standing village of the H’Mong people. Learn about their culture and how they create beautiful handmade products using traditional linen weaving techniques.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang.\nThat evening, we will stay at a beautiful homestay in Du Gia and relax after the first day of the journey.',
            highlights: ['Khau Lan Waterfall', 'Local family lunch', 'Lung Tam Weaving Village', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long → Cave Boat Trip → Mountain Trails',
            summary: 'The second day takes you through beautiful landscapes and interesting mountain roads that will leave a strong impression.\n- Enjoy a bamboo boat trip on the river and admire the surrounding scenery.\n- Continue into a natural cave, where you can explore and enjoy swimming.\n- Enjoy a special meal on the bamboo boat while surrounded by nature.\n- Experience local mountain trails built and used by local people, while enjoying the beautiful landscapes along the way.\n- Stop and relax in Dong Van Town and explore Dong Van Old Quarter in the evening.',
            highlights: ['Bamboo boat trip', 'Cave swim & explore', 'Meal on bamboo boat', 'Local mountain trails', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Ma Pi Leng Pass → Bao Lac → 15 Tier Pass\n→ Na Teanh Pass → Pac Bo',
            summary: 'The third day takes you through spectacular mountain landscapes and challenging mountain passes.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in northern Vietnam.\n- If you want more adventure, take a challenging walk to the Sky Walk and enjoy breathtaking views.\n- Travel through the impressive mountain passes of Cao Bang and discover the beautiful landscapes of the region.\nStop and relax in Pac Bo after an exciting day on the road.',
            highlights: ['Ma Pi Leng Pass', 'Sky Walk experience', '15 Tier Pass & Na Teanh Pass', 'Pac Bo Homestay'],
          },
          {
            day: 4,
            title: 'Pac Bo → Tra Linh Buffalo Market → Trung Khanh\n→ Ban Gioc Waterfall',
            summary: 'On the fourth day, we will explore the natural beauty and local culture of Cao Bang.\n- Visit the Tra Linh Buffalo Market, where you can experience the unique culture and daily life of the local people in the highlands.\n- Explore Trung Khanh and admire its impressive mountains and natural landscapes.\n- Enjoy the beautiful scenery of Ban Gioc Waterfall, one of the most famous natural attractions in Cao Bang.\nStop and relax at a homestay near Ban Gioc Waterfall.',
            highlights: ['Tra Linh Buffalo Market', 'Trung Khanh landscapes', 'Ban Gioc Waterfall', 'Ban Gioc Homestay'],
          },
          {
            day: 5,
            title: 'Ban Gioc → Nguom Ngao Cave → Angel Eye Mountain\n→ Cao Bang City',
            summary: 'On the final day, let’s discover some of the most famous attractions in Cao Bang.\n- Explore Nguom Ngao Cave and admire its impressive rock formations.\n- Visit Angel Eye Mountain and enjoy its unique natural scenery.\nEnd the journey in Cao Bang City.',
            highlights: ['Nguom Ngao Cave', 'Angel Eye Mountain', 'Cao Bang City farewell'],
          },
        ],
      },
      {
        duration: '6D5N',
        behindEasyrider: 13800000,
        selfDrive: 13200000,
        behindPartner: 16500000,
        perPerson: [
          { persons: 2, price: 47000000 },
          { persons: 3, price: 55000000 },
        ],
        itinerary: [
          {
            day: 1,
            title: 'Ha Giang → Khau Lan Waterfall → Lung Tam Weaving Village\n→ Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will complete the check out process, check your luggage, and prepare for the journey. If you choose the Easy Rider option, you will meet your driver and tour guide. They will introduce the itinerary and explain the places we will visit during the trip.\n- Explore Khau Lan Waterfall and enjoy the beautiful natural surroundings.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Visit Lung Tam Weaving Village, a long standing village of the H’Mong people. Learn about their culture and discover how they create beautiful handmade products using traditional linen weaving techniques.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang.\nThat evening, we will stay at a beautiful homestay in Du Gia and relax after the first day of the journey.',
            highlights: ['Khau Lan Waterfall', 'Local family lunch', 'Lung Tam Weaving Village', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long → Cave Boat Trip → Mountain Trails',
            summary: 'The second day takes you through beautiful landscapes and interesting mountain roads.\n- Enjoy a bamboo boat trip on the river and admire the surrounding scenery.\n- Continue into a natural cave, where you can explore and enjoy swimming.\n- Enjoy a special meal on the bamboo boat while surrounded by nature.\n- Experience local mountain trails and discover paths built and used by local people while enjoying the beautiful scenery.\n- Stop and relax in Dong Van Town and explore Dong Van Old Quarter in the evening.',
            highlights: ['Bamboo boat trip', 'Cave swim & explore', 'Meal on bamboo boat', 'Local mountain trails', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Ma Pi Leng Pass → Bao Lac → 15 Tier Pass\n→ Na Teanh Pass → Pac Bo',
            summary: 'The third day takes you through spectacular mountain landscapes and challenging mountain passes.\n- Explore the majestic Ma Pi Leng Pass and enjoy breathtaking views of the mountains.\n- If you want more adventure, take a challenging walk to the Sky Walk.\n- Travel through the impressive mountain passes of Cao Bang and discover the beautiful landscapes of the region.\nStop and relax in Pac Bo after an exciting day on the road.',
            highlights: ['Ma Pi Leng Pass', 'Sky Walk hike', '15 Tier Pass & Na Teanh Pass', 'Pac Bo Homestay'],
          },
          {
            day: 4,
            title: 'Pac Bo → Tra Linh Buffalo Market → Trung Khanh\n→ Ban Gioc Waterfall',
            summary: 'On the fourth day, we will explore the natural beauty and local culture of Cao Bang.\n- Visit the Tra Linh Buffalo Market and experience the unique culture of the local highland communities.\n- Explore Trung Khanh and admire its impressive mountains and natural scenery.\n- Enjoy the beautiful landscape of Ban Gioc Waterfall, one of the most famous natural attractions in Cao Bang.\nStop and relax at a homestay near Ban Gioc Waterfall.',
            highlights: ['Tra Linh Buffalo Market', 'Trung Khanh landscapes', 'Ban Gioc Waterfall', 'Ban Gioc Homestay'],
          },
          {
            day: 5,
            title: 'Ban Gioc → Nguom Ngao Cave → Angel Eye Mountain\n→ Ba Be',
            summary: 'This will be the longest day of the journey, with many beautiful places to discover.\n- Explore Nguom Ngao Cave and admire its impressive rock formations.\n- Visit Angel Eye Mountain and enjoy its unique natural scenery.\n- Continue the journey to Ba Be and relax after a long day of exploration.',
            highlights: ['Nguom Ngao Cave', 'Angel Eye Mountain', 'Ba Be Lake'],
          },
          {
            day: 6,
            title: 'Ba Be Lake → Hanoi',
            summary: 'Enjoy a relaxing day exploring Ba Be Lake, one of the largest natural freshwater\nlakes in Vietnam.\n- Explore the lake and nearby caves by boat.\n- Have lunch on the lake and enjoy local specialties.\n- After the tour, board a sleeper bus and travel back to Hanoi.\nThis marks the end of our 6 day Ha Giang – Cao Bang – Ba Be adventure.',
            highlights: ['Ba Be Lake boat tour', 'Cave exploration', 'Lunch on lake', 'Sleeper bus to Hanoi'],
          },
        ],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Ha Giang → Khau Lan Waterfall → Lung Tam Village → Du Gia',
        summary: 'Depart Ha Giang City. Swim at Khau Lan Waterfall, local home lunch, explore Lung Tam traditional linen weaving, and arrive at Du Gia Waterfall. Overnight at Du Gia homestay.',
        highlights: ['Khau Lan Waterfall', 'Lung Tam Linen Village', 'Du Gia Waterfall', 'Du Gia Homestay'],
      },
      {
        day: 2,
        title: 'Du Gia → Ngoc Long → Cave Boat Ride → Mountain Trails → Dong Van',
        summary: 'Bamboo boat cruise on river, cave swimming, lunch on bamboo raft, and scenic trails to Dong Van. Night walk in Dong Van Ancient Town.',
        highlights: ['Bamboo boat cruise', 'Cave swim', 'Lunch on boat', 'Scenic trails', 'Dong Van Ancient Town'],
      },
      {
        day: 3,
        title: 'Dong Van → Ma Pi Leng Pass → Bao Lac → 15 Tier Pass → Pac Bo',
        summary: 'Conquer Ma Pi Leng Pass and Sky Walk. Ride exhilarating mountain roads through Bao Lac, 15 tier Me Pia Pass and Na Tenh Pass to Pac Bo.',
        highlights: ['Ma Pi Leng Pass', 'Sky Walk hike', '15 Tier Me Pia Pass', 'Pac Bo Homestay'],
      },
      {
        day: 4,
        title: 'Pac Bo → Tra Linh Buffalo Market → Trung Khanh → Ban Gioc Waterfall',
        summary: 'Visit Tra Linh ethnic buffalo market, explore Trung Khanh mountain landscapes, and marvel at Ban Gioc Waterfall. Overnight at Ban Gioc.',
        highlights: ['Tra Linh Buffalo Market', 'Trung Khanh', 'Ban Gioc Waterfall', 'Ban Gioc Homestay'],
      },
      {
        day: 5,
        title: 'Ban Gioc → Nguom Ngao Cave → God\'s Eye Mountain → Cao Bang City',
        summary: 'Discover subterranean stalactites at Nguom Ngao Cave and the mystical God\'s Eye Mountain (Nui Mat Than). Conclude the journey in Cao Bang City.',
        highlights: ['Nguom Ngao Cave', 'God\'s Eye Mountain', 'Cao Bang City farewell'],
      },
    ],
  },
  luxuryTourCard,

  // ─── CAR TOUR ────────────────────────────────────────────────────────────────
  {
    slug: 'car-tour',
    name: 'Car Tour',
    tagline: 'All the scenery, maximum comfort, by private air conditioned car',
    image: images.tourPhoto,
    duration: '2–4 days',
    groupSize: 'Up to 7 guests',
    difficulty: 'Gentle',
    price: 6000000,
    rating: 4.8,
    reviews: 57,
    style: 'Car',
    summary:
      'See every highlight of the Ha Giang Loop from a private, air conditioned car with a professional guide. Perfect for families, seniors, or anyone who prefers four wheels.',
    highlights: [
      'The cost is optimized and saved the most',
      'Many interesting night activities',
      'Connect more companions with new passions',
      'Have the opportunity to exchange culture with many tourists from different countries',
    ],
    inclusions: [
      'English speaking tour guide',
      'Private air conditioned car & driver',
      'Local Specialties',
      'Gasoline',
      'Entrance Tickets',
      '1 private room before the tour starts',
    ],
    exclusions: ['Tip for drivers', 'Drinks', 'Border pass fee: 260,000 VND / person'],
    priceNote: [
      'Price per person · Minimum 2 people · Includes 1 private room the night before departure',
      'Border pass fee: 260.000 VND / person (not included)',
    ],
    pricing: [
      {
        duration: '2D1N',
        perPersonPrice: 6000000,
        itinerary: [
          {
            day: 1,
            title: 'Ha Giang → Quan Ba Heaven\'s Gate → Tham Ma Pass → H\'Mong King Palace → Dong Van Ancient Town',
            summary: '- Start from Ha Giang City\n- Visit Quan Ba Heaven\'s Gate\n- Have lunch in Yen Minh, take rest\n- Visit Tham Ma Pass\n- Visit H\'Mong King Palace\n- Go to Dong Van center town, check in & have dinner at homestay',
            highlights: ['Quan Ba Heaven\'s Gate', 'Tham Ma Pass', 'H\'Mong King Palace', 'Dong Van Ancient Town'],
          },
          {
            day: 2,
            title: 'Dong Van Ancient Town → Ma Pi Leng Pass → Nho Que River → Ha Giang City',
            summary: '- Have breakfast at homestay\n- Go to Ma Pi Leng Pass\n- Go on boat trip on Nho Que River\n- Have lunch at Meo Vac\n- Start go back to Ha Giang city\n- In Ha Giang city, take rest. End of the tour.',
            highlights: ['Ma Pi Leng Pass', 'Nho Que River', 'Meo Vac'],
          },
        ],
      },
      {
        duration: '3D2N',
        perPersonPrice: 7800000,
        itinerary: [
          {
            day: 1,
            title: 'Khau Lan Waterfall → Twin Mountains → Duong Thuong\n→ Lung Ho → Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will check out, make the payment, and prepare your luggage for the trip. Then, our tour guide will introduce the itinerary and the places we will visit. The tour officially begins.\n- Explore and enjoy swimming at Khau Lan Waterfall, a peaceful natural spot surrounded by beautiful mountains.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Stop at Twin Mountains to take photos and enjoy the beautiful scenery of Ha Giang.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang. Enjoy the fresh air, beautiful landscape, and peaceful atmosphere.\nThe first night of the trip will be spent at a homestay in Du Gia, where you can relax and experience the local way of life.',
            highlights: ['Khau Lan Waterfall & swim', 'Authentic local lunch', 'Duong Thuong – Lung Ho route', 'Fairy Twin Mountains', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long River → Lung Phin → Ma Pi Leng Pass\n→ Dong Van',
            summary: 'The second day of the trip offers amazing landscapes and exciting activities for you to enjoy.\n- Enjoy a relaxing bamboo boat trip on the river, surrounded by beautiful natural scenery.\n- Continue the journey into a natural cave, where you can explore the cave and enjoy swimming in the clear water.\n- Have a special lunch on the bamboo boat while enjoying the peaceful surroundings.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in Ha Giang.\n- If you want more adventure, you can take a challenging walk to conquer the Sky Walk and enjoy breathtaking views from above.\n- Stop and relax in Dong Van Town. In the evening, explore Dong Van Old Quarter, enjoy the local atmosphere, and discover the town at night.',
            highlights: ['Ngoc Long River bamboo boat', 'Cave exploration & swimming', 'Lunch on bamboo boat', 'Lung Phin village life', 'Ma Pi Leng Pass', 'Sky Walk experience', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Vuong Family Mansion → Tham Ma Pass\n→ Lao Chai → Ha Giang',
            summary: 'On the final day, we will visit some famous destinations on the way back to Ha Giang.\n- Explore the Vuong Family Mansion, also known as the Hmong King’s Palace, and discover its unique and impressive architecture.\n- Stop at the famous Tham Ma Pass to take photos and enjoy the beautiful mountain views.\n- Experience the local culture of the H’Mong people in Lao Chai Village and learn more about their traditional way of life.\n- Visit Lao Xa Village, where you can meet local people and learn about the long standing traditional silver making craft.\nWe will finish our journey at Odyssey Hostel in Ha Giang.',
            highlights: ['Vuong Family Mansion (Hmong King Palace)', 'Tham Ma Pass', 'Lao Chai Village', 'Lao Xa Village & Silversmithing', 'Odyssey Hostel'],
          },
        ],
      },
      {
        duration: '4D3N',
        perPersonPrice: 9000000,
        itinerary: [
          {
            day: 1,
            title: 'Khau Lan Waterfall → Twin Mountains → Duong Thuong\n→ Lung Ho → Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will check out, make the payment, and prepare your luggage for the journey. Our tour guide will then introduce the itinerary and the places we will visit. The tour officially begins.\n- Explore and enjoy swimming at Khau Lan Waterfall.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Stop at the Twin Mountains to take photos and enjoy the beautiful scenery.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang.\nThe first night will be spent at a homestay in Du Gia, where you can relax and experience local life.',
            highlights: ['Khau Lan Waterfall & swim', 'Local family lunch', 'Twin Mountains photo stop', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long River → Lung Phin → Ma Pi Leng Pass\n→ Dong Van',
            summary: 'The second day offers beautiful landscapes and exciting activities throughout the journey.\n- Enjoy a bamboo boat trip on the river and admire the surrounding scenery.\n- Continue into a natural cave, where you can explore and enjoy swimming.\n- Have a special lunch on the bamboo boat while enjoying the peaceful surroundings.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in Ha Giang.\n- If you are looking for more adventure, you can take a challenging walk to the Sky Walk and enjoy breathtaking mountain views.\n- Stop and relax in Dong Van Town and explore Dong Van Old Quarter in the evening.',
            highlights: ['Bamboo boat trip', 'Cave swim & explore', 'Lunch on bamboo boat', 'Ma Pi Leng Pass', 'Sky Walk experience', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Lung Cu Flag Tower → Vuong Family Mansion\n→ Tham Ma Pass → Yen Minh',
            summary: 'Enjoy a full day of exciting experiences and discover the unique culture and landscapes of Ha Giang.\n- Explore Lung Cu Flag Tower, located on the top of Dragon Mountain, and enjoy the panoramic views.\n- Visit the Vuong Family Mansion, also known as the Hmong King’s Palace, and discover its unique architecture.\n- Stop at Tham Ma Pass to take memorable photos and enjoy the mountain scenery.\n- Continue to Yen Minh and relax after a day of exploring.',
            highlights: ['Lung Cu Flag Tower', 'Dragon Mountain views', 'Vuong Family Mansion (Hmong King Palace)', 'Tham Ma Pass', 'Yen Minh'],
          },
          {
            day: 4,
            title: 'Yen Minh → Lao Chai → Lung Tam Traditional Weaving Village\n→ Po Ly Cave → Ha Giang',
            summary: 'On the final day, discover a traditional weaving village and explore a natural cave before returning to Ha Giang.\n- Visit Lao Chai and enjoy the beautiful mountain scenery and local atmosphere.\n- Explore Lung Tam Traditional Weaving Village and learn about the long standing weaving traditions of the local people.\n- Discover Po Ly Cave, a natural cave with interesting rock formations.\n- Stop at several scenic viewpoints along the way and enjoy the beautiful landscapes of Ha Giang.\nOur journey will end at Odyssey Hostel in Ha Giang.',
            highlights: ['Lao Chai Village', 'Lung Tam Traditional Weaving', 'Po Ly Cave exploration', 'Scenic viewpoints', 'Odyssey Hostel'],
          },
        ],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Ha Giang → Khau Lan Waterfall → Twin Mountains → Du Gia',
        summary: 'Breakfast at Odyssey Hostel. Swim at Khau Lan Waterfall, local lunch with villagers, photo stop at Twin Mountains, and afternoon at Du Gia Waterfall. Overnight at Du Gia Homestay.',
        highlights: ['Khau Lan Waterfall', 'Twin Mountains', 'Du Gia Waterfall', 'Du Gia Homestay'],
      },
      {
        day: 2,
        title: 'Du Gia → Ngoc Long River → Ma Pi Leng Pass → Dong Van Ancient Town',
        summary: 'Bamboo boat ride on Ngoc Long River, cave swim, lunch on bamboo raft. Conquer Ma Pi Leng Pass and optional Sky Walk hike. Night at Dong Van Ancient Town.',
        highlights: ['Bamboo boat ride', 'Cave swim', 'Ma Pi Leng Pass', 'Sky Walk hike', 'Dong Van Ancient Town'],
      },
      {
        day: 3,
        title: 'Dong Van → H\'Mong King Palace → Tham Ma Pass → Lao Chai & Lao Xa → Ha Giang',
        summary: 'Tour H\'Mong King Palace, Tham Ma Pass photos, Lao Chai village culture, and Lao Xa traditional silversmith craft. Farewell at Odyssey Hostel.',
        highlights: ['H\'Mong King Palace', 'Tham Ma Pass', 'Lao Chai Village', 'Lao Xa silversmithing', 'Odyssey Hostel'],
      },
      {
        day: 4,
        title: 'Yen Minh → Lung Tam Weaving Village → Po Ly Cave → Ha Giang',
        summary: 'Visit Lung Tam traditional linen weaving village and explore Po Ly Cave before returning to Odyssey Hostel.',
        highlights: ['Lung Tam Weaving Village', 'Po Ly Cave', 'Farewell return'],
      },
    ],
  },

  // ─── JEEP TOUR ───────────────────────────────────────────────────────────────
  {
    slug: 'jeep-tour',
    name: 'Jeep Tour',
    tagline: 'Open top 4x4 military jeep adventure across the legendary passes',
    image: images.tourJeep,
    duration: '3–4 days',
    groupSize: 'Max 3 guests / jeep (Min. 2 guests)',
    difficulty: 'Gentle',
    price: 23000000,
    rating: 5,
    reviews: 42,
    style: 'Jeep',
    summary:
      'Experience the Ha Giang Loop with complete freedom in a classic open top 4x4 military jeep. Unobstructed 360 degree views, an expert local driver, and a dedicated English speaking guide make this the most cinematic way to conquer the northern highlands.',
    highlights: [
      'Open top 4x4 Jeep with unobstructed 360° views of canyons and passes',
      'Professional driver & dedicated English speaking guide throughout',
      'Curated off the beaten path photo stops and scenic viewpoints',
      'Comfortable boutique accommodation & authentic highland gastronomy',
    ],
    inclusions: [
      'Open top 4x4 Jeep, experienced driver & all gasoline',
      'English speaking tour guide',
      'High Quality Accommodation: Private Ensuite room or boutique homestay',
      'All daily meals featuring local specialties',
      'Entrance tickets & Nho Que River boat cruise',
      'Complimentary luggage storage & shower before/after tour',
    ],
    exclusions: ['Tip for guide & driver', 'Drinks & personal expenses', 'Border pass fee: 260,000 VND / person'],
    priceNote: [
      'Jeep tour: Maximum 3 guests per Jeep · Minimum booking: 2 guests',
      'Border pass fee: 260.000 VND / person (not included)',
    ],
    pricing: [
      {
        duration: '3D2N',
        perPerson: [
          { persons: 2, price: 23000000 },
          { persons: 3, price: 27500000 },
        ],
        itinerary: [
          {
            day: 1,
            title: 'Khau Lan Waterfall → Twin Mountains → Duong Thuong\n→ Lung Ho → Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will check out, make the payment, and prepare your luggage for the trip. Then, our tour guide will introduce the itinerary and the places we will visit. The tour officially begins.\n- Explore and enjoy swimming at Khau Lan Waterfall, a peaceful natural spot surrounded by beautiful mountains.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Stop at Twin Mountains to take photos and enjoy the beautiful scenery of Ha Giang.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang. Enjoy the fresh air, beautiful landscape, and peaceful atmosphere.\nThe first night of the trip will be spent at a homestay in Du Gia, where you can relax and experience the local way of life.',
            highlights: ['Khau Lan Waterfall & swim', 'Authentic local lunch', 'Duong Thuong – Lung Ho route', 'Fairy Twin Mountains', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long River → Lung Phin → Ma Pi Leng Pass\n→ Dong Van',
            summary: 'The second day of the trip offers amazing landscapes and exciting activities for you to enjoy.\n- Enjoy a relaxing bamboo boat trip on the river, surrounded by beautiful natural scenery.\n- Continue the journey into a natural cave, where you can explore the cave and enjoy swimming in the clear water.\n- Have a special lunch on the bamboo boat while enjoying the peaceful surroundings.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in Ha Giang.\n- If you want more adventure, you can take a challenging walk to conquer the Sky Walk and enjoy breathtaking views from above.\n- Stop and relax in Dong Van Town. In the evening, explore Dong Van Old Quarter, enjoy the local atmosphere, and discover the town at night.',
            highlights: ['Ngoc Long River bamboo boat', 'Cave exploration & swimming', 'Lunch on bamboo boat', 'Lung Phin village life', 'Ma Pi Leng Pass', 'Sky Walk experience', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Vuong Family Mansion → Tham Ma Pass\n→ Lao Chai → Ha Giang',
            summary: 'On the final day, we will visit some famous destinations on the way back to Ha Giang.\n- Explore the Vuong Family Mansion, also known as the Hmong King’s Palace, and discover its unique and impressive architecture.\n- Stop at the famous Tham Ma Pass to take photos and enjoy the beautiful mountain views.\n- Experience the local culture of the H’Mong people in Lao Chai Village and learn more about their traditional way of life.\n- Visit Lao Xa Village, where you can meet local people and learn about the long standing traditional silver making craft.\nWe will finish our journey at Odyssey Hostel in Ha Giang.',
            highlights: ['Vuong Family Mansion (Hmong King Palace)', 'Tham Ma Pass', 'Lao Chai Village', 'Lao Xa Village & Silversmithing', 'Odyssey Hostel'],
          },
        ],
      },
      {
        duration: '4D3N',
        perPerson: [
          { persons: 2, price: 28000000 },
          { persons: 3, price: 34500000 },
        ],
        itinerary: [
          {
            day: 1,
            title: 'Khau Lan Waterfall → Twin Mountains → Duong Thuong\n→ Lung Ho → Du Gia',
            summary: 'Start your day with breakfast at our homestay. After breakfast, you will check out, make the payment, and prepare your luggage for the journey. Our tour guide will then introduce the itinerary and the places we will visit. The tour officially begins.\n- Explore and enjoy swimming at Khau Lan Waterfall.\n- Have lunch at a local family’s house and enjoy traditional local food.\n- Stop at the Twin Mountains to take photos and enjoy the beautiful scenery.\n- Visit Du Gia Waterfall, one of the famous natural attractions in Ha Giang.\nThe first night will be spent at a homestay in Du Gia, where you can relax and experience local life.',
            highlights: ['Khau Lan Waterfall & swim', 'Local family lunch', 'Twin Mountains photo stop', 'Du Gia Waterfall', 'Du Gia Homestay'],
          },
          {
            day: 2,
            title: 'Du Gia → Ngoc Long River → Lung Phin → Ma Pi Leng Pass\n→ Dong Van',
            summary: 'The second day offers beautiful landscapes and exciting activities throughout the journey.\n- Enjoy a bamboo boat trip on the river and admire the surrounding scenery.\n- Continue into a natural cave, where you can explore and enjoy swimming.\n- Have a special lunch on the bamboo boat while enjoying the peaceful surroundings.\n- Explore the majestic Ma Pi Leng Pass, one of the most impressive mountain passes in Ha Giang.\n- If you are looking for more adventure, you can take a challenging walk to the Sky Walk and enjoy breathtaking mountain views.\n- Stop and relax in Dong Van Town and explore Dong Van Old Quarter in the evening.',
            highlights: ['Bamboo boat trip', 'Cave swim & explore', 'Lunch on bamboo boat', 'Ma Pi Leng Pass', 'Sky Walk experience', 'Dong Van Old Quarter'],
          },
          {
            day: 3,
            title: 'Dong Van → Lung Cu Flag Tower → Vuong Family Mansion\n→ Tham Ma Pass → Yen Minh',
            summary: 'Enjoy a full day of exciting experiences and discover the unique culture and landscapes of Ha Giang.\n- Explore Lung Cu Flag Tower, located on the top of Dragon Mountain, and enjoy the panoramic views.\n- Visit the Vuong Family Mansion, also known as the Hmong King’s Palace, and discover its unique architecture.\n- Stop at Tham Ma Pass to take memorable photos and enjoy the mountain scenery.\n- Continue to Yen Minh and relax after a day of exploring.',
            highlights: ['Lung Cu Flag Tower', 'Dragon Mountain views', 'Vuong Family Mansion (Hmong King Palace)', 'Tham Ma Pass', 'Yen Minh'],
          },
          {
            day: 4,
            title: 'Yen Minh → Lao Chai → Lung Tam Traditional Weaving Village\n→ Po Ly Cave → Ha Giang',
            summary: 'On the final day, discover a traditional weaving village and explore a natural cave before returning to Ha Giang.\n- Visit Lao Chai and enjoy the beautiful mountain scenery and local atmosphere.\n- Explore Lung Tam Traditional Weaving Village and learn about the long standing weaving traditions of the local people.\n- Discover Po Ly Cave, a natural cave with interesting rock formations.\n- Stop at several scenic viewpoints along the way and enjoy the beautiful landscapes of Ha Giang.\nOur journey will end at Odyssey Hostel in Ha Giang.',
            highlights: ['Lao Chai Village', 'Lung Tam Traditional Weaving', 'Po Ly Cave exploration', 'Scenic viewpoints', 'Odyssey Hostel'],
          },
        ],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Ha Giang → Khau Lan Waterfall → Twin Mountains → Du Gia',
        summary: 'Breakfast at Odyssey Hostel. Swim at Khau Lan Waterfall, local lunch with villagers, photo stop at Twin Mountains, and afternoon at Du Gia Waterfall. Overnight at Du Gia Homestay.',
        highlights: ['Khau Lan Waterfall', 'Twin Mountains', 'Du Gia Waterfall', 'Du Gia Homestay'],
      },
      {
        day: 2,
        title: 'Du Gia → Ngoc Long River → Ma Pi Leng Pass → Dong Van Ancient Town',
        summary: 'Bamboo boat ride on Ngoc Long River, cave swim, lunch on bamboo raft. Conquer Ma Pi Leng Pass and optional Sky Walk hike. Night at Dong Van Ancient Town.',
        highlights: ['Bamboo boat ride', 'Cave swim', 'Ma Pi Leng Pass', 'Sky Walk hike', 'Dong Van Ancient Town'],
      },
      {
        day: 3,
        title: 'Dong Van → H\'Mong King Palace → Tham Ma Pass → Lao Chai & Lao Xa → Ha Giang',
        summary: 'Tour H\'Mong King Palace, Tham Ma Pass photos, Lao Chai village culture, and Lao Xa traditional silversmith craft. Farewell at Odyssey Hostel.',
        highlights: ['H\'Mong King Palace', 'Tham Ma Pass', 'Lao Chai Village', 'Lao Xa silversmithing', 'Odyssey Hostel'],
      },
      {
        day: 4,
        title: 'Yen Minh → Lung Tam Weaving Village → Po Ly Cave → Ha Giang',
        summary: 'Visit Lung Tam traditional linen weaving village and explore Po Ly Cave before returning to Odyssey Hostel.',
        highlights: ['Lung Tam Weaving Village', 'Po Ly Cave', 'Farewell return'],
      },
    ],
  },
];


export const destinations: Destination[] = [
  {
    slug: 'khau-lan-waterfall',
    name: 'Khau Lan Waterfall',
    region: 'Quan Ba',
    image: '/Popup/khaulan.webp',
    elevation: '1,100 m',
    bestSeason: 'May – October',
    blurb: 'A spectacular multi tiered waterfall hidden in the heart of Quan Ba valley.',
    description:
      'Khau Lan Waterfall is one of the most breathtaking natural wonders in Quan Ba district. This impressive cascade tumbles down multiple tiers through lush jungle vegetation, creating a series of pristine pools perfect for swimming during the wet season. The waterfall is located in a remote area, surrounded by traditional H\'Mong villages and terraced rice fields. The 30 minute trek to reach the falls takes you through stunning mountain scenery and offers glimpses into local highland life. During peak flow season (May-October), the waterfall becomes a thundering display of nature\'s power, while the dry season (November-April) reveals a gentler, more intimate cascade ideal for photography and peaceful contemplation.',
    experiences: ['Waterfall swim', 'Village trek', 'Local lunch with villagers']
  },
  {
    slug: 'nho-que-canyon',
    name: 'Nho Que River',
    region: 'Meo Vac',
    image: '/Popup/nhoque.webp',
    elevation: '320 m',
    bestSeason: 'October – April',
    blurb: 'A ribbon of jade water between thousand metre limestone walls.',
    description:
      'The Nho Que River is a stunning natural attraction in Ha Giang, known for its serene emerald waters that flow through the dramatic landscapes of the region. It originates from China and enters Vietnam at Seo Lung village, offering a unique boating experience through the Tu San Canyon and along the Ma Pi Leng Pass. The river is not only a picturesque site but also an essential part of local life, supporting fishing and agriculture. A boat trip on the Nho Que River allows visitors to fully immerse themselves in the tranquil beauty of Ha Giang’s nature.',
    experiences: ['Private boat charter', 'Tu San Canyon boating', 'Emerald water swim']
  },
  {
    slug: 'ma-pi-leng-pass',
    name: 'Ma Pi Leng Pass',
    region: 'Between Dong Van & Meo Vac',
    image: '/Popup/mapileng.webp',
    elevation: '1,500 m',
    bestSeason: 'March – May',
    blurb: 'Twenty kilometres of cliff road cut by hand across the sky.',
    description:
      'Ma Pi Leng Pass is a 20 km long mountain pass that connects Dong Van and Meo Vac districts. It is considered one of the most dangerous and beautiful roads in Vietnam, with steep cliffs, winding curves and breathtaking views of the Nho Que River and the karst landscape.',
    experiences: ['Sunrise ride', 'Sky path walk', 'Cloud sea viewpoint']
  },
  {
    slug: 'quan-ba-heavens-gate',
    name: "Quan Ba Heaven's Gate",
    region: 'Quan Ba',
    image: '/Popup/QuanBa.webp',
    elevation: '1,500 m',
    bestSeason: 'All year',
    blurb: 'A tranquil mountain pass blending folklore legends with Twin Mountains views.',
    description:
      'Quan Ba Heaven’s Gate captivates travelers with its Twin Mountains, a symbol of folklore and natural beauty. With the Fairy Breast Mountains standing as local legends. This scenic spot offers a tranquil escape, blending cultural richness with the splendor of Vietnam’s landscapes.',
    experiences: ['Twin Mountains view', "Heaven's Gate climb", 'Local coffee stop']
  },
  {
    slug: 'lung-khuy-cave',
    name: 'Lung Khuy Cave',
    region: 'Quan Ba',
    image: '/Popup/lungkhuy.webp',
    elevation: '1,200 m',
    bestSeason: 'All year',
    blurb: "The largest cave in Ha Giang's karst landscape, featuring natural stalactite galleries.",
    description:
      'Lung Khuy Cave, the biggest cave in Ha Giang’s karst landscape, beckons adventurers with its otherworldly beauty. Discovered by locals, this subterranean marvel is adorned with intricate stalactites and stalagmites, sculpted over millennia into a natural art gallery. Just 10 km from Quan Ba, the cave’s ethereal chambers are a silent witness to the region’s geological history, offering a serene retreat from the world above.',
    experiences: ['Stalactite path walk', 'Subterranean photography', 'Geological guided tour']
  },
  {
    slug: 'lung-tam-weaving-village',
    name: 'Lung Tam Weaving Village',
    region: 'Quan Ba',
    image: '/1785766225036_7647185241213986356_7647185241213986356_2c5ef16bfc0db67306a888e11cb98583.webp',
    elevation: '900 m',
    bestSeason: 'All year',
    blurb: "A vibrant tapestry of traditional H'Mong handwoven linen craftsmanship.",
    description:
      'Lung Tam Weaving Village, nestled in the heart of Ha Giang’s Quản Bạ valley, is a vibrant tapestry of culture and tradition. Here, the H’Mong people’s artistry comes alive in every handwoven linen piece, reflecting a heritage rich with color and texture. Visitors can witness the meticulous 41 step process that transforms flax into exquisite fabrics, a testament to the community’s dedication to preserving their ancestral craft. With products ranging from clothing to decorative items, each creation embodies the spirit of Lung Tam, making it a must visit destination for those seeking to experience the authentic essence of Vietnam’s highland craftsmanship.',
    experiences: ['Loom weaving workshop', 'Flax processing demo', 'Handicraft shopping']
  },
  {
    slug: 'yen-minh-town',
    name: 'Yen Minh Town',
    region: 'Yen Minh',
    image: '/Popup/yenminh.webp',
    elevation: '800 m',
    bestSeason: 'All year',
    blurb: 'A town nestled in a valley.',
    description:
      'Yen Minh Town, a quaint stop on the Ha Giang Loop, is a gateway to the stunning landscapes and rich ethnic tapestry of Vietnam’s northern frontier. While the town itself is modest, it’s celebrated for its authentic vibe and delicious local cuisine. The surrounding areas, like the Na Khe Pine Forest (often called the “Da Lat of the North”) and Du Gia National Park, offer breathtaking natural beauty and a glimpse into the lives of the region’s diverse ethnic communities. Whether you’re exploring the serene pine forests or joining the locals for a game of football, Yen Minh provides a slice of rural Vietnamese life untouched by tourism.',
    experiences: ['Pine forest stroll', 'Local food tasting', 'Ethnic village homestay']
  },
  {
    slug: 'tham-ma-pass',
    name: 'Tham Ma Pass',
    region: 'Dong Van',
    image: '/Popup/thamma.webp',
    elevation: '1,500 m',
    bestSeason: 'All year',
    blurb: 'A winding S shaped mountain pass through green hills.',
    description:
      'Tham Ma Pass, with its iconic s shaped curves, is a breathtaking feature of Ha Giang’s landscape. This 5 km stretch of road winds through the Dong Van district, offering stunning views of the surrounding karst formations. At an altitude of 1500 meters, it’s not the highest pass in the region, but its unique zigzagging path provides a thrilling ride for travelers. Historically, locals tested their horses’ strength here, a tradition that adds to the pass’s rich cultural tapestry.',
    experiences: ['S curve scenic ride', 'Mountain top photography', 'Local H\'Mong children greeting']
  },
  {
    slug: 'hmong-kings-palace',
    name: "H'Mong King's Palace",
    region: 'Dong Van',
    image: '/Popup/hmong.webp',
    elevation: '1,400 m',
    bestSeason: 'All year',
    blurb: 'An old wooden gate with a "PHỦ" sign, with people in ethnic costume.',
    description:
      'This is a unique and beautiful architecture of this plateau. The entrance to the palace is just sloping, paved with large square stone. The palace is surrounded by two walls built of stone, about 60cm up to 3m high. Now his house was opened for tourists. If you like history, you can listen and learn so much history of this building, the life of Hmong people in Dong Van in the French colonial period. It’s also interesting Ha Giang attractions.',
    experiences: ['Historical courtyard walk', 'French colonial tour', 'Ornate wood carvings study']
  },
  {
    slug: 'lung-cu-flag-point',
    name: 'Lung Cu Flag Point',
    region: 'Dong Van',
    image: '/Popup/lungcu.webp',
    elevation: '1,470 m',
    bestSeason: 'All year',
    blurb: 'A flagpole on the mountaintop flying a red flag, seen from above.',
    description:
      'A monument that marks the northernmost point of Vietnam. It is located on Lung Cu peak, 1,470 meters above sea level, in Dong Van district. The monument consists of a 30 meter high tower on the summit of the peak. The tower is topped with a large Vietnamese flag that represents the 54 ethnic groups in Vietnam. It is located near the Chinese border and offers a panoramic view of the border area. It has 839 stone steps that lead to the top of the tower, divided into three parts. Visitors can climb 200 steps to reach the flagpole. It is surrounded by a beautiful landscape of mountains, valleys and villages. You can see the rice terraces, corn fields and buckwheat flowers along the way.',
    experiences: ['Stone steps climb', 'Panoramic border views', 'Lo Lo Chai village visit']
  },
  {
    slug: 'vietnam-north-point',
    name: "Vietnam's North Point",
    region: 'Dong Van',
    image: '/Popup/north-point.webp',
    elevation: '1,400 m',
    bestSeason: 'All year',
    blurb: 'A place of profound national pride overlooking the Nho Que River.',
    description:
      'Vietnam’s North Point is a place of profound national pride and natural splendor. Located in Lung Cu, Dong Van District, this northernmost tip of Vietnam is marked by a flag tower on a peak overlooking the Nho Que River. The site offers panoramic views that stretch across the border into China, symbolizing the sovereignty and unity of the Vietnamese nation. It’s a must visit for travelers seeking to experience the geographical and cultural extremities of Vietnam.',
    experiences: ['Border overlook hike', 'Nho Que river views', 'National sovereignty landmark']
  },
  {
    slug: 'dong-van-ancient-town',
    name: 'Dong Van Ancient Town',
    region: 'Dong Van',
    image: '/Popup/dongvan.webp',
    elevation: '1,410 m',
    bestSeason: 'All year',
    blurb: 'A historical mosaic of heritage houses, cafes, and ethnic markets.',
    description:
      'Dong Van Ancient Town, nestled in the heart of Ha Giang’s Dong Van Karst Plateau, is a historical jewel. With over a century of history, this small town is a mosaic of cultural heritage and natural beauty. The town’s old quarter is lined with houses that are nearly 200 years old, offering a glimpse into a bygone era. Visitors can explore the market, enjoy local cuisine at quaint cafes, and stay in homestays that preserve the town’s rustic charm. Dong Van is not just a place but an experience, where the past and present of Vietnam’s northern highlands converge.',
    experiences: ['Old quarter cafe hopping', 'Clay tiled house tour', 'Sunday market exchange']
  },
  {
    slug: 'ban-an-stream-ngoc-long',
    name: 'Ban An Stream, Ngoc Long',
    region: 'Meo Vac',
    image: '/Popup/ban-an.webp',
    elevation: '500 m',
    bestSeason: 'April – September',
    blurb: 'A serene, undiscovered stream of green waters and mountain forests.',
    description:
      'Ban An Stream in Ngoc Long commune is a serene and picturesque destination in Ha Giang. Known for its green waters and tranquil atmosphere, the stream is surrounded by majestic mountains and lush forests. It’s a relatively undiscovered spot, offering a peaceful retreat and a chance to immerse in nature’s beauty. Visitors can rent a traditional boat for a small fee to explore the stream and swim in the stream.',
    experiences: ['Bamboo raft boating', 'Freshwater stream swim', 'Undiscovered jungle trek']
  },
  {
    slug: 'du-gia-valley',
    name: 'Du Gia Village',
    region: 'Yen Minh',
    image: '/Popup/dugiavalley.webp',
    elevation: '760 m',
    bestSeason: 'April – September',
    blurb: 'A valley of rice fields and a village nestled among the mountains.',
    description:
      'Du Gia Village, a serene haven in Ha Giang, is a picturesque locale that’s perfect for relaxation during the Ha Giang loop. This charming village is nestled alongside a river and is encircled by lush hills, offering an idyllic setting for travelers. It’s a place where you can immerse yourself in the peaceful beauty of nature, explore the surrounding rice fields and rolling hills, and experience the warmth of the local hospitality. With a variety of homestays and local eateries, Du Gia provides a delightful glimpse into rural Vietnamese life and culture.',
    experiences: ['Waterfall swim', 'Homestay supper', 'Rice field cycling']
  },
  {
    slug: 'du-gia-waterfall',
    name: 'Du Gia Waterfall',
    region: 'Yen Minh',
    image: '/Popup/Du-gia-waterfall.webp',
    elevation: '750 m',
    bestSeason: 'April – September',
    blurb: 'A hidden natural oasis cascading into clear swimmable pools.',
    description:
      'Du Gia Waterfall, a serene oasis in Ha Giang, is a natural masterpiece tucked away in the mountains. This tranquil spot is perfect for those seeking a refreshing escape into nature. The waterfall cascades from a height of about 6 meters, creating a picturesque scene amid the lush greenery. During summer, the clear waters at the base are ideal for a cool dip or a picnic. To reach this hidden gem, visitors can take a scenic ride from Ha Giang City along TL176, with the journey itself offering stunning views and photo opportunities. Whether you’re an avid trekker or simply looking to unwind, Du Gia Waterfall promises a memorable experience in the heart of Ha Giang’s pristine beauty.',
    experiences: ['Waterfall plunge pool swim', 'Scenic mountain ride', 'Rockside picnic']
  }
];


export const vehicles: Vehicle[] = [
  {
    id: 'semi-110',
    name: 'Honda Blade',
    category: 'Semi Automatic 110cc',
    image: images.bikeSemi,
    engine: '110cc semi automatic',
    bestFor: 'First time riders and anyone who prefers not to think about a clutch',
    dailyRate: 180000,
    specs: [
      { label: 'Price (per day - VND)', value: '180.000 VND' },
      { label: 'Price + Insurance', value: '250.000 VND' }],

    notes:
      'Light, forgiving and quick to learn. Serviced after every departure and retired from the fleet at 20,000 km.'
  },
  {
    id: 'manual-150',
    name: 'Winner, Exciter',
    category: 'Manual / Clutch Motorbike 150cc',
    image: images.bikeManual,
    engine: '150cc manual',
    bestFor: 'Experienced riders who want power and agility on the mountain roads',
    dailyRate: 350000,
    specs: [
      { label: 'Price (per day - VND)', value: '350.000 VND' },
      { label: 'Price + Insurance', value: '450.000 VND' }],

    notes:
      'Powerful and responsive for experienced riders. Great handling on the winding mountain passes of Ha Giang.'
  },
  {
    id: 'dualsport-150',
    name: 'Yamaha WR 155, Honda XR',
    category: 'Manual / Clutch Motorbike 150cc',
    image: images.bikeYmhWr,
    images: [images.bikeYmhWr, images.bikeDualSport],
    engine: '150cc manual dual sport',
    bestFor: 'Experienced riders who want the steep detours and unsealed tracks',
    dailyRate: 550000,
    specs: [
      { label: 'Price (per day - VND)', value: '550.000 VND' },
      { label: 'Price + Insurance', value: '800.000 VND' }],

    notes:
      'Long travel suspension and proper ground clearance for the rough sections west of Dong Van. Prior manual experience required.'
  }];


export const features: Feature[] = [
  {
    id: 'safety',
    title: 'Safety Comes First – Your Safety Is Our Priority',
    description:
      "Your safety is our top priority. We invest in quality safety equipment, including reliable helmets, to help ensure a safer journey. Our Easy Riders are carefully selected based on their experience, skills and professionalism. As local drivers with years of experience, they know Ha Giang's roads, terrain and changing conditions inside out.",
    icon: 'shield'
  },
  {
    id: 'local-guides',
    title: 'Local Guides & Easy Riders – Discover Ha Giang Through Local Eyes',
    description:
      "Our guides and Easy Riders are local people who know Ha Giang beyond what you can find in a travel guide. They share their knowledge of local cultures, traditions, history and everyday life, helping you connect with the people and communities that make this region so special.",
    icon: 'users'
  },
  {
    id: 'experiences',
    title: 'Unforgettable Experiences – More Than Just a Tour',
    description:
      'We believe travelling is about more than visiting beautiful places. Rather than offering standard, mass-tourism packages, we focus on genuine interactions and authentic local experiences. From sharing home-cooked meals with local families to discovering traditional villages and enjoying breathtaking adventures, we want every moment of your journey to become a lasting memory.',
    icon: 'compass'
  },
  {
    id: 'small-groups',
    title: 'Small Group Tours – More Connection, More Freedom',
    description:
      'We keep our groups small and carefully organised to create a more personal and meaningful journey. Smaller groups allow everyone to connect more easily, enjoy greater flexibility and explore at a relaxed pace. With more room to discover and less time feeling like part of a crowd, you can experience the Ha Giang Loop in a much more enjoyable way.',
    icon: 'users'
  },
  {
    id: 'hidden-gems',
    title: 'Hidden Gems – Discover Ha Giang Beyond the Usual Routes',
    description:
      "Beyond the famous viewpoints and popular tourist stops, Ha Giang has countless hidden places waiting to be discovered. We love taking our guests to lesser-known destinations, quiet mountain roads and authentic local spots that many travellers might otherwise miss. It's our way of helping you experience a more peaceful, untouched and authentic side of Ha Giang.",
    icon: 'leaf'
  },
  {
    id: 'carefully-selected-homestays',
    title: 'Carefully Selected Homestays & Thoughtful Meals – Comfort, Culture and Local Hospitality',
    description:
      'We carefully select our local homestays to ensure a comfortable and welcoming stay throughout your journey. We work with local families and accommodation providers who share our values of hospitality, cleanliness and genuine local experiences. Every meal is thoughtfully arranged, with attention to quality, variety and our guests dietary needs. From traditional local dishes to warm family-style meals, we want you to enjoy not only the beauty of Ha Giang but also its food, culture and genuine hospitality. The little details matter. We want you to feel welcomed, well cared for and at home, even when you are far away.',
    icon: 'bed',
  },
];


export const experienceSteps: ExperienceStep[] = [
  {
    id: 'talk',
    step: '01',
    title: 'A conversation, not a form',
    description:
      'We start with a call. What you want from a week away matters more than which itinerary you clicked on.'
  },
  {
    id: 'design',
    step: '02',
    title: 'Your route, drafted',
    description:
      'Within three days you receive a day by day route with stays, distances and the two or three decisions still open.'
  },
  {
    id: 'ride',
    step: '03',
    title: 'The days themselves',
    description:
      'You ride or you are driven. Either way your guide carries the logistics and you carry nothing but a camera.'
  },
  {
    id: 'after',
    step: '04',
    title: 'What you take home',
    description:
      'An edited gallery from your guide, the recipes you asked about, and a standing invitation to come back in a different season.'
  }];


export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'I have travelled a lot and rarely felt so unmanaged and so looked after at the same time. The pacing was the whole trick: we were never rushing towards the next photograph.',
    name: 'Elena Marchetti',
    origin: 'Milan, Italy',
    tour: 'The Northern Arc',
    rating: 5
  },
  {
    id: 't2',
    quote:
      'Our guide Sung stopped the group at a bend for no reason other than the light. Twenty minutes later the valley cleared. That is the difference between a tour and a trip.',
    name: 'James Okonkwo',
    origin: 'London, UK',
    tour: 'Light & Limestone',
    rating: 5
  },
  {
    id: 't3',
    quote:
      'We booked the private itinerary for our anniversary and it was faultless: beautiful rooms, extraordinary food, and not a single moment of feeling like a customer.',
    name: 'Marie & Theo Aubert',
    origin: 'Lyon, France',
    tour: 'The Private Plateau',
    rating: 5
  },
  {
    id: 't4',
    quote:
      'Seven days and I only rode about four hours a day. I came home rested, which has never once happened to me on an adventure holiday.',
    name: 'Priya Raghavan',
    origin: 'Singapore',
    tour: 'The Long Week',
    rating: 5
  }];

export const tripAdvisorReviews: TripAdvisorReview[] = [
  {
    id: 'ta1',
    name: 'Yvonne A',
    location: 'Netherlands',
    contributions: 31,
    avatar: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e8/24/default-avatar-2020-60.jpg?w=100&h=-1&s=1',
    rating: 5,
    title: 'Private tour with Odyssey is highly recommended!',
    quote: 'We had booked a four-day private tour from in the Netherlands with Odyssey. The Ha Giang run with Odyssey was, in a word, a great experience! From the first moment, the moment with Odyssey via whatsapp was pleasant and fast. The staff is friendly, helpful and very...',
    fullQuote: 'We had booked a four-day private tour from in the Netherlands with Odyssey. The Ha Giang run with Odyssey was, in a word, a great experience! From the first moment, the moment with Odyssey via whatsapp was pleasant and fast. The staff is friendly, helpful and very flexible. Even the last minute rebooking of the tour (1 day before the tour would start) to avoid the rain was no problem and quickly arranged via whatsapp. So very nice! Our riders Tom and Liam were very friendly, sociable and very experienced. We have felt very safe all days at the back of the engine. Even on most narrow roads and bumpy roads they knew how to maneuver well. Very handsome! Tom speaks good English and knew a lot about the sights and customs of the region. He has taken excellent care of us these four days as driver and guide. He showed us many special places and also knew how to time the spots well so that we often avoided the large groups and we were regularly "alone". We also drove with the private tour extra beautiful / narrow parts of the Ha Giang loop that are avoided by groups which made this tour extra special. The organization was also excellent. What we really liked was that this organization does not focus on partying young people but on smaller groups and private tours. It is recommended to stay one night in the hostel or hotel (200 m away) prior to the tour. During the tour itself we stayed in very neat/nice accommodations and also the places for lunch and dinner were above expectations (because we had booked a private tour we also had extra nice rooms and sometimes better stops for food). On day 4 we arrived at the hostel on time and were allowed to use the showers of the hostel (see and very neat) to catch the bus back to Hanoi an hour later. Odyssey is highly recommended for a Ha Giang tour!',
    visitedMonth: 'March 2026',
    travelType: 'as a couple',
    writtenDate: 'March 28, 2026',
    reviewOf: 'Ha Giang Odyssey Hostel, Tours & Motorbike Rental',
    photos: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/79/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/78/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/77/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/76/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/75/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/74/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/73/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/72/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/71/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/70/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/69/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/68/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/67/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/66/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/65/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/64/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/63/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/62/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/61/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/60/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/5f/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/5e/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/5d/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/ce/60/5c/caption.jpg?w=400&h=200&s=1',
    ],
  },
  {
    id: 'ta2',
    name: 'David Vaaknin',
    location: 'Jerusalem, Israel',
    contributions: 14,
    avatar: undefined,
    rating: 5,
    title: 'Review of our Private Car Tour 4D3N',
    quote: 'We took Odyssey Hostel\'s 4 day, 3 nights private car tour of the Ha Giang loop with Linh, our wonderful guide, and Buong, our trusty driver. Overall, the tour was well organized by Odyssey Hostel, and if you are considering taking a similar tour, we...',
    fullQuote: 'We took Odyssey Hostel\'s 4 day, 3 nights private car tour of the Ha Giang loop with Linh, our wonderful guide, and Buong, our trusty driver. Overall, the tour was well organized by Odyssey Hostel, and if you are considering taking a similar tour, we would like to recommend opting for a private car tour. While this type of tour costs a bit more than a regular easy rider tour, the value for money is significantly higher in our view. Firstly, a car felt much safer than a motorcycle, especially since Buong did a great job of navigating the often-treacherous road. Secondly, the car was certainly more comfortable than a motorcycle, a view shared by many of the younger people we met on the road, who felt the same. Lastly, we got to spend our nights in private rooms, whereas most of the people who did the easy rider version of the loop slept in dorms. In fact, on our second night, Odyssey Hostel organized a really good hotel for us to stay as a couple in a private room, separately from the hostel\'s easy rider group which stayed in a dorm-only hostel. This allowed for a quieter night. Whereas doing the loop with a motorcycle is surely more exhilarating, we did not feel that we missed much in terms of sightseeing, if at all. We got to most of the viewpoints the easy riders get to, albeit a bit slower, and we even got to do the Sky Path trail on foot, which is a great experience that we understood most easy rider tours skip. Our guide, Linh, is quite the character, she is highly energetic and enthusiastic, and has a lot of knowledge to share about the area. We especially appreciated the knowledge she shared regarding the qualities of herbs, fruits, and vegetables that we encountered on the Sky Path trail. Linh took really good care of us, made us feel safe, and on top of everything, she took some really nice pictures and videos of us throughout the trip. A note for less-younger travelers (like us): Even if you are taking the private tour, you will probably spend most of the nights in hostels where easy rider groups party and drink until around 10pm. While this was mostly fun for us, not everyone will welcome loud karaoke parties after a full day of touring.',
    visitedMonth: 'April 2026',
    travelType: 'as a couple',
    writtenDate: 'April 25, 2026',
    reviewOf: 'Ha Giang Odyssey Hostel, Tours & Motorbike Rental',
    photos: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0f/63/3e/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0f/63/3f/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0f/63/40/caption.jpg?w=400&h=200&s=1',
    ],
  },
  {
    id: 'ta3',
    name: 'Kristina G',
    location: '',
    contributions: 6,
    avatar: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e6/ea/default-avatar-2020-54.jpg?w=100&h=-1&s=1',
    rating: 5,
    title: 'Ha Giang loop with Odyssey',
    quote: 'Couldn\'t ask for the better experience. Enjoyed from the beginning to the end. Our drivers were very experienced and prioritized our safety above all. Tom was great leader, everything was well organized, well timed because we avoided crowds most of the time. Oft...',
    fullQuote: 'Couldn\'t ask for the better experience. Enjoyed from the beginning to the end. Our drivers were very experienced and prioritized our safety above all. Tom was great leader, everything was well organized, well timed because we avoided crowds most of the time. Often we were only group on the road. Homestays were nice, especially the first one had an incredible views. Food was delicious. I appreciated all the stops and amazing views. Definitely a highlight of my trip.',
    visitedMonth: 'May 2026',
    travelType: 'with friends',
    writtenDate: 'May 22, 2026',
    reviewOf: 'Ha Giang Odyssey Hostel, Tours & Motorbike Rental',
    photos: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/4e/b9/12/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/4e/b9/11/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/4e/b8/bb/caption.jpg?w=400&h=-1&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/4e/b8/ba/caption.jpg?w=400&h=-1&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/4e/b8/b9/caption.jpg?w=400&h=200&s=1',
    ],
  },
  {
    id: 'ta4',
    name: 'Klaudia R',
    location: '',
    contributions: 0,
    avatar: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e2/a7/default-avatar-2020-44.jpg?w=100&h=-1&s=1',
    rating: 5,
    title: '10000% Recommend',
    quote: 'BEST EXPERIENCE EVER! I am 22, 13 of my girl friends and I booked a private tour with Odyssey and I couldn\'t recommend more!! More people need to know about Odyssey!! We all felt very spoilt the whole time! The accommodation and food was all above what we...',
    fullQuote: 'BEST EXPERIENCE EVER! I am 22, 13 of my girl friends and I booked a private tour with Odyssey and I couldn\'t recommend more!! More people need to know about Odyssey!! We all felt very spoilt the whole time! The accommodation and food was all above what we expected and is pictured! A perfect mix from fun with kareoke and happy water to beautiful culture. Our tour guide Tom was extremely accommodating and fun. He was informative and always asked if we needed anything, at our requests he would help instantly with a smile on his face :) My driver was Lun, he was so amazing!!! Always helping me and checking if I was okay and comfortable. Very safe driver and he didn\'t want me to lift a finger it was truely a memorable experience! Ask for Tom and Lun if you do this trip they will make it so amazing and always go above and beyond!',
    visitedMonth: 'April 2026',
    travelType: 'with friends',
    writtenDate: 'April 24, 2026',
    reviewOf: 'Ha Giang Odyssey Hostel, Tours & Motorbike Rental',
    photos: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0d/55/ae/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0d/55/ad/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0d/55/ac/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0d/55/ab/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0d/55/aa/caption.jpg?w=400&h=200&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0d/54/dc/caption.jpg?w=400&h=200&s=1',
    ],
  },
  {
    id: 'ta5',
    name: 'Jonathan S',
    location: '',
    contributions: 0,
    avatar: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/de/e7/default-avatar-2020-37.jpg?w=100&h=-1&s=1',
    rating: 5,
    title: 'Top Tour with Top Groupleader Thao',
    quote: 'The tour with Odyssey was really nice. Thao as a groupleader was super organized, prudent and committed. If you have any questions, we could always contact him. My ride with Sinh was good, even though some overtaking maneuvers were very risky...',
    fullQuote: 'The tour with Odyssey was really nice. Thao as a groupleader was super organized, prudent and committed. If you have any questions, we could always contact him. My ride with Sinh was good, even though some overtaking maneuvers were very risky in my eyes. Odyssey as an organizer has picked out the top spots and if possible not approached the overflowing viewpoints. In the meantime, I found the ride a bit hectic, I would have liked it if we hadn\'t driven quite so fast and had more time at some spots. Accommodation and food were great and the trip overall a great experience. The landscape is unique.',
    visitedMonth: 'March 2026',
    travelType: 'as a couple',
    writtenDate: 'March 31, 2026',
    reviewOf: 'Ha Giang Odyssey Hostel, Tours & Motorbike Rental',
    photos: [],
  },
  {
    id: 'ta6',
    name: 'Navigate04501049911',
    location: '',
    contributions: 0,
    avatar: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/df/99/default-avatar-2020-40.jpg?w=100&h=-1&s=1',
    rating: 5,
    title: 'The Odyssey Team Turned the Ha Giang Loop Into Pure Legend 🚵‍♂️🔥',
    quote: 'If you\'re thinking about doing the Ha Giang Loop, stop thinking and just go with Odyssey — these legends don\'t just organize a trip, they create an epic movie where you\'re the main character. From the first crazy turn...',
    fullQuote: 'If you\'re thinking about doing the Ha Giang Loop, stop thinking and just go with Odyssey — these legends don\'t just organize a trip, they create an epic movie where you\'re the main character. From the first crazy turn on the motorbike to the last karaoke night that no one will ever forget (and some wish they could), everything was absolutely perfect. The guides are part stunt driver, part comedian, and part therapist — somehow managing to keep you safe, fed, and laughing even after 8 hours of mountain roads. The food? Amazing. The views? Unreal The vibes? 100% chaotic good. By the end, we weren\'t just travelers — we were a family of dust-covered lunatics living our best lives. If Odyssey ever starts a cult, I\'m joining. 🏍️💨 TAVALOOOOO GUYS 🤗✨',
    visitedMonth: 'October 2025',
    travelType: 'with family',
    writtenDate: 'October 29, 2025',
    reviewOf: 'Ha Giang Odyssey Hostel, Tours & Motorbike Rental',
    photos: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/97/c0/5e/caption.jpg?w=400&h=-1&s=1',
    ],
  },
];

export const googleReviews: GoogleReview[] = [
  {
    id: 'g1',
    name: 'Chiara Lazzaroli',
    avatar: undefined,
    rating: 5,
    quote: 'My boyfriend and I had a great private 3 days 2 nights tour with our two drivers Dô and Vang! The tour itself has many beautiful spots and landscapes but what really made this trip stand out was the extra effort our drivers made...',
    fullQuote: 'My boyfriend and I had a great private 3 days 2 nights tour with our two drivers Dô and Vang! The tour itself has many beautiful spots and landscapes but what really made this trip stand out was the extra effort our drivers made to make it a memorable experience, from finding alternative beautiful spots when the "original" ones were too crowded, to driving us on scenic roads through local villages and giving us information on the places we passed and their history. We also stayed at great overnight locations with beautiful views (our favourite in the three weeks we spent in Vietnam!). We would definitely recommend Odyssey to anyone wanting to do the Ha Giang Loop.',
    writtenDate: '',
  },
  {
    id: 'g2',
    name: 'Esther Lee',
    avatar: undefined,
    rating: 5,
    quote: 'We did the Ha Giang Loop over 4 days and 3 nights, and it was an absolutely excellent experience. We chose a private tour just for my brother and me, which made the whole trip feel very relaxed and personalised...',
    fullQuote: 'We did the Ha Giang Loop over 4 days and 3 nights, and it was an absolutely excellent experience. We chose a private tour just for my brother and me, which made the whole trip feel very relaxed and personalised.\n\nThe accommodation exceeded our expectations - comfortable, clean, and great quality throughout the trip. We also really enjoyed trying local Vietnamese food, including a delicious hot pot dinner one evening, which was a highlight.\n\nOur easy riders, Lucky and Chung, were fantastic. They took us to some truly breathtaking viewpoints, rode safely and smoothly throughout the loop, and were always happy to help us find the best spots for photos, making sure we captured the scenery properly rather than rushing through.\n\nOverall, the tour was incredibly well organised, scenic, and memorable. If you\'re considering the Ha Giang Loop, I couldn\'t recommend Odyssey more, especially as a private tour.',
    writtenDate: '',
    photos: ['https://lh3.googleusercontent.com/grass-cs/ACvplmPbWkoVi4pLTXQdRm2cw--F5GVHL-FRcBodFY99-OVblQfubN8ZoDKKqv_Va9GPSPJNRNt74jZbmWQ3mpTUHtei875CvM4ssaIFc7h7MisjPeOq7xgQUAoR1w0fJsB3YPxa57agP1yHWRc=w750-h563-p-k-no'],
  },
  {
    id: 'g3',
    name: 'Carolina Lopez',
    avatar: undefined,
    rating: 5,
    quote: 'Doing the Ha Giang Loop was one of the best experiences of my life. The drivers were fantastic — super professional, kind, and always making sure everyone felt safe and comfortable...',
    fullQuote: 'Doing the Ha Giang Loop was one of the best experiences of my life. The drivers were fantastic — super professional, kind, and always making sure everyone felt safe and comfortable. My driver, Dên, was amazing and I couldn\'t have asked for a better person to do the loop with. The vibe throughout the whole trip was amazing, lots of laughs and great energy every day. And the food… honestly spectacular! Everything was also arranged really easily and fast, and the staff were always ready to help with anything. Highly recommend this tour!',
    writtenDate: '',
  },
];


export const faqs: FaqItem[] = [
  {
  id: 'ha-giang-loop-safe',
  question: 'Is the Ha Giang Loop Safe?',
  answer: `Mountain adventures can sometimes be unpredictable, and like any outdoor adventure, riding the Ha Giang Loop comes with certain risks. However, your safety is always our top priority.

At Odyssey, we take safety seriously. Our experienced local Easy Riders know the roads, terrain and mountain conditions very well. We invest in quality motorbikes and reliable safety equipment, including good-quality helmets. Throughout the journey, our team is also available to provide assistance and support whenever you need it.

While no adventure can be completely risk-free, we do everything we can to make your journey as safe, comfortable and enjoyable as possible.
`,
},
  {
  id: 'what-is-an-easy-rider-on-the-ha-giang-loop',
  question: 'What Is an Easy Rider on the Ha Giang Loop?',
  answer: `An Easy Rider is an experienced local motorbike driver who takes you on a journey around the Ha Giang Loop while you sit comfortably on the back of the motorbike. This allows you to enjoy the breathtaking mountain scenery, take photos and experience the journey without having to ride yourself.

At Odyssey, all our Easy Riders are carefully selected, hold the required driving licences and have extensive experience riding in Ha Giang. They know the local roads, mountain routes and surrounding areas very well. Beyond being your drivers, they are also local companions who can share their knowledge of the region, culture and daily life along the way.
`,
},
  {
  id: 'can-i-ride-a-motorbike-myself-on-the-ha-giang-loop',
  question: 'Can I Ride a Motorbike Myself on the Ha Giang Loop?',
  answer: `Yes! You can join our self-drive tour if you have sufficient motorbike riding experience and hold a valid International Driving Permit (IDP) that is recognised in Vietnam.
To legally ride a motorbike in Vietnam, you must:
-	Have sufficient experience riding a motorbike.
-	Hold a valid 1968 Vienna Convention International Driving Permit (IDP) with the appropriate motorcycle category.
-	Carry your original national driving licence together with your IDP. Both documents must be valid and correspond to the motorcycle category you intend to ride.
-	Follow all Vietnamese traffic laws and regulations.

**Safety Assessment**

To help ensure everyone's safety, our team may assess your riding skills before the journey begins. If we feel that you lack the necessary experience or confidence to ride safely, we may recommend switching to our Easy Rider option.

**Our Safety Recommendation**

If you are not an experienced motorbike rider, we strongly recommend choosing an Easy Rider rather than riding yourself.
The Ha Giang Loop can be challenging and unpredictable, with winding mountain roads, steep sections, changing weather conditions and varying traffic situations. Riding in these conditions requires good motorbike control, confidence and experience.
At Odyssey, we want you to enjoy the adventure while keeping yourself and others safe. If you are unsure about your riding ability, our Easy Rider service is always a great alternative.
`,
},
    {
  id: 'where-will-i-stay-after-arriving-in-ha-giang',
  question: 'Where Will I Stay After Arriving in Ha Giang?',
  answer: `If you arrive in Ha Giang one day before your tour or late at night before departure, you will stay at **Odyssey Hostel**, where we provide a comfortable and welcoming place to rest before your adventure begins.
Most of our tour packages include one complimentary night in our shared dormitory. Our hostel offers clean and comfortable facilities, including:
-	Hot showers
-	Swimming pool
-	Free Wi-Fi
-	Secure luggage storage
-	A friendly and welcoming atmosphere where you can meet fellow travellers from around the world.

If you prefer more privacy, private rooms are also available at an additional cost, depending on your preferred room type.

**Enjoy Good Food Before Your Adventure**

We also have a small kitchen at the hostel where you can enjoy freshly made pizzas, fresh salads and delicious homemade pasta. It's a great place to relax, enjoy a meal and get to know other travellers before starting your journey.

**Start Your Adventure Well-Rested**

After a comfortable night's rest, you can enjoy breakfast at our hostel before meeting your tour guide and Easy Riders. Our team will then give you a briefing and help you get ready for your Ha Giang Loop adventure.

*At Odyssey, we believe a great journey starts with a great place to stay.*
`,
},
    {
  id: 'what-payment-methods-do-we-accept',
  question: 'What payment methods do we accept?',
  answer: `Payment is to be settled at our hotel prior to the departure of the tour.

Currently, we only accept cash payments (in Vietnamese Dong - VND).

We kindly suggest that you have cash ready before arriving at Odyssey to ensure a quick and convenient payment process.

Thank you for your understanding!
`,
},
    {
  id: 'where-does-the-tour-start-and-finish',
  question: 'Where Does the Tour Start and Finish?',
  answer: `All our Ha Giang Loop tours start at Odyssey Hostel in Ha Giang City, with departure scheduled for 9:00 AM.
Before setting off, here's how your morning will go:
-	**8:00 AM:** Enjoy breakfast at Odyssey Hostel.
-	**Before 9:00 AM:** Complete check-out, settle your tour payment and prepare your luggage.
-	**9:00 AM:** Meet your tour guide and Easy Riders, attend a short tour briefing and begin your Ha Giang Loop adventure.

**What Time Does the Tour End?**

The finishing time depends on your chosen itinerary and travel conditions. Most of our tours return to Ha Giang City between **4:00 PM and 5:00 PM** on the final day.
We recommend keeping your schedule flexible on the day your tour finishes, especially if you plan to catch a bus or continue travelling to another destination.
`,
},
   {
  id: 'how-can-i-get-to-ha-giang',
  question: 'How Can I Get to Ha Giang?',
  answer: `Getting to Ha Giang is easy! Odyssey can help arrange transportation from several popular destinations in Vietnam, including **Hanoi, Cat Ba, Ninh Binh, Sapa, Ha Long Bay** and other locations.

We offer different transportation options, including standard sleeper buses and VIP cabin sleeper buses, depending on your departure location and preferences.

Our team will help arrange a suitable bus service and pick-up time based on your travel schedule, making your journey to Ha Giang as convenient and comfortable as possible.

**Need help arranging your bus?**

Simply contact our team and let us know where you are travelling from, your preferred departure date and time. We'll help you find a suitable option to get to Odyssey Hostel before your Ha Giang Loop adventure begins.
`,
},
   {
  id: 'how-many-people-will-be-in-my-tour-group',
  question: 'How Many People Will Be in My Tour Group?',
  answer: `At Odyssey, we believe that smaller groups create a more personal, comfortable and enjoyable travel experience. That's why we carefully manage our group sizes, with **around 8–10 guests per group.**

Travelling in a small group allows you to:

-	**More Personal Attention:** Receive more attention and support from your tour guide and Easy Riders throughout the journey.
-	**A More Comfortable Riding Experience:** Enjoy a better-organised journey with fewer motorbikes travelling together.
-	**Discover Local Villages:** Visit local villages and communities without feeling like part of a large tourist group.
-	**Build Genuine Connections:** Get to know your fellow travellers more easily and share memorable experiences together.
-	**More Time to Explore:** Spend more time enjoying scenic viewpoints, taking photos and discovering special places along the route.

Our goal is to create an authentic and unforgettable Ha Giang Loop experience, not just another crowded group tour.

**Small groups, meaningful connections and unforgettable adventures – that's the Odyssey way.**
`,
},
   {
  id: 'why-choose-odyssey-for-your-ha-giang-loop-adventure',
  question: 'Why Choose Odyssey for Your Ha Giang Loop Adventure?',
  answer: `Join us for an unforgettable journey where adventure meets local culture. At Odyssey, we believe the Ha Giang Loop is about much more than beautiful landscapes. It's about discovering the region, connecting with local people and experiencing the authentic beauty of Northern Vietnam.

**Discover Ha Giang Through Local Eyes**

Our guides and Easy Riders are local people from Ha Giang. They have extensive riding experience and a deep understanding of the region. Beyond taking you along the mountain roads, they share their knowledge of local traditions, culture and everyday life. You'll have opportunities to meet local families, discover traditional villages and gain insights that you simply won't find in a typical travel guide.

**Small Groups, More Meaningful Experiences**

We keep our tour groups small, usually around 8–10 guests, allowing you to enjoy a more personal and relaxed journey. You'll have more opportunities to connect with fellow travellers, spend time at beautiful viewpoints and explore local communities without feeling like part of a large tourist group.

**Explore Hidden Gems and Less-Traveled Roads**

We love taking our guests beyond the usual tourist stops. From quieter mountain roads and lesser-known viewpoints to peaceful villages and hidden local spots, we want you to discover a different side of Ha Giang – one that feels more authentic, peaceful and connected to local life.

**Experienced Team with a Genuine Passion for Hospitality**

Our English-speaking guides and local Easy Riders are carefully selected for their experience, knowledge and positive attitude. They are not just drivers or guides; they are your companions throughout the journey, always ready to help, share stories and make you feel welcome.

**An Experience You Can Trust**

We have welcomed travellers from all over the world and are proud of the experiences they have shared with us. Before making your decision, we invite you to read our reviews on TripAdvisor and Google. We believe honest feedback from fellow travellers is one of the best ways to understand what makes travelling with Odyssey special.

**More Than a Tour – A Journey to Remember**

If you're looking for more than just a sightseeing trip, if you want to build meaningful connections, discover local culture and create memories that stay with you long after the journey ends, we believe Odyssey could be the right choice for you.

We look forward to welcoming you to Ha Giang and sharing this incredible journey with you.
`,
},
   {
  id: 'what-is-the-difference-between-the-3days-and-4days-ha-giang-loop-tours',
  question: 'What Is the Difference Between the 3-Day and 4-Day Ha Giang Loop Tours?',
  answer: `Our 3-day Ha Giang Loop tour gives you enough time to explore almost all the major highlights of the Ha Giang Loop. However, the itinerary is relatively packed, meaning you'll have less time to fully enjoy some of the amazing activities, scenic stops and local experiences along the way.

If you have more time, we recommend choosing our 4-day Ha Giang Loop tour. It offers a more relaxed pace, allowing you to spend more time exploring beautiful landscapes, visiting local villages, enjoying hidden gems and experiencing the region without feeling rushed.

**Two Different 4-Day Itinerary Options**

At Odyssey, we currently offer two different itinerary options for our 4-day tours. Each route offers its own unique experiences, destinations and highlights.

We recommend visiting our Tour Itinerary page to discover the differences between the two routes and find the journey that best suits your travel preferences.

Our recommendation: If you have enough time, choose the 4-day tour. Ha Giang is not just about reaching the destinations – it's about enjoying everything along the way.
`,
},
   {
  id: 'what-is-the-best-time-to-visit-the-ha-giang-loop',
  question: 'What Is the Best Time to Visit the Ha Giang Loop?',
  answer: `Ha Giang is beautiful throughout the year, and every season offers a different experience. The best time to visit depends on the landscapes, weather and atmosphere you would like to enjoy.

**October to April – Clear Skies and Beautiful Cloud Seasons**

This period generally offers some of the clearest skies and spectacular cloud formations, especially in the early mornings. Temperatures can be chilly in the mountains, particularly at higher elevations, so warm clothing is recommended. It's a wonderful time to enjoy dramatic mountain views and beautiful scenery.

**September – Rice Harvest Season**

September is harvest season in the western part of Ha Giang, when the terraced rice fields turn golden. It's a particularly beautiful time to witness the local farming culture and capture some incredible mountain landscapes.

**June to August – Lush Green Mountains**

During the summer months, the mountains and rice fields become wonderfully green and vibrant. Afternoon rain showers are common, but they also bring fresh air and beautiful scenery. Roads and tourist attractions can be quieter, and accommodation prices may be lower during certain periods.

**Our Recommendation**

There is no single perfect time to visit the Ha Giang Loop. Whether you prefer golden rice terraces, clear mountain views or lush green landscapes, each season has something special to offer.

At Odyssey, we organise tours throughout the year and can help you choose a suitable departure period based on your travel preferences.

*Whichever season you choose, Ha Giang always has something beautiful waiting around the next mountain road.*
`,
},
  {
  id: 'Should-i-bring-a-towel-on-the-ha-giang-loop-tour',
  question: 'Should I Bring a Towel on the Ha Giang Loop Tour?',
  answer: `All the homestays we stay at during the tour provide complimentary towels, so you don't need to bring one for your overnight stays.

However, during the journey, we may stop at a beautiful waterfall or explore a cave where you can enjoy swimming and connecting with nature.

We therefore recommend bringing a small, quick-drying towel if you'd like to take a swim along the way.

**A little preparation can make your adventure even more enjoyable!**
`,
},
  {
  id: 'should-i-bring-my-passport-on-the-ha-giang-loop-tour',
  question: 'Should I Bring My Passport on the Ha Giang Loop Tour?',
  answer: `Yes, we recommend bringing your original passport with you during the tour. You may be asked to present it at certain checkpoints or when checking in at homestays and hotels along the route.

If you prefer not to carry your original passport while riding, we recommend checking with our team in advance to see whether a passport photo or digital copy will be accepted by the accommodation providers and relevant authorities.

**Our recommendation:** Keep your passport safe and easily accessible throughout the journey, as it is an important travel document.
`,
},
  {
  id: 'what-kind-of-accommodation-can-i-expect-along-the-ha-giang-loop',
  question: 'What Kind of Accommodation Can I Expect Along the Ha Giang Loop?',
  answer: `Throughout the Ha Giang Loop, we carefully select our accommodation partners to ensure a comfortable and enjoyable stay.

Most of the places we stay are locally owned homestays, designed with traditional local styles that create a warm, cosy and welcoming atmosphere. Some offer beautiful views over lush green valleys and surrounding mountains, allowing you to relax and enjoy the natural beauty of Ha Giang.

We believe that accommodation is also an important part of the journey. Staying at local homestays gives you the opportunity to experience local hospitality and get a closer look at the culture and everyday life of the communities along the route.

**Prefer More Privacy and Comfort?**

If you prefer more privacy, you can choose our private-room package, which provides a private room throughout the entire tour.

Whether you choose a shared or private room, we want you to feel comfortable, welcomed and well cared for throughout your Ha Giang adventure.
`,
},
  {
  id: 'can-i-extend-my-3day-tour-to-4day',
  question: 'Can I Extend My 3-Day Tour to 4 Days?',
  answer: `Yes, absolutely! If you decide that you'd like to spend an extra day exploring Ha Giang, we can help arrange an extension from 3 days to 4 days, subject to availability and itinerary arrangements.

Simply let your tour guide know or contact our office, and our team will help organise the additional day, including accommodation and other necessary arrangements.

**Our advice:** If you have the time, an extra day is a wonderful opportunity to explore Ha Giang at a more relaxed pace and discover even more of what this beautiful region has to offer.

Please note that additional charges may apply for the extended day.
`,
},
  {
  id: 'do-you-cater-for-vegetarian-vegan-and-special-dietary-requirements',
  question: 'Do You Cater for Vegetarian, Vegan and Special Dietary Requirements?',
  answer: `Yes. We can provide vegetarian and vegan meals throughout the tour, and we can also arrange meals for guests with food allergies or other dietary requirements.

If you are vegetarian, vegan, or allergic to any ingredients, please let us know when booking your tour. Our local partners will do their best to prepare delicious meals using fresh, locally sourced ingredients.

Please note that food options may be more limited in some remote areas of Ha Giang. To help us make the necessary arrangements, we strongly recommend informing us of any dietary requirements or food allergies in advance.

At Odyssey, we want every guest to enjoy their meals comfortably and safely throughout the journey.
`,
},
  {
  id: 'what-happens-if-we-encounter-bad-weather-during-the-tour',
  question: 'What Happens If We Encounter Bad Weather During the Tour?',
  answer: `Weather in Ha Giang can be unpredictable and may change quickly, so being well-prepared is essential when travelling through the mountains.

**Your safety is always our top priority.** Our experienced drivers closely monitor weather conditions throughout the journey and remain alert to any changes. If the weather becomes unsafe for riding, we will reassess the situation and may adjust, postpone or stop the journey until conditions improve.

Depending on the circumstances, our team will make alternative arrangements or adapt the itinerary to choose the safest possible option for both our guests and drivers.

We want you to enjoy a memorable Ha Giang adventure, but never at the expense of safety. With experienced local drivers and a team ready to respond to changing conditions, we will always do our best to make responsible decisions and keep everyone safe.
`,
},
    {
  id: 'how-much-should-i-tip-my-easy-rider',
  question: 'How Much Should I Tip My Easy Rider?',
  answer: `Tipping is entirely optional. It is simply a way to say thank you to your Easy Rider if you have enjoyed the journey and appreciated their service.

As a general guideline, we suggest a tip of **500,000–1,000,000 VND per Easy Rider** for the entire tour.

Of course, if your Easy Rider has made your experience particularly special, you are welcome to give more. The amount is entirely up to you and should reflect your appreciation and satisfaction with the service.
`,
},
    {
  id: 'what-kind-of-food-will-we-eat-during-the-tour',
  question: 'What Kind of Food Will We Eat During the Tour?',
  answer: `Throughout the journey, you will have the opportunity to enjoy a variety of traditional Vietnamese dishes and local specialities.

Typical meals may include:
-	Rice and noodles
-	Fresh seasonal vegetables
-	Pork, chicken, beef and fish
-	Tofu and eggs
-	Traditional soups
-	Fresh seasonal fruits

Meals are freshly prepared using local ingredients and are usually served family-style, allowing everyone to share different dishes and enjoy the local food culture together.

We want you to experience not only the beautiful scenery of Ha Giang but also the flavours of its local cuisine.
`,
},
    {
  id: 'is-there-a-weight-limit-for-the-tour',
  question: 'Is There a Weight Limit for the Tour?',
  answer: `For safety and comfort, the recommended maximum combined weight of each passenger and their luggage is **100 kg.**

If your combined weight exceeds 100 kg, please let us know when booking your tour. We can discuss upgrading to a larger motorbike that is more suitable for carrying the additional load and helps ensure a safer journey for both you and your Easy Rider.

Please note that an additional surcharge will apply for the motorbike upgrade. We recommend informing us in advance so we can make the necessary arrangements before departure.
`,
},
    {
  id: 'can-i-store-my-luggage-during-the-tour',
  question: 'Can I Store My Luggage During the Tour?',
  answer: `Yes. We offer **free luggage storage** at our hostel while you are on the Ha Giang Loop. You can leave your luggage with us and collect it when you return from the tour.

We take care to keep your belongings safe. However, for particularly valuable items such as cash, laptops or other expensive electronic devices, we recommend keeping them with you or handing them directly to our reception team for safekeeping.

Please let our reception staff know if you have any special storage requirements.
`,
},
];


export const gallery: GalleryItem[] = [
  {
    id: 'g1',
    src: '/1786081365510_7647185241213986356_7647185241213986356_793ba57b0031eea7bd5bfb6ffaf3dac7.webp',
    alt: 'A traveler in a motorcycle helmet making peace signs on a mountain overlook',
    caption: 'Rider at the mountain peak',
    category: 'Road',
    span: 'wide'
  },
  {
    id: 'g2',
    src: '/1786081365559_7647185241213986356_7647185241213986356_79c94ab2fecf3b3389f0c2f4db873e78.webp',
    alt: 'A scenic winding road snaking down a green mountain valley under white clouds',
    caption: 'Winding valley path',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g3',
    src: '/1786081365546_7647185241213986356_7647185241213986356_c02371daf6f0cf8a4c2ee54f8e86c8c6.webp',
    alt: 'Emerald waters of Nho Que River winding through deep green mountain canyons',
    caption: 'Nho Que River from above',
    category: 'Landscape',
    span: 'square'
  },
  {
    id: 'g4',
    src: '/1786081365530_7647185241213986356_7647185241213986356_943711ffa4b87e1fe40cd185435faaf6.webp',
    alt: 'A traveler sitting on a chair under an umbrella overlooking the majestic mountain valley',
    caption: 'Rest stop above the clouds',
    category: 'Stays',
    span: 'square'
  },
  {
    id: 'g5',
    src: '/1786081365570_7647185241213986356_7647185241213986356_eac56c2cdfa8cc27c1471c2c7fc2a22f.webp',
    alt: 'A powerful jungle waterfall pouring into a clear turquoise pool with sun rays',
    caption: 'Hidden jungle waterfall',
    category: 'Landscape',
    span: 'square'
  },
  {
    id: 'g6',
    src: '/1786081365578_7647185241213986356_7647185241213986356_e873d37dca3e490927f2025986689364.webp',
    alt: 'Travelers on a bamboo raft on a calm green river with Odyssey Hostel sign',
    caption: 'River rafting excursion',
    category: 'Stays',
    span: 'square'
  },
  {
    id: 'g7',
    src: '/1786081365586_7647185241213986356_7647185241213986356_db31cc9bd7b4d09ab107265c0460c013.webp',
    alt: 'Boats sailing between the towering limestone cliffs of Tu San Canyon',
    caption: 'Tu San Canyon boating',
    category: 'Landscape',
    span: 'square'
  },
  {
    id: 'g8',
    src: '/1786081365597_7647185241213986356_7647185241213986356_4283b807d628d6d6e40b5c7de0a585c1.webp',
    alt: 'Motorcycle riders on a curved mountain highway lined with green slopes',
    caption: 'Cruising the loop road',
    category: 'Road',
    span: 'square'
  },
  {
    id: 'g9',
    src: '/backgrounds_section/1786031384462_3683928261827800120_g7095732901554789214_fb24fcc10d6f54aa24b70bf35cee28e8.webp',
    alt: 'A group of diverse travelers and local guides enjoying a dinner table full of food at a homestay',
    caption: 'Homestay dinner gathering',
    category: 'Culture',
    span: 'square'
  },
  {
    id: 'g10',
    src: '/backgrounds_section/1786031386537_3683928261827800120_g7095732901554789214_1584bf56f3d416001e6863108dfdc331.webp',
    alt: 'Two riders on a red Honda XR motorcycle looking out over the winding river canyon',
    caption: 'Overlooking the canyon ride',
    category: 'Road',
    span: 'square'
  },
  {
    id: 'g11',
    src: '/backgrounds_section/1786031387725_3683928261827800120_g7095732901554789214_2de7506e566d4b09507838ada4267cb0.webp',
    alt: 'A group of happy travelers posing under a flying Vietnamese flag in front of green karst peaks',
    caption: 'Viewpoint group moment',
    category: 'Culture',
    span: 'tall'
  },
  {
    id: 'g12',
    src: '/backgrounds_section/1786031389395_3683928261827800120_g7095732901554789214_b455bad3d0e01e3e42101a1a2b70e3a9.webp',
    alt: 'A group of travelers jumping in the air on a mountaintop overlook with panoramic valley views',
    caption: 'Summit jump celebration',
    category: 'Landscape',
    span: 'wide'
  },
  {
    id: 'g13',
    src: '/gallery/g13.webp',
    alt: 'The emerald Nho Que River winding through a deep green canyon',
    caption: 'Nho Que canyon from the pass',
    category: 'Landscape',
    span: 'square'
  },
  {
    id: 'g14',
    src: '/gallery/g14.webp',
    alt: 'A group of travellers posing beside a Vietnamese flag above a winding mountain road',
    caption: 'Group stop at the flag viewpoint',
    category: 'Road',
    span: 'square'
  },
  {
    id: 'g15',
    src: '/gallery/g15.webp',
    alt: 'Travellers chatting on a thatched lodge terrace overlooking a wide valley',
    caption: 'Terrace above the valley',
    category: 'Stays',
    span: 'tall'
  },
  {
    id: 'g16',
    src: '/gallery/g16.webp',
    alt: 'A traveller resting beside a turquoise pool at the foot of a mossy waterfall',
    caption: 'Swimming hole in the gorge',
    category: 'Landscape',
    span: 'tall'
  },
  {
    id: 'g17',
    src: '/gallery/g17.webp',
    alt: 'Travellers with a crowd of smiling children outside a wooden village school',
    caption: 'Visiting the village school',
    category: 'Culture',
    span: 'square'
  },
  {
    id: 'g18',
    src: '/gallery/g18.webp',
    alt: 'A rider looking out over switchback roads cutting through a green valley',
    caption: 'Looking down the switchbacks',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g19',
    src: '/gallery/g19.webp',
    alt: 'A clear river with grassy islands beneath tall limestone peaks',
    caption: 'River below the karst peaks',
    category: 'Landscape',
    span: 'square'
  },
  {
    id: 'g20',
    src: '/gallery/g20.webp',
    alt: 'Two travellers at a mountain summit with a red flag and layered peaks behind',
    caption: 'Summit with the flag',
    category: 'Road',
    span: 'square'
  },
  {
    id: 'g21',
    src: '/gallery/g21.webp',
    alt: 'Travellers relaxing on lounge chairs facing misty mountain ridges',
    caption: 'Lounging at the viewpoint',
    category: 'Stays',
    span: 'square'
  },
  {
    id: 'g22',
    src: '/gallery/g22.webp',
    alt: 'Wide curtains of white water pouring over Ban Gioc Waterfall',
    caption: 'Ban Gioc Waterfall',
    category: 'Landscape',
    span: 'tall'
  },
  {
    id: 'g23',
    src: '/gallery/g23.webp',
    alt: 'A group of riders celebrating under a red flag on a mountain top',
    caption: 'Celebrating at the top',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g24',
    src: '/gallery/g24.webp',
    alt: 'Friends wearing conical hats on a pier in front of Ban Gioc Waterfall',
    caption: 'Conical hats at Ban Gioc',
    category: 'Culture',
    span: 'tall'
  },
  {
    id: 'g25',
    src: '/gallery/g25.webp',
    alt: 'A traveller standing at the base of a waterfall surrounded by jungle',
    caption: 'Under the jungle falls',
    category: 'Landscape',
    span: 'tall'
  },
  {
    id: 'g26',
    src: '/gallery/g26.webp',
    alt: 'A group of friends smiling at a viewpoint above a wide green valley',
    caption: 'Friends on the plateau',
    category: 'Road',
    span: 'square'
  },
  {
    id: 'g27',
    src: '/gallery/g27.webp',
    alt: 'Two riders on dirt bikes in front of Odyssey Hostel',
    caption: 'Ready to ride from the hostel',
    category: 'Stays',
    span: 'tall'
  },
  {
    id: 'g28',
    src: '/gallery/g28.webp',
    alt: 'A deep green valley with a winding river under a cloudy sky',
    caption: 'Valley under big skies',
    category: 'Landscape',
    span: 'square'
  },
  {
    id: 'g29',
    src: '/gallery/g29.webp',
    alt: 'Travellers at a ridge top lookout with a flag and hazy mountains',
    caption: 'Lookout on the ridge',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g30',
    src: '/gallery/g30.webp',
    alt: 'Two travellers swimming in a green pool beneath a cave waterfall',
    caption: 'Cave pool swim',
    category: 'Landscape',
    span: 'tall'
  },
  {
    id: 'g31',
    src: '/gallery/g31.webp',
    alt: 'A group sitting together under a red flag at a mountain pass viewpoint',
    caption: 'Group photo on the pass',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g32',
    src: '/gallery/g32.webp',
    alt: 'A traveller on a rock facing the roaring Ban Gioc Waterfall',
    caption: 'Standing before the falls',
    category: 'Landscape',
    span: 'tall'
  },
  {
    id: 'g33',
    src: '/gallery/g33.webp',
    alt: 'A large group of travellers lined up beside a Vietnamese flag on a sunny day',
    caption: 'Flag viewpoint crew',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g34',
    src: '/gallery/g34.webp',
    alt: 'Steep green slopes and a valley floor seen from a mountain road',
    caption: 'Terraced slopes',
    category: 'Landscape',
    span: 'tall'
  },
  {
    id: 'g35',
    src: '/gallery/g35.webp',
    alt: 'Riders resting on a guardrail beneath towering limestone cliffs',
    caption: 'Roadside rest stop',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g36',
    src: '/gallery/g36.webp',
    alt: 'Two travellers cheering above the Nho Que River canyon',
    caption: 'Above the Nho Que',
    category: 'Landscape',
    span: 'square'
  },
  {
    id: 'g37',
    src: '/gallery/g37.webp',
    alt: 'A group of travellers at a viewpoint in warm late afternoon light',
    caption: 'Golden hour on the pass',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g38',
    src: '/gallery/g38.webp',
    alt: 'A traveller leaning on a wooden railing above a wide waterfall',
    caption: 'Leaning over the falls',
    category: 'Landscape',
    span: 'wide'
  },
  {
    id: 'g39',
    src: '/gallery/g39.webp',
    alt: 'Two travellers by a large flag on a glass viewpoint high above the valley',
    caption: 'Flag tower in the sun',
    category: 'Road',
    span: 'tall'
  },
  {
    id: 'g40',
    src: '/gallery/g40.webp',
    alt: 'Two travellers beside a flag above terraced hills and a winding road',
    caption: 'Flag above the rice terraces',
    category: 'Road',
    span: 'tall'
  }
];


export const posts: BlogPost[] = [
  {
    slug: 'reading-the-weather-on-the-plateau',
    title: 'Reading the weather on the plateau',
    excerpt:
      'Cloud seas, cold snaps and the two-hour window that makes the difference between a grey morning and the photograph you came for.',
    cover: '/Blog/75.webp',
    date: '2026-06-18',
    readingTime: '7 min read',
    category: 'Guides',
    body: [
      'The plateau makes its own weather. A valley two kilometres away can sit under cloud all morning while the ridge you are standing on holds clear blue sky, and the reverse is just as common. After a decade of guiding here, our team has stopped trying to predict the day and started reading the hour.',
      'The most reliable pattern is the inversion. On cold, still nights between October and March, dense air settles into the gorges and by dawn the valleys are filled edge to edge with white. From the pass it reads as an ocean. It burns off between eight and ten, which is why our sunrise departures leave at four.',
      'Rain in the green season is rarely a problem for a whole day. It arrives in the afternoon, hard and short, and the two hours afterwards are the best light of the entire trip — saturated, clean and empty of traffic. We plan our long stops around it rather than against it.',
      'What we do take seriously is cold. At 1,500 metres in January the wind will find every gap in your jacket. We carry spare layers on every departure, and the single most common piece of feedback we give before a trip is to bring gloves you would wear at home in winter.']

  },
  {
    slug: 'a-short-history-of-indigo',
    title: 'A short history of indigo',
    excerpt:
      'How a plant, a clay vat and eleven dips became the visual signature of the northern highlands.',
    cover: '/Blog/31.webp',
    date: '2026-05-02',
    readingTime: '9 min read',
    category: 'Culture',
    body: [
      'Walk any highland market before eight in the morning and the first thing you notice is the colour: a blue so deep it reads as black until it catches the light. It is the product of a plant grown a few hundred metres from where it is sold, and a process that has barely changed in three hundred years.',
      'The leaves are fermented in water for several days until the liquid turns green, then aerated and mixed with lime until the pigment settles. Cloth is dipped, dried in the sun, and dipped again. Eleven cycles is considered the minimum for a garment that will last a lifetime.',
      'The dyers we visit are mostly women in their fifties and sixties, and most of them will tell you their daughters are not learning. What has changed the arithmetic slightly is travellers who buy directly, at a price that reflects three weeks of work rather than an afternoon of it.',
      'If you visit a workshop with us, come with clean hands and leave with blue ones. The stain lasts about four days, which is a reasonable souvenir.']

  },
  {
    slug: 'what-to-pack-for-four-days',
    title: 'What to pack for four days on the loop',
    excerpt:
      'A short, tested list — and the four things almost everyone brings and never once uses.',
    cover: '/Blog/55.webp',
    date: '2026-04-11',
    readingTime: '5 min read',
    category: 'Guides',
    body: [
      'Everything you need fits into a thirty-litre bag. Anything larger stays in our office in Ha Giang City, and you will be glad it did the first time you carry your own luggage up a homestay staircase.',
      'The essentials: two pairs of long trousers, three t-shirts, one warm mid-layer, a proper rain shell, closed shoes with grip, a swimsuit, and gloves between November and March. A headtorch is worth its weight twice over.',
      'What people bring and never use: a hairdryer, formal shoes, a laptop, and more than one book. Evenings are shorter than you think and the conversation is better than the reading.',
      'One genuine recommendation: bring a small dry bag even though we provide one. The extra is always useful for wet swimwear, camera batteries or the market purchase you did not plan on.']

  },
  {
    slug: 'the-case-for-staying-an-extra-night',
    title: 'The case for staying an extra night',
    excerpt:
      'Why the travellers who add a day to Du Gia almost never regret it, and what happens when you stop moving.',
    cover: '/Blog/7.webp',
    date: '2026-03-06',
    readingTime: '6 min read',
    category: 'Journal',
    body: [
      'There is a version of this journey that fits into three days. People do it, and they see the pass and the canyon and the market, and they leave with a camera roll that looks exactly like everyone else\'s.',
      'The alternative costs one more night. On the second evening in the same village something shifts — you are recognised at breakfast, the children stop performing, and someone asks you a question instead of selling you something.',
      'What happens on the extra day is mostly nothing. A swim, a long lunch, an hour in a hammock, a walk to the next hamlet with no particular purpose. It is the part of the trip our travellers describe most often when they write to us afterwards.',
      'We build a rest day into every itinerary longer than five days for exactly this reason. If you are on a shorter trip, add the night in Du Gia. It is the cheapest upgrade we offer and the one we recommend most.']

  },
  {
    slug: 'ma-pi-leng-pass-complete-guide',
    title: 'Ma Pi Leng Pass: the complete guide for first-time riders',
    excerpt:
      'Everything you need to know before you ride the most celebrated road in northern Vietnam — distance, difficulty, best time of day, and what to do when you get there.',
    cover: '/Blog/79.webp',
    date: '2026-07-14',
    readingTime: '11 min read',
    category: 'Destinations',
    body: [
      `## What is Ma Pi Leng Pass?

Ma Pi Leng — literally "the nose of a horse" in the Hmong language — is a 20-kilometre mountain road cut by hand between 1959 and 1965 across the face of the Dong Van limestone plateau. At its highest point it sits at **1,500 metres above sea level**, overlooking the Nho Que River gorge more than 800 metres below.

It is consistently listed among the most scenic roads in Southeast Asia, and for riders approaching from Dong Van the first view of the canyon from the sky path is still — after hundreds of crossings — the moment our guides go quiet.

## The road itself

The pass begins on the Dong Van side and descends to Meo Vac over roughly two hours of riding at a comfortable pace. The tarmac is well-maintained for the most part, though several sections narrow to a single lane against the cliff face. Passing oncoming trucks requires patience and a reliable horn.

**Key stats:**
- Total distance: 20 km
- Elevation at the summit viewpoint: 1,500 m
- Riding time (unhurried): 1.5 – 2.5 hours
- Road surface: asphalt, patched sections near Meo Vac

## When to ride it

The pass is open year-round, but the experience changes significantly by season.

**October – March** brings the clearest air and the famous cloud inversions. On still nights, dense mist fills the canyon below and by dawn the gorge looks like a white ocean. The inversion burns off between 8 and 10am — arrive before sunrise for the best chance of catching it.

**April – June** offers blooming buckwheat and wildflowers on the karst, softer light in the afternoons, and fewer coaches. Temperatures at the summit are pleasant without being cold.

**July – September** is the green season. The plateau turns vivid and the rice terraces west of Dong Van begin to fill. Afternoon rain is common but rarely lasts more than an hour. The road stays passable; the light afterwards is exceptional.

## The sky path walk

About 3 kilometres from the Dong Van side, a trail branches off the road and follows the cliff edge on foot for roughly 400 metres. This is the sky path — a section blasted from the rock face and wide enough for one person.

The view from here is different from the road: quieter, closer to the edge, and with the full depth of the gorge visible beneath your feet. We build 45 minutes into every itinerary for this stop.

> "The sky path is where most people stop speaking. Not from fear — just from the scale of it."
> — Ha Nguyen, guide

## Getting there

Ma Pi Leng sits between Dong Van town (to the east) and Meo Vac (to the west). Nearly all visitors approach it as part of the Ha Giang Loop, which runs as a circuit from Ha Giang City.

**By motorbike from Ha Giang City:** 3 – 4 hours to Dong Van, depending on stops. Most riders spend a night in Dong Van and tackle the pass in the early morning.

**By car:** The road is passable by car but the narrowest sections require slow, careful navigation. Coaches are not permitted on the sky path trail.

## What to bring

- A warm layer — the summit sits at altitude and the wind off the canyon is sharp even in summer
- Water and a small snack; there is one vendor near the viewpoint but nothing reliable along the road
- A fully charged camera battery; the light changes fast on the descent
- Cash in small denominations for the viewpoint entrance (10,000 VND per person as of 2026)

## Practical notes

The pass is busiest between 9am and 2pm when day-trip coaches arrive from Ha Giang City. Riding it before 8am or after 4pm almost always means having it to yourself. We time all our group departures accordingly.

There is no petrol station between Dong Van and Meo Vac. Fill your tank in Dong Van town before you leave.`
    ]
  },
  {
    slug: 'dong-van-sunday-market-guide',
    title: 'Dong Van Sunday market: what to expect and when to arrive',
    excerpt:
      'The highland market that still runs on barter and buckwheat wine. A practical guide to getting there early, what to look for, and how to buy without an interpreter.',
    cover: '/Blog/52.webp',
    date: '2026-07-01',
    readingTime: '8 min read',
    category: 'Culture',
    body: [
      `## Why the Dong Van market is different

Most markets on the Ha Giang Loop have shifted toward tourism over the past decade. Dong Van on a Sunday morning has not — at least not before eight o'clock. The first hour belongs to the traders: buffalo sellers from Meo Vac, hemp merchants from Lung Cu, women carrying loads that left their villages before dawn.

If you arrive at nine you will find a pleasant market. If you arrive at six you will find something else.

## What is sold here

The market divides roughly into four zones, though the boundaries shift week by week.

**Livestock and produce** occupy the lower end of the old quarter, where the smell arrives before the stalls do. Buffalo, goat and the occasional pig are traded here. The produce section — chilli, medicinal herbs, mountain vegetables — runs alongside it.

**Textiles and silver** fill the narrow lanes near the old French administrative building. Hmong women sell embroidered panels, indigo cloth and hand-beaten silver jewellery. The quality varies considerably; the pieces worn by the sellers themselves are usually the best guide to authenticity.

**Food stalls** run along the main street from about 5:30am. Look for:
- *Thắng cố* — a slow-cooked mountain stew served in clay bowls, eaten standing
- Fresh rice paper with herbs and pork
- Buckwheat pancakes, sold from cast-iron griddles
- *Rượu ngô* — corn wine, often pressed on the vendors into your hand before you have agreed to anything

**Craft tools and hardware** occupy a quiet corner near the car park — hand-forged knives, wooden farming tools, baskets that take a week to weave. These are not sold for tourists; they are sold to people who need them.

## How to buy

Most vendors do not speak English, and calculator bargaining is not the custom here. Prices on everyday goods are typically fixed; on textiles and jewellery there is usually room to negotiate politely.

The most useful thing you can carry is small denominations: 10,000 and 20,000 VND notes. Vendors rarely have change for 500,000.

Photographing sellers directly — particularly the older Hmong women — requires a moment of eye contact and a gesture before you raise the camera. Most will agree if you ask; a few will not, and that is the correct answer to accept.

## Getting there

Dong Van town is approximately 150 kilometres from Ha Giang City by the main plateau road. The drive takes three to four hours with reasonable stops.

**If you are staying in Dong Van:** the market is a ten-minute walk from any guesthouse in the old quarter. Leave by 6am to see the livestock section before it disperses.

**If you are day-tripping:** leave Ha Giang City by 4am to arrive before the coaches. This is early — but it is the difference between the market and a photograph of the market.

## A note on respect

Dong Van market is a working weekly trade event, not a cultural performance. The families selling here have driven hours before dawn to be there. Being a considerate guest means: buy something if you are going to photograph; do not block the paths between stalls; and eat breakfast from the food stalls rather than bringing your own.

The market runs regardless of weather. Bring a rain shell in any season.`
    ]
  },
  {
    slug: 'hoang-su-phi-terraces-harvest-season',
    title: 'Hoang Su Phi in harvest season: what nobody tells you before you go',
    excerpt:
      'The golden terraces of western Ha Giang are one of the most photographed landscapes in Vietnam. Here is what the images leave out — and how to experience the harvest properly.',
    cover: '/Blog/57.webp',
    date: '2026-06-05',
    readingTime: '10 min read',
    category: 'Destinations',
    body: [
      `## The harvest window

Hoang Su Phi's rice terraces turn gold for a narrow window each year — typically late September through mid-October, depending on elevation and rainfall. The lower terraces at around 800 metres ripen first; the upper fields at 1,100 metres follow two to three weeks later.

This stagger is useful for photographers and inconvenient for planners. A single day's visit in the first week of October might catch one elevation at peak colour and another still green. Staying for two nights — moving between villages at different altitudes — is the reliable approach.

## What the photographs don't show

The images that circulate online tend to be taken from the same three viewpoints on clear mornings, with the mist still in the lower valleys. They are accurate, in the sense that those conditions exist. They omit:

**The mud.** Harvest season coincides with the end of the rainy season. The field paths between terraces are narrow, wet and sloped. Proper shoes — not sandals, not trainers — are essential for walking between fields.

**The noise and movement.** A terrace during harvest is a working site. Extended families cut and thresh together; water buffalo pull carts along the paths; children run between rows collecting the fallen grain. It is loud, warm and nothing like the silent panoramic images suggest.

**The smell.** Cut rice in the sun has a particular sweetness. It is one of the things our travellers mention most often when describing the place, and one of the things that cannot be conveyed in a photograph at all.

## Staying with a Dao family

We arrange stays with Red Dao families in Thong Nguyen commune, where the home-stay culture is mature enough to be comfortable without being staged. Rooms are simple: a wooden sleeping platform, a mosquito net, blankets that smell of woodsmoke. Hot water comes from a wood-fired boiler.

Dinner is cooked by the family and eaten at a communal table. If you are there in harvest time you will almost certainly eat rice that was in the field that morning.

The herbal bath is worth building an evening around. Red Dao families prepare a hot bath using a mixture of medicinal herbs and bark that varies by household — a recipe usually held by the oldest woman in the family and not written down. The bath takes about 30 minutes and the sleep afterwards is the deepest of the entire trip.

## Getting to Hoang Su Phi

Hoang Su Phi lies west of Ha Giang City, roughly 60 kilometres by the main road. The drive takes about two hours without stops, but the road through Nam Ty and Thong Nguyen is itself one of the reasons to go: a sequence of passes and valleys that most visitors miss entirely by taking the faster highway.

**From Ha Giang City by motorbike:** take the road west through Bac Quang and turn north at Viet Quang. The last 20 kilometres climb steadily. Allow three hours.

**Combined with the main loop:** Hoang Su Phi is not on the standard Ha Giang Loop. We add it as a western extension — two nights in the terraces before or after the plateau circuit — which adds two days to the itinerary and changes the character of the trip considerably.

## Practical details

- **Best time to visit:** last week of September to second week of October for the full gold. Mid-September for partial colour and far fewer visitors.
- **What to wear:** long trousers for the field paths, waterproof shoes, a light rain layer.
- **Photography:** the light is best between 6 and 9am, when mist sits in the lower valleys and the upper terraces catch direct sun. Bring a wide lens and patience.
- **Budget:** homestay costs roughly 250,000 – 400,000 VND per night including dinner and breakfast. The herbal bath is typically included.`
    ]
  }];
