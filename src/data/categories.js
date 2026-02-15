// Comprehensive Category System for Product Comparison App
// Organized by departments similar to major e-commerce platforms

export const CATEGORY_DEPARTMENTS = {
    ELECTRONICS: 'Electronics',
    FASHION: 'Fashion',
    HOME_KITCHEN: 'Home & Kitchen',
    BEAUTY: 'Beauty & Personal Care',
    SPORTS: 'Sports & Fitness',
    AUTOMOTIVE: 'Automotive',
    BOOKS: 'Books & Media',
    GROCERIES: 'Groceries',
    TOYS: 'Toys & Games',
    HEALTH: 'Health & Wellness'
}

export const ALL_CATEGORIES = [
    // Electronics
    {
        id: 1,
        name: 'Smartphones',
        slug: 'smartphones',
        icon: '📱',
        department: 'ELECTRONICS',
        description: 'Compare latest smartphones from top brands',
        color: 'from-blue-500 to-purple-600',
        searchTerms: ['mobile', 'phone', 'android', 'iphone'],
        trending: true
    },
    {
        id: 2,
        name: 'Laptops',
        slug: 'laptops',
        icon: '💻',
        department: 'ELECTRONICS',
        description: 'Find the perfect laptop for work and gaming',
        color: 'from-purple-500 to-pink-600',
        searchTerms: ['notebook', 'computer', 'macbook'],
        trending: true
    },
    {
        id: 3,
        name: 'Tablets',
        slug: 'tablets',
        icon: '📱',
        department: 'ELECTRONICS',
        description: 'Compare iPad, Android tablets and more',
        color: 'from-cyan-500 to-blue-600',
        searchTerms: ['ipad', 'tab', 'tablet']
    },
    {
        id: 4,
        name: 'Smart TVs',
        slug: 'smart-tvs',
        icon: '📺',
        department: 'ELECTRONICS',
        description: 'Best deals on 4K, OLED and Smart TVs',
        color: 'from-pink-500 to-red-600',
        searchTerms: ['television', 'tv', '4k', 'oled'],
        trending: true
    },
    {
        id: 5,
        name: 'Headphones & Earbuds',
        slug: 'headphones',
        icon: '🎧',
        department: 'ELECTRONICS',
        description: 'Premium audio devices and earphones',
        color: 'from-indigo-500 to-blue-600',
        searchTerms: ['earphones', 'airpods', 'wireless', 'bluetooth'],
        trending: true
    },
    {
        id: 6,
        name: 'Smartwatches',
        slug: 'smartwatches',
        icon: '⌚',
        department: 'ELECTRONICS',
        description: 'Fitness trackers and smartwatches',
        color: 'from-orange-500 to-yellow-600',
        searchTerms: ['watch', 'fitness tracker', 'apple watch'],
        trending: true
    },
    {
        id: 7,
        name: 'Cameras',
        slug: 'cameras',
        icon: '📷',
        department: 'ELECTRONICS',
        description: 'DSLR, mirrorless and action cameras',
        color: 'from-gray-500 to-slate-600',
        searchTerms: ['dslr', 'mirrorless', 'gopro', 'photography']
    },
    {
        id: 8,
        name: 'Gaming Consoles',
        slug: 'gaming-consoles',
        icon: '🎮',
        department: 'ELECTRONICS',
        description: 'PlayStation, Xbox, Nintendo and more',
        color: 'from-violet-500 to-purple-600',
        searchTerms: ['ps5', 'xbox', 'nintendo', 'switch']
    },
    {
        id: 9,
        name: 'Speakers',
        slug: 'speakers',
        icon: '🔊',
        department: 'ELECTRONICS',
        description: 'Bluetooth speakers and sound systems',
        color: 'from-red-500 to-pink-600',
        searchTerms: ['bluetooth speaker', 'soundbar', 'jbl']
    },
    {
        id: 10,
        name: 'Computer Accessories',
        slug: 'computer-accessories',
        icon: '⌨️',
        department: 'ELECTRONICS',
        description: 'Keyboards, mice, monitors and more',
        color: 'from-slate-500 to-gray-600',
        searchTerms: ['keyboard', 'mouse', 'monitor', 'webcam']
    },

    // Fashion
    {
        id: 11,
        name: "Men's Clothing",
        slug: 'mens-clothing',
        icon: '👔',
        department: 'FASHION',
        description: 'Shirts, t-shirts, jeans and more',
        color: 'from-blue-600 to-indigo-600',
        searchTerms: ['mens wear', 'shirt', 'jeans', 'tshirt']
    },
    {
        id: 12,
        name: "Women's Clothing",
        slug: 'womens-clothing',
        icon: '👗',
        department: 'FASHION',
        description: 'Dresses, tops, ethnic wear and more',
        color: 'from-pink-500 to-rose-600',
        searchTerms: ['womens wear', 'dress', 'saree', 'kurti'],
        trending: true
    },
    {
        id: 13,
        name: 'Footwear',
        slug: 'footwear',
        icon: '👟',
        department: 'FASHION',
        description: 'Sports shoes, casual and formal footwear',
        color: 'from-emerald-500 to-green-600',
        searchTerms: ['shoes', 'sneakers', 'boots', 'sandals']
    },
    {
        id: 14,
        name: 'Watches',
        slug: 'watches',
        icon: '⌚',
        department: 'FASHION',
        description: 'Luxury and casual watches for all',
        color: 'from-yellow-500 to-amber-600',
        searchTerms: ['wristwatch', 'analog watch', 'rolex']
    },
    {
        id: 15,
        name: 'Bags & Luggage',
        slug: 'bags-luggage',
        icon: '🎒',
        department: 'FASHION',
        description: 'Backpacks, handbags and travel luggage',
        color: 'from-brown-500 to-orange-600',
        searchTerms: ['backpack', 'handbag', 'suitcase', 'trolley']
    },
    {
        id: 16,
        name: 'Sunglasses',
        slug: 'sunglasses',
        icon: '🕶️',
        department: 'FASHION',
        description: 'Branded and stylish sunglasses',
        color: 'from-gray-600 to-slate-700',
        searchTerms: ['shades', 'eyewear', 'rayban']
    },

    // Home & Kitchen
    {
        id: 17,
        name: 'Home Appliances',
        slug: 'home-appliances',
        icon: '🏠',
        department: 'HOME_KITCHEN',
        description: 'Refrigerators, washing machines, ACs',
        color: 'from-cyan-500 to-teal-600',
        searchTerms: ['fridge', 'washing machine', 'ac', 'air conditioner'],
        trending: true
    },
    {
        id: 18,
        name: 'Kitchen Appliances',
        slug: 'kitchen-appliances',
        icon: '🍳',
        department: 'HOME_KITCHEN',
        description: 'Mixer grinders, microwaves, air fryers',
        color: 'from-orange-500 to-red-600',
        searchTerms: ['mixer', 'microwave', 'oven', 'air fryer']
    },
    {
        id: 19,
        name: 'Furniture',
        slug: 'furniture',
        icon: '🪑',
        department: 'HOME_KITCHEN',
        description: 'Sofas, beds, tables and chairs',
        color: 'from-amber-600 to-yellow-600',
        searchTerms: ['sofa', 'bed', 'table', 'chair', 'wardrobe']
    },
    {
        id: 20,
        name: 'Home Décor',
        slug: 'home-decor',
        icon: '🖼️',
        department: 'HOME_KITCHEN',
        description: 'Wall art, lighting and decorative items',
        color: 'from-purple-400 to-pink-500',
        searchTerms: ['decoration', 'wall art', 'lighting', 'curtains']
    },
    {
        id: 21,
        name: 'Cookware',
        slug: 'cookware',
        icon: '🍲',
        department: 'HOME_KITCHEN',
        description: 'Pots, pans and cooking essentials',
        color: 'from-red-600 to-orange-600',
        searchTerms: ['pan', 'pot', 'utensils', 'cooker']
    },

    // Beauty & Personal Care
    {
        id: 22,
        name: 'Skincare',
        slug: 'skincare',
        icon: '🧴',
        department: 'BEAUTY',
        description: 'Creams, serums and face care products',
        color: 'from-pink-400 to-rose-500',
        searchTerms: ['cream', 'serum', 'moisturizer', 'face wash'],
        trending: true
    },
    {
        id: 23,
        name: 'Makeup',
        slug: 'makeup',
        icon: '💄',
        department: 'BEAUTY',
        description: 'Lipsticks, foundations and cosmetics',
        color: 'from-rose-500 to-pink-600',
        searchTerms: ['lipstick', 'foundation', 'mascara', 'eyeshadow']
    },
    {
        id: 24,
        name: 'Fragrances',
        slug: 'fragrances',
        icon: '🌸',
        department: 'BEAUTY',
        description: 'Perfumes and deodorants for all',
        color: 'from-violet-400 to-purple-500',
        searchTerms: ['perfume', 'deo', 'deodorant', 'cologne']
    },
    {
        id: 25,
        name: 'Hair Care',
        slug: 'hair-care',
        icon: '💇',
        department: 'BEAUTY',
        description: 'Shampoos, conditioners and styling',
        color: 'from-blue-400 to-cyan-500',
        searchTerms: ['shampoo', 'conditioner', 'hair oil', 'hair dryer']
    },

    // Sports & Fitness
    {
        id: 26,
        name: 'Gym Equipment',
        slug: 'gym-equipment',
        icon: '🏋️',
        department: 'SPORTS',
        description: 'Dumbbells, treadmills and fitness gear',
        color: 'from-red-500 to-orange-600',
        searchTerms: ['dumbbell', 'treadmill', 'exercise', 'weights']
    },
    {
        id: 27,
        name: 'Sports Gear',
        slug: 'sports-gear',
        icon: '⚽',
        department: 'SPORTS',
        description: 'Cricket, football and outdoor sports',
        color: 'from-green-500 to-emerald-600',
        searchTerms: ['cricket', 'football', 'badminton', 'tennis']
    },
    {
        id: 28,
        name: 'Cycling',
        slug: 'cycling',
        icon: '🚴',
        department: 'SPORTS',
        description: 'Bicycles and cycling accessories',
        color: 'from-blue-500 to-sky-600',
        searchTerms: ['bicycle', 'bike', 'cycle', 'mountain bike']
    },

    // Automotive
    {
        id: 29,
        name: 'Car Accessories',
        slug: 'car-accessories',
        icon: '🚗',
        department: 'AUTOMOTIVE',
        description: 'Car care and accessories',
        color: 'from-slate-600 to-gray-700',
        searchTerms: ['car', 'dashboard', 'seat cover', 'car care']
    },
    {
        id: 30,
        name: 'Bike Accessories',
        slug: 'bike-accessories',
        icon: '🏍️',
        department: 'AUTOMOTIVE',
        description: 'Helmets, riding gear and bike care',
        color: 'from-orange-600 to-red-600',
        searchTerms: ['helmet', 'bike care', 'riding jacket']
    },

    // Books & Media
    {
        id: 31,
        name: 'Books',
        slug: 'books',
        icon: '📚',
        department: 'BOOKS',
        description: 'Fiction, non-fiction and educational',
        color: 'from-amber-500 to-orange-600',
        searchTerms: ['novel', 'textbook', 'ebook', 'fiction']
    },
    {
        id: 32,
        name: 'Music Instruments',
        slug: 'music-instruments',
        icon: '🎸',
        department: 'BOOKS',
        description: 'Guitars, keyboards and more',
        color: 'from-purple-500 to-violet-600',
        searchTerms: ['guitar', 'keyboard', 'drum', 'piano']
    },

    // Groceries
    {
        id: 33,
        name: 'Groceries',
        slug: 'groceries',
        icon: '🛒',
        department: 'GROCERIES',
        description: 'Daily essentials and food items',
        color: 'from-green-500 to-teal-600',
        searchTerms: ['food', 'snacks', 'rice', 'dal', 'oil']
    },

    // Toys & Games
    {
        id: 34,
        name: 'Toys',
        slug: 'toys',
        icon: '🧸',
        department: 'TOYS',
        description: 'Educational and fun toys for kids',
        color: 'from-yellow-400 to-orange-500',
        searchTerms: ['kids toys', 'lego', 'doll', 'action figure']
    },

    // Health & Wellness
    {
        id: 35,
        name: 'Health Devices',
        slug: 'health-devices',
        icon: '🩺',
        department: 'HEALTH',
        description: 'BP monitors, thermometers and more',
        color: 'from-red-400 to-rose-500',
        searchTerms: ['bp monitor', 'thermometer', 'oximeter', 'weighing scale']
    },
    {
        id: 36,
        name: 'Supplements',
        slug: 'supplements',
        icon: '💊',
        department: 'HEALTH',
        description: 'Vitamins and health supplements',
        color: 'from-cyan-400 to-blue-500',
        searchTerms: ['vitamin', 'protein', 'supplement', 'multivitamin']
    }
]

// Helper functions
export const getCategoryBySlug = (slug) => {
    return ALL_CATEGORIES.find(cat => cat.slug === slug)
}

export const getCategoriesByDepartment = (department) => {
    return ALL_CATEGORIES.filter(cat => cat.department === department)
}

export const getTrendingCategories = () => {
    return ALL_CATEGORIES.filter(cat => cat.trending)
}

export const searchCategories = (query) => {
    const lowerQuery = query.toLowerCase()
    return ALL_CATEGORIES.filter(cat =>
        cat.name.toLowerCase().includes(lowerQuery) ||
        cat.description.toLowerCase().includes(lowerQuery) ||
        cat.searchTerms.some(term => term.includes(lowerQuery))
    )
}

export const getDepartmentList = () => {
    return Object.entries(CATEGORY_DEPARTMENTS).map(([key, value]) => ({
        key,
        name: value,
        count: getCategoriesByDepartment(key).length
    }))
}
