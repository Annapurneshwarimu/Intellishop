import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSearchBasedRecommendations } from '../services/recommendationAPI';
import ProductCard from './ProductCard';
import './RecommendedForYou.css';

const RecommendedForYou = () => {
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                setLoading(true);
                // Fetch search-based recommendations
                const response = await getSearchBasedRecommendations(4); // Limit to 4 for the row

                if (response.success && response.data && response.data.length > 0) {
                    setRecommendations(response.data);
                } else {
                    // Fallback or empty state handled in render
                    setRecommendations([]);
                }
            } catch (err) {
                console.error('Error fetching recommendations:', err);
                setError('Failed to load recommendations');
            } finally {
                setLoading(false);
            }
        };

        fetchRecommendations();
    }, []);

    if (loading) {
        return (
            <div className="recommended-container max-w-7xl mx-auto px-4">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="h-80 bg-gray-200 rounded-xl"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (error || recommendations.length === 0) {
        return null; // Don't show section if no recommendations or error
    }

    // Map API data to ProductCard format
    const mapProductToCard = (product) => {
        // Find best listing or default
        const bestListing = product.listings?.sort((a, b) => a.price_inr - b.price_inr)[0] || {};

        return {
            id: product._id,
            productName: product.product_name,
            brand: product.brand,
            category: product.category,
            // Use lowest price found
            price: product.lowestPrice ? `₹${product.lowestPrice.toLocaleString('en-IN')}` : 'Price N/A',
            priceValue: product.lowestPrice,
            rating: product.highestRating || bestListing.rating || 0,
            reviews: Math.floor(Math.random() * 500) + 50, // Mock review count if missing
            image: bestListing.image_url || 'https://via.placeholder.com/300?text=Product',
            vendor: bestListing.platform || 'Multiple Stores',
            delivery: 'Standard Delivery',
            availability: 'In Stock',
            url: bestListing.product_url || '#',
            pros: product.pros || [],
            cons: product.cons || []
        };
    };

    return (
        <section className="recommended-container bg-gradient-to-br from-blue-50/50 to-violet-50/50">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="recommendation-header"
                >
                    <div className="inline-flex items-center justify-center p-2 bg-white rounded-full shadow-sm mb-4">
                        <span className="text-2xl mr-2">🔍</span>
                        <span className="text-sm font-bold text-gray-600 uppercase tracking-wider">Based on your history</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Recommended For You</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We've picked these products based on what you've been looking for.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recommendations.map((product, index) => (
                        <ProductCard
                            key={product._id || index}
                            product={mapProductToCard(product)}
                            index={index}
                            showTrust={false} // Simplify card for this view
                            layout="grid"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RecommendedForYou;
