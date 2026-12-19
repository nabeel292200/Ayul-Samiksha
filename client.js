// All client-specific details live here. Everything else is the untouched original design.
const PARVATI_ADDR = 'Parvati Greens, Mohankheda Road, Mohankheda, Madhya Pradesh';
const PARVATI_LINK = 'https://maps.app.goo.gl/y7oRGQuV68tA9zNr6?g_st=ic'; // link supplied by client
const PARVATI_EMBED = 'https://maps.google.com/maps?q=Parvati+Greens,+Mohankheda+Road,+Indore+-+Ahmedabad+Hwy,+Mohankheda,+Madhya+Pradesh+454116';
const MAHAVIR_LINK = 'https://maps.app.goo.gl/cv2ftYrH6LtK8KWSA?g_st=iw'; // link supplied by client
const MAHAVIR_EMBED = 'https://maps.google.com/maps?q=22.6787001,74.9442683&z=17';

// Bandoli, Mamera and Sangeet on 19 Jan 2027: confirmed by the client.
const PRE = '2027-01-19', PRE_DAY = 'Tuesday';
const CHAAK = '2027-01-18', CHAAK_DAY = 'Monday';
const WED = '2027-01-20', WED_DAY = 'Wednesday';

module.exports = {
  family: 'Jain',
  weddingISO: '2027-01-20T15:00:00+05:30',
  scratchDate: '20 January 2027',
  scratchTime: '3:00 PM onwards',
  footerDate: 'Wednesday, 20 January 2027',
  pageTitle: 'Ayul & Samiksha - Wedding Invitation',
  pageDescription: 'Ayul Jain weds Samiksha Jain on 20 January 2027 at Parvati Greens. Wedding invitation with event details, venues and RSVP.',

  bride: {
    first: 'Samiksha',
    portrait: 'bride.webp',
    familyMembers: [
      { role: 'PARENTS OF THE BRIDE', name: 'Rakesh Ji & Pinky Ji Jain', photo: 'bride-parents.webp' },
      { role: 'BHAIYA & BHABHI', name: 'Ritik Ji & Madhuri Ji', photo: 'bride-bhaiya-bhabhi.webp' },
    ],
    detail: 'Daughter of Rakesh Ji Jain & Pinky Ji Jain',
  },
  groom: {
    first: 'Ayul',
    portrait: 'groom.webp',
    familyMembers: [
      { role: 'GRANDPARENTS', name: 'Manohar Ji & Sarita Ji Jain', photo: 'groom-grandparents.webp' },
      { role: 'PARENTS OF THE GROOM', name: 'Nitesh Ji & Meghana Ji Jain', photo: 'groom-parents.webp' },
      { role: 'BROTHER OF THE GROOM', name: 'Mit Jain', photo: 'groom-brother.webp' },
    ],
    detail: 'Son of Nitesh Ji Jain & Meghana Ji Jain',
  },

  // Neutral wording: the original story belonged to the previous couple; no new story was supplied.
  story: [
    { year: '01', dateLabel: 'The Beginning', title: 'WE FIRST MET', description: '{groomName} and {brideName} crossed paths, and a beautiful friendship quietly began.' },
    { year: '02', dateLabel: 'Growing Closer', title: 'A BOND GROWS', description: 'Every shared moment became a memory neither of them wanted to forget.' },
    { year: '03', dateLabel: 'Forever', title: 'A LIFETIME TOGETHER', description: 'With the blessings of both families, they are ready to begin a new journey as one.' },
  ],

  mainVenue: { name: 'Parvati Greens', address: PARVATI_ADDR },
  timelineEyebrow: '5 celebrations',

  events: [
    { name: 'Chaak', date: CHAAK, time: '15:00', day: CHAAK_DAY, venue: 'Mahavir Villa', address: 'Rajgarh', attire: 'Traditional', icon: 'crown', mapUrl: MAHAVIR_LINK },
    { name: 'Bandoli', date: PRE, time: '10:00', day: PRE_DAY, venue: 'Mahavir Villa', address: 'Rajgarh', attire: 'Traditional', icon: 'sun', mapUrl: MAHAVIR_LINK },
    { name: 'Mamera', date: PRE, time: '15:00', day: PRE_DAY, venue: 'Parvati Greens', address: PARVATI_ADDR, attire: 'Traditional', icon: 'sparkles', mapUrl: PARVATI_LINK },
    { name: 'Sangeet', date: PRE, time: '19:00', day: PRE_DAY, venue: 'Parvati Greens', address: PARVATI_ADDR, attire: 'Festive, Indo-Western', icon: 'music', mapUrl: PARVATI_LINK },
    { name: 'Wedding', date: WED, time: '15:00', day: WED_DAY, venue: '{venueName}', address: PARVATI_ADDR, attire: 'Traditional Formal', icon: 'flame', mapUrl: PARVATI_LINK },
  ],

  venues: [
    { name: 'MAHAVIR VILLA', celebrations: 'Chaak', address: 'Rajgarh', date: CHAAK, time: '15:00', directionsUrl: MAHAVIR_LINK, embedUrl: MAHAVIR_EMBED },
    { name: 'MAHAVIR VILLA', celebrations: 'Bandoli', address: 'Rajgarh', date: PRE, time: '10:00', directionsUrl: MAHAVIR_LINK, embedUrl: MAHAVIR_EMBED },
    { name: 'PARVATI GREENS', celebrations: 'Mamera & Sangeet', address: PARVATI_ADDR, date: PRE, time: '15:00', directionsUrl: PARVATI_LINK, embedUrl: PARVATI_EMBED },
    { name: '{venueName}', celebrations: 'Wedding', address: '{location}', date: WED, time: '15:00', directionsUrl: PARVATI_LINK, embedUrl: PARVATI_EMBED },
  ],

  gallery: [
    { file: 'couple-1.webp', title: 'Together' },
    { file: 'couple-2.webp', title: 'Sangeet Night' },
    { file: 'couple-3.webp', title: 'Happy Moments' },
    { file: 'couple-4.webp', title: 'In Bloom' },
    { file: 'couple-5.webp', title: 'Under the Lights' },
    { file: 'couple-6.webp', title: 'Festive Joy' },
    { file: 'couple-7.webp', title: 'Side by Side' },
  ],

  wishes: [
    { author: "Kumud Maheshwari, {brideName}'s childhood friend" },
    { author: "Aryan Jain, {groomName}'s cousin" },
    { author: 'The Jain Family, Family friends' },
  ],

  rsvpPhone: '+919752282626',
  contacts: [
    { name: 'Nitesh Ji Jain', relation: "Groom's Father", phone: '+919893795505' },
    { name: 'Rakesh Ji Jain', relation: "Bride's Father", phone: '+919752282626' },
  ],
};
