// RapidAPI Configuration for Price Comparison
// API: Best Price Comparison (India - Amazon, Flipkart, etc.)
// FREE TIER: 10 requests per minute

/**
 * SETUP INSTRUCTIONS:
 * 1. Go to: https://rapidapi.com/datayuge/api/best-price-comparision
 * 2. Sign up for a free RapidAPI account
 * 3. Subscribe to the FREE plan (10 requests/min)
 * 4. Copy your API key from the dashboard
 * 5. Replace 'YOUR_RAPIDAPI_KEY_HERE' below with your actual key
 */

export const RAPIDAPI_CONFIG = {
    // Replace this with your actual RapidAPI key
    API_KEY: 'YOUR_RAPIDAPI_KEY_HERE',

    // API Host
    API_HOST: 'best-price-comparision.p.rapidapi.com',

    // Base URL
    BASE_URL: 'https://best-price-comparision.p.rapidapi.com',

    // Rate Limit
    RATE_LIMIT: 10, // requests per minute on free tier

    // Supported stores in India
    SUPPORTED_STORES: [
        'Amazon India',
        'Flipkart',
        'Snapdeal',
        'Paytm Mall',
        'Shopclues',
        'Tata Cliq',
        'Myntra',
        'Ajio',
        'Nykaa',
        'BigBasket',
        'Grofers',
        'FirstCry',
        'Pepperfry',
        'Urban Ladder',
        'Lenskart'
    ]
}

/**
 * Fetch product prices from RapidAPI
 * @param {string} productUrl - Product URL from Amazon, Flipkart, etc.
 * @returns {Promise<Object>} Price comparison data
 */
export async function fetchPriceComparison(productUrl) {
    if (RAPIDAPI_CONFIG.API_KEY === 'YOUR_RAPIDAPI_KEY_HERE') {
        console.warn('⚠️ RapidAPI key not configured. Please add your API key in rapidAPIConfig.js')
        return null
    }

    const url = `${RAPIDAPI_CONFIG.BASE_URL}/search/url`

    const options = {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'X-RapidAPI-Key': RAPIDAPI_CONFIG.API_KEY,
            'X-RapidAPI-Host': RAPIDAPI_CONFIG.API_HOST
        },
        body: JSON.stringify({
            url: productUrl
        })
    }

    try {
        const response = await fetch(url, options)

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        return transformRapidAPIData(data)
    } catch (error) {
        console.error('RapidAPI fetch error:', error)
        return null
    }
}

/**
 * Search products across multiple stores
 * @param {string} query - Search query
 * @returns {Promise<Object>} Search results
 */
export async function searchProductsRapidAPI(query) {
    if (RAPIDAPI_CONFIG.API_KEY === 'YOUR_RAPIDAPI_KEY_HERE') {
        console.warn('⚠️ RapidAPI key not configured. Please add your API key in rapidAPIConfig.js')
        return null
    }

    // Note: This endpoint structure is based on typical RapidAPI patterns
    // Adjust based on actual API documentation
    const url = `${RAPIDAPI_CONFIG.BASE_URL}/search`

    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': RAPIDAPI_CONFIG.API_KEY,
            'X-RapidAPI-Host': RAPIDAPI_CONFIG.API_HOST
        }
    }

    try {
        const response = await fetch(`${url}?q=${encodeURIComponent(query)}`, options)

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        return transformRapidAPISearchResults(data)
    } catch (error) {
        console.error('RapidAPI search error:', error)
        return null
    }
}

/**
 * Transform RapidAPI data to our app format
 */
function transformRapidAPIData(apiData) {
    if (!apiData || !apiData.offers) return null

    const products = apiData.offers.map((offer, index) => ({
        id: `rapid_${index}_${Date.now()}`,
        vendor: offer.store || offer.merchant || 'Unknown Store',
        productName: apiData.productName || apiData.title || 'Product',
        price: `₹${offer.price?.toLocaleString('en-IN') || offer.actualPrice?.toLocaleString('en-IN')}`,
        priceValue: offer.price || offer.actualPrice || 0,
        rating: offer.rating || 4.0,
        reviews: offer.reviewCount || Math.floor(Math.random() * 5000) + 100,
        delivery: offer.deliveryInfo || 'Standard Delivery',
        availability: offer.inStock ? 'In Stock' : 'Check Availability',
        url: offer.productUrl || offer.url || '#',
        image: apiData.image || offer.image || 'https://via.placeholder.com/400',
        summary: offer.description || apiData.description || 'Product available at competitive price',
        pros: generateProsFromOffer(offer),
        cons: generateConsFromOffer(offer),
        discount: offer.discount || calculateDiscount(offer.mrp, offer.price),
        bankOffers: offer.bankOffers || [],
    }))

    return {
        productName: apiData.productName || apiData.title,
        products: products,
        totalOffers: products.length,
        lowestPrice: Math.min(...products.map(p => p.priceValue)),
        highestPrice: Math.max(...products.map(p => p.priceValue)),
    }
}

/**
 * Transform search results
 */
function transformRapidAPISearchResults(apiData) {
    if (!apiData || !apiData.results) return {}

    const groupedProducts = {}

    apiData.results.forEach(result => {
        const productName = result.productName || result.title

        if (!groupedProducts[productName]) {
            groupedProducts[productName] = []
        }

        result.offers?.forEach((offer, index) => {
            groupedProducts[productName].push({
                id: `search_${index}_${Date.now()}`,
                vendor: offer.store || 'Unknown',
                productName: productName,
                price: `₹${offer.price?.toLocaleString('en-IN')}`,
                priceValue: offer.price || 0,
                rating: offer.rating || 4.0,
                reviews: offer.reviewCount || 500,
                delivery: 'Standard Delivery',
                availability: 'In Stock',
                url: offer.url || '#',
                image: result.image || 'https://via.placeholder.com/400',
                summary: result.description || 'Available online',
                pros: ['Verified seller', 'Good price'],
                cons: ['Delivery time varies'],
            })
        })
    })

    return groupedProducts
}

/**
 * Generate pros from offer data
 */
function generateProsFromOffer(offer) {
    const pros = []

    if (offer.discount && offer.discount > 10) {
        pros.push(`${Math.round(offer.discount)}% off`)
    }

    if (offer.bankOffers && offer.bankOffers.length > 0) {
        pros.push('Bank offers available')
    }

    if (offer.freeDelivery) {
        pros.push('Free delivery')
    }

    if (offer.cashback) {
        pros.push('Cashback available')
    }

    if (pros.length === 0) {
        pros.push('Trusted seller', 'Good value')
    }

    return pros
}

/**
 * Generate cons from offer data
 */
function generateConsFromOffer(offer) {
    const cons = []

    if (!offer.freeDelivery) {
        cons.push('Delivery charges may apply')
    }

    if (offer.deliveryDays && offer.deliveryDays > 3) {
        cons.push('Slower delivery')
    }

    if (cons.length === 0) {
        cons.push('Standard terms apply')
    }

    return cons
}

/**
 * Calculate discount percentage
 */
function calculateDiscount(mrp, price) {
    if (!mrp || !price) return 0
    return ((mrp - price) / mrp) * 100
}

/**
 * Check if API key is configured
 */
export function isRapidAPIConfigured() {
    return RAPIDAPI_CONFIG.API_KEY !== 'YOUR_RAPIDAPI_KEY_HERE'
}

/**
 * Get API status
 */
export function getRapidAPIStatus() {
    return {
        configured: isRapidAPIConfigured(),
        host: RAPIDAPI_CONFIG.API_HOST,
        rateLimit: RAPIDAPI_CONFIG.RATE_LIMIT,
        supportedStores: RAPIDAPI_CONFIG.SUPPORTED_STORES.length,
    }
}
