const products = [
  // --- WELLNESS OILS (THE CORE NAVAGRAHA COLLECTION) ---
  {
    id: "oil-castor",
    name: "Sun-Aligned Castor Oil",
    // tamilName: "விளக்கெண்ணெய் (ஆமணக்கு)",
    category: "wellness-oils",
    price: 349,
    rating: 4.9,
    reviews: 142,
    image: "assets/castor_oil.png",
    tagline: "Ignite Vitality & Inner Radiance",
    description: "Our pure, cold-pressed Castor Oil is hexane-free, thick, and highly therapeutic. Aligned with the Sun, the source of all energy and vitality, it serves as a powerful moisturizer and hair rejuvenator.",
    benefits: [
      "Deeply conditions scalp and stimulates healthy hair growth",
      "Locks in moisture for dry, cracked skin and lips",
      "Strengthens eyelashes and eyebrows naturally",
      "Rich in ricinoleic acid, offering potent anti-inflammatory effects"
    ],
    howToUse: "Warm a few drops between your palms and massage gently into your scalp or dry skin areas. For best energy alignment, apply on Sunday mornings during sunrise."
  },
  {
    id: "oil-neem",
    name: "Moon-Aligned Neem Oil",
    // tamilName: "வேப்பெண்ணெய்",
    category: "wellness-oils",
    price: 299,
    rating: 4.8,
    reviews: 98,
    image: "assets/neem_oil.png",
    tagline: "Cooling Purification & Mental Calm",
    description: "Extracted from organic neem kernels, this oil is a powerhouse of anti-bacterial and cooling properties. Aligned with the Moon, it pacifies emotional heat and purifies the physical body.",
    benefits: [
      "Clears acne, blemishes, and eczema-prone skin",
      "Relieves dry, itchy scalp and eliminates dandruff",
      "Acts as an organic defensive shield against skin irritations",
      "Deeply purifying, supports natural skin healing"
    ],
    howToUse: "Dilute 1:1 with coconut oil and apply to the affected skin or scalp. Leave for 30 minutes, then rinse. Best used on Monday evenings to harness cooling lunar energy."
  },
  {
    id: "oil-mustard",
    name: "Mars-Aligned Mustard Oil",
    // tamilName: "கடுகு எண்ணெய்",
    category: "wellness-oils",
    price: 249,
    rating: 4.7,
    reviews: 115,
    image: "assets/mustard_oil.png",
    tagline: "Fiery Strength & Deep Muscle Relief",
    description: "A robust, warming oil rich in allyl isothiocyanate. Aligned with Mars (the fiery warrior planet), this cold-pressed mustard oil stimulates circulation, warms the body, and relieves deep muscle tension.",
    benefits: [
      "Relieves joint pain, arthritis, and muscle stiffness",
      "Warms up the body and improves blood circulation",
      "Strengthens hair roots and prevents premature graying",
      "Excellent as a chest rub during cold winter seasons"
    ],
    howToUse: "Slightly warm the oil and massage with firm strokes onto sore muscles or joints. For energetic alignment, apply on Tuesdays before a warm bath."
  },
  {
    id: "oil-olive",
    name: "Mercury-Aligned Olive Oil",
    // tamilName: "ஆலிவ் எண்ணெய் (ஒலிவ்)",
    category: "wellness-oils",
    price: 499,
    rating: 4.9,
    reviews: 86,
    image: "assets/olive_oil.png",
    tagline: "Intellectual Balance & Skin Softening",
    description: "Extensively filtered extra virgin olive oil, loaded with antioxidants. Aligned with Mercury, the planet of intellect and communication, it provides balance, nourishment, and cellular protection.",
    benefits: [
      "Rich in vitamins A, D, K, and E for supreme skin nourishment",
      "Softens skin texture and improves elasticity",
      "Improves cognitive relaxation through gentle head massage",
      "Combats free-radical damage with high antioxidant content"
    ],
    howToUse: "Apply as a lightweight daily face and body oil after bathing. To align with mercurial energy, use on Wednesdays during study or creative hours."
  },
  {
    id: "oil-coconut",
    name: "Jupiter-Aligned Virgin Coconut Oil",
    // tamilName: "தேங்காய் எண்ணெய்",
    category: "wellness-oils",
    price: 279,
    rating: 4.9,
    reviews: 245,
    image: "assets/coconut_oil.png",
    tagline: "Abundant Nourishment & Sacred Wisdom",
    description: "Centrifuged from fresh coconut milk, our raw virgin coconut oil smells heavenly and absorbs quickly. Aligned with Jupiter (the Guru), it brings abundance, expansion, and sacred hydration.",
    benefits: [
      "Provides rapid, non-greasy hydration to skin and hair",
      "Excellent natural makeup remover and skin cleanser",
      "Protects hair from protein loss during washing",
      "Lauric acid content helps soothe minor skin abrasions"
    ],
    howToUse: "Warm a tablespoon of oil and apply generously from roots to tips of your hair, or use as a full body massage oil. Ideal for Thursday morning rituals."
  },
  {
    id: "oil-almond",
    name: "Venus-Aligned Sweet Almond Oil",
    // tamilName: "பாதாம் எண்ணெய்",
    category: "wellness-oils",
    price: 449,
    rating: 4.9,
    reviews: 130,
    image: "assets/almond_oil.png",
    tagline: "Sensual Glow & Radiant Beauty",
    description: "Cold-pressed from premium sweet almonds, this light, golden oil is highly penetrative. Aligned with Venus, the planet of beauty, art, and love, it bestows an unmatched radiant skincare glow.",
    benefits: [
      "Reduces dark circles under eyes and puffiness",
      "Evens skin tone and restores a youthful, dewy complexion",
      "Deeply nourishes hair, leaving it silky and lustrous",
      "Hypoallergenic and extremely gentle on sensitive skin"
    ],
    howToUse: "Massage a few drops onto your face before sleeping, particularly focusing under the eyes. Align with venusian energy by applying on Friday evenings."
  },
  {
    id: "oil-sesame",
    name: "Saturn-Aligned Sesame Oil (Nallennai)",
    // tamilName: "நல்லெண்ணெய்",
    category: "wellness-oils",
    price: 229,
    rating: 4.8,
    reviews: 189,
    image: "assets/sesame_oil.png",
    tagline: "Grounding Protection & Deep Rebalance",
    description: "Traditional wood-pressed black sesame oil (Nallennai). Known as the king of oils in Ayurveda, it is aligned with Saturn (Sani). It provides structural grounding, skeletal strength, and calms stressful energies.",
    benefits: [
      "Excellent oil pulling therapy for strong teeth and gums",
      "Deeply warms joints, lubricating cartilage and bones",
      "Protects skin from UV rays and environmental pollution",
      "Envelops the nervous system in a calm, grounding cocoon"
    ],
    howToUse: "Apply all over the body, let absorb for 20 minutes, and take a warm bath. Highly recommended on Saturday mornings to ground restless, anxious energies."
  },

  // --- PRE-ORDERS / COMING SOON ---
  {
    id: "powder-ashwagandha",
    name: "Aswagandha Root Vitality Powder",
    // tamilName: "அஸ்வகந்தா பொடி",
    category: "wellness-powders",
    price: 399,
    rating: 4.9,
    reviews: 58,
    image: "assets/ashwagandha_powder.png",
    tagline: "Stress Adaptogen & Muscle Recovery",
    description: "Pure, organic, roots-only Ashwagandha powder. Helps calm the nervous system and build muscle strength.",
    benefits: ["Reduces stress and cortisol levels", "Enhances stamina and physical performance", "Improves sleep quality"],
    howToUse: "Mix 1/2 teaspoon with warm milk or honey before bedtime.",
    isComingSoon: true
  },
  {
    id: "supp-triphala",
    name: "Triphala Sacred Cleanse Capsules",
    // tamilName: "திரிபலா மாத்திரை",
    category: "wellness-supplements",
    price: 349,
    rating: 4.8,
    reviews: 73,
    image: "assets/triphala_capsules.png",
    tagline: "Digestive Harmony & Systemic Detox",
    description: "A combination of Amla, Haritaki, and Bibhitaki fruits. Promotes digestive regularity and toxin elimination.",
    benefits: ["Gently cleanses the digestive tract", "Rich in Vitamin C and antioxidants", "Improves nutrient absorption"],
    howToUse: "Take 1-2 capsules with warm water before sleeping.",
    isComingSoon: true
  },
  {
    id: "honey-forest",
    name: "Wild Forest Raw Organic Honey",
    // tamilName: "காட்டுத் தேன்",
    category: "honey",
    price: 499,
    rating: 5.0,
    reviews: 104,
    image: "assets/wild_honey.png",
    tagline: "Unfiltered Nectar of the Western Ghats",
    description: "Ethically harvested from wild bee hives in the deep Western Ghats. High enzyme count and entirely raw.",
    benefits: ["Natural cough suppressor and throat calmer", "Contains active prebiotics for gut health", "Great clean energy booster"],
    howToUse: "Drizzle over pancakes, mix in warm water with lemon, or consume raw.",
    isComingSoon: true
  },
  {
    id: "aromatic-vetiver",
    name: "Vetiver Root Scented Sachet",
    // tamilName: "வெட்டிவேர் வாசனைக் பை",
    category: "herbal-aromatics",
    price: 199,
    rating: 4.7,
    reviews: 45,
    image: "assets/vetiver_aromatic.png",
    tagline: "Earthy Calm & Cooling Fragrance",
    description: "Freshly dried organic Vetiver (Khus) grass roots. Emits an earthy, calming fragrance that naturally repels insects.",
    benefits: ["Naturally de-stresses minds with woody aroma", "Keeps clothes smelling fresh and herbal", "100% biodegradable and chemical-free"],
    howToUse: "Place inside wardrobes, drawers, or hang near bedside tables for a relaxing sleep environment.",
    isComingSoon: true
  },
  {
    id: "drink-hibiscus",
    name: "Hibiscus Ruby Energy Brew",
    // tamilName: "செம்பருத்தி பானம்",
    category: "herbal-energy-drinks",
    price: 180,
    rating: 4.8,
    reviews: 31,
    image: "assets/hibiscus_drink.png",
    tagline: "Rehydrating Antioxidant Booster",
    description: "A tangy, refreshing instant drink powder made from shade-dried Hibiscus flowers, cardamom, and palm candy.",
    benefits: ["Naturally regulates body temperature", "Boosts cardiovascular circulation", "Zero caffeine, pure flower energy"],
    howToUse: "Stir 1 scoop into chilled water with a squeeze of lime. Serve cold.",
    isComingSoon: true
  },
  {
    id: "beauty-kumkumadi",
    name: "Kumkumadi Royal Saffron Face Elixir",
    // tamilName: "குங்குமாதி தைலம்",
    category: "herbal-beauty-products",
    price: 899,
    rating: 4.9,
    reviews: 167,
    image: "assets/kumkumadi_elixir.png",
    tagline: "Glowing Youthful Radiance Complex",
    description: "A classical formulation of 26 rare herbs infused with authentic Kashmiri Saffron. Brightens and firms skin overnight.",
    benefits: ["Significantly reduces pigmentation and dark spots", "Smoothens fine lines and wrinkles", "Improves skin tone and texture"],
    howToUse: "Gently tap 3-4 drops onto clean, damp facial skin. Massage upwards. Leave overnight.",
    isComingSoon: true
  },
  {
    id: "kids-growth",
    name: "Shankhapushpi Brain & Growth Malt",
    // tamilName: "சங்குபுஷ்பி வளர்ச்சி பானம்",
    category: "kids-growth-supplements",
    price: 420,
    rating: 4.8,
    reviews: 62,
    image: "assets/kids_malt.png",
    tagline: "Cognitive Focus & Immunity Malt",
    description: "A delicious herbal malt with Shankhapushpi, Brahmi, and Almonds. Enhances memory retention and child immunity.",
    benefits: ["Supports memory, focus, and learning ability", "Builds strong daily immunity defenses", "Delicious natural chocolate-herbal flavor"],
    howToUse: "Stir 1-2 teaspoons into cup of warm milk twice daily.",
    isComingSoon: true
  },
  {
    id: "infant-coconut",
    name: "First-Press Virgin Coconut Baby Oil",
    // tamilName: "குழந்தை மசாஜ் எண்ணெய்",
    category: "infant-care-products",
    price: 320,
    rating: 4.9,
    reviews: 79,
    image: "assets/baby_oil.png",
    tagline: "Ultra-Gentle Soothing Skin Massage",
    description: "Specially cold-extracted baby coconut oil, lightweight and completely fragrance-free. Safe for newborn skin.",
    benefits: ["Prevents diaper rash and dry patches", "Promotes muscular relaxation and sleep in infants", "100% edible-grade, completely safe if ingested"],
    howToUse: "Warm slightly between hands and massage gently onto baby's skin. Best applied before bath.",
    isComingSoon: true
  },
  {
    id: "combo-matcha-7day",
    name: "Matcha Wellness Oil - 7-Day Navel Oiling Ritual",
    category: "combo",
    price: 1299,
    rating: 5.0,
    reviews: 156,
    image: "assets/matcha_combo.png",
    tagline: "Complete 7-Day Navagraha Alignment Journey",
    description: "Experience the complete Matcha Wellness Oil collection featuring 7 hand-crafted, cold-pressed oils aligned with each day of the week. This premium combo pack includes sesame oil for Monday, coconut oil for Thursday, almond oil for Friday, mustard oil for Wednesday, olive oil for Wednesday, castor oil for Saturday, and a special blend for Sunday. Each 50ml bottle is formulated with 100% natural ingredients and no preservatives, designed for the sacred 7-day navel oiling ritual.",
    benefits: [
      "Complete 7-day planetary alignment ritual in one package",
      "100% natural, cold-pressed oils",
      "No chemicals or preservatives",
      "Follows ancient Ayurvedic wellness traditions",
      "Perfect gifting package with premium presentation",
      "Daily wellness rotation for optimal vitality"
    ],
    howToUse: "Apply 5-7 drops of the day-specific oil to your navel area. Massage gently in clockwise motions for 2-3 minutes each morning or before bed. Follow the ritual according to the planetary day for maximum energetic alignment."
  }
];

const categories = [
  { id: "all", name: "All Products" },
  { id: "wellness-oils", name: "Wellness Oils" },
  { id: "combo", name: "Combo Packs" },
  { id: "wellness-powders", name: "Wellness Powders" },
  { id: "wellness-supplements", name: "Wellness Supplements" },
  { id: "honey", name: "Western Ghats Honey" },
  { id: "herbal-aromatics", name: "Herbal Aromatics" },
  { id: "herbal-energy-drinks", name: "Herbal Energy Drinks" },
  { id: "herbal-beauty-products", name: "Herbal Beauty" },
  { id: "kids-growth-supplements", name: "Kids Growth" },
  { id: "infant-care-products", name: "Infant Care" }
];
