import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const CategoryCard = ({ category, index }) => {
    const navigate = useNavigate()

    const handleClick = () => {
        // Navigate to dedicated category page
        navigate(`/category/${category.slug}`)
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleClick}
            className="card card-hover cursor-pointer group"
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}></div>

            <div className="relative text-center">
                <motion.div
                    className="text-6xl mb-4"
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                >
                    {category.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.description}</p>

                <motion.div
                    className="mt-4 inline-flex items-center text-primary-600 font-semibold text-sm"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                >
                    Explore <span className="ml-1">→</span>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default CategoryCard
