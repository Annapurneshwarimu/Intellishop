import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import FeatureCard from '../components/FeatureCard'
import RecommendedForYou from '../components/RecommendedForYou'
import FeaturedProducts from '../components/FeaturedProducts'
import { features } from '../data/mockData'

const Home = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 px-4 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20"
                        animate={{
                            x: [0, 100, 0],
                            y: [0, -100, 0],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                    <motion.div
                        className="absolute top-40 right-10 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-xl opacity-20"
                        animate={{
                            x: [0, -100, 0],
                            y: [0, 100, 0],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="text-7xl mb-6"
                        >
                            🤖
                        </motion.div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text text-shadow">
                            AI-Powered Product Comparison
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
                            Find the best deals across multiple vendors with intelligent recommendations.
                            Compare prices, features, and reviews instantly.
                        </p>

                        {/* Stats */}
                        <div className="flex flex-wrap justify-center gap-8 mb-12">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="text-center"
                            >
                                <div className="text-3xl md:text-4xl font-bold gradient-text">10M+</div>
                                <div className="text-gray-600">Products</div>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="text-center"
                            >
                                <div className="text-3xl md:text-4xl font-bold gradient-text">50+</div>
                                <div className="text-gray-600">Vendors</div>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="text-center"
                            >
                                <div className="text-3xl md:text-4xl font-bold gradient-text">5M+</div>
                                <div className="text-gray-600">Happy Users</div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Search Bar */}
                    <SearchBar className="max-w-3xl mx-auto mb-8" />

                    {/* Quick Action Buttons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap justify-center gap-4 text-sm"
                    >
                        <span className="text-gray-600">Quick searches:</span>
                        <Link to="/compare?q=iPhone 15 Pro" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">
                            iPhone 15 Pro
                        </Link>
                        <Link to="/compare?q=Samsung Galaxy S24" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">
                            Samsung Galaxy S24
                        </Link>
                        <Link to="/compare?q=MacBook Air" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">
                            MacBook Air
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Personalized Recommendations */}
            <RecommendedForYou />

            {/* Featured Products */}
            <section className="bg-gray-50 border-t border-gray-100">
                <FeaturedProducts />
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 bg-white/50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="section-title">Why Choose AI Compare?</h2>
                        <p className="section-subtitle">
                            Powered by advanced AI to make your shopping decisions easier and smarter
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <FeatureCard key={feature.id} feature={feature} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-primary-50 via-violet-50 to-blue-50">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="section-title">How It Works</h2>
                        <p className="section-subtitle">
                            Get the best deals in three simple steps
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                step: "01",
                                icon: "🔍",
                                title: "Search Product",
                                description: "Enter the product name you want to compare"
                            },
                            {
                                step: "02",
                                icon: "🤖",
                                title: "AI Analysis",
                                description: "Our AI compares prices, reviews, and features across vendors"
                            },
                            {
                                step: "03",
                                icon: "✨",
                                title: "Get Best Deal",
                                description: "Choose from AI recommendations and save money"
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="relative"
                            >
                                <div className="card text-center">
                                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-primary-600 to-violet-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                                        {item.step}
                                    </div>
                                    <div className="text-5xl mb-4 mt-4">{item.icon}</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="card bg-gradient-to-r from-primary-600 via-violet-600 to-primary-600 text-white text-center p-12"
                    >
                        <h2 className="text-4xl font-bold mb-4">Ready to Save Money?</h2>
                        <p className="text-xl mb-8 text-white/90">
                            Join millions of smart shoppers who trust AI Compare for the best deals
                        </p>
                        <Link
                            to="/compare"
                            className="inline-block bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                        >
                            Start Comparing Now →
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default Home
