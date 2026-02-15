import { useState } from 'react';
import { motion } from 'framer-motion';

const PolicyCard = ({ policy, badge, index, onSelect, isSelected, onShortlistToggle, isShortlisted }) => {
    const [showDetails, setShowDetails] = useState(false);
    const [premiumCycle, setPremiumCycle] = useState('annual'); // 'monthly', 'quarterly', 'annual'

    const getPremiumAmount = () => {
        switch (premiumCycle) {
            case 'monthly':
                return policy.premium.monthly;
            case 'quarterly':
                return policy.premium.quarterly;
            case 'annual':
            default:
                return policy.premium.annual;
        }
    };

    const getCycleLabel = () => {
        switch (premiumCycle) {
            case 'monthly':
                return '/month';
            case 'quarterly':
                return '/quarter';
            case 'annual':
            default:
                return '/year';
        }
    };

    const getTrustColor = (score) => {
        if (score >= 4.7) return 'text-green-600';
        if (score >= 4.5) return 'text-blue-600';
        if (score >= 4.0) return 'text-yellow-600';
        return 'text-gray-600';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`card relative ${isSelected ? 'ring-2 ring-primary-500' : ''}`}
        >
            {/* Badge */}
            {badge && (
                <div className={`absolute top-4 right-4 ${badge.color} text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg z-10`}>
                    {badge.icon} {badge.text}
                </div>
            )}

            {/* Provider Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="text-4xl">{policy.logo}</div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">{policy.provider}</h3>
                        <p className="text-sm text-gray-600">{policy.planName}</p>
                    </div>
                </div>

                <button
                    onClick={() => onShortlistToggle(policy)}
                    className={`text-2xl transition-transform hover:scale-110 ${isShortlisted ? 'text-red-500' : 'text-gray-300 hover:text-red-400'}`}
                    title={isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'}
                >
                    {isShortlisted ? '❤️' : '🤍'}
                </button>
            </div>

            {/* Trust Score & Ratings */}
            <div className="flex flex-wrap items-center gap-4 mb-4 pb-4 border-b">
                <div className="flex items-center gap-2">
                    <span className={`text-2xl font-bold ${getTrustColor(policy.trustScore)}`}>
                        {policy.trustScore}
                    </span>
                    <div>
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map(star => (
                                <span
                                    key={star}
                                    className={star <= policy.trustScore ? 'text-yellow-400' : 'text-gray-300'}
                                >
                                    ★
                                </span>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500">{policy.reviews.toLocaleString()} reviews</p>
                    </div>
                </div>

                {policy.claimSettlementRatio && (
                    <div className="bg-green-50 px-3 py-1 rounded-lg">
                        <p className="text-xs text-gray-600">Claim Settlement</p>
                        <p className="text-sm font-bold text-green-700">{policy.claimSettlementRatio}%</p>
                    </div>
                )}
            </div>

            {/* Premium Display */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 mb-4">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm text-gray-600 mb-1">Premium</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold gradient-text">
                                ₹{getPremiumAmount().toLocaleString()}
                            </span>
                            <span className="text-gray-600 text-sm">{getCycleLabel()}</span>
                        </div>

                        {/* Premium Cycle Toggle */}
                        <div className="flex gap-2 mt-3">
                            {policy.premium.monthly && (
                                <button
                                    onClick={() => setPremiumCycle('monthly')}
                                    className={`text-xs px-2 py-1 rounded ${premiumCycle === 'monthly'
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-white text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    Monthly
                                </button>
                            )}
                            {policy.premium.quarterly && (
                                <button
                                    onClick={() => setPremiumCycle('quarterly')}
                                    className={`text-xs px-2 py-1 rounded ${premiumCycle === 'quarterly'
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-white text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    Quarterly
                                </button>
                            )}
                            <button
                                onClick={() => setPremiumCycle('annual')}
                                className={`text-xs px-2 py-1 rounded ${premiumCycle === 'annual'
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-white text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                Annual
                            </button>
                        </div>
                    </div>

                    {/* Coverage Amount */}
                    <div className="text-right">
                        <p className="text-sm text-gray-600 mb-1">Coverage</p>
                        <p className="text-2xl font-bold text-green-600">
                            {policy.coverage.label || '₹' + (policy.coverage.amount / 100000).toFixed(0) + ' Lakh'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Key Features */}
            <div className="mb-4">
                <p className="font-semibold text-gray-900 mb-2">✨ Key Features</p>
                <ul className="space-y-2">
                    {policy.keyFeatures.slice(0, showDetails ? policy.keyFeatures.length : 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-green-500 mt-0.5">✓</span>
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Additional Info */}
            {policy.networkHospitals && (
                <div className="flex flex-wrap gap-3 mb-4 text-sm">
                    <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-lg">
                        <span>🏥</span>
                        <span className="font-semibold text-blue-700">
                            {policy.networkHospitals.toLocaleString()}+ Hospitals
                        </span>
                    </div>
                    {policy.waitingPeriod && (
                        <div className="flex items-center gap-1 bg-purple-50 px-3 py-1 rounded-lg">
                            <span>⏱️</span>
                            <span className="text-purple-700">{policy.waitingPeriod}</span>
                        </div>
                    )}
                </div>
            )}

            {policy.networkGarages && (
                <div className="flex flex-wrap gap-3 mb-4 text-sm">
                    <div className="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-lg">
                        <span>🔧</span>
                        <span className="font-semibold text-orange-700">
                            {policy.networkGarages.toLocaleString()}+ Garages
                        </span>
                    </div>
                    {policy.ncbDiscount && (
                        <div className="flex items-center gap-1 bg-green-50 px-3 py-1 rounded-lg">
                            <span>💰</span>
                            <span className="text-green-700">NCB: {policy.ncbDiscount}</span>
                        </div>
                    )}
                </div>
            )}

            {/* Tax Benefits */}
            {policy.taxBenefits && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                    <p className="text-xs text-yellow-800">
                        <span className="font-semibold">💰 Tax Benefit: </span>
                        {policy.taxBenefits}
                    </p>
                </div>
            )}

            {/* Show/Hide Details */}
            {!showDetails && (policy.inclusions || policy.exclusions || policy.addOns) && (
                <button
                    onClick={() => setShowDetails(true)}
                    className="text-primary-600 hover:text-primary-700 font-semibold text-sm mb-4 flex items-center gap-1"
                >
                    <span>View Full Details</span>
                    <span>→</span>
                </button>
            )}

            {/* Detailed Information */}
            {showDetails && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="border-t pt-4 space-y-4 mb-4"
                >
                    {/* Inclusions */}
                    {policy.inclusions && (
                        <div>
                            <p className="font-semibold text-green-700 mb-2">✓ What's Covered</p>
                            <ul className="space-y-1">
                                {policy.inclusions.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                        <span className="text-green-500">✓</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Exclusions */}
                    {policy.exclusions && (
                        <div>
                            <p className="font-semibold text-red-700 mb-2">✗ What's Not Covered</p>
                            <ul className="space-y-1">
                                {policy.exclusions.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                        <span className="text-red-500">✗</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Add-ons */}
                    {policy.addOns && policy.addOns.length > 0 && (
                        <div>
                            <p className="font-semibold text-blue-700 mb-2">+ Available Add-ons</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {policy.addOns.map((addon, idx) => (
                                    <div key={idx} className="bg-blue-50 rounded p-2 text-sm">
                                        <p className="font-semibold text-blue-900">{addon.name}</p>
                                        <p className="text-blue-700">+₹{addon.price.toLocaleString()}/year</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        onClick={() => setShowDetails(false)}
                        className="text-gray-600 hover:text-gray-800 font-semibold text-sm flex items-center gap-1"
                    >
                        <span>Show Less</span>
                        <span>↑</span>
                    </button>
                </motion.div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
                <button
                    onClick={() => onSelect && onSelect(policy)}
                    className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${isSelected
                            ? 'bg-primary-100 text-primary-700 border-2 border-primary-500'
                            : 'bg-gray-100 text-gray-700 border-2 border-gray-200 hover:border-primary-300'
                        }`}
                >
                    {isSelected ? '✓ Selected' : 'Compare'}
                </button>
                <button className="flex-1 btn-primary">
                    Get Quote →
                </button>
            </div>
        </motion.div>
    );
};

export default PolicyCard;
