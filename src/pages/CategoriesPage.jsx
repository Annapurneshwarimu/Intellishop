import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import {
    ALL_CATEGORIES,
    CATEGORY_DEPARTMENTS,
    getCategoriesByDepartment,
    getTrendingCategories,
    searchCategories,
    getDepartmentList
} from '../data/categories'

const CategoriesPage = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedDepartment, setSelectedDepartment] = useState('ALL')

    const departments = getDepartmentList()

    // Filter categories based on search and department
    const filteredCategories = useMemo(() => {
        let categories = ALL_CATEGORIES

        // Filter by department
        if (selectedDepartment !== 'ALL') {
            categories = getCategoriesByDepartment(selectedDepartment)
        }

        // Filter by search query
        if (searchQuery.trim()) {
            categories = searchCategories(searchQuery)
        }

        return categories
    }, [selectedDepartment, searchQuery])

    const trendingCategories = getTrendingCategories()

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
                        Browse All Categories
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore products across {ALL_CATEGORIES.length}+ categories and find the best deals from multiple vendors
                    </p>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="max-w-2xl mx-auto mb-8"
                >
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search categories... (e.g., smartphones, fashion, kitchen)"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-6 py-4 pr-12 rounded-2xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none text-lg transition-all"
                        />
                        <span className="absolute right-5 top-1/2 transform -translate-y-1/2 text-2xl">
                            🔍
                        </span>
                    </div>
                </motion.div>

                {/* Department Filter */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-8"
                >
                    <div className="flex flex-wrap justify-center gap-3">
                        <button
                            onClick={() => setSelectedDepartment('ALL')}
                            className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 ${selectedDepartment === 'ALL'
                                    ? 'bg-gradient-to-r from-primary-600 to-violet-600 text-white shadow-lg scale-105'
                                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-primary-400'
                                }`}
                        >
                            All ({ALL_CATEGORIES.length})
                        </button>
                        {departments.map((dept) => (
                            <button
                                key={dept.key}
                                onClick={() => setSelectedDepartment(dept.key)}
                                className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 ${selectedDepartment === dept.key
                                        ? 'bg-gradient-to-r from-primary-600 to-violet-600 text-white shadow-lg scale-105'
                                        : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-primary-400'
                                    }`}
                            >
                                {dept.name} ({dept.count})
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Trending Categories */}
                {!searchQuery && selectedDepartment === 'ALL' && (
                    <section className="mb-12">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <span>🔥</span> Trending Categories
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {trendingCategories.map((category, index) => (
                                    <CategoryCard
                                        key={category.id}
                                        category={category}
                                        index={index}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* All Categories / Filtered Results */}
                <section>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        {searchQuery && (
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                Search Results for "{searchQuery}" ({filteredCategories.length})
                            </h2>
                        )}
                        {!searchQuery && selectedDepartment !== 'ALL' && (
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                {CATEGORY_DEPARTMENTS[selectedDepartment]} ({filteredCategories.length})
                            </h2>
                        )}
                        {!searchQuery && selectedDepartment === 'ALL' && (
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                All Categories ({filteredCategories.length})
                            </h2>
                        )}

                        {filteredCategories.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredCategories.map((category, index) => (
                                    <CategoryCard
                                        key={category.id}
                                        category={category}
                                        index={index}
                                    />
                                ))}
                            </div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-20"
                            >
                                <div className="text-6xl mb-4">😔</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Categories Found</h3>
                                <p className="text-gray-600 mb-6">
                                    Try a different search term or browse all categories
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchQuery('')
                                        setSelectedDepartment('ALL')
                                    }}
                                    className="btn-primary"
                                >
                                    Clear Filters
                                </button>
                            </motion.div>
                        )}
                    </motion.div>
                </section>

                {/* Quick Links Section */}
                {!searchQuery && selectedDepartment === 'ALL' && (
                    <motion.section
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-16 bg-gradient-to-r from-primary-50 via-violet-50 to-blue-50 rounded-2xl p-8"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                            Can't find what you're looking for?
                        </h2>
                        <p className="text-gray-600 text-center mb-6">
                            Try searching for specific products or browse by department
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/compare" className="btn-primary">
                                🔍 Search Products
                            </Link>
                            <Link to="/" className="btn-secondary">
                                🏠 Back to Home
                            </Link>
                        </div>
                    </motion.section>
                )}
            </div>
        </div>
    )
}

export default CategoriesPage
