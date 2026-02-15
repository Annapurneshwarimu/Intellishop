
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { renderStars } from '../utils/renderStars'
import { fetchAllProducts } from '../services/productAPI'
import { mockProducts } from '../data/mockData'

const ComparisonResultPage = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const [selectedProducts, setSelectedProducts] = useState([])
    const [loading, setLoading] = useState(true)

    // renderStars helper is now imported from utils

    useEffect(() => {
        const loadProducts = async () => {
            const params = new URLSearchParams(location.search)
            const ids = params.get('ids')

            if (!ids) {
                setLoading(false)
                return
            }

            const idList = ids.split(',')

            // In a real app, we'd fetch by specific IDs. 
            // Here we'll load all potential products (mock + api buffer) and filter.
            // For simplicity and speed in this demo, we check mockData and assume passed products might be there.
            // If we need data persistence from the previous page without re-fetching, 
            // passing via location.state is better, but URL params allows sharing links.

            // Strategy: Try to find in mockProducts values (flattened).
            // Since we don't have a reliable 'getById' API, we'll iterate known sources.

            let found = []

            // 1. Check Mock Data
            const allMock = Object.values(mockProducts).flat()
            found = allMock.filter(p => idList.includes(String(p.id)))

            if (found.length < idList.length) {
                // 2. Try fetching (or use a global store in a real app)
                try {
                    // This is imperfect for "search results" passed to a new page without global state
                    // We will rely on location.state if available for immediate consistency
                    if (location.state && location.state.products) {
                        found = location.state.products
                    } else {
                        // Fallback: This might miss dynamically scraped products not in mock/store
                    }
                } catch (e) {
                    console.error(e)
                }
            }

            setSelectedProducts(found)
            setLoading(false)
        }
        loadProducts()
    }, [location.search, location.state])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-2xl animate-bounce">🔄 Loading Comparison...</div>
            </div>
        )
    }

    if (selectedProducts.length === 0) {
        return (
            <div className="min-h-screen p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">No products found to compare.</h2>
                <button onClick={() => navigate('/compare')} className="btn-primary">Back to Search</button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                <button
                    onClick={() => navigate('/compare')}
                    className="mb-6 text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-1"
                >
                    ← Back to Search
                </button>

                <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Comparison Result</h1>

                <div className="card overflow-x-auto shadow-xl">
                    <table className="w-full border-collapse min-w-[800px]">
                        <thead>
                            <tr>
                                <th className="p-4 text-left bg-gray-50 border-b min-w-[150px] sticky left-0 z-10">Feature</th>
                                {selectedProducts.map(product => (
                                    <th key={product.id} className="p-4 text-left border-b min-w-[250px] bg-white">
                                        <div className="flex flex-col gap-2">
                                            <img src={product.image} alt={product.vendor} className="w-32 h-32 object-contain rounded-lg mx-auto" />
                                            <span className="font-bold text-lg text-center">{product.vendor}</span>
                                            <p className="text-center font-bold text-xl gradient-text">{product.price}</p>
                                            <a href={product.url} target="_blank" rel="noreferrer" className="block text-center btn-secondary text-xs mt-2">Visit Store ↗</a>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr>
                                <td className="p-4 font-semibold text-gray-700 bg-gray-50 sticky left-0">Rating</td>
                                {selectedProducts.map(product => (
                                    <td key={product.id} className="p-4">
                                        <div className="flex items-center justify-center gap-1">
                                            <span className="font-bold text-lg">{product.rating}</span>
                                            <div className="flex">{renderStars(product.rating)}</div>
                                            <span className="text-xs text-gray-500">({product.reviews})</span>
                                        </div>
                                    </td>
                                ))}
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-gray-700 bg-gray-50 sticky left-0">Stock Status</td>
                                {selectedProducts.map(product => (
                                    <td key={product.id} className="p-4 text-center">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${(product.availability || '').toLowerCase().includes('in stock') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                            {product.availability || 'Unknown'}
                                        </span>
                                    </td>
                                ))}
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-gray-700 bg-gray-50 sticky left-0">Delivery</td>
                                {selectedProducts.map(product => (
                                    <td key={product.id} className="p-4 text-center text-sm">{product.delivery || 'Standard Delivery'}</td>
                                ))}
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-gray-700 align-top bg-gray-50 sticky left-0">Pros</td>
                                {selectedProducts.map(product => (
                                    <td key={product.id} className="p-4 align-top">
                                        <ul className="space-y-1 text-sm">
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
                                <td className="p-4 font-semibold text-gray-700 align-top bg-gray-50 sticky left-0">Cons</td>
                                {selectedProducts.map(product => (
                                    <td key={product.id} className="p-4 align-top">
                                        <ul className="space-y-1 text-sm">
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
                </div>
            </div>
        </div>
    )
}

export default ComparisonResultPage
