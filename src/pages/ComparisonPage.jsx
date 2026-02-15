import { useState, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import AISummary from '../components/AISummary'
import { renderStars } from '../utils/renderStars'
import { mockProducts, getAIRecommendation } from '../data/mockData'
import { searchProducts, fetchAllProducts, getProductNames } from '../services/productAPI'

const ComparisonPage = () => {
    const location = useLocation()
    const [searchQuery, setSearchQuery] = useState('')
    const [products, setProducts] = useState([])
    const [recommendation, setRecommendation] = useState(null)
    const [viewMode, setViewMode] = useState('cards') // 'cards' or 'table'
    const [sortBy, setSortBy] = useState('rating') // 'rating', 'price-low', 'price-high'
    const [loading, setLoading] = useState(false)
    const [allProducts, setAllProducts] = useState(null)
    const [filters, setFilters] = useState({
        priceRange: [0, Infinity],
        brand: 'all',
        rating: 0,
        availability: 'all',
        delivery: 'all',
    })
    const [selectedForCompare, setSelectedForCompare] = useState([])
    const [shortlist, setShortlist] = useState([])

    // Load all products on mount for suggestions
    useEffect(() => {
        const loadProducts = async () => {
            try {
                const apiProducts = await fetchAllProducts(30)
                setAllProducts(apiProducts)
            } catch (error) {
                console.error('Failed to load products:', error)
                setAllProducts(mockProducts)
            }
        }
        loadProducts()
    }, [])

    // Load shortlist
    useEffect(() => {
        const saved = localStorage.getItem('shortlist')
        if (saved) {
            setShortlist(JSON.parse(saved))
        }
    }, [])

    useEffect(() => {
        const params = new URLSearchParams(location.search)
        const query = params.get('q')
        if (query) {
            setSearchQuery(query)
            handleSearch(query)
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [location.search, viewMode])

    const deriveTrust = (item) => {
        const vendorLower = (item.vendor || '').toLowerCase()
        return {
            ...item,
            isOfficial: vendorLower.includes('official') || vendorLower.includes('store'),
            verifiedSeller: item.rating >= 4.4 || item.reviews > 1200,
            trustedPlatform: ['amazon', 'flipkart', 'reliance', 'croma', 'snapdeal'].some(v => vendorLower.includes(v)),
            warranty: item.warranty || '1 year manufacturer',
            offers: item.offers || ['Bank offers', 'No cost EMI', 'Price protection'],
            reviewSummary: {
                positives: item.pros || [],
                negatives: item.cons || [],
            },
            featureFlags: {
                fastDelivery: (item.delivery || '').toLowerCase().includes('tomorrow') || (item.delivery || '').includes('same day'),
                easyReturns: true,
                officialStore: vendorLower.includes('official'),
                inStock: (item.availability || '').toLowerCase().includes('in stock'),
            }
        }
    }

    const handleSearch = async (query) => {
        setSearchQuery(query)
        setLoading(true)

        try {
            // Try to find in mock data first for exact matches
            let matchedProducts = mockProducts[query]

            // If not found in mock, search via API
            if (!matchedProducts || matchedProducts.length === 0) {
                const searchResult = await searchProducts(query)
                console.log('DEBUG: ComparisonPage raw search result keys:', Object.keys(searchResult || {}));

                // Handle different response structures:
                // 1. Scraper returns { products: {...}, aiRecommendation: ... }
                // 2. DummyJSON returns { "Product Name": [...] } directly
                let apiProducts = searchResult.products || searchResult;
                const aiRecommendation = searchResult.aiRecommendation;

                console.log('DEBUG: Extracted apiProducts keys:', Object.keys(apiProducts || {}));

                // Flatten ALL product groups to show results from all vendors
                const productKeys = Object.keys(apiProducts || {})
                if (productKeys.length > 0) {
                    // Combine all products from all groups into a single array
                    matchedProducts = productKeys.reduce((all, key) => {
                        // Ensure we are concatenating arrays
                        const group = apiProducts[key];
                        if (Array.isArray(group)) {
                            return all.concat(group);
                        }
                        return all;
                    }, []);
                    console.log('DEBUG: Flattened products from all groups:', matchedProducts.length);
                } else {
                    matchedProducts = []
                    console.log('DEBUG: No product keys found in API response');
                }

                // Parse trust signals and normalize price data
                const processedProducts = (matchedProducts || []).map(p => {
                    const trustedProduct = deriveTrust(p);
                    // Ensure numeric priceValue exists for sorting/recommendations
                    if (!trustedProduct.priceValue || trustedProduct.priceValue === 0) {
                        // Try to extract from priceFormatted if it's numeric
                        const priceMatch = String(trustedProduct.priceFormatted || '').match(/[\d,]+/);
                        trustedProduct.priceValue = priceMatch ? parseInt(priceMatch[0].replace(/,/g, '')) : 0;
                    }
                    return trustedProduct;
                });
                setProducts(processedProducts);

                if (processedProducts && processedProducts.length > 0) {
                    const rec = getAIRecommendation(processedProducts) // Pass processed version

                    // Store which product was analyzed
                    const analyzedProductName = aiRecommendation?.analyzedProduct || null;

                    // Merge Backend AI Insight if available
                    if (aiRecommendation && rec && rec.bestPick) {
                        console.log('✨ Applying Backend AI Insight to recommendation');
                        rec.bestPick = {
                            ...rec.bestPick,
                            reviewSummary: aiRecommendation.summary,
                            sentimentTags: [
                                ...(aiRecommendation.pros || []).map(t => ({ text: t, type: 'positive' })),
                                ...(aiRecommendation.cons || []).map(t => ({ text: t, type: 'negative' }))
                            ]
                        };
                        // Add verdict to the recommendation object itself
                        if (aiRecommendation.verdict) {
                            rec.verdict = aiRecommendation.verdict;
                        }
                        // Store which product received ML analysis
                        rec.analyzedProductName = analyzedProductName;
                        rec.mlAnalysis = {
                            summary: aiRecommendation.summary,
                            pros: aiRecommendation.pros,
                            cons: aiRecommendation.cons,
                            verdict: aiRecommendation.verdict,
                            sentimentDistribution: aiRecommendation.sentimentDistribution,
                            total_analyzed: aiRecommendation.total_analyzed
                        };
                    }

                    setRecommendation(rec)
                } else {
                    setRecommendation(null)
                }
                return; // Exit early as we've handled everything
            }

            // Fallback for mock data path (local match)
            setProducts((matchedProducts || []).map(deriveTrust))

            if (matchedProducts && matchedProducts.length > 0) {
                const rec = getAIRecommendation(matchedProducts)
                setRecommendation(rec)
            } else {
                setRecommendation(null)
            }
        } catch (error) {
            console.error('Search error:', error)
            setProducts([])
            setRecommendation(null)
        } finally {
            setLoading(false)
        }
    }

    const filteredProducts = useMemo(() => {
        return products
            .filter(p => {
                const priceMatch = p.priceValue >= filters.priceRange[0] && p.priceValue <= filters.priceRange[1]
                const brandMatch = filters.brand === 'all' || (p.brand || '').toLowerCase() === filters.brand
                const ratingMatch = p.rating >= filters.rating
                const availabilityMatch = filters.availability === 'all' || (p.availability || '').toLowerCase().includes(filters.availability)
                const deliveryMatch = filters.delivery === 'all' || (p.delivery || '').toLowerCase().includes(filters.delivery)
                return priceMatch && brandMatch && ratingMatch && availabilityMatch && deliveryMatch
            })
    }, [products, filters])

    const getSortedProducts = () => {
        const sorted = [...filteredProducts]
        switch (sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.priceValue - b.priceValue)
            case 'price-high':
                return sorted.sort((a, b) => b.priceValue - a.priceValue)
            case 'rating':
            default:
                return sorted.sort((a, b) => b.rating - a.rating)
        }
    }

    const getBadge = (product) => {
        if (!recommendation || !recommendation.bestPick) return null

        if (product.id === recommendation.bestPick.id) {
            return { text: 'Best Pick', icon: '🏆', color: 'bg-green-500' }
        }
        if (recommendation.bestPrice && product.id === recommendation.bestPrice.id) {
            return { text: 'Best Price', icon: '💰', color: 'bg-blue-500' }
        }
        if (recommendation.valueForMoney && product.id === recommendation.valueForMoney.id) {
            return { text: 'Best Value', icon: '🎯', color: 'bg-purple-500' }
        }
        return null
    }

    // renderStars helper is now imported from utils

    const sortedProducts = getSortedProducts()

    const launchCompare = () => {
        setViewMode('compare')
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const toggleSelect = (product) => {
        setSelectedForCompare((prev) => {
            const exists = prev.find(p => p.id === product.id)
            if (exists) return prev.filter(p => p.id !== product.id)
            if (prev.length >= 3) return prev // cap at 3
            return [...prev, product]
        })
    }

    const toggleShortlist = (product) => {
        setShortlist((prev) => {
            const exists = prev.find(p => p.id === product.id)
            let updated
            if (exists) {
                updated = prev.filter(p => p.id !== product.id)
            } else {
                updated = [...prev, product]
            }
            localStorage.setItem('shortlist', JSON.stringify(updated))
            return updated
        })
    }

    const brandOptions = useMemo(() => {
        const brands = new Set(products.map(p => (p.brand || '').toLowerCase()).filter(Boolean))
        return Array.from(brands)
    }, [products])

    return (
        <div className="h-screen flex flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-violet-50">
            <div className="flex-none pt-8 px-4 max-w-7xl mx-auto w-full">
                {/* Search Bar */}
                <div className="mb-4">
                    <SearchBar onSearch={handleSearch} initialValue={searchQuery} />
                </div>
            </div>

            <div className="flex-1 min-h-0 max-w-7xl mx-auto w-full px-4 pb-4">
                {/* Loading State */}
                {loading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 overflow-y-auto h-full"
                    >
                        <div className="text-6xl mb-4 animate-bounce">🔄</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Searching products...</h2>
                        <p className="text-gray-600">Analyzing prices across multiple vendors</p>
                    </motion.div>
                )}

                {!loading && products.length === 0 && searchQuery && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 overflow-y-auto h-full"
                    >
                        <div className="text-6xl mb-4">🔍</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">No results found for "{searchQuery}"</h2>
                        <p className="text-gray-600 mb-6">Try searching for popular products like:</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {Object.keys(allProducts || mockProducts).slice(0, 8).map((key) => (
                                <button
                                    key={key}
                                    onClick={() => handleSearch(key)}
                                    className="btn-secondary text-sm"
                                >
                                    {key}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {!loading && products.length === 0 && !searchQuery && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 overflow-y-auto h-full"
                    >
                        <div className="text-6xl mb-4">🛍️</div>
                        <h2 className="text-3xl font-bold gradient-text mb-4">Start Comparing Products</h2>
                        <p className="text-gray-600 mb-8">Search for any product to see price comparisons and AI recommendations</p>
                        <div className="max-w-md mx-auto space-y-3">
                            <p className="text-sm font-semibold text-gray-700">Try these popular searches:</p>
                            {Object.keys(allProducts || mockProducts).slice(0, 6).map((key) => (
                                <button
                                    key={key}
                                    onClick={() => handleSearch(key)}
                                    className="block w-full btn-primary"
                                >
                                    🔍 {key}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {products.length > 0 && (
                    <div className="h-full flex flex-col">
                        {/* Results Header & Controls - Fixed at top of content area */}
                        <div className="flex-none mb-4">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-4"
                            >
                                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                                    Comparing: <span className="gradient-text">{searchQuery}</span>
                                </h1>
                                <p className="text-sm text-gray-600">
                                    Found {products.length} options from trusted vendors
                                </p>
                            </motion.div>

                            <div className="flex flex-wrap gap-4 items-center justify-between p-3 glass-effect rounded-xl text-sm">
                                {/* View Mode Toggle */}
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-gray-700">View:</span>
                                    <button
                                        onClick={() => setViewMode('cards')}
                                        className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-300 ${viewMode === 'cards'
                                            ? 'bg-primary-600 text-white shadow'
                                            : 'bg-white text-gray-700 hover:bg-gray-100'
                                            }`}
                                    >
                                        📋 Cards
                                    </button>
                                    <button
                                        onClick={() => setViewMode('table')}
                                        className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-300 ${viewMode === 'table'
                                            ? 'bg-primary-600 text-white shadow'
                                            : 'bg-white text-gray-700 hover:bg-gray-100'
                                            }`}
                                    >
                                        📊 Table
                                    </button>
                                </div>

                                {/* Sort Options */}
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-gray-700">Sort:</span>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="px-3 py-1.5 rounded-lg border border-gray-200 focus:border-primary-500 bg-white"
                                    >
                                        <option value="rating">⭐ Rating</option>
                                        <option value="price-low">💰 Price: Low to High</option>
                                        <option value="price-high">💎 Price: High to Low</option>
                                    </select>
                                </div>

                                {/* Smart Filters - Simplified for space */}
                                <div className="flex flex-wrap gap-2">
                                    <select
                                        className="px-2 py-1.5 rounded-lg border border-gray-200 focus:border-primary-500"
                                        value={filters.brand}
                                        onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
                                    >
                                        <option value="all">All Brands</option>
                                        {brandOptions.map(b => (
                                            <option key={b} value={b}>{b.toUpperCase()}</option>
                                        ))}
                                    </select>
                                    <select
                                        className="px-2 py-1.5 rounded-lg border border-gray-200 focus:border-primary-500"
                                        value={filters.rating}
                                        onChange={(e) => setFilters({ ...filters, rating: Number(e.target.value) })}
                                    >
                                        <option value={0}>Any Rating</option>
                                        <option value={4}>4★+</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Split Panes - Scrollable Areas */}
                        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Left Pane: Products List */}
                            <div className="lg:col-span-2 overflow-y-auto pr-2 custom-scrollbar fade-mask-bottom h-full">
                                {viewMode === 'cards' && (
                                    <div className="space-y-6 pb-20">
                                        {sortedProducts.map((product, index) => {
                                            // Check if this product was the one analyzed by ML
                                            const isAnalyzedProduct = recommendation?.analyzedProductName &&
                                                product.productName === recommendation.analyzedProductName;
                                            const mlData = isAnalyzedProduct ? recommendation.mlAnalysis : null;

                                            return (
                                                <ProductCard
                                                    key={product.id}
                                                    product={product}
                                                    badge={getBadge(product)}
                                                    index={index}
                                                    onSelect={toggleSelect}
                                                    isSelected={selectedForCompare.some(p => p.id === product.id)}
                                                    onShortlistToggle={toggleShortlist}
                                                    isShortlisted={shortlist.some(p => p.id === product.id)}
                                                    selectedCount={selectedForCompare.length}
                                                    onLaunchCompare={launchCompare}
                                                    mlAnalysis={mlData}
                                                />
                                            );
                                        })}
                                    </div>
                                )}
                                {viewMode === 'table' && (
                                    <div className="card overflow-x-auto pb-20">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="border-b-2 border-gray-200">
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Vendor</th>
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Price</th>
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Rating</th>
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Delivery</th>
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {sortedProducts.map((product, index) => (
                                                    <motion.tr
                                                        key={product.id}
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: index * 0.1 }}
                                                        className="border-b border-gray-100 hover:bg-primary-50 transition-colors duration-200"
                                                    >
                                                        <td className="py-4 px-4">
                                                            <div className="flex items-center gap-3">
                                                                <img
                                                                    src={product.image}
                                                                    alt={product.vendor}
                                                                    className="w-12 h-12 object-cover rounded-lg"
                                                                    onError={(e) => {
                                                                        e.target.src = 'https://via.placeholder.com/100'
                                                                    }}
                                                                />
                                                                <div>
                                                                    <p className="font-semibold text-gray-900">{product.vendor}</p>
                                                                    {getBadge(product) && (
                                                                        <span className={`text-xs px-2 py-0.5 rounded-full ${getBadge(product).color} text-white`}>
                                                                            {getBadge(product).icon} {getBadge(product).text}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-4">
                                                            <p className="text-xl font-bold gradient-text">{product.price}</p>
                                                        </td>
                                                        <td className="py-4 px-4">
                                                            <div className="flex items-center gap-1">
                                                                <span className="text-yellow-400">★</span>
                                                                <span className="font-semibold">{product.rating}</span>
                                                                <span className="text-sm text-gray-500">({product.reviews})</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-4">
                                                            <p className="text-sm text-gray-600">{product.delivery}</p>
                                                        </td>
                                                        <td className="py-4 px-4">
                                                            <a
                                                                href={product.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-block px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-300 text-sm font-semibold"
                                                            >
                                                                Visit →
                                                            </a>
                                                            <button
                                                                onClick={() => toggleSelect(product)}
                                                                className={`ml-2 px-3 py-2 rounded-lg text-sm font-semibold ${selectedForCompare.some(p => p.id === product.id) ? 'bg-primary-100 text-primary-700' : 'bg-gray-50 text-gray-700 border border-gray-200'}`}
                                                            >
                                                                {selectedForCompare.some(p => p.id === product.id) ? 'Selected' : 'Compare'}
                                                            </button>
                                                        </td>
                                                    </motion.tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                {viewMode === 'compare' && (
                                    <div className="card overflow-x-auto pb-20">
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-2xl font-bold">Side-by-Side Comparison</h2>
                                            <button
                                                onClick={() => setViewMode('cards')}
                                                className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-1"
                                            >
                                                ← Back to Results
                                            </button>
                                        </div>

                                        {selectedForCompare.length < 2 ? (
                                            <div className="text-center py-10 text-gray-500">
                                                <p className="mb-2 text-xl">Select at least 2 products to compare</p>
                                                <button onClick={() => setViewMode('cards')} className="btn-primary">Find Products</button>
                                            </div>
                                        ) : (
                                            <table className="w-full border-collapse">
                                                <thead>
                                                    <tr>
                                                        <th className="p-4 text-left bg-gray-50 border-b min-w-[150px]">Feature</th>
                                                        {selectedForCompare.map(product => (
                                                            <th key={product.id} className="p-4 text-left border-b min-w-[200px]">
                                                                <div className="flex flex-col gap-2">
                                                                    <img src={product.image} alt={product.vendor} className="w-20 h-20 object-cover rounded-lg" />
                                                                    <span className="font-bold text-lg">{product.vendor}</span>
                                                                    <a href={product.url} target="_blank" rel="noreferrer" className="text-xs text-primary-600 hover:underline">Visit Store ↗</a>
                                                                </div>
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-100">
                                                    <tr>
                                                        <td className="p-4 font-semibold text-gray-700">Price</td>
                                                        {selectedForCompare.map(product => (
                                                            <td key={product.id} className="p-4">
                                                                <span className="text-xl font-bold gradient-text">{product.price}</span>
                                                            </td>
                                                        ))}
                                                    </tr>
                                                    <tr>
                                                        <td className="p-4 font-semibold text-gray-700">Rating</td>
                                                        {selectedForCompare.map(product => (
                                                            <td key={product.id} className="p-4">
                                                                <div className="flex items-center gap-1">
                                                                    {renderStars(product.rating)}
                                                                    <span className="ml-1 text-sm text-gray-600">({product.reviews})</span>
                                                                </div>
                                                            </td>
                                                        ))}
                                                    </tr>
                                                    <tr>
                                                        <td className="p-4 font-semibold text-gray-700">Stock</td>
                                                        {selectedForCompare.map(product => (
                                                            <td key={product.id} className="p-4">
                                                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${(product.availability || '').toLowerCase().includes('in stock')
                                                                    ? 'bg-green-100 text-green-700'
                                                                    : 'bg-red-100 text-red-700'
                                                                    }`}>
                                                                    {product.availability}
                                                                </span>
                                                            </td>
                                                        ))}
                                                    </tr>
                                                    <tr>
                                                        <td className="p-4 font-semibold text-gray-700">Delivery</td>
                                                        {selectedForCompare.map(product => (
                                                            <td key={product.id} className="p-4 text-sm">{product.delivery}</td>
                                                        ))}
                                                    </tr>
                                                    <tr>
                                                        <td className="p-4 font-semibold text-gray-700 align-top">Pros</td>
                                                        {selectedForCompare.map(product => (
                                                            <td key={product.id} className="p-4 align-top">
                                                                <ul className="list-none space-y-1 text-sm">
                                                                    {(product.pros || []).map((pro, i) => (
                                                                        <li key={i} className="flex items-start gap-1">
                                                                            <span className="text-green-500">✓</span> {pro}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </td>
                                                        ))}
                                                    </tr>
                                                    <tr>
                                                        <td className="p-4 font-semibold text-gray-700 align-top">Cons</td>
                                                        {selectedForCompare.map(product => (
                                                            <td key={product.id} className="p-4 align-top">
                                                                <ul className="list-none space-y-1 text-sm">
                                                                    {(product.cons || []).map((con, i) => (
                                                                        <li key={i} className="flex items-start gap-1">
                                                                            <span className="text-red-500">⚠</span> {con}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </td>
                                                        ))}
                                                    </tr>
                                                </tbody>
                                            </table>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Right Pane: AI Insights & Sidebar */}
                            <div className="lg:col-span-1 overflow-y-auto h-full pr-2 custom-scrollbar pb-20">
                                <div className="space-y-4">
                                    <AISummary recommendation={recommendation} />

                                    {/* Side-by-side comparison mini table */}
                                    {selectedForCompare.length > 0 && (
                                        <div className="card border-2 border-primary-100 sticky top-0 bg-white z-10 shadow-lg">
                                            <div className="flex items-center justify-between mb-3">
                                                <p className="font-bold text-gray-800 flex items-center gap-2">
                                                    <span>⚖️</span> Compare ({selectedForCompare.length}/3)
                                                </p>
                                                <button className="text-xs text-red-500 hover:text-red-700" onClick={() => setSelectedForCompare([])}>Clear</button>
                                            </div>
                                            <div className="space-y-3 mb-4">
                                                {selectedForCompare.map(item => (
                                                    <div key={item.id} className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded">
                                                        <img src={item.image} alt="" className="w-8 h-8 rounded object-cover" />
                                                        <div className="overflow-hidden">
                                                            <p className="font-semibold truncate">{item.vendor}</p>
                                                            <p className="text-xs text-gray-500">{item.price}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <button
                                                onClick={() => setViewMode('compare')}
                                                disabled={selectedForCompare.length < 2}
                                                className={`w-full py-2 rounded-lg font-bold text-sm transition-all ${selectedForCompare.length >= 2
                                                    ? 'bg-primary-600 text-white shadow-lg hover:shadow-xl hover:bg-primary-700'
                                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    }`}
                                            >
                                                {selectedForCompare.length < 2 ? 'Select 2+ to Compare' : 'Compare Now →'}
                                            </button>
                                        </div>
                                    )}

                                    {/* Shortlist */}
                                    <div className="card">
                                        <div className="flex items-center justify-between mb-3">
                                            <p className="font-semibold text-gray-800">Saved for later</p>
                                            {shortlist.length > 0 && (
                                                <button className="text-xs text-primary-600" onClick={() => { setShortlist([]); localStorage.removeItem('shortlist'); }}>Clear</button>
                                            )}
                                        </div>
                                        {shortlist.length === 0 ? (
                                            <p className="text-sm text-gray-500">Save products to compare anytime. No login needed.</p>
                                        ) : (
                                            <div className="space-y-2">
                                                {shortlist.map(item => (
                                                    <div key={item.id} className="flex items-center justify-between text-sm">
                                                        <div>
                                                            <p className="font-semibold">{item.vendor}</p>
                                                            <p className="text-gray-600">{item.price}</p>
                                                        </div>
                                                        <button
                                                            onClick={() => toggleShortlist(item)}
                                                            className="text-xs text-red-500"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ComparisonPage


