// Single source of truth for every event detail shown on the invitation.

export const EVENT = {
  childFull: 'Lyzal Zayk Martinez',
  parents: 'Marphin & Nivetha Martina',
  tz: 'Asia/Kolkata',
  // 4 January 2027, 4:00 PM India Standard Time (UTC+05:30, no daylight saving)
  startsAtISO: '2027-01-04T16:00:00+05:30',

  // If you have verified Google Maps share links, paste them into `verifiedUrl`.
  // When it is null, accurate search links are generated from the venue name and place.
  church: {
    key: 'church',
    name: 'St. Catherine Church',
    place: 'Eraviputhenthurai',
    mapsQuery: 'St. Catherine Church, Eraviputhenthurai, Tamil Nadu, India',
    verifiedUrl: 'https://share.google/q12dlisr3s57Mg2ZC'
  },
  hall: {
    key: 'hall',
    name: 'St. Catherine Community Hall',
    place: 'Eraviputhenthurai',
    mapsQuery: 'St. Catherine Community Hall, Eraviputhenthurai, Tamil Nadu, India',
    verifiedUrl: 'https://share.google/a9xecLqVUgQ1srkm9'
  },

  // Background music: an original instrumental is bundled at public/audio/theme.mp3.
  // To use your own track, replace that file (keep the name) or change this path.
  // If the file cannot be loaded, an original generative instrumental is synthesised in the browser instead.
  musicFile: `${import.meta.env.BASE_URL}audio/theme.mp3`
}

export const SECTIONS = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'ceremony', label: 'Holy Baptism' },
  { id: 'celebration', label: 'Celebration' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'location', label: 'Locations' },
  { id: 'blessing', label: 'Blessing' }
]

export function mapLinks(venue) {
  const q = encodeURIComponent(venue.mapsQuery)
  return {
    view: venue.verifiedUrl || `https://www.google.com/maps/search/?api=1&query=${q}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`
  }
}
