import { motion } from 'framer-motion'
import { renderStars } from '../utils/renderStars'

const ProductCard = ({
    product,
    badge = null,
    index = 0,
    onSelect = null,
    isSelected = false,
    onShortlistToggle = null,
    isShortlisted = false,
    showTrust = true,
    selectedCount = 0,
    onLaunchCompare = () => { },
    mlAnalysis = null,
    layout = 'list' // 'list' or 'grid'
}) => {
    const isGrid = layout === 'grid';

    // Derived trust badges
    const trustBadges = []
    if (product.rating >= 4.5) trustBadges.push('Top Rated')
    if (product.reviews > 1000) trustBadges.push('Best Seller')
    const vendorLower = (product.vendor || '').toLowerCase()
    if (['amazon', 'flipkart', 'reliance', 'croma', 'samsung', 'apple'].some(v => vendorLower.includes(v))) {
        trustBadges.push('Verified Seller')
    }

    // Derived feature summary
    const featureSummary = [
        { label: 'Warranty', value: product.warranty || '1 Year', icon: '🛡️' },
        { label: 'Delivery', value: product.delivery || 'Standard', icon: '🚚' },
        { label: 'Returns', value: '7 Days', icon: '🔄' },
        { label: 'Condition', value: 'New', icon: '✨' }
    ]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`card card-hover relative overflow-hidden ${isSelected ? 'ring-2 ring-primary-500' : ''} h-full`}
        >
            {/* Badge */}
            {badge && (
                <div className="absolute top-4 right-4 z-10">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${badge.color} text-white shadow-lg`}>
                        {badge.icon} {badge.text}
                    </span>
                </div>
            )}

            <div className={`flex ${isGrid ? 'flex-col' : 'flex-col md:flex-row'} gap-6 h-full`}>
                {/* Product Image */}
                <div className={`${isGrid ? 'w-full h-48' : 'md:w-40 h-40'} flex-shrink-0 bg-gray-50 flex items-center justify-center`}>
                    <img
                        src={product.image}
                        alt={product.productName}
                        className="w-full h-full object-contain p-4 mix-blend-multiply"
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x400?text=Product+Image'
                        }}
                    />
                </div>

                {/* Product Details */}
                <div className="flex-grow flex flex-col">
                    {/* Header: Product Name & Vendor */}
                    <div className="flex items-start justify-between mb-2">
                        <div>
                            <h3 className={`${isGrid ? 'text-lg' : 'text-xl'} font-bold text-gray-900 line-clamp-2 leading-tight mb-1`}>
                                {product.productName}
                            </h3>
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                {product.vendor}
                            </p>
                        </div>
                        {!isGrid && (
                            <div className="text-right flex-shrink-0 ml-4">
                                <p className="text-3xl font-bold gradient-text">{product.price}</p>
                            </div>
                        )}
                    </div>

                    {/* Price for Grid View (shown below title) */}
                    {isGrid && (
                        <div className="mb-3">
                            <p className="text-2xl font-bold gradient-text">{product.price}</p>
                        </div>
                    )}

                    {/* Rating and Reviews */}
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center">
                            {renderStars(product.rating || 0)}
                        </div>
                        <span className="text-sm font-semibold text-gray-700">{product.rating || 'N/A'}</span>
                        <span className="text-sm text-gray-500">({(product.reviews || 0).toLocaleString()} reviews)</span>
                    </div>

                    {/* Trust & tags */}
                    {showTrust && trustBadges.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {trustBadges.map((tag) => (
                                <span key={tag} className="text-[11px] px-2 py-1 rounded-full bg-primary-50 text-primary-700 border border-primary-100">
                                    ✅ {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Delivery Info */}
                    <div className="flex items-center gap-4 mb-3 text-sm">
                        <div className="flex items-center gap-1 text-green-600">
                            <span>🚚</span>
                            <span>{product.delivery || 'Standard delivery'}</span>
                        </div>
                        <div className="flex items-center gap-1 text-blue-600">
                            <span>✓</span>
                            <span>{product.availability || 'Check availability'}</span>
                        </div>
                    </div>

                    {/* AI Summary / Review highlights - "Customers Say" */}
                    {mlAnalysis && (
                        <div className="card bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border-2 border-indigo-200 rounded-xl p-3 mb-3">
                            <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                                <span>🤖</span> AI Review Analysis
                                <span className="ml-auto px-2 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-bold rounded-full border border-purple-300">
                                    ✨ ML Powered
                                </span>
                            </h3>

                            <div className="space-y-2">
                                {/* Verdict Badge */}
                                {mlAnalysis.verdict && (
                                    <div className={`p-2 rounded-lg text-xs font-bold ${mlAnalysis.verdict.toLowerCase().includes('recommend') && !mlAnalysis.verdict.toLowerCase().includes('not')
                                        ? 'bg-green-100 text-green-800 border border-green-300'
                                        : mlAnalysis.verdict.toLowerCase().includes('not recommend')
                                            ? 'bg-red-100 text-red-800 border border-red-300'
                                            : 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                                        }`}>
                                        {mlAnalysis.verdict.toLowerCase().includes('recommend') && !mlAnalysis.verdict.toLowerCase().includes('not') ? '✅' :
                                            mlAnalysis.verdict.toLowerCase().includes('not recommend') ? '⚠️' : '⚖️'} {mlAnalysis.verdict}
                                    </div>
                                )}

                                {/* Sentiment Tags */}
                                {(mlAnalysis.pros?.length > 0 || mlAnalysis.cons?.length > 0) && (
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {mlAnalysis.pros?.slice(0, 3).map((pro, idx) => (
                                            <span
                                                key={`pro-${idx}`}
                                                className="px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 bg-green-100 text-green-800 border border-green-200"
                                            >
                                                👍 {pro}
                                            </span>
                                        ))}
                                        {mlAnalysis.cons?.slice(0, 2).map((con, idx) => (
                                            <span
                                                key={`con-${idx}`}
                                                className="px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 bg-orange-100 text-orange-800 border border-orange-200"
                                            >
                                                ⚖️ {con}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* ML Summary */}
                                {mlAnalysis.summary && (
                                    <div className="bg-white p-2 rounded-lg text-xs leading-relaxed shadow-sm border border-indigo-100">
                                        {mlAnalysis.summary}
                                    </div>
                                )}

                                {/* Platform Sentiment Distribution */}
                                {mlAnalysis.sentimentDistribution && Object.keys(mlAnalysis.sentimentDistribution).length > 0 && (
                                    <div className="text-[10px] text-gray-500 space-y-1">
                                        <p className="font-semibold text-gray-700">📊 Sentiment by Platform:</p>
                                        {Object.entries(mlAnalysis.sentimentDistribution).map(([platform, sentiment]) => (
                                            <div key={platform} className="flex items-center gap-2">
                                                <span className="font-medium">{platform}:</span>
                                                <span className="text-green-600">+{sentiment.positive || 0}</span>
                                                <span className="text-red-600">-{sentiment.negative || 0}</span>
                                                <span className="text-gray-500">~{sentiment.neutral || 0}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* AI Disclaimer */}
                                <div className="flex items-center gap-1 text-[10px] text-gray-400 border-t border-indigo-100 pt-2">
                                    <span>🧠</span>
                                    <span>Analyzed {mlAnalysis.total_analyzed || '50'} customer reviews using ML</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Feature breakdown */}
                    {/* Feature breakdown - Hide in grid mode if space is tight, or use simplified view */}
                    {!isGrid && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 text-xs">
                            {featureSummary.map((feature) => (
                                <div key={feature.label} className="p-2 rounded-lg bg-gray-50 border border-gray-100">
                                    <p className="font-semibold text-gray-700 flex items-center gap-1 mb-1">
                                        <span>{feature.icon}</span> {feature.label}
                                    </p>
                                    <p className="text-gray-600">{feature.value}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Simplified Feature for Grid */}
                    {isGrid && (
                        <div className="flex flex-wrap gap-2 mb-4 text-xs text-gray-600">
                            {featureSummary.slice(0, 2).map(f => (
                                <span key={f.label} className="bg-gray-100 px-2 py-1 rounded-md">{f.icon} {f.value}</span>
                            ))}
                        </div>
                    )}

                    {/* Pros and Cons - Only show if available from review analysis */}
                    {((product.pros && product.pros.length > 0) || (product.cons && product.cons.length > 0)) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                            {/* Pros */}
                            {product.pros && product.pros.length > 0 && (
                                <div>
                                    <p className="text-xs font-semibold text-green-600 mb-1">✓ Pros</p>
                                    <ul className="text-xs text-gray-600 space-y-1">
                                        {product.pros.slice(0, 3).map((pro, idx) => (
                                            <li key={idx} className="flex items-start gap-1">
                                                <span className="text-green-500 mt-0.5">•</span>
                                                <span>{pro}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {/* Cons */}
                            {product.cons && product.cons.length > 0 && (
                                <div>
                                    <p className="text-xs font-semibold text-orange-600 mb-1">⚠ Cons</p>
                                    <ul className="text-xs text-gray-600 space-y-1">
                                        {product.cons.slice(0, 3).map((con, idx) => (
                                            <li key={idx} className="flex items-start gap-1">
                                                <span className="text-orange-500 mt-0.5">•</span>
                                                <span>{con}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex flex-col gap-2 mt-4">
                        {/* Compare/Select Button */}
                        {isSelected && selectedCount >= 2 ? (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    onLaunchCompare()
                                }}
                                className="w-full py-2.5 rounded-xl text-sm font-bold bg-green-600 text-white shadow-lg hover:shadow-green-500/30 hover:bg-green-700 transition-all active:scale-95 flex items-center justify-center gap-2"
                            >
                                <span>🚀</span> Compare Now ({selectedCount})
                            </button>
                        ) : (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    onSelect && onSelect(product)
                                }}
                                className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95 border-2 ${isSelected
                                    ? 'bg-primary-50 border-primary-500 text-primary-700'
                                    : 'bg-white border-primary-100 text-primary-600 hover:border-primary-500 hover:bg-primary-50'
                                    }`}
                            >
                                {isSelected ? 'Selected' : 'Add to Compare'}
                            </button>
                        )}

                        {/* Save / Visit Buttons Grid */}
                        <div className="grid grid-cols-2 gap-2">
                            {onShortlistToggle && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        onShortlistToggle(product)
                                    }}
                                    className={`py-2 rounded-lg text-sm font-semibold transition-all ${isShortlisted
                                        ? 'bg-gray-100 text-gray-500'
                                        : 'bg-white border border-gray-200 hover:bg-gray-50'
                                        }`}
                                >
                                    {isShortlisted ? 'Saved' : 'Save'}
                                </button>
                            )}
                            <a
                                href={product.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="py-2 rounded-lg text-sm font-semibold text-center bg-gray-900 text-white hover:bg-gray-800"
                            >
                                Visit →
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default ProductCard
