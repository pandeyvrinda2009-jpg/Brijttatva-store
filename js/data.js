/* ==========================================================================
   Brijttatva Storefront Catalog, Categories, Journal, Reviews & Instagram Data
   Location: Dampier Nagar, Mathura, Uttar Pradesh
   Instagram: @brijttatva.store
   ========================================================================== */

(function (window) {
  'use strict';

  var PRODUCTS = [
    {
      id: 'brij-chandan-agarbatti',
      title: 'Vrindavan Chandan Agarbatti',
      category: 'incense-sticks',
      categoryLabel: 'Incense Sticks',
      aroma: 'Mysore Sandalwood & Cow Dung',
      aromaHex: '#c89b6e',
      tag: 'Best Seller',
      isNew: true,
      tabs: ['best-offers', 'best-sellers', 'new-arrivals'],
      price: 220,
      oldPrice: 260,
      burnTime: '45–50 mins / stick',
      origin: 'Dampier Nagar, Mathura',
      variants: ['50g', '100g', '250g'],
      image: 'assets/images/product-chandan.jpg',
      description: 'Hand-rolled in Mathura using pure desi cow dung, Mysore sandalwood heartwood powder, and natural resin binders. Zero charcoal and zero synthetic dip, leaving a tranquil temple-grade aroma ideal for daily Sandhya Aarti and evening dhyana.'
    },
    {
      id: 'brij-guggal-dhoop-sticks',
      title: 'Brij Guggal & Loban Dhoop Sticks',
      category: 'dhoop-sticks',
      categoryLabel: 'Dhoop Sticks',
      aroma: 'Guggal Resin & Golden Loban',
      aromaHex: '#8b5e3c',
      tag: 'Pure Resin',
      isNew: true,
      tabs: ['best-offers', 'new-arrivals', 'yoga-ashram'],
      price: 240,
      oldPrice: null,
      burnTime: '40 mins / stick',
      origin: 'Dampier Nagar, Mathura',
      variants: ['30 Sticks', '60 Sticks', '120 Sticks'],
      image: 'assets/images/hero-dhoop.jpg',
      description: 'Bamboo-less thick temple dhoop sticks crafted from wild guggal resin, golden loban, and sun-dried cow dung. Designed for purifying home altars, meditation rooms, and morning pranayama sessions.'
    },
    {
      id: 'brij-sacred-gift-box',
      title: 'Anadi Sacred Pooja & Dhoop Gift Box',
      category: 'pooja-kits',
      categoryLabel: 'Gift & Pooja Kits',
      aroma: 'Sandalwood, Guggal & Jasmine',
      aromaHex: '#d7a267',
      tag: 'Gift Set',
      isNew: true,
      tabs: ['best-offers', 'new-arrivals'],
      price: 680,
      oldPrice: 790,
      burnTime: '20 Sticks + 15 Cones',
      origin: 'Dampier Nagar, Mathura',
      variants: ['Standard Box', 'Temple Edition'],
      image: 'assets/images/product-giftset.jpg',
      description: 'A serene curation featuring hand-rolled guggal dhoop sticks, aromatic cones, a handmade stoneware holder, and a traditional brass diya. Thoughtfully packed for housewarmings, festivals, and yoga retreats.'
    },
    {
      id: 'brij-tulsi-yoga-agarbatti',
      title: 'Shyama Tulsi & Cedar Yoga Agarbatti',
      category: 'yoga-packs',
      categoryLabel: 'Yoga & Meditation',
      aroma: 'Sacred Tulsi & Himalayan Cedar',
      aromaHex: '#5c7c66',
      tag: 'Low Smoke',
      isNew: true,
      tabs: ['new-arrivals', 'yoga-ashram', 'best-sellers'],
      price: 260,
      oldPrice: null,
      burnTime: '55 mins / stick',
      origin: 'Dampier Nagar, Mathura',
      variants: ['100g', '250g', '500g Ashram'],
      image: 'assets/images/hero-sanctuary.jpg',
      description: 'Formulated specifically for yoga shalas and breathwork studios. Low-smoke, slow-burning botanical sticks combining dried Shyama Tulsi leaves, Himalayan cedarwood, and mild camphor for clear, steady breathing.'
    },
    {
      id: 'brij-gulab-dhoop-cones',
      title: 'Vrindavan Gulab Sambrani Cones',
      category: 'dhoop-cones',
      categoryLabel: 'Dhoop Cones',
      aroma: 'Damask Rose & Frankincense',
      aromaHex: '#bd5a58',
      tag: 'Devotee Favorite',
      isNew: false,
      tabs: ['best-offers', 'best-sellers'],
      price: 195,
      oldPrice: 230,
      burnTime: '30 mins / cone',
      origin: 'Dampier Nagar, Mathura',
      variants: ['24 Cones', '48 Cones', '96 Cones'],
      image: 'assets/images/journal-botanicals.jpg',
      description: 'Sun-dried Vrindavan pink rose petals blended with pure cow-dung base and sweet sambrani resin. Releases a soft floral warmth reminiscent of evening darshan along the Yamuna ghats.'
    },
    {
      id: 'brij-ashtagandha-sticks',
      title: 'Ashtagandha Temple Incense Sticks',
      category: 'incense-sticks',
      categoryLabel: 'Incense Sticks',
      aroma: 'Eight Sacred Herbs & Saffron',
      aromaHex: '#b87a3d',
      tag: 'Temple Grade',
      isNew: false,
      tabs: ['best-sellers', 'best-offers'],
      price: 290,
      oldPrice: null,
      burnTime: '50 mins / stick',
      origin: 'Dampier Nagar, Mathura',
      variants: ['50g', '100g', '250g'],
      image: 'assets/images/product-chandan.jpg',
      description: 'Traditional eight-herb Ashtagandha recipe featuring white sandalwood, kesar, agaru, vetiver root, and kapoor. Deeply grounding for japa meditation and morning Abhishekam rituals.'
    },
    {
      id: 'brij-prana-ashram-bundle',
      title: 'Prana Shala Monthly Yoga Pack',
      category: 'yoga-packs',
      categoryLabel: 'Yoga & Meditation',
      aroma: 'Vetiver, Lemongrass & Sandal',
      aromaHex: '#7d9b76',
      tag: 'Studio Value',
      isNew: false,
      tabs: ['yoga-ashram', 'best-offers'],
      price: 890,
      oldPrice: 1050,
      burnTime: '300 Sticks + Stone Burner',
      origin: 'Dampier Nagar, Mathura',
      variants: ['1 Month Pack', '3 Month Studio'],
      image: 'assets/images/banner-yoga.jpg',
      description: 'Built for yoga studios, meditation retreats, and ashram halls. Includes three calm botanical blends (Vetiver Khus, Sandalwood, and Tulsi) with zero chemical accelerants so indoor air stays soft and breathable.'
    },
    {
      id: 'brij-mogra-cowdung-dhoop',
      title: 'Brij Mogra & Kapoor Dhoop Sticks',
      category: 'dhoop-sticks',
      categoryLabel: 'Dhoop Sticks',
      aroma: 'Night Jasmine & Bhimseni Kapoor',
      aromaHex: '#d9c6a5',
      tag: 'Charcoal Free',
      isNew: true,
      tabs: ['new-arrivals', 'best-sellers', 'yoga-ashram'],
      price: 210,
      oldPrice: null,
      burnTime: '38 mins / stick',
      origin: 'Dampier Nagar, Mathura',
      variants: ['30 Sticks', '60 Sticks', '120 Sticks'],
      image: 'assets/images/hero-dhoop.jpg',
      description: 'Crisp Bhimseni camphor paired with sweet night-blooming mogra blossoms on a pure cow-dung core. Clears stagnant indoor air effortlessly before sunrise yoga or evening aarti.'
    }
  ];

  var CATEGORIES = [
    {
      slug: 'incense-sticks',
      title: 'Agarbatti Sticks',
      subtitle: 'Hand-rolled bamboo & herbal blends',
      image: 'assets/images/product-chandan.jpg'
    },
    {
      slug: 'dhoop-sticks',
      title: 'Cow-Dung Dhoop',
      subtitle: 'Bamboo-less temple dhoop sticks',
      image: 'assets/images/hero-dhoop.jpg'
    },
    {
      slug: 'dhoop-cones',
      title: 'Sambrani & Cones',
      subtitle: 'Pure resin & floral havan cones',
      image: 'assets/images/journal-botanicals.jpg'
    },
    {
      slug: 'yoga-packs',
      title: 'Yoga & Shala Packs',
      subtitle: 'Low-smoke blends for studios',
      image: 'assets/images/banner-yoga.jpg'
    },
    {
      slug: 'pooja-kits',
      title: 'Sacred Gift Boxes',
      subtitle: 'Curated mandir & festival sets',
      image: 'assets/images/product-giftset.jpg'
    },
    {
      slug: 'incense-sticks',
      title: 'Chandan Sanctuary',
      subtitle: 'Aged Mysore sandalwood series',
      image: 'assets/images/hero-sanctuary.jpg'
    }
  ];

  var HERO_SLIDES = [
    {
      title: 'SERENITY <span class="italic-low">that lingers</span> IN EVERY BREATH',
      copy: 'Pure cow-dung and botanical incense sticks handcrafted in Dampier Nagar, Mathura for peaceful home mandirs and calm yoga spaces.',
      ctaText: 'Explore Collection',
      ctaHref: 'pages/catalog.html',
      imgLarge: 'assets/images/hero-sanctuary.jpg',
      imgSmall: 'assets/images/product-chandan.jpg'
    },
    {
      title: 'SACRED DHOOP <span class="italic-low">rolled by hand</span> IN MATHURA',
      copy: 'Bamboo-less guggal, loban, and Vrindavan rose dhoop sticks crafted without charcoal or synthetic fragrance.',
      ctaText: 'Shop Dhoop Sticks',
      ctaHref: 'pages/catalog.html?category=dhoop-sticks',
      imgLarge: 'assets/images/hero-dhoop.jpg',
      imgSmall: 'assets/images/journal-botanicals.jpg'
    },
    {
      title: 'STILLNESS <span class="italic-low">for yoga &amp;</span> MEDITATION HALLS',
      copy: 'Low-smoke Tulsi, Vetiver, and Chandan sticks formulated so breathwork remains light, grounded, and pure.',
      ctaText: 'Yoga Studio Packs',
      ctaHref: 'pages/catalog.html?category=yoga-packs',
      imgLarge: 'assets/images/banner-yoga.jpg',
      imgSmall: 'assets/images/hero-sanctuary.jpg'
    },
    {
      title: 'DEVOTIONAL GIFTS <span class="italic-low">made with</span> EARTH &amp; RESIN',
      copy: 'Complete pooja gift boxes with stoneware burners, brass diyas, and slow-burning temple incense.',
      ctaText: 'View Gift Boxes',
      ctaHref: 'pages/catalog.html?category=pooja-kits',
      imgLarge: 'assets/images/product-giftset.jpg',
      imgSmall: 'assets/images/hero-dhoop.jpg'
    }
  ];

  var ARTICLES = [
    {
      id: 'why-cow-dung-incense',
      title: 'Why Charcoal-Free Cow-Dung Incense Purifies Indoor Air',
      date: 'November 18, 2026',
      image: 'assets/images/journal-botanicals.jpg',
      excerpt: 'Inside our Dampier Nagar workshop in Mathura, sun-dried desi cow dung replaces charcoal dust to create clean, gentle smoke for home altars and yoga shalas.'
    },
    {
      id: 'scent-rituals-for-pranayama',
      title: 'Choosing the Right Botanical Aroma for Morning Pranayama',
      date: 'November 04, 2026',
      image: 'assets/images/banner-yoga.jpg',
      excerpt: 'How subtle notes of Shyama Tulsi, Bhimseni camphor, and Mysore sandalwood help anchor attention without overwhelming breathwork.'
    },
    {
      id: 'agarbatti-vs-dhoop',
      title: 'Agarbatti vs. Bamboo-Less Dhoop: A Guide for Daily Pooja',
      date: 'October 22, 2026',
      image: 'assets/images/hero-dhoop.jpg',
      excerpt: 'Understanding burn duration, resin concentration, and traditional Yamuna-side fragrance pairings for Sandhya Aarti and evening meditation.'
    },
    {
      id: 'caring-for-brass-stone-burners',
      title: 'Caring for Brass & Travertine Incense Holders',
      date: 'October 09, 2026',
      image: 'assets/images/hero-sanctuary.jpg',
      excerpt: 'Simple weekly rituals using lemon, warm water, and soft linen to keep ash trays and brass diyas luminous for years.'
    }
  ];

  var REVIEWS = [
    {
      name: 'Radhika Sharma',
      role: 'Home Devotee · Dampier Nagar, Mathura',
      text: 'The Vrindavan Chandan sticks smell exactly like early morning temple darshan. No headache, no harsh chemical soot—just calm, lingering sandalwood throughout our morning pooja.'
    },
    {
      name: 'Acharya Vikramaditya',
      role: 'Founder · Yamuna Prana Yoga Kendra',
      text: 'We switched all three of our Rishikesh and Mathura yoga shalas to Brijttatva Shyama Tulsi sticks. Students immediately notice how light and breathable the studio feels during pranayama.'
    },
    {
      name: 'Meera & Devansh Verma',
      role: 'Devotees · Vrindavan Parikrama',
      text: 'Ordered the Anadi Sacred Gift Box for our parents’ anniversary and ended up stocking up on the Guggal Dhoop sticks for ourselves. Packaging is deeply thoughtful and plastic-minimal.'
    },
    {
      name: 'Ananya Kulkarni',
      role: 'Meditation Teacher · Pune',
      text: 'The Prana Shala Monthly Pack burns slow and even for nearly an hour. Even in a closed apartment room, the Vetiver and Kapoor blend brings quiet stillness.'
    }
  ];

  var INSTAGRAM_POSTS = [
    {
      image: 'assets/images/hero-sanctuary.jpg',
      caption: 'Morning Chandan lighting in Dampier Nagar',
      url: 'https://www.instagram.com/brijttatva.store?gwpx=N2I1OW83ZjlveWpi'
    },
    {
      image: 'assets/images/hero-dhoop.jpg',
      caption: 'Hand-rolled Guggal & Loban dhoop cones',
      url: 'https://www.instagram.com/brijttatva.store?gwpx=N2I1OW83ZjlveWpi'
    },
    {
      image: 'assets/images/product-giftset.jpg',
      caption: 'Festive & retreat Pooja Gift Boxes',
      url: 'https://www.instagram.com/brijttatva.store?gwpx=N2I1OW83ZjlveWpi'
    },
    {
      image: 'assets/images/journal-botanicals.jpg',
      caption: 'Raw rose petals, tulsi & golden loban',
      url: 'https://www.instagram.com/brijttatva.store?gwpx=N2I1OW83ZjlveWpi'
    },
    {
      image: 'assets/images/banner-yoga.jpg',
      caption: 'Sunrise meditation corner with Brijttatva',
      url: 'https://www.instagram.com/brijttatva.store?gwpx=N2I1OW83ZjlveWpi'
    }
  ];

  window.BRIJ_DATA = {
    products: PRODUCTS,
    categories: CATEGORIES,
    heroSlides: HERO_SLIDES,
    articles: ARTICLES,
    reviews: REVIEWS,
    instagram: INSTAGRAM_POSTS,
    business: {
      name: 'Brijttatva',
      handle: '@brijttatva.store',
      instagramUrl: 'https://www.instagram.com/brijttatva.store?gwpx=N2I1OW83ZjlveWpi',
      address: 'Dampier Nagar, Mathura, Uttar Pradesh 281001',
      phonePrimary: '+91 98370 42108',
      phoneSecondary: '+91 565 240 8120',
      email: 'namaste@brijttatva.store',
      hoursWeekdays: 'Mon – Sat: 9:00 AM – 7:00 PM',
      hoursSunday: 'Sunday: 10:00 AM – 3:00 PM'
    }
  };
})(window);
