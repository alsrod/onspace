/* One list of work for every /jo page. A role page (/jo/sport, /jo/commercial …) is a view over this list: it never copies it. */
window.JO = {
  email: 'jo.min@onspace.uk',   // public contact address. Empty: the email row is not shown.
  showreelUrl: 'https://youtube.com/playlist?list=PLzCYVTiv1wF4hMPZVNRIDEE5q3BUYDDr-',

  projects: [
    { id: 'gyeonggi-tvc', title: 'Gyeonggi Governor Election Campaign', client: 'Yang Hyang-ja campaign', year: '2026',
      category: 'Television commercial', location: 'South Korea', roles: 'Director & Director of Photography',
      personalContribution: 'Direction and cinematography. Camera and grip were run by specialist crews.',
      description: 'I wanted to give an election campaign film the look and feel of a car commercial. As director and DoP, I worked with the camera and grip crews to choreograph vehicle tracking shots using a U-crane and a process trailer. The advert aired nationwide on terrestrial television in South Korea.',
      thumbnail: 'p-tvc', ratio: [1600, 670], film: 'film-tvc.mp4', filmRatio: [16, 9],
      links: [['Watch on YouTube', 'https://youtu.be/Dc6u4gSczIo']],
      credits: [['Director, Director of Photography', 'Kyung Jo Min']],
      tags: ['commercial', 'producer'], featured: true, displayOrder: 1, publicationStatus: 'published', rightsStatus: 'Published by the client on YouTube' },

    { id: 'nexon-icons-match', title: 'NEXON — FC Online ICONS MATCH', client: 'NEXON', year: '2024',
      category: 'Television commercial / Sport', location: '', roles: 'Director, Director of Photography & Main Camera Operator',
      personalContribution: 'Direction, cinematography and the principal camera.',
      description: 'A football campaign film for FC Online and the ICONS MATCH, with Rio Ferdinand and Didier Drogba. I directed, worked as DoP and also operated the principal camera.',
      thumbnail: 'p-nexon', ratio: [1600, 670], film: 'film-nexon.mp4', filmRatio: [16, 9],
      links: [['Watch on YouTube', 'https://www.youtube.com/watch?v=slwkpgiuykM']],
      credits: [['Director, Director of Photography, Main Camera Operator', 'Kyung Jo Min']],
      tags: ['commercial', 'sport'], featured: true, displayOrder: 2, publicationStatus: 'published', rightsStatus: 'Published by the client on YouTube' },

    { id: 'mcm-duomo', title: 'MCM — Milan Fashion Week', client: 'MCM', year: '2024',
      category: 'Fashion / Commercial', location: 'Piazza del Duomo, Milan', roles: 'Director & Director of Photography',
      personalContribution: 'Direction and cinematography.',
      description: 'A campaign film for MCM made in Milan during fashion week, shot on location in front of the Duomo with models and dancers. I directed the film and was its director of photography.',
      thumbnail: 'p-mcm', ratio: [1600, 900], film: 'film-mcm.mp4', filmRatio: [16, 9],
      links: [], credits: [['Director, Director of Photography', 'Kyung Jo Min']],
      tags: ['commercial', 'fashion'], featured: true, displayOrder: 3, publicationStatus: 'published', rightsStatus: 'Shared so far by private link only' },

    { id: 'daks-korea', title: 'DAKS Korea — Autumn/Winter Fashion Film', client: 'DAKS Korea', year: '2024',
      category: 'Fashion / Commercial', location: '', roles: 'Director & Director of Photography',
      personalContribution: 'Direction and cinematography.',
      description: 'A vertical fashion film for the DAKS Korea autumn/winter collection, one of a set of four. I directed the films and was their director of photography.',
      thumbnail: 'p-daks', ratio: [1600, 2000], film: 'film-daks.mp4', filmRatio: [4, 5],
      links: [], credits: [['Director, Director of Photography', 'Kyung Jo Min']],
      tags: ['commercial', 'fashion'], featured: true, displayOrder: 4, publicationStatus: 'published', rightsStatus: 'Shared so far by private link only' },

    { id: 'shoot-for-love', title: 'Shoot for Love', client: 'Shoot for Love', year: '2023 – present',
      category: 'Sport / Branded content', location: 'UK and Europe', roles: 'Director & Cinematographer',
      personalContribution: 'Credits differ from film to film and are listed per film.',
      description: 'Athlete-led films for the football channel Shoot for Love, featuring Son Heung-min and Ji-sung Park. I develop and direct the films and operate the principal camera.',
      thumbnail: 'p-sfl', ratio: [1600, 900], film: '', filmRatio: [16, 9],
      links: [['Son Heung-min — Man in Europe 2025, EP 15', 'https://www.youtube.com/watch?v=l5axU-EQ5Gg'], ['Ji-sung Park: The Latest Update', 'https://www.youtube.com/watch?v=4WLwpUVIve4']],
      credits: [['Director, Cinematographer (selected films)', 'Kyung Jo Min']],
      tags: ['sport', 'producer'], featured: true, displayOrder: 5, publicationStatus: 'published', rightsStatus: 'Published by the channel on YouTube' },

    { id: 'mbc-three-parks', title: 'MBC — Three Parks: The Second Heart', client: 'MBC', year: '2021',
      category: 'Broadcast / Documentary', location: 'United Kingdom', roles: 'UK Segment Director & Cinematographer',
      personalContribution: 'Direction and camera for the UK segments only.',
      description: 'A documentary series for the Korean broadcaster MBC. I directed and shot the UK segments. I did not direct the programme as a whole.',
      thumbnail: '', ratio: [16, 9], film: '', links: [], credits: [['UK Segment Director, Cinematographer', 'Kyung Jo Min']],
      tags: ['broadcast', 'sport'], featured: true, displayOrder: 6, publicationStatus: 'needs-media', rightsStatus: 'No footage supplied yet' },

    { id: 'jtbc-talk-pawon', title: 'JTBC — Talk Pawon 25 O’Clock', client: 'JTBC', year: '',
      category: 'Broadcast / Travel', location: 'Sweden, the Netherlands, France, Spain, Portugal', roles: 'Location Director & Camera Operator',
      personalContribution: 'Directing on location and operating camera.',
      description: 'Location shoots for the JTBC programme 톡파원 25시 across five European countries, working solo or with a small crew.',
      thumbnail: '', ratio: [16, 9], film: '', links: [], credits: [['Location Director, Camera Operator', 'Kyung Jo Min']],
      tags: ['broadcast'], featured: true, displayOrder: 7, publicationStatus: 'needs-media', rightsStatus: 'No footage supplied yet' },

    { id: 'ai-animated-biography', title: 'AI-assisted Animated Biography', client: 'Yang Hyang-ja campaign', year: '2026',
      category: 'Animation / AI-assisted production', location: 'South Korea', roles: 'Director',
      personalContribution: 'Direction of all five episodes.',
      description: 'A five-part AI-assisted animated series made for the 2026 Gyeonggi governor campaign. I directed the series. The animation itself was produced with a team, not generated by me alone.',
      thumbnail: 'p-anime', ratio: [1280, 684], film: 'film-anime.mp4', filmRatio: [16, 9],
      links: [], credits: [['Director', 'Kyung Jo Min']],
      tags: ['ai', 'producer'], featured: true, displayOrder: 8, publicationStatus: 'published', rightsStatus: 'Campaign material' }
  ],

  /* Photographs Jo took. A frame pulled from a film would carry still: true and be labelled Film still. */
  photos: [
    { src: 's01', w: 1440, h: 1723, set: 'bayern', cat: 'sports' }, { src: 's02', w: 1920, h: 1283, set: 'bayern', cat: 'sports' },
    { src: 's09', w: 1920, h: 1280, set: 'roma', cat: 'sports' }, { src: 's03', w: 1920, h: 1280, set: 'bayern', cat: 'sports' },
    { src: 's11', w: 1442, h: 1920, set: 'elfsborg', cat: 'sports' }, { src: 's04', w: 1920, h: 1283, set: 'bayern', cat: 'sports' },
    { src: 's10', w: 1920, h: 1280, set: 'roma', cat: 'sports' }, { src: 's05', w: 1920, h: 1281, set: 'bayern', cat: 'sports' },
    { src: 's12', w: 1920, h: 1280, set: 'elfsborg', cat: 'sports' }, { src: 's06', w: 1920, h: 1280, set: 'bayern', cat: 'sports' },
    { src: 's13', w: 1920, h: 1280, set: 'elfsborg', cat: 'sports' }, { src: 's07', w: 1920, h: 1281, set: 'bayern', cat: 'sports' },
    { src: 's15', w: 1920, h: 1280, set: 'training', cat: 'sports' }, { src: 's08', w: 1920, h: 1280, set: 'bayern', cat: 'sports' },
    { src: 's14', w: 1920, h: 1280, set: 'elfsborg', cat: 'sports' },
    { src: 'f01', w: 1920, h: 1080, set: 'aprvd', cat: 'fashion' }, { src: 'f02', w: 1920, h: 1280, set: 'aprvd', cat: 'fashion' }, { src: 'f03', w: 1920, h: 1080, set: 'aprvd', cat: 'fashion' }
  ],
  photoSets: {
    bayern: { title: 'Tottenham Hotspur v Bayern Munich', place: 'Tottenham Hotspur Stadium, London', date: '10 August 2024', credit: 'Commissioned photographer, Sports Chosun',
      link: ['Published credit, Sports Chosun', 'https://www.sportschosun.com/football/2024-08-11/202408110100086330011433'] },
    roma: { title: 'Tottenham Hotspur v AS Roma', place: 'UEFA Europa League, London', date: '', credit: 'Photographer' },
    elfsborg: { title: 'Tottenham Hotspur v IF Elfsborg', place: 'UEFA Europa League, London', date: '', credit: 'Photographer' },
    training: { title: 'Tottenham Hotspur, open training', place: 'London', date: '', credit: 'Photographer' },
    aprvd: { title: 'APPRVD London pop-up', place: 'London', date: '', credit: 'Photographer' }
  },
  photoCategories: [['sports', 'Sports'], ['fashion', 'Fashion & Lifestyle']],   // Commercial & Product and Behind the Scenes appear once they have pictures

  /* Role pages: same data, different order. /jo/sport or #sport picks one. */
  views: {
    commercial: { label: 'Commercial, brand and lifestyle', tags: ['commercial', 'fashion'] },
    sport: { label: 'Sports production', tags: ['sport'], photosFirst: true },
    broadcast: { label: 'Broadcast and documentary', tags: ['broadcast'] },
    producer: { label: 'Creative producer', tags: ['producer'] },
    ai: { label: 'AI-assisted production', tags: ['ai'] },
    photography: { label: 'Photography', tags: [], photosFirst: true }
  }
};
