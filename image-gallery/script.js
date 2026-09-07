/* ==========================================================================
   LUMIÈRE GALLERY — Gallery Logic & Interactive Features
   ========================================================================== */

// ---- Curated High-Resolution Photography Dataset ----
const GALLERY_DATA = [
  {
    id: 1,
    title: 'Alpine Mist at Dawn',
    category: 'nature',
    location: 'Dolomites, Italy',
    photographer: 'Elena Rostova',
    camera: 'Sony A7R V • 24-70mm f/2.8 GM II',
    aperture: 'f/4.0',
    shutter: '1/320s',
    iso: '100',
    focal: '35mm',
    date: '2026-05-14',
    likesCount: 142,
    narrative: 'A heavy morning blanket of vapor gently spilling over the sharp limestone peaks just as the first amber sunrays pierced the ridgeline.',
    tags: ['Mountain', 'Sunrise', 'Mist', 'Landscape'],
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 2,
    title: 'Brutalist Spiral Ascent',
    category: 'architecture',
    location: 'Copenhagen, Denmark',
    photographer: 'Søren Lindqvist',
    camera: 'Fujifilm GFX 100S • 23mm f/4',
    aperture: 'f/8.0',
    shutter: '1/60s',
    iso: '200',
    focal: '23mm',
    date: '2026-03-22',
    likesCount: 98,
    narrative: 'Monolithic raw concrete curves framing negative space in mathematical harmony. Captured in overcast diffused skylight.',
    tags: ['Brutalism', 'Geometric', 'Staircase', 'Minimalism'],
    src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 3,
    title: 'Arctic Fox in Snowdrift',
    category: 'wildlife',
    location: 'Svalbard, Norway',
    photographer: 'Freja Møller',
    camera: 'Canon EOS R5 • 400mm f/2.8L IS',
    aperture: 'f/2.8',
    shutter: '1/2000s',
    iso: '400',
    focal: '400mm',
    date: '2026-01-18',
    likesCount: 230,
    narrative: 'Curled against sub-zero polar winds, this winter-coated fox paused for an intimate fraction of a second before vanishing into white.',
    tags: ['Arctic', 'Fox', 'Winter', 'Polar'],
    src: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 4,
    title: 'Kyoto Lantern Alleyway',
    category: 'travel',
    location: 'Gion, Kyoto, Japan',
    photographer: 'Kenji Takahashi',
    camera: 'Leica M11 • Summilux 35mm f/1.4',
    aperture: 'f/1.4',
    shutter: '1/125s',
    iso: '800',
    focal: '35mm',
    date: '2026-04-02',
    likesCount: 184,
    narrative: 'Rain-slicked cobblestones reflecting warm paper lantern glows in the historic preservation quarter at blue hour.',
    tags: ['Kyoto', 'Night', 'Japan', 'Street'],
    src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 5,
    title: 'Cosmic Arch over Desert',
    category: 'astro',
    location: 'Joshua Tree, USA',
    photographer: 'Marcus Sterling',
    camera: 'Sony A1 • 14mm f/1.8 GM',
    aperture: 'f/1.8',
    shutter: '20s (Tracked)',
    iso: '1600',
    focal: '14mm',
    date: '2026-06-11',
    likesCount: 310,
    narrative: 'The galactic core arcing across an ancient monolithic granite outcrop in total Bortle Class 1 dark skies.',
    tags: ['Milky Way', 'Night Sky', 'Desert', 'Stars'],
    src: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 6,
    title: 'Autumn Canopy Reflections',
    category: 'nature',
    location: 'Lake Bled, Slovenia',
    photographer: 'Elena Rostova',
    camera: 'Nikon Z8 • 70-200mm f/2.8 VR S',
    aperture: 'f/5.6',
    shutter: '1/250s',
    iso: '160',
    focal: '85mm',
    date: '2025-10-29',
    likesCount: 115,
    narrative: 'Rich ochre and scarlet beech foliage mirrored on still glacial water during mid-morning calm.',
    tags: ['Autumn', 'Foliage', 'Lake', 'Trees'],
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 7,
    title: 'Glass Facade Geometry',
    category: 'architecture',
    location: 'Tokyo, Japan',
    photographer: 'Kenji Takahashi',
    camera: 'Sony A7R V • 16-35mm f/2.8 GM',
    aperture: 'f/9.0',
    shutter: '1/400s',
    iso: '100',
    focal: '20mm',
    date: '2026-02-14',
    likesCount: 76,
    narrative: 'Interlocking structural glass prisms mirroring the shifting azure midday sky in Ginza.',
    tags: ['Glass', 'Modern', 'Urban', 'Abstract'],
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 8,
    title: 'Golden Eagle in Gliding Flight',
    category: 'wildlife',
    location: 'Scottish Highlands, UK',
    photographer: 'Callum MacLeod',
    camera: 'Canon EOS R3 • 600mm f/4L IS III',
    aperture: 'f/4.0',
    shutter: '1/3200s',
    iso: '640',
    focal: '600mm',
    date: '2026-05-20',
    likesCount: 195,
    narrative: 'Soaring effortlessly on thermal updrafts over heather-covered crags before diving towards the glen.',
    tags: ['Eagle', 'Bird', 'Raptor', 'Highlands'],
    src: 'https://images.unsplash.com/photo-1618083707368-b3823daa2726?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1618083707368-b3823daa2726?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 9,
    title: 'Amalfi Coast Twilight',
    category: 'travel',
    location: 'Positano, Italy',
    photographer: 'Matteo Bellini',
    camera: 'Fujifilm X-T5 • 16-55mm f/2.8',
    aperture: 'f/6.3',
    shutter: '2.5s',
    iso: '125',
    focal: '28mm',
    date: '2026-07-04',
    likesCount: 260,
    narrative: 'Pastel cliffside villas cascading into the Tyrrhenian Sea as dusk lights begin to illuminate the coastline.',
    tags: ['Coast', 'Positano', 'Mediterranean', 'Sunset'],
    src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 10,
    title: 'Emerald Glacial Basin',
    category: 'nature',
    location: 'Banff National Park, Canada',
    photographer: 'Sarah Jenkins',
    camera: 'Hasselblad X2D 100C • 38mm f/2.5',
    aperture: 'f/8.0',
    shutter: '1/125s',
    iso: '64',
    focal: '38mm',
    date: '2025-08-19',
    likesCount: 220,
    narrative: 'Rock flour suspended in meltwater creating an ethereal turquoise expanse against towering coniferous shores.',
    tags: ['Lake', 'Glacier', 'Banff', 'Turquoise'],
    src: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 11,
    title: 'Neo-Gothic Cathedral Vault',
    category: 'architecture',
    location: 'Prague, Czech Republic',
    photographer: 'Jan Novák',
    camera: 'Sony A7R IV • 12-24mm f/2.8 GM',
    aperture: 'f/5.6',
    shutter: '1/30s',
    iso: '800',
    focal: '14mm',
    date: '2026-03-01',
    likesCount: 138,
    narrative: 'Intricate rib vaults reaching toward heavenly heights with fractured stained-glass jewel tones brushing stone pillars.',
    tags: ['Cathedral', 'Gothic', 'Vault', 'Historic'],
    src: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 12,
    title: 'Barn Owl in Twilight Hover',
    category: 'wildlife',
    location: 'Norfolk Broads, UK',
    photographer: 'Callum MacLeod',
    camera: 'Nikon Z9 • 400mm f/4.5 VR S',
    aperture: 'f/4.5',
    shutter: '1/1600s',
    iso: '1600',
    focal: '400mm',
    date: '2026-06-08',
    likesCount: 205,
    narrative: 'Silent wingbeats quartering a meadow at dusk, glowing ghostly white against tall reed beds.',
    tags: ['Owl', 'Bird of Prey', 'Flight', 'Twilight'],
    src: 'https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 13,
    title: 'Aurora Borealis Over Fjord',
    category: 'astro',
    location: 'Lofoten Islands, Norway',
    photographer: 'Freja Møller',
    camera: 'Sony A7S III • 20mm f/1.8 G',
    aperture: 'f/1.8',
    shutter: '6s',
    iso: '3200',
    focal: '20mm',
    date: '2026-02-28',
    likesCount: 380,
    narrative: 'Vibrant curtains of solar plasma dancing green and violet over snow-capped ocean spires.',
    tags: ['Northern Lights', 'Aurora', 'Fjord', 'Lofoten'],
    src: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 14,
    title: 'Sahara Starry Dunes',
    category: 'travel',
    location: 'Erg Chebbi, Morocco',
    photographer: 'Youssef Benali',
    camera: 'Canon EOS R5 • 24-70mm f/2.8L',
    aperture: 'f/2.8',
    shutter: '15s',
    iso: '2500',
    focal: '24mm',
    date: '2025-11-12',
    likesCount: 167,
    narrative: 'Wind-sculpted sand ripples glowing under starlight with solitary nomad footsteps disappearing in the expanse.',
    tags: ['Desert', 'Dunes', 'Morocco', 'Stars'],
    src: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 15,
    title: 'Misty Redwood Sanctuary',
    category: 'nature',
    location: 'California, USA',
    photographer: 'Sarah Jenkins',
    camera: 'Sony A7R V • 24-105mm f/4 G',
    aperture: 'f/8.0',
    shutter: '1/40s',
    iso: '200',
    focal: '45mm',
    date: '2026-04-18',
    likesCount: 178,
    narrative: 'Ancient sequoia giants pierced by god rays filter through oceanic morning fog blankets.',
    tags: ['Forest', 'Redwoods', 'Fog', 'Light Rays'],
    src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 16,
    title: 'Monolithic Museum Curves',
    category: 'architecture',
    location: 'Bilbao, Spain',
    photographer: 'Carlos Mendoza',
    camera: 'Leica SL2 • 24-90mm f/2.8-4',
    aperture: 'f/11',
    shutter: '1/500s',
    iso: '100',
    focal: '35mm',
    date: '2026-05-09',
    likesCount: 92,
    narrative: 'Titanium and limestone curves reflecting golden hour light on the Nervión river estuary.',
    tags: ['Modern', 'Titanium', 'Museum', 'Spain'],
    src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 17,
    title: 'Leopard in Golden Acacia Light',
    category: 'wildlife',
    location: 'Serengeti, Tanzania',
    photographer: 'Amina Kimaro',
    camera: 'Nikon Z9 • 500mm f/4 VR',
    aperture: 'f/4.0',
    shutter: '1/2500s',
    iso: '500',
    focal: '500mm',
    date: '2026-01-30',
    likesCount: 275,
    narrative: 'Resting on a massive branch after a successful hunt, observing the vast golden savannah below.',
    tags: ['Leopard', 'Safari', 'Serengeti', 'Big Cat'],
    src: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 18,
    title: 'Havana Classic Cruiser',
    category: 'travel',
    location: 'Havana, Cuba',
    photographer: 'Mateo Bellini',
    camera: 'Fujifilm X100V • 23mm f/2',
    aperture: 'f/2.8',
    shutter: '1/800s',
    iso: '160',
    focal: '23mm',
    date: '2026-03-15',
    likesCount: 154,
    narrative: 'A vintage 1957 turquoise cruiser gliding along the sun-drenched colonial facades of the Malecón.',
    tags: ['Havana', 'Vintage Car', 'Cuba', 'Street'],
    src: 'https://images.unsplash.com/photo-1500259571355-332da5cb07aa?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1500259571355-332da5cb07aa?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 19,
    title: 'Deep Orion Nebula Cloud',
    category: 'astro',
    location: 'Teide Observatory, Tenerife',
    photographer: 'Marcus Sterling',
    camera: 'Takahashi FSQ-106ED • ZWO ASI6200MM',
    aperture: 'f/5.0',
    shutter: '12hr Integration',
    iso: 'Gain 100',
    focal: '530mm',
    date: '2025-12-20',
    likesCount: 340,
    narrative: 'Stellar nursery glowing in hydrogen-alpha and oxygen-III emissions across 1,344 light years of cosmic dust.',
    tags: ['Nebula', 'Orion', 'Deep Sky', 'Astrophotography'],
    src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 20,
    title: 'Glacial Ice Cave Azure',
    category: 'nature',
    location: 'Vatnajökull, Iceland',
    photographer: 'Freja Møller',
    camera: 'Sony A1 • 12-24mm f/2.8 GM',
    aperture: 'f/6.3',
    shutter: '1/20s',
    iso: '200',
    focal: '16mm',
    date: '2026-02-10',
    likesCount: 245,
    narrative: 'Thousand-year-old compressed ice creating a crystalline cathedral of deep sapphire hues under daylight.',
    tags: ['Ice Cave', 'Glacier', 'Iceland', 'Blue'],
    src: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 21,
    title: 'Minimalist Concrete Skylight',
    category: 'architecture',
    location: 'Zurich, Switzerland',
    photographer: 'Søren Lindqvist',
    camera: 'Fujifilm GFX 100S • 45mm f/2.8',
    aperture: 'f/11',
    shutter: '1/125s',
    iso: '100',
    focal: '45mm',
    date: '2026-04-12',
    likesCount: 88,
    narrative: 'Razor-sharp geometry intersecting natural directional zenith illumination.',
    tags: ['Architecture', 'Skylight', 'Minimalism', 'Swiss'],
    src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 22,
    title: 'Humpback Breach at Sunset',
    category: 'wildlife',
    location: 'Monterey Bay, California',
    photographer: 'Sarah Jenkins',
    camera: 'Canon EOS R5 • 100-500mm f/4.5-7.1L',
    aperture: 'f/5.6',
    shutter: '1/2000s',
    iso: '800',
    focal: '300mm',
    date: '2026-07-22',
    likesCount: 290,
    narrative: 'Forty tons of marine majesty bursting through golden ocean swells as the sun touched the Pacific horizon.',
    tags: ['Whale', 'Ocean', 'Sunset', 'Marine Life'],
    src: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 23,
    title: 'Santorini Blue Domes',
    category: 'travel',
    location: 'Oia, Santorini, Greece',
    photographer: 'Matteo Bellini',
    camera: 'Sony A7R V • 24-70mm f/2.8 GM II',
    aperture: 'f/8.0',
    shutter: '1/500s',
    iso: '100',
    focal: '35mm',
    date: '2026-06-18',
    likesCount: 198,
    narrative: 'Iconic whitewashed cubic chapels contrasting brilliantly with the deep cobalt Aegean caldera.',
    tags: ['Greece', 'Santorini', 'Islands', 'Architecture'],
    src: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 24,
    title: 'Meteor Streak Over Mount Fuji',
    category: 'astro',
    location: 'Lake Kawaguchi, Japan',
    photographer: 'Kenji Takahashi',
    camera: 'Sony A7S III • 24mm f/1.4 GM',
    aperture: 'f/1.4',
    shutter: '10s',
    iso: '1600',
    focal: '24mm',
    date: '2026-08-12',
    likesCount: 365,
    narrative: 'A bright Perseid fireball leaving a persistent green ionized trail over the snowcapped silhouette of Fuji-san.',
    tags: ['Fuji', 'Meteor', 'Perseids', 'Japan'],
    src: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=200&auto=format&fit=crop&q=70'
  },
  // ---- New Images (25-36) ----
  {
    id: 25,
    title: 'Venetian Canal at Dusk',
    category: 'travel',
    location: 'Venice, Italy',
    photographer: 'Matteo Bellini',
    camera: 'Fujifilm X-T5 • 23mm f/1.4',
    aperture: 'f/2.0',
    shutter: '1/60s',
    iso: '400',
    focal: '23mm',
    date: '2026-04-28',
    likesCount: 215,
    narrative: 'Gondolas gently swaying in the amber glow of street lanterns reflected on still canal waters as twilight settles over the Rialto.',
    tags: ['Venice', 'Canal', 'Italy', 'Evening'],
    src: 'https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 26,
    title: 'Lavender Fields at Golden Hour',
    category: 'nature',
    location: 'Provence, France',
    photographer: 'Elena Rostova',
    camera: 'Sony A7R V • 35mm f/1.4 GM',
    aperture: 'f/2.8',
    shutter: '1/1000s',
    iso: '100',
    focal: '35mm',
    date: '2026-06-22',
    likesCount: 320,
    narrative: 'Endless rows of purple lavender stretching toward the horizon, perfuming the warm Mediterranean air in late June.',
    tags: ['Lavender', 'Provence', 'France', 'Golden Hour'],
    src: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 27,
    title: 'Spiral Staircase of Light',
    category: 'architecture',
    location: 'Vatican City',
    photographer: 'Carlos Mendoza',
    camera: 'Canon EOS R5 • 15-35mm f/2.8L',
    aperture: 'f/5.6',
    shutter: '1/15s',
    iso: '640',
    focal: '15mm',
    date: '2026-03-08',
    likesCount: 190,
    narrative: 'The Bramante Staircase spiraling into infinity, bathed in divine natural light from the skylight above.',
    tags: ['Spiral', 'Staircase', 'Vatican', 'Renaissance'],
    src: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 28,
    title: 'Elephant at Watering Hole',
    category: 'wildlife',
    location: 'Etosha, Namibia',
    photographer: 'Amina Kimaro',
    camera: 'Nikon Z9 • 200-400mm f/4 VR',
    aperture: 'f/4.0',
    shutter: '1/1250s',
    iso: '320',
    focal: '300mm',
    date: '2026-05-15',
    likesCount: 248,
    narrative: 'A solitary bull elephant drinking from a desert pan under the vast African sky, reflected in the still water.',
    tags: ['Elephant', 'Africa', 'Safari', 'Water'],
    src: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 29,
    title: 'Nordic Lighthouse Solitude',
    category: 'travel',
    location: 'Faroe Islands, Denmark',
    photographer: 'Søren Lindqvist',
    camera: 'Hasselblad X2D 100C • 21mm f/4',
    aperture: 'f/8.0',
    shutter: '1/250s',
    iso: '100',
    focal: '21mm',
    date: '2026-07-10',
    likesCount: 176,
    narrative: 'A lone lighthouse perched on dramatic sea cliffs, defying the relentless North Atlantic storms.',
    tags: ['Lighthouse', 'Faroe', 'Nordic', 'Dramatic'],
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 30,
    title: 'Saturn Ring Detail',
    category: 'astro',
    location: 'Atacama Desert, Chile',
    photographer: 'Marcus Sterling',
    camera: 'PlaneWave CDK14 • ZWO ASI174MM',
    aperture: 'f/7.2',
    shutter: '45min Stack',
    iso: 'Gain 200',
    focal: '2500mm',
    date: '2026-06-05',
    likesCount: 285,
    narrative: 'Cassini division clearly resolved in exceptional seeing conditions at 5,000 meters altitude in the driest desert on Earth.',
    tags: ['Saturn', 'Planet', 'Rings', 'Telescope'],
    src: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 31,
    title: 'Cherry Blossom Canopy',
    category: 'nature',
    location: 'Tokyo, Japan',
    photographer: 'Kenji Takahashi',
    camera: 'Leica M11 • 50mm f/1.4',
    aperture: 'f/2.0',
    shutter: '1/2000s',
    iso: '100',
    focal: '50mm',
    date: '2026-03-28',
    likesCount: 295,
    narrative: 'Ethereal sakura petals drifting through soft morning light along the Meguro River, painting the air in shades of blush.',
    tags: ['Sakura', 'Cherry Blossom', 'Japan', 'Spring'],
    src: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 32,
    title: 'Art Deco Tower Detail',
    category: 'architecture',
    location: 'New York City, USA',
    photographer: 'Sarah Jenkins',
    camera: 'Sony A7R V • 70-200mm f/2.8 GM II',
    aperture: 'f/5.6',
    shutter: '1/800s',
    iso: '100',
    focal: '135mm',
    date: '2026-02-20',
    likesCount: 125,
    narrative: 'Chrysler Building eagles and art deco ornaments gleaming in cold winter sunlight against an impossibly blue sky.',
    tags: ['Art Deco', 'Chrysler', 'New York', 'Skyscraper'],
    src: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 33,
    title: 'King Penguin Colony',
    category: 'wildlife',
    location: 'South Georgia Island',
    photographer: 'Freja Møller',
    camera: 'Canon EOS R3 • 100-400mm f/4.5-5.6L',
    aperture: 'f/5.6',
    shutter: '1/1000s',
    iso: '400',
    focal: '200mm',
    date: '2026-01-05',
    likesCount: 210,
    narrative: 'Thousands of king penguins huddled in their breeding colony, a living tapestry of orange, white and grey against glacial moraines.',
    tags: ['Penguin', 'Antarctic', 'Colony', 'Wildlife'],
    src: 'https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 34,
    title: 'Bagan Temples at Sunrise',
    category: 'travel',
    location: 'Bagan, Myanmar',
    photographer: 'Youssef Benali',
    camera: 'Fujifilm GFX 100S • 32-64mm f/4',
    aperture: 'f/8.0',
    shutter: '1/250s',
    iso: '200',
    focal: '45mm',
    date: '2025-12-15',
    likesCount: 340,
    narrative: 'Over two thousand ancient pagodas emerging from morning mist, bathed in warm amber light as hot air balloons drift silently above.',
    tags: ['Bagan', 'Temple', 'Myanmar', 'Sunrise'],
    src: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 35,
    title: 'Tropical Waterfall Cascade',
    category: 'nature',
    location: 'Bali, Indonesia',
    photographer: 'Amina Kimaro',
    camera: 'Sony A7R V • 16-35mm f/2.8 GM',
    aperture: 'f/11',
    shutter: '0.5s',
    iso: '100',
    focal: '24mm',
    date: '2026-05-02',
    likesCount: 185,
    narrative: 'A hidden jungle waterfall plunging into an emerald pool, surrounded by lush tropical vegetation and moss-covered volcanic rock.',
    tags: ['Waterfall', 'Bali', 'Tropical', 'Jungle'],
    src: 'https://images.unsplash.com/photo-1494472155656-f34e81b17ddc?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1494472155656-f34e81b17ddc?w=200&auto=format&fit=crop&q=70'
  },
  {
    id: 36,
    title: 'Andromeda Galaxy Portrait',
    category: 'astro',
    location: 'La Palma, Canary Islands',
    photographer: 'Marcus Sterling',
    camera: 'Celestron RASA 8 • ZWO ASI2600MC',
    aperture: 'f/2.0',
    shutter: '8hr Integration',
    iso: 'Gain 100',
    focal: '400mm',
    date: '2026-09-01',
    likesCount: 405,
    narrative: 'Our nearest major galactic neighbor spanning over 3 degrees of sky, captured in incredible detail from one of Earth\'s darkest sites.',
    tags: ['Andromeda', 'Galaxy', 'Deep Sky', 'Telescope'],
    src: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=200&auto=format&fit=crop&q=70'
  }
].map(item => ({
  ...item,
  number: String(item.id).padStart(3, '0')
}));

const CATEGORIES = [
  { key: 'all', label: 'All Curations' },
  { key: 'nature', label: 'Nature & Landscape' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'wildlife', label: 'Wildlife' },
  { key: 'travel', label: 'Travel & Journeys' },
  { key: 'astro', label: 'Astrophotography' },
  { key: 'favorites', label: 'Liked ♥' }
];

// ---- Application State ----
const STATE = {
  activeCategory: 'all',
  activeTone: 'normal',
  searchQuery: '',
  activeSort: 'featured',
  activeLayout: 'grid',
  theme: localStorage.getItem('fn_theme') || 'dark',
  favorites: new Set(JSON.parse(localStorage.getItem('fn_favorites') || '[]')),
  
  // Lightbox State
  lightboxIndex: 0,
  isLightboxOpen: false,
  isSlideshow: false,
  slideshowTimer: null,
  isInfoOpen: false,
  zoomLevel: 1.0,
  pan: { x: 0, y: 0 },
  isDragging: false,
  dragStart: { x: 0, y: 0 }
};

// ---- DOM Elements ----
const DOM = {
  html: document.documentElement,
  filterBar: document.getElementById('filter-bar'),
  gallery: document.getElementById('gallery'),
  galleryContainer: document.getElementById('gallery-container'),
  emptyState: document.getElementById('gallery-empty-state'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),
  searchInput: document.getElementById('search-input'),
  searchClearBtn: document.getElementById('search-clear-btn'),
  tonePills: document.getElementById('tone-pills'),
  sortSelect: document.getElementById('sort-select'),
  layoutBtns: document.querySelectorAll('.layout-btn'),
  themeToggle: document.getElementById('theme-toggle'),
  headerFavCount: document.getElementById('header-fav-count'),
  favQuickBtn: document.getElementById('favorites-quick-btn'),
  filterStatusRow: document.getElementById('filter-status-row'),
  statusText: document.getElementById('status-text'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  toastContainer: document.getElementById('toast-container'),

  // Lightbox Elements
  lightbox: document.getElementById('lightbox'),
  lightboxStage: document.getElementById('lightbox-stage'),
  lightboxImgWrapper: document.getElementById('lightbox-img-wrapper'),
  lightboxImage: document.getElementById('lightbox-image'),
  lightboxBadge: document.getElementById('lightbox-badge'),
  lightboxCategoryTag: document.getElementById('lightbox-category-tag'),
  lightboxTitle: document.getElementById('lightbox-title'),
  lightboxLocation: document.getElementById('lightbox-location'),
  lightboxCounter: document.getElementById('lightbox-counter'),
  lightboxClose: document.getElementById('lightbox-close'),
  lightboxPrev: document.getElementById('lightbox-prev'),
  lightboxNext: document.getElementById('lightbox-next'),
  lightboxSlideshow: document.getElementById('lightbox-slideshow'),
  slideshowProgress: document.getElementById('slideshow-progress'),
  lightboxZoomIn: document.getElementById('lightbox-zoom-in'),
  lightboxZoomOut: document.getElementById('lightbox-zoom-out'),
  lightboxZoomReset: document.getElementById('lightbox-zoom-reset'),
  lightboxFavoriteBtn: document.getElementById('lightbox-favorite-btn'),
  lightboxInfoBtn: document.getElementById('lightbox-info-btn'),
  lightboxFullscreen: document.getElementById('lightbox-fullscreen'),
  lightboxShare: document.getElementById('lightbox-share'),
  lightboxDownload: document.getElementById('lightbox-download'),
  lightboxThumbnailsTrack: document.getElementById('lightbox-thumbnails-track'),

  // EXIF Drawer Elements
  lightboxInfoDrawer: document.getElementById('lightbox-info-drawer'),
  drawerCloseBtn: document.getElementById('drawer-close-btn'),
  drawerTitle: document.getElementById('drawer-title'),
  drawerLocation: document.getElementById('drawer-location'),
  drawerPhotographer: document.getElementById('drawer-photographer'),
  drawerCamera: document.getElementById('drawer-camera'),
  drawerAperture: document.getElementById('drawer-aperture'),
  drawerShutter: document.getElementById('drawer-shutter'),
  drawerIso: document.getElementById('drawer-iso'),
  drawerFocal: document.getElementById('drawer-focal'),
  drawerNarrative: document.getElementById('drawer-narrative'),
  drawerTags: document.getElementById('drawer-tags')
};

// ---- Filtering & Sorting Logic ----
function getFilteredImages() {
  let list = GALLERY_DATA.slice();

  // 1. Category Filter
  if (STATE.activeCategory === 'favorites') {
    list = list.filter(item => STATE.favorites.has(item.id));
  } else if (STATE.activeCategory !== 'all') {
    list = list.filter(item => item.category === STATE.activeCategory);
  }

  // 2. Search Filter
  if (STATE.searchQuery.trim() !== '') {
    const q = STATE.searchQuery.toLowerCase().trim();
    list = list.filter(item => {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchLocation = item.location.toLowerCase().includes(q);
      const matchPhotographer = item.photographer.toLowerCase().includes(q);
      const matchCamera = item.camera.toLowerCase().includes(q);
      const matchCategory = item.category.toLowerCase().includes(q);
      const matchTags = item.tags.some(tag => tag.toLowerCase().includes(q));
      return matchTitle || matchLocation || matchPhotographer || matchCamera || matchCategory || matchTags;
    });
  }

  // 3. Sorting
  if (STATE.activeSort === 'newest') {
    list.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (STATE.activeSort === 'likes') {
    list.sort((a, b) => {
      const aLikes = a.likesCount + (STATE.favorites.has(a.id) ? 1 : 0);
      const bLikes = b.likesCount + (STATE.favorites.has(b.id) ? 1 : 0);
      return bLikes - aLikes;
    });
  } else if (STATE.activeSort === 'title-asc') {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }

  return list;
}

// ---- Render Gallery ----
function renderGallery(animate = true) {
  const visibleImages = getFilteredImages();

  // Update Stats & Counters
  DOM.headerFavCount.textContent = STATE.favorites.size;

  // Filter Status Notification Row
  const isFiltered = STATE.activeCategory !== 'all' || STATE.searchQuery.trim() !== '';
  if (isFiltered) {
    DOM.filterStatusRow.style.display = 'flex';
    DOM.statusText.textContent = `Showing ${visibleImages.length} frame${visibleImages.length === 1 ? '' : 's'} for current filters`;
  } else {
    DOM.filterStatusRow.style.display = 'none';
  }

  // Handle Empty State
  if (visibleImages.length === 0) {
    DOM.gallery.innerHTML = '';
    DOM.emptyState.style.display = 'block';
    return;
  }
  DOM.emptyState.style.display = 'none';

  // Construct Cards HTML
  const cardsHtml = visibleImages.map(item => {
    const isLiked = STATE.favorites.has(item.id);
    return `
      <article class="gallery-item" data-id="${item.id}">
        <div class="gallery-card" tabindex="0" role="button" aria-label="Open ${item.title} in full view">
          <div class="gallery-card-frame">
            <img 
              class="gallery-card-img" 
              src="${item.src}" 
              alt="${item.title} — ${item.location}" 
              loading="lazy"
              decoding="async"
            >
            <!-- Card Top Bar Actions -->
            <div class="card-top-bar">
              <span class="card-category-badge">${item.category}</span>
              <div class="card-action-btns">
                <button class="card-icon-btn card-like-btn ${isLiked ? 'is-liked' : ''}" data-like-id="${item.id}" title="${isLiked ? 'Unlike' : 'Like'} Photo" aria-label="${isLiked ? 'Unlike' : 'Like'} photo">
                  <svg viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
                <button class="card-download-btn" data-download-id="${item.id}" title="Download Image" aria-label="Download ${item.title}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Card Bottom Metadata -->
            <div class="card-overlay">
              <span class="card-number-tag">No. ${item.number}</span>
              <h2 class="card-title">${item.title}</h2>
              <div class="card-meta-row">
                <span class="card-location">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  ${item.location}
                </span>
                <span class="card-camera">${item.focal}</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  if (animate) {
    DOM.gallery.classList.add('is-transitioning');
    setTimeout(() => {
      DOM.gallery.innerHTML = cardsHtml;
      DOM.gallery.classList.remove('is-transitioning');
    }, 150);
  } else {
    DOM.gallery.innerHTML = cardsHtml;
  }
}

// ---- Render Category Filter Tabs ----
function renderCategoryFilterTabs() {
  DOM.filterBar.innerHTML = CATEGORIES.map(cat => {
    let count = 0;
    if (cat.key === 'all') {
      count = GALLERY_DATA.length;
    } else if (cat.key === 'favorites') {
      count = STATE.favorites.size;
    } else {
      count = GALLERY_DATA.filter(i => i.category === cat.key).length;
    }

    const isActive = STATE.activeCategory === cat.key ? 'active' : '';
    return `
      <button class="category-tab-btn ${isActive}" data-category="${cat.key}">
        <span>${cat.label}</span>
        <span class="tab-count">${count}</span>
      </button>
    `;
  }).join('');
}

// ---- Toast Notification ----
function showToast(message, icon = '✨') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  DOM.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 250);
  }, 2400);
}

// ---- Toggle Favorites / Likes ----
function toggleFavorite(id) {
  const item = GALLERY_DATA.find(i => i.id === id);
  if (!item) return;

  if (STATE.favorites.has(id)) {
    STATE.favorites.delete(id);
    showToast(`Removed "${item.title}" from liked`, '💔');
  } else {
    STATE.favorites.add(id);
    showToast(`Saved "${item.title}" to liked collection`, '♥');
  }

  // Save to LocalStorage
  localStorage.setItem('fn_favorites', JSON.stringify(Array.from(STATE.favorites)));

  // Re-render UI components
  renderCategoryFilterTabs();
  renderGallery(false);
  updateLightboxFavoriteBtn();
}

function updateLightboxFavoriteBtn() {
  const visible = getFilteredImages();
  if (!visible.length) return;
  const current = visible[STATE.lightboxIndex];
  if (!current) return;

  const isLiked = STATE.favorites.has(current.id);
  if (isLiked) {
    DOM.lightboxFavoriteBtn.classList.add('is-liked');
    DOM.lightboxFavoriteBtn.title = 'Unlike Photo (L)';
  } else {
    DOM.lightboxFavoriteBtn.classList.remove('is-liked');
    DOM.lightboxFavoriteBtn.title = 'Like Photo (L)';
  }
}

// ---- Download Image ----
async function downloadImage(id) {
  const item = GALLERY_DATA.find(i => i.id === id);
  if (!item) return;

  showToast(`Downloading "${item.title}"...`, '⬇️');

  try {
    const response = await fetch(item.src, { mode: 'cors' });
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    // Clean filename: replace spaces with underscores, lowercase
    const filename = `lumiere_${item.title.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '_').toLowerCase()}.jpg`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    showToast(`"${item.title}" saved successfully!`, '✅');
  } catch (err) {
    // Fallback: open image in new tab for manual save
    window.open(item.src, '_blank');
    showToast('Opening image in new tab — right-click to save', '🔗');
  }
}

// ---- Lightbox Logic ----
function openLightbox(id) {
  const visible = getFilteredImages();
  const index = visible.findIndex(item => item.id === id);
  if (index === -1) return;

  STATE.lightboxIndex = index;
  STATE.isLightboxOpen = true;
  resetZoom();

  updateLightboxContent({ instant: true });
  renderLightboxThumbnails();

  DOM.lightbox.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  DOM.lightbox.focus();
}

function closeLightbox() {
  if (STATE.isSlideshow) stopSlideshow();
  closeInfoDrawer();
  resetZoom();

  STATE.isLightboxOpen = false;
  DOM.lightbox.classList.remove('is-open');
  document.body.style.overflow = '';
}

function updateLightboxContent({ instant = false } = {}) {
  const visible = getFilteredImages();
  if (visible.length === 0) {
    closeLightbox();
    return;
  }

  STATE.lightboxIndex = (STATE.lightboxIndex + visible.length) % visible.length;
  const item = visible[STATE.lightboxIndex];

  const update = () => {
    DOM.lightboxImage.src = item.src;
    DOM.lightboxImage.alt = `${item.title} — ${item.location}`;
    DOM.lightboxBadge.textContent = `No. ${item.number}`;
    DOM.lightboxCategoryTag.textContent = item.category.toUpperCase();
    DOM.lightboxTitle.textContent = item.title;
    DOM.lightboxLocation.textContent = `📍 ${item.location}`;
    DOM.lightboxCounter.textContent = `${STATE.lightboxIndex + 1} / ${visible.length}`;

    updateDrawerInfo(item);
    updateLightboxFavoriteBtn();
    highlightActiveThumbnail();

    DOM.lightboxImage.classList.remove('fading');
  };

  if (instant) {
    update();
  } else {
    DOM.lightboxImage.classList.add('fading');
    setTimeout(update, 140);
  }
}

function updateDrawerInfo(item) {
  DOM.drawerTitle.textContent = item.title;
  DOM.drawerLocation.textContent = item.location;
  DOM.drawerPhotographer.textContent = item.photographer;
  DOM.drawerCamera.textContent = item.camera;
  DOM.drawerAperture.textContent = item.aperture;
  DOM.drawerShutter.textContent = item.shutter;
  DOM.drawerIso.textContent = item.iso;
  DOM.drawerFocal.textContent = item.focal;
  DOM.drawerNarrative.textContent = `"${item.narrative}"`;

  DOM.drawerTags.innerHTML = item.tags.map(tag => `<span class="drawer-tag">#${tag}</span>`).join('');
}

function renderLightboxThumbnails() {
  const visible = getFilteredImages();
  DOM.lightboxThumbnailsTrack.innerHTML = visible.map((item, idx) => `
    <div class="lightbox-thumb ${idx === STATE.lightboxIndex ? 'active' : ''}" data-thumb-index="${idx}" title="${item.title}">
      <img src="${item.thumb}" alt="${item.title}" loading="lazy">
    </div>
  `).join('');
}

function highlightActiveThumbnail() {
  const thumbs = DOM.lightboxThumbnailsTrack.querySelectorAll('.lightbox-thumb');
  thumbs.forEach((thumb, idx) => {
    if (idx === STATE.lightboxIndex) {
      thumb.classList.add('active');
      thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    } else {
      thumb.classList.remove('active');
    }
  });
}

function showNext() {
  resetZoom();
  const visible = getFilteredImages();
  STATE.lightboxIndex = (STATE.lightboxIndex + 1) % visible.length;
  updateLightboxContent();
}

function showPrev() {
  resetZoom();
  const visible = getFilteredImages();
  STATE.lightboxIndex = (STATE.lightboxIndex - 1 + visible.length) % visible.length;
  updateLightboxContent();
}

// ---- Zoom & Pan Controls ----
function setZoom(level) {
  STATE.zoomLevel = Math.max(1.0, Math.min(3.5, level));
  if (STATE.zoomLevel === 1.0) {
    STATE.pan = { x: 0, y: 0 };
    DOM.lightboxZoomReset.style.display = 'none';
    DOM.lightboxImgWrapper.classList.remove('is-zoomed');
  } else {
    DOM.lightboxZoomReset.style.display = 'flex';
    DOM.lightboxImgWrapper.classList.add('is-zoomed');
  }
  applyTransform();
}

function resetZoom() {
  setZoom(1.0);
}

function applyTransform() {
  DOM.lightboxImgWrapper.style.transform = `translate(${STATE.pan.x}px, ${STATE.pan.y}px) scale(${STATE.zoomLevel})`;
}

DOM.lightboxImgWrapper.addEventListener('mousedown', e => {
  if (STATE.zoomLevel <= 1.0) return;
  STATE.isDragging = true;
  STATE.dragStart = { x: e.clientX - STATE.pan.x, y: e.clientY - STATE.pan.y };
  DOM.lightboxImgWrapper.classList.add('is-dragging');
});

window.addEventListener('mousemove', e => {
  if (!STATE.isDragging || STATE.zoomLevel <= 1.0) return;
  STATE.pan.x = e.clientX - STATE.dragStart.x;
  STATE.pan.y = e.clientY - STATE.dragStart.y;
  applyTransform();
});

window.addEventListener('mouseup', () => {
  if (STATE.isDragging) {
    STATE.isDragging = false;
    DOM.lightboxImgWrapper.classList.remove('is-dragging');
  }
});

// ---- Slideshow Auto-Play Mode ----
function toggleSlideshow() {
  if (STATE.isSlideshow) {
    stopSlideshow();
  } else {
    startSlideshow();
  }
}

function startSlideshow() {
  STATE.isSlideshow = true;
  DOM.lightboxSlideshow.classList.add('is-active');
  DOM.lightboxSlideshow.querySelector('.icon-play').style.display = 'none';
  DOM.lightboxSlideshow.querySelector('.icon-pause').style.display = 'block';
  showToast('Slideshow playback started', '▶');

  triggerSlideshowStep();
}

function triggerSlideshowStep() {
  DOM.slideshowProgress.style.transition = 'none';
  DOM.slideshowProgress.style.width = '0%';
  
  setTimeout(() => {
    DOM.slideshowProgress.style.transition = 'width 4000ms linear';
    DOM.slideshowProgress.style.width = '100%';
  }, 30);

  STATE.slideshowTimer = setTimeout(() => {
    if (!STATE.isSlideshow) return;
    showNext();
    triggerSlideshowStep();
  }, 4000);
}

function stopSlideshow() {
  STATE.isSlideshow = false;
  clearTimeout(STATE.slideshowTimer);
  DOM.slideshowProgress.style.transition = 'none';
  DOM.slideshowProgress.style.width = '0%';
  DOM.lightboxSlideshow.classList.remove('is-active');
  DOM.lightboxSlideshow.querySelector('.icon-play').style.display = 'block';
  DOM.lightboxSlideshow.querySelector('.icon-pause').style.display = 'none';
  showToast('Slideshow paused', '⏸');
}

// ---- EXIF Info Drawer Toggle ----
function toggleInfoDrawer() {
  STATE.isInfoOpen = !STATE.isInfoOpen;
  if (STATE.isInfoOpen) {
    DOM.lightboxInfoDrawer.classList.add('is-open');
    DOM.lightboxInfoBtn.classList.add('is-active');
  } else {
    closeInfoDrawer();
  }
}

function closeInfoDrawer() {
  STATE.isInfoOpen = false;
  DOM.lightboxInfoDrawer.classList.remove('is-open');
  DOM.lightboxInfoBtn.classList.remove('is-active');
}

// ---- Native Fullscreen ----
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    DOM.lightbox.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

// ---- Share & Copy Link ----
function copyShareLink() {
  const visible = getFilteredImages();
  const current = visible[STATE.lightboxIndex];
  if (!current) return;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(current.src).then(() => {
      showToast('Image link copied to clipboard!', '📋');
    });
  } else {
    showToast('Direct URL: ' + current.src.slice(0, 30) + '...', '🔗');
  }
}

// ---- Theme Switcher ----
function setTheme(theme) {
  STATE.theme = theme;
  DOM.html.setAttribute('data-theme', theme);
  localStorage.setItem('fn_theme', theme);
  showToast(`Theme switched to ${theme === 'dark' ? 'Dark Obsidian' : 'Warm Light'}`, theme === 'dark' ? '🌙' : '☀️');
}

// ---- Event Listeners Initialization ----
function initEvents() {
  DOM.themeToggle.addEventListener('click', () => {
    setTheme(STATE.theme === 'dark' ? 'light' : 'dark');
  });

  DOM.favQuickBtn.addEventListener('click', () => {
    STATE.activeCategory = 'favorites';
    renderCategoryFilterTabs();
    renderGallery();
  });

  DOM.filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.category-tab-btn');
    if (!btn) return;
    const cat = btn.dataset.category;
    if (cat === STATE.activeCategory) return;

    STATE.activeCategory = cat;
    renderCategoryFilterTabs();
    renderGallery();
  });

  DOM.tonePills.addEventListener('click', e => {
    const btn = e.target.closest('.tone-btn');
    if (!btn) return;
    const tone = btn.dataset.tone;
    STATE.activeTone = tone;

    DOM.tonePills.querySelectorAll('.tone-btn').forEach(b => b.classList.toggle('active', b === btn));
    
    DOM.gallery.className = `gallery layout-${STATE.activeLayout} tone-${tone}`;
    DOM.lightbox.className = `lightbox ${DOM.lightbox.classList.contains('is-open') ? 'is-open' : ''} tone-${tone}`;

    showToast(`Photo tone: ${btn.textContent}`, '🎨');
  });

  DOM.layoutBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const layout = btn.dataset.layout;
      STATE.activeLayout = layout;

      DOM.layoutBtns.forEach(b => b.classList.toggle('active', b === btn));
      DOM.gallery.className = `gallery layout-${layout} tone-${STATE.activeTone}`;
      renderGallery(true);
    });
  });

  DOM.sortSelect.addEventListener('change', e => {
    STATE.activeSort = e.target.value;
    renderGallery(true);
  });

  let searchTimeout = null;
  DOM.searchInput.addEventListener('input', e => {
    const val = e.target.value;
    DOM.searchClearBtn.style.display = val.length > 0 ? 'flex' : 'none';

    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      STATE.searchQuery = val;
      renderGallery(false);
    }, 180);
  });

  DOM.searchClearBtn.addEventListener('click', () => {
    DOM.searchInput.value = '';
    DOM.searchClearBtn.style.display = 'none';
    STATE.searchQuery = '';
    renderGallery(false);
  });

  DOM.resetFiltersBtn.addEventListener('click', resetAllFilters);
  DOM.emptyResetBtn.addEventListener('click', resetAllFilters);

  function resetAllFilters() {
    STATE.activeCategory = 'all';
    STATE.searchQuery = '';
    DOM.searchInput.value = '';
    DOM.searchClearBtn.style.display = 'none';
    renderCategoryFilterTabs();
    renderGallery();
  }

  DOM.gallery.addEventListener('click', e => {
    // Handle download button click
    const downloadBtn = e.target.closest('.card-download-btn');
    if (downloadBtn) {
      e.stopPropagation();
      downloadImage(Number(downloadBtn.dataset.downloadId));
      return;
    }

    const likeBtn = e.target.closest('.card-like-btn');
    if (likeBtn) {
      e.stopPropagation();
      toggleFavorite(Number(likeBtn.dataset.likeId));
      return;
    }

    const card = e.target.closest('.gallery-item');
    if (card) {
      openLightbox(Number(card.dataset.id));
    }
  });

  DOM.gallery.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.gallery-item');
    if (card) {
      e.preventDefault();
      openLightbox(Number(card.dataset.id));
    }
  });

  DOM.lightboxClose.addEventListener('click', closeLightbox);
  DOM.lightboxNext.addEventListener('click', showNext);
  DOM.lightboxPrev.addEventListener('click', showPrev);
  DOM.lightboxSlideshow.addEventListener('click', toggleSlideshow);
  DOM.lightboxZoomIn.addEventListener('click', () => setZoom(STATE.zoomLevel + 0.5));
  DOM.lightboxZoomOut.addEventListener('click', () => setZoom(STATE.zoomLevel - 0.5));
  DOM.lightboxZoomReset.addEventListener('click', resetZoom);
  DOM.lightboxFavoriteBtn.addEventListener('click', () => {
    const visible = getFilteredImages();
    if (!visible.length) return;
    toggleFavorite(visible[STATE.lightboxIndex].id);
  });
  DOM.lightboxInfoBtn.addEventListener('click', toggleInfoDrawer);
  DOM.drawerCloseBtn.addEventListener('click', closeInfoDrawer);
  DOM.lightboxFullscreen.addEventListener('click', toggleFullscreen);
  DOM.lightboxShare.addEventListener('click', copyShareLink);

  // Lightbox download button
  DOM.lightboxDownload.addEventListener('click', () => {
    const visible = getFilteredImages();
    if (!visible.length) return;
    downloadImage(visible[STATE.lightboxIndex].id);
  });

  DOM.lightboxThumbnailsTrack.addEventListener('click', e => {
    const thumb = e.target.closest('.lightbox-thumb');
    if (!thumb) return;
    STATE.lightboxIndex = Number(thumb.dataset.thumbIndex);
    resetZoom();
    updateLightboxContent();
  });

  window.addEventListener('keydown', e => {
    if (!STATE.isLightboxOpen) return;

    if (e.key === 'Escape') {
      if (STATE.isInfoOpen) {
        closeInfoDrawer();
      } else {
        closeLightbox();
      }
    } else if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'ArrowLeft') {
      showPrev();
    } else if (e.key === ' ' && (e.target === document.body || e.target === DOM.lightbox)) {
      e.preventDefault();
      toggleSlideshow();
    } else if (e.key === '+' || e.key === '=') {
      setZoom(STATE.zoomLevel + 0.4);
    } else if (e.key === '-' || e.key === '_') {
      setZoom(STATE.zoomLevel - 0.4);
    } else if (e.key.toLowerCase() === 'l') {
      const visible = getFilteredImages();
      if (visible.length) toggleFavorite(visible[STATE.lightboxIndex].id);
    } else if (e.key.toLowerCase() === 'i') {
      toggleInfoDrawer();
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === 'd') {
      const visible = getFilteredImages();
      if (visible.length) downloadImage(visible[STATE.lightboxIndex].id);
    }
  });

  let touchStartX = 0;
  let touchEndX = 0;
  DOM.lightboxStage.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  DOM.lightboxStage.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    if (STATE.zoomLevel > 1.0) return;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 50) {
      if (diff < 0) showNext();
      else showPrev();
    }
  }
}

// ---- Initialization ----
function init() {
  DOM.html.setAttribute('data-theme', STATE.theme);
  DOM.headerFavCount.textContent = STATE.favorites.size;

  renderCategoryFilterTabs();
  renderGallery(false);
  initEvents();
}

document.addEventListener('DOMContentLoaded', init);
