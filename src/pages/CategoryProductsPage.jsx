import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import { getCategoryBySlug, ALL_CATEGORIES } from '../data/categories'
import { searchProducts } from '../services/productAPI'

const CategoryProductsPage = () => {
    const { slug } = useParams()
    const navigate = useNavigate()
    const category = getCategoryBySlug(slug)

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Load products for this category
    useEffect(() => {
        const loadCategoryProducts = async () => {
            if (!category) {
                setError('Category not found')
                setLoading(false)
                return
            }

            setLoading(true)
            setError(null)

            try {
                // Search using category name and search terms
                const searchTerm = category.searchTerms?.[0] || category.name
                console.log(`Loading products for category: ${category.name}, searching for: ${searchTerm}`)

                const { products: results } = await searchProducts(searchTerm)

                // Flatten all product groups
                const productKeys = Object.keys(results || {})
                if (productKeys.length > 0) {
                    const allProducts = productKeys.reduce((acc, key) => {
                        return acc.concat(results[key] || [])
                    }, [])
                    setProducts(allProducts)
                } else {
                    setProducts([])
                }
            } catch (err) {
                console.error('Error loading category products:', err)
                setError('Failed to load products. Please try again.')
                setProducts([])
            } finally {
                setLoading(false)
            }
        }

        loadCategoryProducts()
    }, [slug, category])

    // Handle search within category
    const handleSearch = (query) => {
        navigate(`/compare?q=${encodeURIComponent(query)}&category=${slug}`)
    }

    if (!category) {
        return (
            <div className="min-h-screen py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="text-6xl mb-4">😕</div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Category Not Found</h1>
                    <p className="text-gray-600 mb-8">
                        The category you're looking for doesn't exist or has been moved.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link to="/categories" className="btn-primary">
                            Browse All Categories
                        </Link>
                        <Link to="/" className="btn-secondary">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Breadcrumb */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 flex items-center gap-2 text-sm text-gray-600"
                >
                    <Link to="/" className="hover:text-primary-600 transition-colors">
                        Home
                    </Link>
                    <span>›</span>
                    <Link to="/categories" className="hover:text-primary-600 transition-colors">
                        Categories
                    </Link>
                    <span>›</span>
                    <span className="text-gray-900 font-semibold">{category.name}</span>
                </motion.div>

                {/* Category Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 text-center"
                >
                    <div className="text-7xl mb-4">{category.icon}</div>
                    <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-3">
                        {category.name}
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        {category.description}
                    </p>
                </motion.div>

                {/* Search within category */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="max-w-2xl mx-auto mb-8"
                >
                    <SearchBar
                        onSearch={handleSearch}
                        placeholder={`Search in ${category.name}...`}
                    />
                </motion.div>

                {/* Related Categories */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-sm font-semibold text-gray-700">Related:</span>
                        <div className="flex flex-wrap gap-2">
                            {ALL_CATEGORIES
                                .filter(cat => cat.department === category.department && cat.id !== category.id)
                                .slice(0, 5)
                                .map(cat => (
                                    <Link
                                        key={cat.id}
                                        to={`/category/${cat.slug}`}
                                        className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700 transition-colors"
                                    >
                                        {cat.icon} {cat.name}
                                    </Link>
                                ))
                            }
                        </div>
                    </div>
                </motion.div>

                {/* Loading State */}
                {loading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-6xl mb-4 animate-bounce">🔄</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            Loading {category.name}...
                        </h2>
                        <p className="text-gray-600">Finding best deals from multiple vendors</p>
                    </motion.div>
                )}

                {/* Error State */}
                {error && !loading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-6xl mb-4">⚠️</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h2>
                        <p className="text-gray-600 mb-6">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="btn-primary"
                        >
                            Try Again
                        </button>
                    </motion.div>
                )}

                {/* No Products State */}
                {!loading && !error && products.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-6xl mb-4">📦</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            No products available yet
                        </h2>
                        <p className="text-gray-600 mb-6">
                            We're constantly adding new products. Check back soon or try searching for specific items.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => handleSearch(category.name)}
                                className="btn-primary"
                            >
                                Search {category.name}
                            </button>
                            <Link to="/categories" className="btn-secondary">
                                Browse Other Categories
                            </Link>
                        </div>
                    </motion.div>
                )}

                {/* Products Grid */}
                {!loading && !error && products.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-900">
                                Found {products.length} products
                            </h2>
                            <Link
                                to={`/compare?q=${category.searchTerms?.[0] || category.name}`}
                                className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center gap-1"
                            >
                                View All <span>→</span>
                            </Link>
                        </div>

                        <div className="space-y-6">
                            {products.slice(0, 12).map((product, index) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    index={index}
                                />
                            ))}
                        </div>

                        {products.length > 12 && (
                            <div className="mt-8 text-center">
                                <Link
                                    to={`/compare?q=${category.searchTerms?.[0] || category.name}`}
                                    className="btn-primary inline-block"
                                >
                                    View All {products.length} Products →
                                </Link>
                            </div>
                        )}
                    </motion.div>
                )}

                {/* CTA Section */}
                {!loading && (
                    <motion.section
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-16 bg-gradient-to-r from-primary-50 via-violet-50 to-blue-50 rounded-2xl p-8 text-center"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Explore More Categories
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Discover amazing deals across {ALL_CATEGORIES.length}+ product categories
                        </p>
                        <Link to="/categories" className="btn-primary">
                            Browse All Categories
                        </Link>
                    </motion.section>
                )}
            </div>
        </div>
    )
}

export default CategoryProductsPage
