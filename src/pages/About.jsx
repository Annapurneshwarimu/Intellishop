import { motion } from 'framer-motion'

const About = () => {
    return (
        <div className="min-h-screen py-16 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="text-6xl mb-6">🤖</div>
                    <h1 className="text-5xl font-bold gradient-text mb-4">About AI Compare</h1>
                    <p className="text-xl text-gray-600">
                        Your intelligent shopping companion for the best deals
                    </p>
                </motion.div>

                {/* Mission */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="card mb-8"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        At AI Compare, we believe that everyone deserves to make informed purchasing decisions.
                        Our mission is to empower consumers with cutting-edge AI technology that analyzes millions
                        of products across multiple vendors in real-time.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        We're committed to transparency, accuracy, and helping you save both time and money by
                        providing comprehensive product comparisons with intelligent recommendations.
                    </p>
                </motion.div>

                {/* How It Works */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="card mb-8 bg-gradient-to-br from-blue-50 to-violet-50"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">How Our AI Works</h2>
                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-violet-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                1
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Data Collection</h3>
                                <p className="text-gray-700">
                                    Our AI crawlers continuously monitor prices, specifications, and reviews from 50+ major vendors.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-violet-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                2
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Sentiment Analysis</h3>
                                <p className="text-gray-700">
                                    Advanced NLP algorithms analyze thousands of customer reviews to extract genuine insights.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-violet-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                3
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Smart Recommendations</h3>
                                <p className="text-gray-700">
                                    Machine learning models process all data to provide personalized recommendations based on your needs.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-violet-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                4
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Real-Time Updates</h3>
                                <p className="text-gray-700">
                                    Price tracking and availability updates happen in real-time, ensuring you never miss a deal.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Technology Stack */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="card mb-8"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Technology Stack</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { name: 'React', icon: '⚛️' },
                            { name: 'Node.js', icon: '🟢' },
                            { name: 'MongoDB', icon: '🍃' },
                            { name: 'Express', icon: '🚂' },
                            { name: 'TailwindCSS', icon: '🎨' },
                            { name: 'AI/ML', icon: '🤖' },
                            { name: 'Cloud APIs', icon: '☁️' },
                            { name: 'WebSockets', icon: '⚡' }
                        ].map((tech, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05 }}
                                className="bg-gradient-to-br from-primary-50 to-violet-50 p-4 rounded-xl text-center"
                            >
                                <div className="text-3xl mb-2">{tech.icon}</div>
                                <p className="font-semibold text-gray-900">{tech.name}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Features */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="card mb-8"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { icon: '🔍', title: 'Universal Search', desc: 'Search any product across all vendors' },
                            { icon: '💰', title: 'Price Tracking', desc: 'Monitor price changes and get alerts' },
                            { icon: '⭐', title: 'Review Analysis', desc: 'AI-powered sentiment analysis of reviews' },
                            { icon: '🎯', title: 'Smart Suggestions', desc: 'Personalized recommendations' },
                            { icon: '📊', title: 'Comparison Tools', desc: 'Side-by-side feature comparison' },
                            { icon: '🔔', title: 'Deal Alerts', desc: 'Get notified of price drops' }
                        ].map((feature, index) => (
                            <div key={index} className="flex items-start gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                                <div className="text-3xl">{feature.icon}</div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                                    <p className="text-sm text-gray-600">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Demo Notice */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="card bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200"
                >
                    <div className="flex items-start gap-3">
                        <div className="text-3xl">💡</div>
                        <div>
                            <h2 className="text-2xl font-bold text-orange-700 mb-2">Demo Project Notice</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                This is a <strong>frontend demonstration project</strong> built with React and modern web technologies.
                                The product data, prices, and vendors shown are mock data for demonstration purposes only.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                This project showcases the UI/UX design and frontend capabilities of an AI-powered product
                                comparison platform. In a production environment, this would be connected to real APIs,
                                databases, and AI services.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                <strong>Technologies used:</strong> React, React Router, Tailwind CSS, Framer Motion,
                                and modern JavaScript ES6+.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <h2 className="text-3xl font-bold gradient-text mb-4">Start Comparing Today</h2>
                    <p className="text-gray-600 mb-6">
                        Experience the power of AI-driven product comparison
                    </p>
                    <a href="/compare" className="btn-primary text-lg">
                        Try It Now →
                    </a>
                </motion.div>
            </div>
        </div>
    )
}

export default About
