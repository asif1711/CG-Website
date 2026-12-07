import annualLunch2026Cover from '../../assets/images/annual_lunch_2026_cover_1796621002329.webp';

export interface GalleryAlbum {
  id: string;
  index: string;
  title: string;
  url: string;
  image: string;
  imagePosition?: string;
}

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: 'annual-lunch-2026',
    index: '01',
    title: 'Annual Lunch 2026',
    url: 'https://photos.app.goo.gl/M88V3b5oPeY6cksV9',
    image: annualLunch2026Cover,
    imagePosition: 'object-center',
  },
  {
    id: 'avec-2026',
    index: '02',
    title: 'AVEC 2026',
    url: 'https://photos.app.goo.gl/csdATmnWX2zTJBCF8',
    image:
      'https://lh3.googleusercontent.com/pw/AP1GczMgvujOCab_V3pV4wcx2o3nsoyyY-evhruS_dZv7xaGSaL8GzIqWTUwHciHtbnKC_cYjvNJN9vMe1PTskKYRdQq3DJnAntN2BlZurP8wNKPq3WjYTw=w1600-h900-p-k',
    imagePosition: 'object-center',
  },
  {
    id: 'avec-2026-bts-highlights',
    index: '03',
    title: 'AVEC 2026 Behind the Scenes & Highlights',
    url: 'https://photos.app.goo.gl/qSy8nGNTbdaNMTVf7',
    image:
      'https://mycg.chelsongordon.com/wp-content/uploads/2026/05/P1079171-scaled.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'avec-2026-shooting-bts',
    index: '04',
    title: 'AVEC 2026 Shooting (Behind the scenes)',
    url: 'https://photos.app.goo.gl/W1FyAB6XAWcWLjSk8',
    image:
      'https://mycg.chelsongordon.com/wp-content/uploads/2026/04/P1002452-1-scaled.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'cg-sports-club',
    index: '05',
    title: 'CG Sports Club',
    url: 'https://photos.app.goo.gl/YMoGZfGppzws8FDs7',
    image:
      'https://lh3.googleusercontent.com/pw/AP1GczOytg7AS3c4CX2p2MC7oev_6BY1qmWevNY4GZEtr_MoA8_ejg-7n3LdZcmna7ZgXbmbrGEAYNzKD1-F5FsZ-FjjXrQymfpUNqCPJwRLDVmrb74EXHw=w1600-h900-p-k',
    imagePosition: 'object-center',
  },
  {
    id: 'annual-lunch-2025',
    index: '06',
    title: 'Annual Lunch 2025',
    url: 'https://photos.app.goo.gl/NE99A5B5xgS4cCqr6',
    image:
      'https://lh3.googleusercontent.com/pw/AP1GczOkStROkz-9O-GfPXVKz2RswfmiXcgCZGPRQLsc8lQeC-O1_ul5-w8tYvJK2iXfZso3QBQX0KQQn8g04FOrMiE2NPhIYgVRPcOvI1NIEvcdmbLKYjo=w1600-h900-p-k',
    imagePosition: 'object-center',
  },
  {
    id: 'grand-opening-2025',
    index: '07',
    title: 'Grand Opening 2025',
    url: 'https://photos.app.goo.gl/zCALgag8XiwAFBQk6',
    image:
      'https://mycg.chelsongordon.com/wp-content/uploads/2025/10/P1022381-scaled.jpg',
    imagePosition: 'object-center',
  },
];
