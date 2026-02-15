import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { searchByImage } from '../services/productAPI'

const SearchBar = ({ onSearch, initialValue = '', className = '' }) => {
    const [searchQuery, setSearchQuery] = useState(initialValue)
    const [isFocused, setIsFocused] = useState(false)
    const [isUploading, setIsUploading] = useState(false)
    const fileInputRef = useRef(null)
    const navigate = useNavigate()

    const handleSearch = (e) => {
        if (e) e.preventDefault()
        if (searchQuery.trim()) {
            if (onSearch) {
                onSearch(searchQuery)
            } else {
                navigate(`/compare?q=${encodeURIComponent(searchQuery)}`)
            }
        }
    }

    const popularSearches = [
        "iPhone 15 Pro",
        "Samsung Galaxy S24 Ultra",
        "MacBook Air M2",
        "Sony WH-1000XM5",
        "iPad Pro"
    ]

    return (
        <div className={`relative ${className}`}>
            <motion.form
                onSubmit={handleSearch}
                className="relative"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
            >
                <div className={`relative flex items-center ${isFocused ? 'animate-glow' : ''}`}>
                    <input
                        type="text"
                        value={isUploading ? "Analyzing..." : searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                        placeholder="Search any product to compare..."
                        disabled={isUploading}
                        className="w-full px-6 py-4 pr-32 text-lg rounded-full border-2 border-primary-300 focus:border-primary-500 focus:outline-none input-glow transition-all duration-300 bg-white shadow-lg disabled:bg-gray-100"
                    />

                    <button
                        type="submit"
                        disabled={isUploading}
                        className="absolute right-2 px-6 py-2 bg-gradient-to-r from-primary-600 to-violet-600 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-70"
                    >
                        Search 🔍
                    </button>
                </div>
            </motion.form>

            {/* Popular Searches */}
            {isFocused && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full mt-2 w-full glass-effect rounded-2xl p-4 shadow-xl z-50"
                >
                    <p className="text-sm font-semibold text-gray-600 mb-2">Popular Searches</p>
                    <div className="space-y-2">
                        {popularSearches.map((search, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setSearchQuery(search)
                                    setIsFocused(false)
                                    handleSearch({ preventDefault: () => { } }) // Trigger search logic manually
                                    // Or just call the navigation explicitly:
                                    navigate(`/compare?q=${encodeURIComponent(search)}`)
                                }}
                                className="block w-full text-left px-3 py-2 rounded-lg hover:bg-primary-50 transition-colors duration-200 text-gray-700 hover:text-primary-600"
                            >
                                <span className="mr-2">🔍</span>
                                {search}
                            </button>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    )
}

export default SearchBar
