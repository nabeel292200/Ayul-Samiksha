// All client-specific details live here. Everything else is the untouched original design.
const PARVATI_ADDR = 'Mohankheda Road, Mohankheda, Madhya Pradesh';
const PARVATI_LINK = 'https://maps.app.goo.gl/y7oRGQuV68tA9zNr6?g_st=ic'; // link supplied by client
const PARVATI_EMBED = 'https://maps.google.com/maps?q=Parvati+Greens,+Mohankheda+Road,+Indore+-+Ahmedabad+Hwy,+Mohankheda,+Madhya+Pradesh+454116';
const MAHAVIR_LINK = 'https://maps.app.goo.gl/cv2ftYrH6LtK8KWSA?g_st=iw'; // link supplied by client
const MAHAVIR_EMBED = 'https://maps.google.com/maps?q=Mahavir+Villa,+Rajgarh';

// NOTE: dates for Bandoli / Mamera / Sangeet were NOT supplied. 19 Jan 2027 (day before the wedding) is a placeholder.
const PRE = '2027-01-19', PRE_DAY = 'Tuesday';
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
    familyMembers: [
      { role: 'FATHER OF THE BRIDE', name: 'Rakesh Ji Jain' },
      { role: 'MOTHER OF THE BRIDE', name: 'Pinky Ji Jain' },
    ],
    detail: 'Daughter of Rakesh Ji Jain & Pinky Ji Jain',
  },
  groom: {
    first: 'Ayul',
    familyMembers: [
      { role: 'FATHER OF THE GROOM', name: 'Nitesh Ji Jain' },
      { role: 'MOTHER OF THE GROOM', name: 'Meghana Ji Jain' },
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
  timelineEyebrow: '4 celebrations',

  events: [
    { name: 'Bandoli', date: PRE, time: '10:00', day: PRE_DAY, venue: 'Mahavir Villa', address: 'Rajgarh', attire: 'Traditional', icon: 'sun', mapUrl: MAHAVIR_LINK },
    { name: 'Mamera', date: PRE, time: '15:00', day: PRE_DAY, venue: 'Parvati Greens', address: PARVATI_ADDR, attire: 'Traditional', icon: 'sparkles', mapUrl: PARVATI_LINK },
    { name: 'Sangeet', date: PRE, time: '19:00', day: PRE_DAY, venue: 'Parvati Greens', address: PARVATI_ADDR, attire: 'Festive, Indo-Western', icon: 'music', mapUrl: PARVATI_LINK },
    { name: 'Wedding', date: WED, time: '15:00', day: WED_DAY, venue: '{venueName}', address: PARVATI_ADDR, attire: 'Traditional Formal', icon: 'flame', mapUrl: PARVATI_LINK },
  ],

  venues: [
    { name: 'MAHAVIR VILLA', celebrations: 'Bandoli', address: 'Rajgarh', date: PRE, time: '10:00', directionsUrl: MAHAVIR_LINK, embedUrl: MAHAVIR_EMBED },
    { name: 'PARVATI GREENS', celebrations: 'Mamera & Sangeet', address: PARVATI_ADDR, date: PRE, time: '15:00', directionsUrl: PARVATI_LINK, embedUrl: PARVATI_EMBED },
    { name: '{venueName}', celebrations: 'Wedding', address: '{location}', date: WED, time: '15:00', directionsUrl: PARVATI_LINK, embedUrl: PARVATI_EMBED },
  ],

  gallery: [
    { file: 'couple-1.webp', title: 'Together' },
    { file: 'couple-2.webp', title: 'Sangeet Night' },
    { file: 'couple-3.webp', title: 'Happy Moments' },
  ],

  wishes: [
    { author: "Kumud Maheshwari, {brideName}'s childhood friend" },
    { author: "Aryan Jain, {groomName}'s cousin" },
    { author: 'The Jain Family, Family friends' },
  ],

  // Phone numbers were NOT supplied. Fill these in.
  rsvpPhone: '',
  contacts: [
    { name: 'Nitesh Ji Jain', relation: "Groom's Father", phone: '' },
    { name: 'Rakesh Ji Jain', relation: "Bride's Father", phone: '' },
  ],
};
