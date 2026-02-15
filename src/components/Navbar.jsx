import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const location = useLocation()

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/categories' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' }
    ]

    const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/')

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 glass-effect"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                            🤖
                        </div>
                        <span className="text-2xl font-bold gradient-text">
                            AI Compare
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 ${isActive(link.path)
                                    ? 'text-primary-600'
                                    : 'text-gray-700 hover:text-primary-600'
                                    }`}
                            >
                                {link.name}
                                {isActive(link.path) && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-600 to-violet-600"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                        <Link to="/compare" className="btn-primary text-sm">
                            Compare Now
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors duration-300"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {isOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200"
                >
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map((link) => (
                            link.submenu ? (
                                <div key={link.path}>
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-300 ${isActive(link.path)
                                            ? 'bg-primary-50 text-primary-600'
                                            : 'text-gray-700 hover:bg-primary-50 hover:text-primary-600'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                    <div className="ml-4 mt-1 space-y-1">
                                        {link.submenu.map((sublink) => (
                                            <Link
                                                key={sublink.path}
                                                to={sublink.path}
                                                onClick={() => setIsOpen(false)}
                                                className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 transition-colors"
                                            >
                                                {sublink.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-300 ${isActive(link.path)
                                        ? 'bg-primary-50 text-primary-600'
                                        : 'text-gray-700 hover:bg-primary-50 hover:text-primary-600'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            )
                        ))}
                        <Link
                            to="/compare"
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center btn-primary mt-4"
                        >
                            Compare Products
                        </Link>
                        <Link
                            to="/insurance"
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors mt-2"
                        >
                            Get Insurance
                        </Link>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    )
}

export default Navbar
