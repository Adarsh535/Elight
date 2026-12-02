import { BlogArticle, SiteSettings, SpecialOffer, TaxiServiceItem, TourPackage } from '../types/travel';

export const IMAGES = {
  ayodhya: '/src/assets/images/hero_ayodhya_temple_1796118158637.jpg',
  varanasi: '/src/assets/images/dest_varanasi_ganga_1796118159199.jpg',
  kashmir: '/src/assets/images/dest_kashmir_dal_1796118159656.jpg',
  jaipur: '/src/assets/images/dest_jaipur_palace_1796118159429.jpg',
  kerala: '/src/assets/images/dest_kerala_backwaters_1796118160659.jpg',
  fleet: '/src/assets/images/fleet_luxury_traveller_1796118161424.jpg',
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  businessName: 'ELITE HOLIDAYS',
  tagline: 'Extraordinary Journeys, Unforgettable Memories.',
  address: 'Ram Path Road, Sai Nagar, Ayodhya, Uttar Pradesh – 224123, India.',
  phone: '+91 9305691415',
  whatsappNumber: '919305691415',
  email: 'eliteholidays94@gmail.com',
  website: 'eliteholidays.in',
  googleBusinessUrl: 'https://share.google/oXq7eSVEuPt4wR0F6',
  gaMeasurementId: '',
};

export const DEFAULT_PACKAGES: TourPackage[] = [
  {
    id: 'ayodhya-sacred-darshan-3d',
    title: 'Ayodhya Sacred Heritage & Saryu Darshan',
    slug: 'ayodhya-sacred-darshan-3d',
    category: 'Ayodhya',
    destination: 'Ayodhya, Uttar Pradesh',
    duration: '3 Days / 2 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Custom quote based on travel dates, hotel category & group size',
    offerBadge: 'Ayodhya Signature',
    summary:
      'A thoughtfully paced spiritual and architectural journey through Shri Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan, and evening Saryu Aarti with private chauffeur transfers.',
    imageUrl: IMAGES.ayodhya,
    hotelDetails: 'Curated 3-Star, 4-Star, or Luxury Boutique stays near Ram Path & Saryu Ghat',
    mealsAndTransport: 'Daily Breakfast & Dinner · Private AC Sedan / Innova Crysta / Tempo Traveller',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Ayodhya & Evening Saryu Aarti',
        description:
          'Private pickup from Maharishi Valmiki International Airport or Ayodhya Dham Railway Station. Check-in, refreshment, visit Ram Ki Paidi, and attend the serene evening Saryu Maha Aarti.',
      },
      {
        day: 2,
        title: 'Shri Ram Janmabhoomi & Heritage Temple Circuit',
        description:
          'Early morning visit to Hanuman Garhi and Shri Ram Janmabhoomi Mandir, followed by Kanak Bhawan, Dashrath Mahal, and Nageshwarnath Temple with local logistics assistance.',
      },
      {
        day: 3,
        title: 'Guptar Ghat, Bharat Kund & Departure',
        description:
          'Visit Guptar Ghat along the Saryu River and Suryakund before a punctual drop-off at Ayodhya airport or railway station.',
      },
    ],
    inclusions: [
      'Airport / Railway Station pickup and drop in private AC vehicle',
      '2 nights accommodation in selected hotel tier',
      'Daily breakfast and vegetarian dinner',
      'All Ayodhya local sightseeing transfers, parking, and driver allowances',
      'Dedicated local trip coordinator from our Sai Nagar, Ayodhya office',
    ],
    exclusions: [
      'Airfare or train tickets',
      'VIP darshan passes if regulated by temple trust',
      'Personal expenses, camera fees, and travel insurance',
    ],
    featured: true,
    active: true,
  },
  {
    id: 'kashi-ayodhya-sangam-circuit-6d',
    title: 'Ayodhya, Prayagraj & Varanasi Spiritual Circuit',
    slug: 'kashi-ayodhya-sangam-circuit-6d',
    category: 'Varanasi',
    destination: 'Ayodhya · Prayagraj · Varanasi',
    duration: '6 Days / 5 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Tailored for families, NRIs & senior citizens · Subject to hotel availability',
    offerBadge: 'Most Requested Circuit',
    summary:
      'Connect Uttar Pradesh’s three most revered sacred cities—Ram Janmabhoomi in Ayodhya, Triveni Sangam in Prayagraj, and Kashi Vishwanath with Dashashwamedh Ganga Aarti in Varanasi.',
    imageUrl: IMAGES.varanasi,
    hotelDetails: 'Verified 3-Star to 5-Star heritage & riverfront hotels across all three cities',
    mealsAndTransport: 'Daily Breakfast · Dedicated AC Innova Crysta / SUV / Tempo Traveller throughout',
    itinerary: [
      {
        day: 1,
        title: 'Arrive Ayodhya & Saryu Riverfront',
        description:
          'Meet & greet in Ayodhya. Hotel check-in and evening walk along Ram Ki Paidi and Saryu Ghat.',
      },
      {
        day: 2,
        title: 'Full-Day Ayodhya Darshan',
        description:
          'Guided visits to Shri Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan, and Treta Ke Thakur.',
      },
      {
        day: 3,
        title: 'Ayodhya to Prayagraj · Triveni Sangam',
        description:
          'Scenic morning drive to Prayagraj. Boat ride at Triveni Sangam, Bade Hanuman Ji Temple, and Anand Bhawan.',
      },
      {
        day: 4,
        title: 'Prayagraj to Varanasi & Ganga Aarti',
        description:
          'Transfer to Kashi (Varanasi). Evening private boat viewing of the iconic Dashashwamedh Ghat Ganga Aarti.',
      },
      {
        day: 5,
        title: 'Kashi Vishwanath Corridor & Sarnath',
        description:
          'Morning Subah-e-Banaras boat ride, Shri Kashi Vishwanath Corridor darshan, and afternoon excursion to Sarnath Buddhist Stupa.',
      },
      {
        day: 6,
        title: 'Varanasi Departure',
        description:
          'Drop-off at Lal Bahadur Shastri International Airport or Varanasi Junction Railway Station.',
      },
    ],
    inclusions: [
      'Private AC vehicle for the entire Ayodhya–Prayagraj–Varanasi route',
      '5 nights hotel stay with daily breakfast',
      'Toll taxes, interstate permits, parking, and chauffeur allowance',
      'On-ground assistance from Ayodhya and Varanasi teams',
    ],
    exclusions: [
      'Flights, rail fares, and boat ride charges unless specified in quote',
      'Lunch, snacks, and monument entry tickets',
      'Anything not mentioned in the confirmed itinerary',
    ],
    featured: true,
    active: true,
  },
  {
    id: 'varanasi-kashi-heritage-3d',
    title: 'Varanasi Kashi Vishwanath & Sarnath Retreat',
    slug: 'varanasi-kashi-heritage-3d',
    category: 'Varanasi',
    destination: 'Varanasi & Sarnath',
    duration: '3 Days / 2 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Custom quote for private travellers, families & international guests',
    summary:
      'Immerse in the timeless ghats of Kashi with sunrise boat rides, Kashi Vishwanath Dham, Sankat Mochan, Banaras Hindu University, and serene Sarnath.',
    imageUrl: IMAGES.varanasi,
    hotelDetails: 'Boutique Ghat-view properties or luxury city hotels in Varanasi',
    mealsAndTransport: 'Daily Breakfast · Chauffeur-driven AC Sedan / Innova / Tempo Traveller',
    itinerary: [
      {
        day: 1,
        title: 'Varanasi Arrival & Evening Ganga Aarti',
        description:
          'Pickup from Varanasi Airport/Station, check-in, and evening Ganga Aarti experience along Dashashwamedh Ghat.',
      },
      {
        day: 2,
        title: 'Sunrise Boat Ride, Kashi Vishwanath & Sarnath',
        description:
          'Dawn boat cruise along the ghats, Kashi Vishwanath Temple darshan, Annapurna Mandir, and afternoon Sarnath heritage tour.',
      },
      {
        day: 3,
        title: 'Ramnagar Fort / Silk Weaving & Departure',
        description:
          'Morning visit to Banarasi silk heritage weavers or Tulsi Manas Mandir followed by departure transfer.',
      },
    ],
    inclusions: [
      '2 nights hotel stay with breakfast',
      'Airport/Station transfers and sightseeing in private AC car',
      '24/7 trip assistance',
    ],
    exclusions: [
      'Air/train fares, optional guide fees, and personal purchases',
    ],
    featured: false,
    active: true,
  },
  {
    id: 'prayagraj-sangam-2d',
    title: 'Prayagraj Triveni Sangam & Heritage Escape',
    slug: 'prayagraj-sangam-2d',
    category: 'Prayagraj',
    destination: 'Prayagraj, Uttar Pradesh',
    duration: '2 Days / 1 Night',
    startingPrice: 'Price on Request',
    priceNote: 'Available year-round & for sacred festival dates on advance enquiry',
    summary:
      'Experience the sacred confluence of Ganga, Yamuna, and Saraswati at Triveni Sangam alongside Akshayavat, Bade Hanuman Temple, and historic Prayagraj landmarks.',
    imageUrl: IMAGES.ayodhya,
    hotelDetails: 'Comfortable 3-Star & 4-Star hotels in Civil Lines, Prayagraj',
    mealsAndTransport: 'Daily Breakfast · Private AC Car transfers',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Triveni Sangam Darshan',
        description:
          'Pickup from Prayagraj Airport/Junction, check-in, visit Triveni Sangam, Bade Hanuman Ji Mandir, and Patalpuri Temple.',
      },
      {
        day: 2,
        title: 'Anand Bhawan, Khusro Bagh & Departure',
        description:
          'Morning heritage tour of Anand Bhawan, Alopi Devi Shaktipeeth, and Khusro Bagh before departure.',
      },
    ],
    inclusions: [
      '1 night stay with breakfast',
      'Private AC vehicle for transfers & local sightseeing',
    ],
    exclusions: ['Boat charges at Sangam, train/flight tickets, and meals not listed'],
    featured: false,
    active: true,
  },
  {
    id: 'chitrakoot-ramayana-3d',
    title: 'Chitrakoot Ramayana Vanvas Pilgrimage',
    slug: 'chitrakoot-ramayana-3d',
    category: 'Chitrakoot',
    destination: 'Chitrakoot Dham',
    duration: '3 Days / 2 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Seamless road connectivity from Ayodhya, Prayagraj & Varanasi',
    summary:
      'Walk the tranquil forest hills and Mandakini ghats where Lord Rama spent years in exile—covering Kamadgiri Parikrama, Ramghat, Gupt Godavari, and Sati Anusuya Ashram.',
    imageUrl: IMAGES.ayodhya,
    hotelDetails: 'Clean family resorts & heritage lodges in Chitrakoot',
    mealsAndTransport: 'Breakfast & Dinner · Private SUV / Innova / Tempo Traveller',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Mandakini Ramghat Aarti',
        description:
          'Transfer to Chitrakoot from Ayodhya/Prayagraj. Evening Ramghat Mandakini Aarti and Kamadgiri Darshan.',
      },
      {
        day: 2,
        title: 'Gupt Godavari, Hanuman Dhara & Sati Anusuya',
        description:
          'Full-day circuit covering Gupt Godavari caves, Hanuman Dhara hilltop, Bharat Milap Mandir, and Sphatik Shila.',
      },
      {
        day: 3,
        title: 'Morning Parikrama & Return Transfer',
        description:
          'Optional Kamadgiri Parikrama and onward transfer to Prayagraj or Ayodhya.',
      },
    ],
    inclusions: [
      '2 nights stay with breakfast and dinner',
      'Private AC vehicle for intercity & hill-circuit transfers',
    ],
    exclusions: ['Ropeway tickets at Hanuman Dhara and personal expenses'],
    featured: false,
    active: true,
  },
  {
    id: 'lucknow-nawabi-heritage-3d',
    title: 'Lucknow Royal Heritage & Culinary Trail',
    slug: 'lucknow-nawabi-heritage-3d',
    category: 'Lucknow',
    destination: 'Lucknow, Uttar Pradesh',
    duration: '3 Days / 2 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Ideal solo, family, or pre-Ayodhya extension from Lucknow Airport',
    summary:
      'Explore Lucknow’s architectural marvels including Bara Imambara, Rumi Darwaza, The Residency, Hazratganj, and curated Awadhi culinary experiences.',
    imageUrl: IMAGES.jaipur,
    hotelDetails: 'Boutique heritage hotels & 5-Star luxury properties in Gomti Nagar / Hazratganj',
    mealsAndTransport: 'Daily Breakfast · Private AC Sedan / SUV',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Hazratganj Heritage Walk',
        description:
          'Pickup from Chaudhary Charan Singh International Airport, Lucknow. Evening stroll through historic Hazratganj and Gomti Riverfront.',
      },
      {
        day: 2,
        title: 'Bara Imambara, Rumi Darwaza & Chota Imambara',
        description:
          'Full-day architectural tour covering Bhool Bhulaiya, Rumi Darwaza, Clock Tower, and British Residency.',
      },
      {
        day: 3,
        title: 'Chikankari Craft & Departure or Ayodhya Extension',
        description:
          'Visit authentic Awadhi Chikankari ateliers before drop-off or onward 2-hour expressway drive to Ayodhya.',
      },
    ],
    inclusions: [
      '2 nights hotel stay with breakfast',
      'Private AC car for airport transfers and sightseeing',
    ],
    exclusions: ['Monument tickets, lunch/dinner, and shopping expenses'],
    featured: false,
    active: true,
  },
  {
    id: 'kashmir-paradise-valley-6d',
    title: 'Kashmir Crown: Srinagar, Gulmarg & Pahalgam',
    slug: 'kashmir-paradise-valley-6d',
    category: 'India Holiday',
    destination: 'Srinagar · Gulmarg · Pahalgam',
    duration: '6 Days / 5 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Custom seasonal quotes · Luxury houseboats & valley resorts',
    offerBadge: 'Luxury Leisure',
    summary:
      'Glide across Dal Lake in a traditional Shikara, ride the Gulmarg Gondola above pine forests, and unwind in Pahalgam’s riverside meadows.',
    imageUrl: IMAGES.kashmir,
    hotelDetails: 'Handpicked Deluxe Houseboats on Dal Lake & 4-Star/5-Star Mountain Resorts',
    mealsAndTransport: 'Breakfast & Dinner · Private Innova / Tempo Traveller for valley transfers',
    itinerary: [
      {
        day: 1,
        title: 'Arrive Srinagar & Shikara Sunset Cruise',
        description:
          'Airport welcome, check-in to a heritage Dal Lake houseboat, and sunset Shikara ride.',
      },
      {
        day: 2,
        title: 'Mughal Gardens & Old Srinagar',
        description:
          'Visit Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Shankaracharya Temple.',
      },
      {
        day: 3,
        title: 'Gulmarg Alpine Excursion',
        description:
          'Drive to Gulmarg meadow; optional Gondola Phase 1 & 2 cable car ride.',
      },
      {
        day: 4,
        title: 'Srinagar to Pahalgam Valley',
        description:
          'Transfer via Pampore saffron fields and Avantipura ruins to serene Pahalgam.',
      },
      {
        day: 5,
        title: 'Betaab Valley & Aru Meadow',
        description:
          'Explore Betaab Valley, Aru Valley, and Lidder Riverfront.',
      },
      {
        day: 6,
        title: 'Srinagar Airport Departure',
        description: 'Morning transfer to Srinagar Airport with cherished memories.',
      },
    ],
    inclusions: [
      '5 nights accommodation (Houseboat + Hotels)',
      'Daily breakfast and dinner',
      'Private vehicle for airport transfers and intercity travel',
    ],
    exclusions: ['Gondola tickets, pony rides, local union cabs in Pahalgam valleys, airfare'],
    featured: true,
    active: true,
  },
  {
    id: 'royal-rajasthan-golden-triangle-7d',
    title: 'Royal Golden Triangle: Delhi, Agra & Jaipur',
    slug: 'royal-rajasthan-golden-triangle-7d',
    category: 'India Holiday',
    destination: 'Delhi · Agra · Jaipur',
    duration: '7 Days / 6 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Popular with NRI families & international travellers',
    offerBadge: 'Heritage Classic',
    summary:
      'Experience India’s iconic heritage arc—Old & New Delhi’s monuments, sunrise at the Taj Mahal in Agra, Fatehpur Sikri, and Jaipur’s royal palaces.',
    imageUrl: IMAGES.jaipur,
    hotelDetails: '4-Star & 5-Star Heritage Palaces & International Hotel Chains',
    mealsAndTransport: 'Daily Breakfast · Chauffeur-driven Sedan / Innova Crysta / Luxury Coach',
    itinerary: [
      { day: 1, title: 'Arrive New Delhi', description: 'Airport reception and hotel check-in.' },
      { day: 2, title: 'Old & New Delhi Sightseeing', description: 'Red Fort, Jama Masjid, Humayun’s Tomb, and Qutub Minar.' },
      { day: 3, title: 'Delhi to Agra', description: 'Afternoon Agra Fort and Mehtab Bagh sunset view.' },
      { day: 4, title: 'Taj Mahal Sunrise & Drive to Jaipur', description: 'Early Taj Mahal visit, Fatehpur Sikri en route to Jaipur.' },
      { day: 5, title: 'Jaipur Forts & Palaces', description: 'Amber Fort, City Palace, Jantar Mantar, and Hawa Mahal.' },
      { day: 6, title: 'Jaipur Leisure & Crafts', description: 'Local bazaars, block printing, and heritage dining.' },
      { day: 7, title: 'Return to Delhi Airport', description: 'Punctual expressway transfer for departure flight.' },
    ],
    inclusions: ['6 nights stay with breakfast', 'Private AC vehicle throughout', 'All tolls & parking'],
    exclusions: ['Monument entrance fees, flights, lunches/dinners'],
    featured: true,
    active: true,
  },
  {
    id: 'kerala-backwaters-munnar-6d',
    title: 'Kerala Emerald Escape: Munnar, Thekkady & Alleppey',
    slug: 'kerala-backwaters-munnar-6d',
    category: 'India Holiday',
    destination: 'Cochin · Munnar · Thekkady · Alleppey',
    duration: '6 Days / 5 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Private houseboat stay & spice plantation resorts included in quote',
    summary:
      'Wake up above misty Munnar tea estates, explore Periyar’s spice trails, and cruise tranquil palm-fringed Alleppey backwaters in a private teakwood houseboat.',
    imageUrl: IMAGES.kerala,
    hotelDetails: 'Boutique Tea-Estate Resorts & Private Luxury AC Houseboat',
    mealsAndTransport: 'Breakfast (Full-board meals on Houseboat) · Private AC Vehicle',
    itinerary: [
      { day: 1, title: 'Cochin to Munnar Hills', description: 'Scenic drive past Cheeyappara waterfalls into Munnar.' },
      { day: 2, title: 'Munnar Tea Plantations', description: 'Eravikulam National Park, Tea Museum, and Mattupetty Dam.' },
      { day: 3, title: 'Thekkady Spice Trails', description: 'Transfer to Thekkady, Periyar Lake boat ride & spice garden.' },
      { day: 4, title: 'Alleppey Private Houseboat', description: 'Board traditional Kerala houseboat for backwater cruise.' },
      { day: 5, title: 'Fort Kochi Heritage', description: 'Chinese fishing nets, Jew Town, and spice markets.' },
      { day: 6, title: 'Cochin Departure', description: 'Transfer to Cochin International Airport.' },
    ],
    inclusions: ['5 nights stay', 'Private AC houseboat with all meals', 'AC vehicle for full trip'],
    exclusions: ['Airfare, sanctuary tickets, personal spa/Ayurveda sessions'],
    featured: true,
    active: true,
  },
  {
    id: 'braj-bhoomi-mathura-vrindavan-3d',
    title: 'Mathura, Vrindavan & Agra Spiritual Trail',
    slug: 'braj-bhoomi-mathura-vrindavan-3d',
    category: 'India Holiday',
    destination: 'Mathura · Vrindavan · Agra',
    duration: '3 Days / 2 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Seamless extensions from Delhi, Lucknow, or Ayodhya',
    summary:
      'Visit Shri Krishna Janmabhoomi in Mathura, Banke Bihari and Prem Mandir in Vrindavan, Govardhan Parikrama, and Taj Mahal in Agra.',
    imageUrl: IMAGES.ayodhya,
    hotelDetails: 'Clean boutique hotels in Vrindavan & Agra',
    mealsAndTransport: 'Daily Breakfast · Private AC Sedan / Innova / Tempo Traveller',
    itinerary: [
      { day: 1, title: 'Mathura & Vrindavan Evening Darshan', description: 'Shri Krishna Janmabhoomi, Dwarkadhish, and Prem Mandir illumination.' },
      { day: 2, title: 'Banke Bihari, Nidhivan & Gokul', description: 'Morning darshan in Vrindavan and Govardhan circuit.' },
      { day: 3, title: 'Agra Taj Mahal & Departure', description: 'Morning Taj Mahal tour before departure.' },
    ],
    inclusions: ['2 nights hotel stay', 'Breakfast', 'Private AC cab & tolls'],
    exclusions: ['Monument tickets, guide tips, personal expenses'],
    featured: false,
    active: true,
  },
  {
    id: 'himachal-shimla-manali-6d',
    title: 'Himachal Alpine Trail: Shimla & Manali',
    slug: 'himachal-shimla-manali-6d',
    category: 'India Holiday',
    destination: 'Shimla · Kullu · Manali',
    duration: '6 Days / 5 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Available from Delhi / Chandigarh with SUV or Tempo Traveller',
    summary:
      'Snow-dusted Himalayan vistas, Kufri pine ridges, Solang Valley, Atal Tunnel, and Manali’s cedar forests curated for couples and families.',
    imageUrl: IMAGES.kashmir,
    hotelDetails: 'Hill-view 3-Star & 4-Star mountain resorts',
    mealsAndTransport: 'Breakfast & Dinner · Private AC Cab / SUV',
    itinerary: [
      { day: 1, title: 'Delhi/Chandigarh to Shimla', description: 'Drive into the Shivalik hills and evening Mall Road walk.' },
      { day: 2, title: 'Kufri & Jakhoo Heritage', description: 'Excursion to Kufri and Jakhoo Temple.' },
      { day: 3, title: 'Shimla to Manali Scenic Drive', description: 'Follow the Beas River valley into Manali.' },
      { day: 4, title: 'Solang Valley & Atal Tunnel', description: 'Alpine adventure and snow-point views.' },
      { day: 5, title: 'Hadimba Temple & Vashisht', description: 'Local Manali sightseeing and Old Manali cafes.' },
      { day: 6, title: 'Return Transfer', description: 'Drop-off at Chandigarh or Delhi.' },
    ],
    inclusions: ['5 nights stay with MAP meals', 'Private AC vehicle (AC off in steep hills)'],
    exclusions: ['Rohtang permit, adventure sports, flights/trains'],
    featured: false,
    active: true,
  },
  {
    id: 'goa-coastal-retreat-4d',
    title: 'Goa Sunlit Beaches & Portuguese Heritage',
    slug: 'goa-coastal-retreat-4d',
    category: 'India Holiday',
    destination: 'North & South Goa',
    duration: '4 Days / 3 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Choice of North Goa vibrant resorts or South Goa tranquil luxury',
    summary:
      'Unwind across golden beaches, Old Goa’s UNESCO churches, Fontainhas Latin Quarter, and private sunset dining.',
    imageUrl: IMAGES.kerala,
    hotelDetails: 'Boutique Beach Resorts & 5-Star Coastal Properties',
    mealsAndTransport: 'Daily Breakfast · Private Airport Transfers & Sightseeing',
    itinerary: [
      { day: 1, title: 'Goa Airport Arrival', description: 'Private transfer to resort and evening beach leisure.' },
      { day: 2, title: 'North Goa Forts & Beaches', description: 'Aguada Fort, Candolim, Calangute, and Chapora sunset.' },
      { day: 3, title: 'Old Goa & South Coast', description: 'Basilica of Bom Jesus, Fontainhas walk, and Colva/Palolem.' },
      { day: 4, title: 'Departure', description: 'Transfer to Mopa or Dabolim Airport.' },
    ],
    inclusions: ['3 nights stay with breakfast', 'Private AC airport transfers & 2 sightseeing days'],
    exclusions: ['Airfare, water sports, personal meals'],
    featured: false,
    active: true,
  },
  {
    id: 'dubai-luxury-escape-5d',
    title: 'Dubai Skyline, Desert Safari & Marina Luxury',
    slug: 'dubai-luxury-escape-5d',
    category: 'International',
    destination: 'Dubai & Abu Dhabi, UAE',
    duration: '5 Days / 4 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Includes visa assistance, hotel options & private transfers on request',
    offerBadge: 'International Flagship',
    summary:
      'Experience Burj Khalifa At The Top, Dubai Marina dhow dinner cruise, golden dunes desert safari, and Abu Dhabi Grand Mosque tour.',
    imageUrl: IMAGES.jaipur,
    hotelDetails: '4-Star & 5-Star Downtown / Marina Hotels',
    mealsAndTransport: 'Daily Breakfast · Private Airport Transfers & Guided Tours',
    itinerary: [
      { day: 1, title: 'Arrive Dubai & Marina Cruise', description: 'Private DXB transfer and evening Marina Dhow dinner cruise.' },
      { day: 2, title: 'Dubai City Tour & Burj Khalifa', description: 'Dubai Frame, Jumeirah, Dubai Mall, and Burj Khalifa 124th floor.' },
      { day: 3, title: 'Desert Safari & BBQ Dinner', description: 'Afternoon dune bashing, camel ride, and desert camp dinner.' },
      { day: 4, title: 'Abu Dhabi Grand Mosque', description: 'Full-day excursion to Sheikh Zayed Grand Mosque & Ferrari World photo stop.' },
      { day: 5, title: 'Departure', description: 'Transfer to Dubai International Airport.' },
    ],
    inclusions: ['4 nights hotel with breakfast', 'DXB airport transfers', 'Desert Safari & City Tour'],
    exclusions: ['International airfare, UAE Visa fee & Tourism Dirham'],
    featured: true,
    active: true,
  },
  {
    id: 'nepal-pashupatinath-muktinath-6d',
    title: 'Nepal Sacred Yatra: Kathmandu, Pokhara & Janakpur',
    slug: 'nepal-pashupatinath-muktinath-6d',
    category: 'International',
    destination: 'Kathmandu · Pokhara · Janakpur',
    duration: '6 Days / 5 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Popular Ramayana-Pashupatinath cross-border itinerary from Ayodhya',
    summary:
      'Seamless cross-border cultural and spiritual journey connecting Janakpur Dham, Pashupatinath Temple in Kathmandu, and Pokhara’s Phewa Lake.',
    imageUrl: IMAGES.kashmir,
    hotelDetails: 'Verified 3-Star to 5-Star hotels in Kathmandu & Pokhara',
    mealsAndTransport: 'Daily Breakfast · Private AC Coach / SUV Transfers',
    itinerary: [
      { day: 1, title: 'Arrive Kathmandu', description: 'Transfer from Tribhuvan Airport or overland border.' },
      { day: 2, title: 'Pashupatinath & Boudhanath', description: 'Morning Pashupatinath darshan and UNESCO stupa tour.' },
      { day: 3, title: 'Drive to Pokhara', description: 'Scenic Himalayan foothills transfer to Pokhara.' },
      { day: 4, title: 'Pokhara Sarangkot Sunrise & Caves', description: 'Annapurna sunrise view, Phewa Lake, and Davis Falls.' },
      { day: 5, title: 'Return to Kathmandu / Janakpur', description: 'Explore local markets or Janaki Mandir extension.' },
      { day: 6, title: 'Departure', description: 'Drop-off for return flight or border transfer.' },
    ],
    inclusions: ['5 nights stay with breakfast', 'Private transfers & sightseeing'],
    exclusions: ['Flights, monument entry tickets, Manakamana cable car'],
    featured: false,
    active: true,
  },
  {
    id: 'senior-family-ayodhya-kashi-group',
    title: 'Ayodhya–Varanasi Curated Family & Group Yatra',
    slug: 'senior-family-ayodhya-kashi-group',
    category: 'Group Tour',
    destination: 'Ayodhya · Varanasi · Prayagraj',
    duration: '5 Days / 4 Nights',
    startingPrice: 'Price on Request',
    priceNote: 'Dedicated Tempo Traveller / Luxury Pushback Coach for 8 to 40+ guests',
    summary:
      'Specifically organized for extended families, temple yatras, alumni groups, and corporate retreats with ground escorts and comfortable pacing.',
    imageUrl: IMAGES.fleet,
    hotelDetails: 'Group blocks in elevator-equipped hotels with vegetarian dining',
    mealsAndTransport: 'Breakfast & Dinner · AC 17/26-Seater Tempo Traveller or Luxury Coach',
    itinerary: [
      { day: 1, title: 'Group Arrival in Ayodhya', description: 'Coordinated pickup & Saryu Aarti.' },
      { day: 2, title: 'Ayodhya Temple Darshan', description: 'Assisted morning darshan and group meals.' },
      { day: 3, title: 'Prayagraj Sangam', description: 'Group boat arrangements at Triveni Sangam.' },
      { day: 4, title: 'Varanasi Ganga Aarti & Kashi Vishwanath', description: 'Evening ghat rituals and temple visit.' },
      { day: 5, title: 'Sarnath & Group Departure', description: 'Punctual airport/rail drop-off.' },
    ],
    inclusions: ['Group coach/Tempo Traveller', 'All group hotel rooms', 'Dedicated tour manager'],
    exclusions: ['Train/air tickets and personal expenses'],
    featured: false,
    active: true,
  },
  {
    id: 'bespoke-india-custom-journey',
    title: 'Customized India & Spiritual Circuit Itinerary',
    slug: 'bespoke-india-custom-journey',
    category: 'Customized',
    destination: 'Pan-India & International',
    duration: 'Flexible Duration',
    startingPrice: 'Price on Request',
    priceNote: '100% tailor-made to your dates, pace, hotel tier, and transport',
    summary:
      'Design your exact dream holiday—combine Ayodhya and Kashi with Rajasthan palaces, Kashmir valleys, or international escapes with dedicated concierge planning.',
    imageUrl: IMAGES.jaipur,
    hotelDetails: 'Any hotel tier from Boutique Homestays to 5-Star Luxury Palaces',
    mealsAndTransport: 'Flexible meal plans · Private Chauffeur Fleet',
    itinerary: [
      {
        day: 1,
        title: 'Consultation & Route Architecture',
        description:
          'Share your dates, preferred destinations, and comfort level. Our Ayodhya travel specialists craft a clear day-by-day plan.',
      },
      {
        day: 2,
        title: 'Hotel & Transport Lock-In',
        description:
          'Choose from verified hotel options and private Sedan, Innova Crysta, Kia Carens, or Tempo Traveller vehicles.',
      },
      {
        day: 3,
        title: 'Seamless Ground Execution',
        description:
          'Travel with a single point of contact, punctual chauffeur support, and 24/7 WhatsApp trip assistance.',
      },
    ],
    inclusions: ['Custom route design', 'Verified hotels & private vehicles', '24/7 WhatsApp concierge'],
    exclusions: ['Customized based on final approved quote'],
    featured: false,
    active: true,
  },
];

export const DEFAULT_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-ayodhya-varanasi-family',
    title: 'Ayodhya – Prayagraj – Varanasi Family Circuit',
    subtitle: 'Private Innova Crysta + Verified 3-Star/4-Star Stays with local Ayodhya ground support.',
    destination: 'Ayodhya · Prayagraj · Varanasi',
    discountLabel: 'Custom Group Rates',
    validUntil: 'Seasonal Booking Open',
    code: 'ELITE-KASHI',
    active: true,
  },
  {
    id: 'offer-airport-transfer-ayodhya',
    title: 'Ayodhya Airport & Railway Station Express Transfers',
    subtitle: 'Pre-booked punctual Sedan, Ertiga, Innova Crysta & Tempo Traveller pickups at Maharishi Valmiki Airport.',
    destination: 'Ayodhya Dham & Airport',
    discountLabel: 'Instant WhatsApp Dispatch',
    validUntil: 'Year-Round Service',
    code: 'AYODHYA-CAB',
    active: true,
  },
  {
    id: 'offer-b2b-dmc-rates',
    title: 'B2B Travel Agent Net Rates for UP & North India',
    subtitle: 'Dedicated white-label ground handling, fleet dispatch & hotel inventory in Ayodhya, Kashi & Prayagraj.',
    destination: 'B2B Partner Desk',
    discountLabel: 'Partner Net Tariffs',
    validUntil: 'Trade Partners Only',
    code: 'ELITE-B2B',
    active: true,
  },
];

export const DEFAULT_BLOGS: BlogArticle[] = [
  {
    id: 'ayodhya-complete-travel-guide',
    title: 'Planning Your Ayodhya Visit: Darshan Timings, Saryu Aarti & Stay Areas',
    slug: 'ayodhya-complete-travel-guide',
    category: 'Ayodhya Travel Guide',
    excerpt:
      'Everything first-time pilgrims and international visitors should know about arriving at Maharishi Valmiki Airport, Ram Janmabhoomi darshan slots, and choosing the right hotel zone.',
    content: `Ayodhya has transformed into one of India's most welcoming heritage and spiritual destinations. Whether you are arriving via Maharishi Valmiki International Airport (AYJ), Ayodhya Dham Junction, or driving along the Lucknow–Ayodhya highway, thoughtful planning ensures a calm and memorable yatra.

Best Areas to Stay in Ayodhya
1. Ram Path & Sai Nagar Corridor: Ideal for travellers seeking rapid access to Shri Ram Janmabhoomi, Hanuman Garhi, and clean modern hotels with easy parking.
2. Near Saryu Ghat & Ram Ki Paidi: Best for guests who wish to attend early morning snan and the tranquil evening Saryu Aarti on foot.
3. Lucknow Highway Belt: Great for larger groups arriving by Tempo Traveller or luxury coach requiring spacious resort rooms.

Recommended 3-Day Itinerary Pace
Day 1: Arrive by afternoon, settle in, and spend your evening at Ram Ki Paidi and Saryu Ghat Aarti.
Day 2: Begin early at Hanuman Garhi before proceeding to Shri Ram Janmabhoomi Mandir, Kanak Bhawan, and Dashrath Mahal.
Day 3: Visit Guptar Ghat, Suryakund, and Bharat Kund (Nandigram) before onward departure to Prayagraj or Varanasi.`,
    imageUrl: IMAGES.ayodhya,
    author: 'Elite Holidays Editorial Desk',
    readTime: '5 min read',
    publishedDate: 'Updated Travel Guide',
    active: true,
  },
  {
    id: 'ayodhya-prayagraj-varanasi-route',
    title: 'The Golden Spiritual Triangle: Connecting Ayodhya, Prayagraj & Varanasi',
    slug: 'ayodhya-prayagraj-varanasi-route',
    category: 'Circuit Planning',
    excerpt:
      'How to structure a comfortable 5-to-6 day road journey linking Shri Ram Janmabhoomi, Triveni Sangam, and Kashi Vishwanath without rushed driving.',
    content: `Linking Ayodhya, Prayagraj, and Varanasi in a single road circuit is the most rewarding way to experience Uttar Pradesh's living heritage.

Highway Distances & Travel Times
- Ayodhya to Prayagraj: Approx. 170 km (3.5 to 4 hours via clean state highways).
- Prayagraj to Varanasi: Approx. 125 km (2.5 to 3 hours via NH-19).
- Varanasi to Ayodhya (Return loop): Approx. 215 km (4 to 4.5 hours via Purvanchal Expressway link).

Vehicle Selection Tip
For families of 4–6 travellers, a Toyota Innova Crysta or Kia Carens provides generous legroom and luggage capacity across multi-city highways. For groups of 9–17 guests, our high-roof AC Tempo Travellers keep everyone together comfortably.`,
    imageUrl: IMAGES.varanasi,
    author: 'Elite Holidays Route Planners',
    readTime: '4 min read',
    publishedDate: 'Circuit Guide',
    active: true,
  },
  {
    id: 'north-india-heritage-seasons',
    title: 'Choosing the Best Season for Kashmir, Rajasthan & Kerala Holidays',
    slug: 'north-india-heritage-seasons',
    category: 'India Holidays',
    excerpt:
      'Match your travel calendar to India’s diverse climates—from crisp Rajasthan winter mornings to lush Kerala monsoons and Srinagar spring blooms.',
    content: `India spans alpine glaciers, desert fortresses, and tropical backwaters—meaning there is always an ideal destination depending on the month you travel.

October to March: Ideal for Ayodhya, Varanasi, Rajasthan (Jaipur, Udaipur, Agra), Goa, and Kerala backwaters with pleasant daytime temperatures.
April to June: Peak season for Himalayan escapes in Kashmir (Srinagar, Gulmarg, Pahalgam) and Himachal Pradesh (Shimla, Manali).
July to September: Lush green landscapes across Kerala, Udaipur lakes, and serene spiritual retreats with lighter crowds.

Speak with our Ayodhya travel specialists for seasonal flight, rail, and hotel availability before locking in your dates.`,
    imageUrl: IMAGES.kashmir,
    author: 'Elite Holidays Concierge',
    readTime: '4 min read',
    publishedDate: 'Seasonal Advisory',
    active: true,
  },
];

export const TAXI_SERVICES: TaxiServiceItem[] = [
  {
    id: 'airport-transfers',
    title: 'Airport Pickup & Drop',
    category: 'Transfers',
    vehicles: 'Sedan · SUV · Innova Crysta · Kia Carens',
    description:
      'Punctual meet-and-greet transfers at Maharishi Valmiki International Airport (Ayodhya), Chaudhary Charan Singh Airport (Lucknow), and Lal Bahadur Shastri Airport (Varanasi).',
    highlights: ['Flight-tracked arrivals', 'Luggage assistance', 'Clean AC cabins'],
  },
  {
    id: 'railway-transfers',
    title: 'Railway Station Pickup & Drop',
    category: 'Transfers',
    vehicles: 'Dzire / Etios · Ertiga · Innova · Tempo Traveller',
    description:
      'Direct pickups from Ayodhya Dham Junction, Ayodhya Cantt, Lucknow Charbagh, Prayagraj Junction, and Varanasi Cantt railway stations.',
    highlights: ['Platform exit coordination', '24/7 early-morning & late-night service', 'Zero waiting stress'],
  },
  {
    id: 'local-sightseeing',
    title: 'Local Ayodhya & City Sightseeing',
    category: 'City Tours',
    vehicles: 'Sedan · SUV · Innova Crysta · Tempo Traveller',
    description:
      'Full-day and half-day chauffeur-driven sightseeing covering Ram Janmabhoomi parking zones, Hanuman Garhi, Kanak Bhawan, Guptar Ghat, and Saryu Aarti.',
    highlights: ['Drivers fluent in local temple parking & routes', 'Flexible darshan waiting times', '8-hr / 12-hr options'],
  },
  {
    id: 'outstation-taxi',
    title: 'Outstation One-Way & Round-Trip Taxi',
    category: 'Intercity',
    vehicles: 'Sedan · Kia Carens · Innova Crysta · Tempo Traveller (12/17/26 Seater)',
    description:
      'Safe highway travel from Ayodhya to Lucknow, Varanasi, Prayagraj, Chitrakoot, Gorakhpur, Nepal border (Sunauli), Delhi, Mathura, and Vrindavan.',
    highlights: ['Transparent per-km or package quotes', 'Experienced highway chauffeurs', 'Both one-way & multi-day round trips'],
  },
  {
    id: 'corporate-travel',
    title: 'Corporate & VIP Delegation Mobility',
    category: 'Corporate',
    vehicles: 'Executive Sedans · Innova Hycross / Crysta · Luxury Coaches',
    description:
      'Reliable fleet management for business delegations, official visits, conferences, and hospitality events across Uttar Pradesh.',
    highlights: ['Dedicated dispatch coordinator', 'GST invoicing available', 'Uniformed professional chauffeurs'],
  },
  {
    id: 'customized-transport',
    title: 'Customized Group & Wedding Fleet',
    category: 'Custom Fleet',
    vehicles: 'Tempo Travellers · Mini Buses · Multi-Car Convoys',
    description:
      'Tailored transportation logistics for family pilgrimages, destination weddings, and B2B tour groups with multi-vehicle coordination.',
    highlights: ['Synchronized convoy dispatch', '24/7 operations desk in Ayodhya', 'Flexible itinerary routing'],
  },
];

export const FLEET_OPTIONS = [
  {
    name: 'Executive Sedan',
    models: 'Swift Dzire / Toyota Etios / Honda Amaze',
    capacity: 'Up to 3 Guests + 2 Bags',
    idealFor: 'Couples, solo travellers, airport & railway station transfers',
  },
  {
    name: 'Premium MPV & SUV',
    models: 'Kia Carens / Maruti Ertiga / Mahindra Scorpio-N',
    capacity: 'Up to 6 Guests + 4 Bags',
    idealFor: 'Family pilgrimages, Ayodhya–Varanasi–Prayagraj circuits',
  },
  {
    name: 'Luxury Touring MPV',
    models: 'Toyota Innova Crysta / Innova Hycross',
    capacity: 'Up to 6–7 Guests + 5 Bags',
    idealFor: 'VIP guests, senior citizens, international & long highway tours',
  },
  {
    name: 'Tempo Traveller & Coaches',
    models: 'Force Urbania / 12, 17 & 26-Seater AC Pushback',
    capacity: '9 to 26+ Guests',
    idealFor: 'Joint families, group yatras, corporate & B2B tour groups',
  },
];

export const HOTEL_CATEGORIES = [
  {
    title: 'Near Ram Janmabhoomi & Saryu Ghat Stays',
    tier: 'Boutique & Pilgrim Comfort',
    description:
      'Clean, family-friendly hotels and heritage guesthouses located along Ram Path Road and near Saryu River for effortless morning darshan.',
  },
  {
    title: '4-Star & 5-Star Luxury Hotels & Resorts',
    tier: 'Premium Hospitality',
    description:
      'Upscale properties across Ayodhya, Lucknow, Varanasi, Jaipur, Kashmir, and Kerala featuring concierge service, fine dining, and airport transfers.',
  },
  {
    title: 'Riverfront Heritage & Palace Stays',
    tier: 'Curated Experiences',
    description:
      'Historic ghat-facing havelis in Varanasi, Rajputana palace hotels in Rajasthan, and private houseboats in Srinagar and Alleppey.',
  },
  {
    title: 'Group & Family Block Bookings',
    tier: 'Group & B2B Inventory',
    description:
      'Coordinated multi-room hotel blocks for family weddings, senior citizen yatras, and B2B travel agencies with verified meal plans.',
  },
];

export const FAQS = [
  {
    q: 'How do I book a tour package or taxi with Elite Holidays?',
    a: 'You can submit the enquiry form on any page, call us directly at +91 9305691415, or message us on WhatsApp. Because travel dates, hotel availability, and vehicle preferences vary, we share a clear, itemized written quote before confirming your booking.',
  },
  {
    q: 'Where is the Elite Holidays office located in Ayodhya?',
    a: 'Our office is located at Ram Path Road, Sai Nagar, Ayodhya, Uttar Pradesh – 224123, India. Guests and travel partners are welcome to meet our team in person or coordinate remotely via WhatsApp and phone.',
  },
  {
    q: 'Do you provide airport and railway station pickups in Ayodhya and Varanasi?',
    a: 'Yes. We provide punctual private pickups and drops at Maharishi Valmiki International Airport (Ayodhya), Ayodhya Dham Junction, Ayodhya Cantt, Lucknow Airport, and Varanasi Airport/Stations using Sedan, Kia Carens, Innova Crysta, and Tempo Travellers.',
  },
  {
    q: 'Can you customize an itinerary for senior citizens or international travellers?',
    a: 'Yes. Every itinerary can be customized for slower pacing, wheelchair-accessible hotel rooms, temple route assistance, English-speaking guides, and private comfortable vehicles.',
  },
  {
    q: 'Why do packages show "Price on Request" or flexible starting rates?',
    a: 'Hotel room tariffs and seasonal demand fluctuate significantly around festive dates and peak travel months. Rather than showing misleading or outdated figures, our team provides accurate live pricing tailored to your exact travel dates and room preference.',
  },
  {
    q: 'Do you work with B2B travel agents outside Ayodhya?',
    a: 'Yes. Elite Holidays acts as a trusted ground-handling DMC in Ayodhya, Varanasi, Prayagraj, Chitrakoot, and Lucknow for Indian and international travel agencies, offering dedicated fleet dispatch and hotel inventory.',
  },
];
