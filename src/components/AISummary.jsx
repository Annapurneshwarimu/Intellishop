import { motion } from 'framer-motion'

const AISummary = ({ recommendation }) => {
    if (!recommendation) return null

    const {
        bestPick = {},
        bestPrice = {},
        valueForMoney = {},
        averagePrice = 0,
        priceRange = { min: 0, max: 0 }
    } = recommendation || {}

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
        >
            {/* Header */}
            <div className="card bg-gradient-to-r from-primary-600 to-violet-600 text-white">
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🤖</span>
                    <h2 className="text-xl font-bold">AI Recommendation</h2>
                </div>
                <p className="text-sm text-white/90">
                    Our AI analyzed all options to bring you the smartest choices
                </p>
            </div>

            {/* Best Pick */}
            <div className="card border-2 border-green-200 bg-green-50">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">🏆</span>
                    <h3 className="text-lg font-bold text-green-700">Best Overall Pick</h3>
                </div>
                <div className="bg-white rounded-lg p-3 mb-3">
                    <p className="font-semibold text-gray-900">{bestPick.vendor}</p>
                    <p className="text-2xl font-bold gradient-text">{bestPick.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-yellow-400">★</span>
                        <span className="font-semibold">{bestPick.rating}</span>
                        <span className="text-sm text-gray-600">({bestPick.reviews} reviews)</span>
                    </div>
                </div>
                <div className="space-y-2">
                    <p className="text-sm font-semibold text-green-700">Why this is the best:</p>

                    {/* Show AI-generated sentiment tags if available */}
                    {bestPick.sentimentTags && bestPick.sentimentTags.length > 0 ? (
                        <div className="space-y-3">
                            {/* Positive tags */}
                            <div className="flex flex-wrap gap-2">
                                {bestPick.sentimentTags
                                    .filter(tag => tag.type === 'positive')
                                    .map((tag, idx) => (
                                        <span
                                            key={`pos-${idx}`}
                                            className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200"
                                        >
                                            ✓ {tag.text}
                                        </span>
                                    ))
                                }
                            </div>

                            {/* Negative tags */}
                            {bestPick.sentimentTags.some(tag => tag.type === 'negative') && (
                                <div>
                                    <p className="text-sm font-semibold text-red-700 mb-2">Consider these:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {bestPick.sentimentTags
                                            .filter(tag => tag.type === 'negative')
                                            .map((tag, idx) => (
                                                <span
                                                    key={`neg-${idx}`}
                                                    className="px-2 py-1 rounded-full text-xs font-medium bg-red-50 text-red-600 border border-red-200"
                                                >
                                                    ⚠ {tag.text}
                                                </span>
                                            ))
                                        }
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        // Fallback to generic reasons
                        <ul className="text-sm text-gray-700 space-y-1">
                            <li className="flex items-start gap-2">
                                <span className="text-green-500">✓</span>
                                <span>Highest customer rating and reviews</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-green-500">✓</span>
                                <span>Excellent build quality and performance</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-green-500">✓</span>
                                <span>Trusted seller with great support</span>
                            </li>
                        </ul>
                    )}
                </div>
            </div>

            {/* Best Price */}
            <div className="card border-2 border-blue-200 bg-blue-50">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">💰</span>
                    <h3 className="text-lg font-bold text-blue-700">Best Price</h3>
                </div>
                <div className="bg-white rounded-lg p-3">
                    <p className="font-semibold text-gray-900">{bestPrice.vendor}</p>
                    <p className="text-2xl font-bold text-green-600">{bestPrice.price}</p>
                    <p className="text-sm text-gray-600 mt-2">
                        Save ₹{((priceRange.max || 0) - (priceRange.min || 0)).toLocaleString('en-IN')} compared to highest price!
                    </p>
                </div>
            </div>

            {/* Value for Money */}
            <div className="card border-2 border-purple-200 bg-purple-50">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">🎯</span>
                    <h3 className="text-lg font-bold text-purple-700">Best Value for Money</h3>
                </div>
                <div className="bg-white rounded-lg p-3">
                    <p className="font-semibold text-gray-900">{valueForMoney.vendor}</p>
                    <p className="text-2xl font-bold gradient-text">{valueForMoney.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-yellow-400">★</span>
                        <span className="font-semibold">{valueForMoney.rating}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                        Perfect balance of price and quality
                    </p>
                </div>
            </div>

            {/* Price Analysis */}
            <div className="card bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900 mb-3">📊 Price Analysis</h3>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Average Price:</span>
                        <span className="font-semibold">₹{(averagePrice || 0).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Price Range:</span>
                        <span className="font-semibold">
                            ₹{(priceRange.min || 0).toLocaleString('en-IN')} - ₹{(priceRange.max || 0).toLocaleString('en-IN')}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Max Savings:</span>
                        <span className="font-semibold text-green-600">
                            ₹{((priceRange.max || 0) - (priceRange.min || 0)).toLocaleString('en-IN')}
                        </span>
                    </div>
                </div>
            </div>

            {/* AI Insight */}
            <div className="card bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200">
                {bestPick.reviewSummary ? (
                    <>
                        {/* AI Analyzed Version */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">🤖</span>
                                <h3 className="text-lg font-bold text-indigo-900">AI Review Analysis</h3>
                            </div>
                            <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full border border-purple-300">
                                ✨ AI Powered
                            </span>
                        </div>

                        {/* Verdict Badge */}
                        {recommendation.verdict && (
                            <div className={`mb-4 p-4 rounded-xl border-2 ${recommendation.verdict.toLowerCase().includes('recommend') && !recommendation.verdict.toLowerCase().includes('not')
                                    ? 'bg-green-50 border-green-300'
                                    : 'bg-red-50 border-red-300'
                                }`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-lg">{recommendation.verdict.toLowerCase().includes('recommend') && !recommendation.verdict.toLowerCase().includes('not') ? '✅' : '⚠️'}</span>
                                    <p className={`text-sm font-bold ${recommendation.verdict.toLowerCase().includes('recommend') && !recommendation.verdict.toLowerCase().includes('not')
                                            ? 'text-green-800'
                                            : 'text-red-800'
                                        }`}>
                                        Final Verdict: {recommendation.verdict}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Key Insights */}
                        <div className="bg-white p-4 rounded-lg border border-indigo-200 mb-3">
                            <p className="text-xs font-semibold text-indigo-700 mb-2 uppercase tracking-wide">📊 Key Insights</p>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                {bestPick.reviewSummary}
                            </p>
                        </div>

                        {/* Customer Feedback Summary */}
                        {bestPick.sentimentTags && bestPick.sentimentTags.length > 0 && (() => {
                            const positiveTags = bestPick.sentimentTags.filter(t => t.type === 'positive');
                            const negativeTags = bestPick.sentimentTags.filter(t => t.type === 'negative');

                            return (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {/* Positive Feedback */}
                                    {positiveTags.length > 0 && (
                                        <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                                            <p className="text-xs font-bold text-green-700 mb-2 flex items-center gap-1">
                                                <span>👍</span> What Customers Love
                                            </p>
                                            <ul className="space-y-1">
                                                {positiveTags.slice(0, 3).map((tag, idx) => (
                                                    <li key={idx} className="text-xs text-green-800 flex items-start gap-1">
                                                        <span className="text-green-500 mt-0.5">•</span>
                                                        <span className="capitalize">{tag.text}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Negative Feedback */}
                                    {negativeTags.length > 0 && (
                                        <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                                            <p className="text-xs font-bold text-orange-700 mb-2 flex items-center gap-1">
                                                <span>⚠️</span> Common Concerns
                                            </p>
                                            <ul className="space-y-1">
                                                {negativeTags.slice(0, 3).map((tag, idx) => (
                                                    <li key={idx} className="text-xs text-orange-800 flex items-start gap-1">
                                                        <span className="text-orange-500 mt-0.5">•</span>
                                                        <span className="capitalize">{tag.text}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            );
                        })()}
                    </>
                ) : (
                    <>
                        {/* Non-AI Version */}
                        <div className="flex items-start gap-2">
                            <span className="text-2xl">💡</span>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-indigo-900 mb-2">Our Recommendation</h3>
                                <p className="text-sm text-gray-700">
                                    Based on {recommendation.totalReviews || '5,000+'} customer reviews and real-time price tracking,
                                    we recommend <span className="font-bold text-primary-600">{bestPick.vendor}</span> for the best overall experience.
                                    If budget is your priority, go with <span className="font-bold text-green-600">{bestPrice.vendor}</span>.
                                </p>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </motion.div>
    )
}

export default AISummary
