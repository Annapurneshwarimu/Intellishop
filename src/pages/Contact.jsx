import { useState } from 'react'
import { motion } from 'framer-motion'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // In a real app, this would send data to a backend
        console.log('Form submitted:', formData)
        setSubmitted(true)

        // Reset form after 3 seconds
        setTimeout(() => {
            setSubmitted(false)
            setFormData({ name: '', email: '', message: '' })
        }, 3000)
    }

    return (
        <div className="min-h-screen py-16 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="text-6xl mb-6">💬</div>
                    <h1 className="text-5xl font-bold gradient-text mb-4">Get In Touch</h1>
                    <p className="text-xl text-gray-600">
                        We'd love to hear from you! Share your feedback or ask questions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="card"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>

                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-green-50 border-2 border-green-200 rounded-xl p-8 text-center"
                            >
                                <div className="text-5xl mb-4">✅</div>
                                <h3 className="text-2xl font-bold text-green-700 mb-2">Thank You!</h3>
                                <p className="text-gray-700">
                                    Your message has been received. We'll get back to you soon!
                                </p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none input-glow transition-all duration-300"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none input-glow transition-all duration-300"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none input-glow transition-all duration-300 resize-none"
                                        placeholder="Tell us what's on your mind..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn-primary w-full text-lg">
                                    Send Message 📧
                                </button>
                            </form>
                        )}
                    </motion.div>

                    {/* Contact Info & FAQ */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        {/* Contact Information */}
                        <div className="card">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-violet-600 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">
                                        📧
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                                        <p className="text-gray-600">support@aicompare.com</p>
                                        <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-violet-600 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">
                                        💬
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 mb-1">Live Chat</h3>
                                        <p className="text-gray-600">Available 24/7</p>
                                        <p className="text-sm text-gray-500">Instant support for urgent queries</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-violet-600 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">
                                        🌐
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 mb-1">Social Media</h3>
                                        <div className="flex gap-3 mt-2">
                                            <a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-300">
                                                Twitter
                                            </a>
                                            <a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-300">
                                                Facebook
                                            </a>
                                            <a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-300">
                                                Instagram
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FAQ */}
                        <div className="card bg-gradient-to-br from-violet-50 to-blue-50">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">Is this service free?</h3>
                                    <p className="text-sm text-gray-600">
                                        Yes! AI Compare is completely free for all users. We earn through affiliate partnerships.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">How accurate are the prices?</h3>
                                    <p className="text-sm text-gray-600">
                                        Our AI updates prices in real-time. However, this is a demo with mock data for demonstration.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">Can I request new features?</h3>
                                    <p className="text-sm text-gray-600">
                                        Absolutely! We love feedback. Use the contact form to share your ideas.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">Do you store my data?</h3>
                                    <p className="text-sm text-gray-600">
                                        This is a demo project with no backend. No data is stored or transmitted.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="card bg-gradient-to-r from-primary-600 to-violet-600 text-white">
                            <h2 className="text-xl font-bold mb-4">Need Quick Help?</h2>
                            <div className="space-y-2">
                                <a href="/about" className="block text-white/90 hover:text-white transition-colors duration-300">
                                    → Learn more about us
                                </a>
                                <a href="/compare" className="block text-white/90 hover:text-white transition-colors duration-300">
                                    → Start comparing products
                                </a>
                                <a href="/" className="block text-white/90 hover:text-white transition-colors duration-300">
                                    → Back to home
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Contact
