import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getFeaturedProducts } from '../services/productAPI';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await getFeaturedProducts(8);
                if (response.success) {
                    setProducts(response.data);
                }
            } catch (error) {
                console.error('Error loading featured products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="py-12 max-w-7xl mx-auto px-4">
                <div className="h-8 bg-gray-200 rounded w-48 mb-6 animate-pulse"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-80 bg-gray-200 rounded-xl animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    if (products.length === 0) return null;

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8 flex items-center justify-between"
                >
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Popular Products</h2>
                        <p className="text-gray-500 mt-2">Explore our collection of top-rated electronics</p>
                    </div>
                    <a href="/search?q=" className="hidden md:block text-primary-600 font-semibold hover:text-primary-700">
                        View All Products →
                    </a>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product, index) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            index={index}
                            layout="grid"
                            showTrust={false}
                        />
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <a href="/search?q=" className="inline-block py-2 px-6 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                        View All Products
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
