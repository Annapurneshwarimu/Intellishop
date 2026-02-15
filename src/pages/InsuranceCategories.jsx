import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { insuranceCategories } from '../data/policyData';

const InsuranceCategories = () => {
    const navigate = useNavigate();

    const trustStats = [
        { icon: '👥', value: '5M+', label: 'Happy Customers' },
        { icon: '🏆', value: '98%', label: 'Claim Settlement' },
        { icon: '💰', value: '₹500Cr', label: 'Claims Settled' },
        { icon: '⚡', value: '< 2 Min', label: 'Instant Quotes' }
    ];

    const howItWorks = [
        {
            step: 1,
            icon: '📝',
            title: 'Fill Simple Form',
            description: 'Answer a few questions about your requirements'
        },
        {
            step: 2,
            icon: '🔍',
            title: 'Compare Quotes',
            description: 'Get quotes from top insurers side-by-side'
        },
        {
            step: 3,
            icon: '✅',
            title: 'Buy Instant',
            description: 'Choose the best plan and get instant coverage'
        }
    ];

    const benefits = [
        { icon: '💯', title: '100% Unbiased', text: 'Compare policies from 40+ insurers' },
        { icon: '🔒', title: 'Secure & Safe', text: 'Your data is encrypted and secure' },
        { icon: '🎯', title: 'Best Prices', text: 'Get the lowest premium guaranteed' },
        { icon: '📞', title: 'Expert Support', text: 'Free consultation from insurance experts' },
        { icon: '⚡', title: 'Instant Policy', text: 'Get your policy in under 2 minutes' },
        { icon: '✓', title: 'IRDAI Approved', text: 'Certified insurance broker' }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            <span className="gradient-text">Compare & Buy</span>
                            <br />
                            Insurance Online
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                            Find the perfect insurance for you and your family. Compare quotes from India's top insurers in seconds.
                        </p>

                        {/* Quick CTA */}
                        <div className="flex flex-wrap justify-center gap-4">
                            <button
                                onClick={() => navigate('/insurance/health/quote')}
                                className="btn-primary text-lg px-8 py-4"
                            >
                                🏥 Get Health Insurance
                            </button>
                            <button
                                onClick={() => navigate('/insurance/life/quote')}
                                className="btn-secondary text-lg px-8 py-4"
                            >
                                🛡️ Get Life Insurance
                            </button>
                        </div>
                    </motion.div>

                    {/* Trust Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
                    >
                        {trustStats.map((stat, index) => (
                            <div
                                key={index}
                                className="glass-effect text-center p-6 rounded-xl"
                            >
                                <div className="text-4xl mb-2">{stat.icon}</div>
                                <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                                <div className="text-sm text-gray-600">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Insurance Categories */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-bold mb-4">Choose Your Insurance</h2>
                        <p className="text-gray-600 text-lg">Select the type of insurance you're looking for</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {insuranceCategories.map((category, index) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => navigate(`/insurance/${category.id}/quote`)}
                                className="card group cursor-pointer hover:shadow-2xl transition-all duration-300"
                            >
                                <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform`}>
                                    {category.icon}
                                </div>

                                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                                    {category.name}
                                </h3>

                                <p className="text-gray-600 mb-4">{category.description}</p>

                                {category.popular && (
                                    <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-3 py-1 rounded-full font-semibold mb-4">
                                        ⭐ Most Popular
                                    </span>
                                )}

                                <button className="w-full btn-primary group-hover:shadow-lg transition-shadow">
                                    Get Free Quote →
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-16 px-4 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-bold mb-4">How It Works</h2>
                        <p className="text-gray-600 text-lg">Get insured in 3 simple steps</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {howItWorks.map((step, index) => (
                            <motion.div
                                key={step.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="relative"
                            >
                                <div className="card text-center">
                                    <div className="text-6xl mb-4">{step.icon}</div>
                                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-lg">
                                        {step.step}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                    <p className="text-gray-600">{step.description}</p>
                                </div>
                                {index < howItWorks.length - 1 && (
                                    <div className="hidden md:block absolute top-1/2 -right-4 text-3xl text-primary-400">
                                        →
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
                        <p className="text-gray-600 text-lg">India's most trusted insurance comparison platform</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                <div className="text-4xl flex-shrink-0">{benefit.icon}</div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{benefit.title}</h3>
                                    <p className="text-gray-600">{benefit.text}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold mb-4">Ready to Get Protected?</h2>
                        <p className="text-xl mb-8 opacity-90">
                            Compare quotes from 40+ top insurers and save up to 70% on premiums
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button
                                onClick={() => navigate('/insurance/health/quote')}
                                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-shadow"
                            >
                                Get Free Quote
                            </button>
                            <button
                                onClick={() => navigate('/contact')}
                                className="border-2 border-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-primary-600 transition-all"
                            >
                                Talk to Expert
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Trust Seals */}
            <section className="py-8 px-4 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <span className="text-green-600 text-xl">✓</span>
                            <span>IRDAI Certified Broker</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-blue-600 text-xl">🔒</span>
                            <span>SSL Secured</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-purple-600 text-xl">⚡</span>
                            <span>ISO 27001 Certified</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-orange-600 text-xl">🏆</span>
                            <span>Award Winning Service</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default InsuranceCategories;
