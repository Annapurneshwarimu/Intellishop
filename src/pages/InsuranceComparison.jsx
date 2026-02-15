import { useState, useEffect, useMemo } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import PolicyCard from '../components/PolicyCard';
import { getPoliciesByType, getPolicyRecommendations, insuranceCategories } from '../data/policyData';

const InsuranceComparison = () => {
    const { type } = useParams();
    const location = useLocation();
    const [policies, setPolicies] = useState([]);
    const [recommendation, setRecommendation] = useState(null);
    const [selectedForCompare, setSelectedForCompare] = useState([]);
    const [shortlist, setShortlist] = useState([]);
    const [sortBy, setSortBy] = useState('trustScore');
    const [filters, setFilters] = useState({
        premiumRange: [0, Infinity],
        provider: 'all',
        trustScore: 0,
        claimSettlement: 0
    });

    const category = insuranceCategories.find(cat => cat.id === type);

    useEffect(() => {
        const savedShortlist = localStorage.getItem('insurance-shortlist');
        if (savedShortlist) {
            setShortlist(JSON.parse(savedShortlist));
        }
    }, []);

    useEffect(() => {
        if (type) {
            const typePolicies = getPoliciesByType(type);
            setPolicies(typePolicies);

            if (typePolicies.length > 0) {
                const rec = getPolicyRecommendations(typePolicies, location.state?.formData);
                setRecommendation(rec);
            }
        }
    }, [type, location.state]);

    const filteredPolicies = useMemo(() => {
        return policies.filter(p => {
            const premiumMatch = p.premium.annual >= filters.premiumRange[0] && p.premium.annual <= filters.premiumRange[1];
            const providerMatch = filters.provider === 'all' || p.provider === filters.provider;
            const trustMatch = p.trustScore >= filters.trustScore;
            const claimMatch = !p.claimSettlementRatio || p.claimSettlementRatio >= filters.claimSettlement;
            return premiumMatch && providerMatch && trustMatch && claimMatch;
        });
    }, [policies, filters]);

    const getSortedPolicies = () => {
        const sorted = [...filteredPolicies];
        switch (sortBy) {
            case 'premium-low':
                return sorted.sort((a, b) => a.premium.annual - b.premium.annual);
            case 'premium-high':
                return sorted.sort((a, b) => b.premium.annual - a.premium.annual);
            case 'trustScore':
            default:
                return sorted.sort((a, b) => b.trustScore - a.trustScore);
        }
    };

    const sortedPolicies = getSortedPolicies();

    const getBadge = (policy) => {
        if (!recommendation) return null;

        if (policy.id === recommendation.bestPick.id) {
            return { text: 'Best Overall', icon: '🏆', color: 'bg-green-500' };
        }
        if (policy.id === recommendation.bestPrice.id) {
            return { text: 'Lowest Premium', icon: '💰', color: 'bg-blue-500' };
        }
        if (policy.id === recommendation.bestValue.id) {
            return { text: 'Best Value', icon: '🎯', color: 'bg-purple-500' };
        }
        return null;
    };

    const toggleSelect = (policy) => {
        setSelectedForCompare((prev) => {
            const exists = prev.find(p => p.id === policy.id);
            if (exists) return prev.filter(p => p.id !== policy.id);
            if (prev.length >= 3) return prev;
            return [...prev, policy];
        });
    };

    const toggleShortlist = (policy) => {
        setShortlist((prev) => {
            const exists = prev.find(p => p.id === policy.id);
            let updated;
            if (exists) {
                updated = prev.filter(p => p.id !== policy.id);
            } else {
                updated = [...prev, policy];
            }
            localStorage.setItem('insurance-shortlist', JSON.stringify(updated));
            return updated;
        });
    };

    const providerOptions = useMemo(() => {
        const providers = new Set(policies.map(p => p.provider));
        return Array.from(providers);
    }, [policies]);

    if (!category) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Insurance type not found</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center text-3xl`}>
                            {category.icon}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Compare <span className="gradient-text">{category.name}</span>
                            </h1>
                            <p className="text-gray-600">
                                Found {policies.length} plans from trusted insurers
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* User Info Banner (if from form) */}
                {location.state?.formData && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-effect rounded-xl p-6 mb-6"
                    >
                        <h3 className="font-bold text-lg mb-3">Your Requirements</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            {location.state.formData.age && (
                                <div>
                                    <span className="text-gray-600">Age:</span>
                                    <span className="ml-2 font-semibold">{location.state.formData.age} years</span>
                                </div>
                            )}
                            {location.state.formData.city && (
                                <div>
                                    <span className="text-gray-600">City:</span>
                                    <span className="ml-2 font-semibold">{location.state.formData.city}</span>
                                </div>
                            )}
                            {location.state.formData.coverageAmount && (
                                <div>
                                    <span className="text-gray-600">Coverage:</span>
                                    <span className="ml-2 font-semibold">₹{(location.state.formData.coverageAmount / 100000).toFixed(0)} Lakh</span>
                                </div>
                            )}
                            {location.state.formData.memberType && (
                                <div>
                                    <span className="text-gray-600">Type:</span>
                                    <span className="ml-2 font-semibold capitalize">{location.state.formData.memberType}</span>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {/* Controls */}
                <div className="flex flex-wrap gap-4 items-start justify-between mb-6 p-4 glass-effect rounded-xl">
                    {/* Sort Options */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-700">Sort by:</span>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none bg-white"
                        >
                            <option value="trustScore">⭐ Highest Rated</option>
                            <option value="premium-low">💰 Premium: Low to High</option>
                            <option value="premium-high">💎 Premium: High to Low</option>
                        </select>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-3">
                        <select
                            className="px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-primary-500 text-sm"
                            value={filters.provider}
                            onChange={(e) => setFilters({ ...filters, provider: e.target.value })}
                        >
                            <option value="all">All Providers</option>
                            {providerOptions.map(provider => (
                                <option key={provider} value={provider}>{provider}</option>
                            ))}
                        </select>

                        <select
                            className="px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-primary-500 text-sm"
                            value={filters.trustScore}
                            onChange={(e) => setFilters({ ...filters, trustScore: Number(e.target.value) })}
                        >
                            <option value={0}>Any Rating</option>
                            <option value={4.5}>4.5★ & up</option>
                            <option value={4.0}>4.0★ & up</option>
                        </select>

                        {type === 'health' && (
                            <select
                                className="px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-primary-500 text-sm"
                                value={filters.claimSettlement}
                                onChange={(e) => setFilters({ ...filters, claimSettlement: Number(e.target.value) })}
                            >
                                <option value={0}>Any CSR</option>
                                <option value={95}>95%+ CSR</option>
                                <option value={90}>90%+ CSR</option>
                            </select>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Policies List */}
                    <div className="lg:col-span-2">
                        {sortedPolicies.length === 0 ? (
                            <div className="card text-center py-12">
                                <div className="text-6xl mb-4">🔍</div>
                                <h3 className="text-xl font-bold mb-2">No policies match your filters</h3>
                                <p className="text-gray-600">Try adjusting your filters to see more options</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {sortedPolicies.map((policy, index) => (
                                    <PolicyCard
                                        key={policy.id}
                                        policy={policy}
                                        badge={getBadge(policy)}
                                        index={index}
                                        onSelect={toggleSelect}
                                        isSelected={selectedForCompare.some(p => p.id === policy.id)}
                                        onShortlistToggle={toggleShortlist}
                                        isShortlisted={shortlist.some(p => p.id === policy.id)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-20 space-y-4">
                            {/* AI Recommendation */}
                            {recommendation && (
                                <div className="card">
                                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                        <span>🤖</span>
                                        <span>AI Recommendations</span>
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-xl">🏆</span>
                                                <span className="font-semibold text-green-900">Best Overall</span>
                                            </div>
                                            <p className="text-sm font-bold">{recommendation.bestPick.provider}</p>
                                            <p className="text-xs text-green-700">{recommendation.bestPick.planName}</p>
                                        </div>

                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-xl">💰</span>
                                                <span className="font-semibold text-blue-900">Lowest Premium</span>
                                            </div>
                                            <p className="text-sm font-bold">{recommendation.bestPrice.provider}</p>
                                            <p className="text-xs text-blue-700">₹{recommendation.bestPrice.premium.annual.toLocaleString()}/year</p>
                                        </div>

                                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-xl">🎯</span>
                                                <span className="font-semibold text-purple-900">Best Value</span>
                                            </div>
                                            <p className="text-sm font-bold">{recommendation.bestValue.provider}</p>
                                            <p className="text-xs text-purple-700">Best coverage-to-price ratio</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t">
                                        <p className="text-sm text-gray-600 mb-2">💡 <strong>Price Analysis</strong></p>
                                        <div className="space-y-1 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Average Premium:</span>
                                                <span className="font-semibold">₹{recommendation.insights.averagePremium.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Price Range:</span>
                                                <span className="font-semibold">
                                                    ₹{recommendation.insights.priceRange.min.toLocaleString()} - ₹{recommendation.insights.priceRange.max.toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between text-green-600">
                                                <span>Potential Savings:</span>
                                                <span className="font-semibold">₹{recommendation.insights.potentialSavings.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Comparison Table */}
                            {selectedForCompare.length > 0 && (
                                <div className="card">
                                    <div className="flex items-center justify-between mb-3">
                                        <p className="font-semibold text-gray-800">Compare ({selectedForCompare.length}/3)</p>
                                        <button className="text-xs text-primary-600" onClick={() => setSelectedForCompare([])}>Clear</button>
                                    </div>
                                    <div className="space-y-2">
                                        {selectedForCompare.map(policy => (
                                            <div key={policy.id} className="bg-gray-50 rounded p-2 text-sm">
                                                <p className="font-semibold">{policy.provider}</p>
                                                <p className="text-gray-600">₹{policy.premium.annual.toLocaleString()}/year</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Shortlist */}
                            <div className="card">
                                <div className="flex items-center justify-between mb-3">
                                    <p className="font-semibold text-gray-800">Shortlisted ({shortlist.length})</p>
                                    {shortlist.length > 0 && (
                                        <button
                                            className="text-xs text-primary-600"
                                            onClick={() => {
                                                setShortlist([]);
                                                localStorage.removeItem('insurance-shortlist');
                                            }}
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                                {shortlist.length === 0 ? (
                                    <p className="text-sm text-gray-500">Save policies for later comparison</p>
                                ) : (
                                    <div className="space-y-2">
                                        {shortlist.map(policy => (
                                            <div key={policy.id} className="flex items-center justify-between text-sm bg-red-50 rounded p-2">
                                                <div>
                                                    <p className="font-semibold">{policy.provider}</p>
                                                    <p className="text-gray-600">₹{policy.premium.annual.toLocaleString()}</p>
                                                </div>
                                                <button
                                                    onClick={() => toggleShortlist(policy)}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InsuranceComparison;
