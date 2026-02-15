import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import QuoteFormWizard from '../components/QuoteFormWizard';
import HealthInsuranceForm from '../components/insurance-forms/HealthInsuranceForm';
import LifeInsuranceForm from '../components/insurance-forms/LifeInsuranceForm';
import VehicleInsuranceForm from '../components/insurance-forms/VehicleInsuranceForm';
import { insuranceCategories, calculateHealthPremium, calculateLifePremium, calculateVehiclePremium } from '../data/policyData';

const GetQuote = () => {
    const { type } = useParams();
    const navigate = useNavigate();
    const [quoteData, setQuoteData] = useState(null);

    const category = insuranceCategories.find(cat => cat.id === type);

    if (!category) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Insurance type not found</h2>
                    <button onClick={() => navigate('/insurance')} className="btn-primary">
                        View All Insurance Types
                    </button>
                </div>
            </div>
        );
    }

    const handleFormComplete = (formData) => {
        console.log('Form completed with data:', formData);

        // Calculate estimated premium based on insurance type
        if (type === 'health') {
            const estimatedPremium = calculateHealthPremium(
                parseInt(formData.age),
                parseInt(formData.coverageAmount),
                formData.memberType,
                formData.city
            );

            setQuoteData({
                ...formData,
                estimatedPremium
            });
        } else if (type === 'life') {
            const estimatedPremium = calculateLifePremium(
                parseInt(formData.age),
                parseInt(formData.coverageAmount),
                parseInt(formData.policyTerm),
                formData.smoker === 'yes'
            );

            setQuoteData({
                ...formData,
                estimatedPremium
            });
        } else if (type === 'car' || type === 'bike') {
            const vehicleAge = new Date().getFullYear() - parseInt(formData.registrationYear);
            const idv = type === 'car' ? 850000 : 85000; // Default IDV values

            const estimatedPremium = calculateVehiclePremium(
                type,
                vehicleAge,
                idv,
                formData.rtoLocation,
                parseInt(formData.ncbPercentage)
            );

            setQuoteData({
                ...formData,
                estimatedPremium
            });
        }

        // Navigate to comparison page with form data
        navigate(`/insurance/${type}/compare`, {
            state: {
                formData,
                showQuotes: true
            }
        });
    };

    // Define form steps based on insurance type
    const getFormSteps = () => {
        switch (type) {
            case 'health':
                return [
                    {
                        label: 'Details',
                        title: 'Tell us about yourself',
                        component: (props) => <HealthInsuranceForm {...props} />,
                        validate: (data) => {
                            const errors = {};
                            if (!data.age || data.age < 18 || data.age > 100) {
                                errors.age = 'Please enter a valid age (18-100)';
                            }
                            if (!data.city) {
                                errors.city = 'Please select your city';
                            }
                            if (!data.fullName || data.fullName.trim().length < 2) {
                                errors.fullName = 'Please enter your full name';
                            }
                            if (!data.phone || !/^[0-9]{10}$/.test(data.phone)) {
                                errors.phone = 'Please enter a valid 10-digit mobile number';
                            }
                            if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
                                errors.email = 'Please enter a valid email address';
                            }
                            return errors;
                        }
                    }
                ];

            case 'life':
                return [
                    {
                        label: 'Details',
                        title: 'Tell us about yourself',
                        component: (props) => <LifeInsuranceForm {...props} />,
                        validate: (data) => {
                            const errors = {};
                            if (!data.age || data.age < 18 || data.age > 65) {
                                errors.age = 'Please enter a valid age (18-65)';
                            }
                            if (!data.annualIncome) {
                                errors.annualIncome = 'Please select your annual income';
                            }
                            if (!data.occupation) {
                                errors.occupation = 'Please select your occupation';
                            }
                            if (!data.fullName || data.fullName.trim().length < 2) {
                                errors.fullName = 'Please enter your full name';
                            }
                            if (!data.phone || !/^[0-9]{10}$/.test(data.phone)) {
                                errors.phone = 'Please enter a valid 10-digit mobile number';
                            }
                            if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
                                errors.email = 'Please enter a valid email address';
                            }
                            return errors;
                        }
                    }
                ];

            case 'car':
            case 'bike':
                return [
                    {
                        label: 'Details',
                        title: `Tell us about your ${type}`,
                        component: (props) => <VehicleInsuranceForm {...props} vehicleType={type} />,
                        validate: (data) => {
                            const errors = {};
                            if (!data.make) {
                                errors.make = 'Please select vehicle make';
                            }
                            if (!data.model || data.model.trim().length < 2) {
                                errors.model = 'Please enter vehicle model';
                            }
                            if (!data.registrationYear) {
                                errors.registrationYear = 'Please select registration year';
                            }
                            if (!data.rtoLocation) {
                                errors.rtoLocation = 'Please select RTO location';
                            }
                            if (!data.fullName || data.fullName.trim().length < 2) {
                                errors.fullName = 'Please enter your full name';
                            }
                            if (!data.phone || !/^[0-9]{10}$/.test(data.phone)) {
                                errors.phone = 'Please enter a valid 10-digit mobile number';
                            }
                            if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
                                errors.email = 'Please enter a valid email address';
                            }
                            return errors;
                        }
                    }
                ];

            case 'travel':
                // For travel, use placeholder form
                return [
                    {
                        label: 'Details',
                        title: 'Tell us about yourself',
                        component: (props) => <PlaceholderForm {...props} category={category} />,
                        validate: () => ({})
                    }
                ];

            default:
                return [];
        }
    };

    const steps = getFormSteps();

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-8"
                >
                    <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center text-5xl mb-4`}>
                        {category.icon}
                    </div>
                    <h1 className="text-4xl font-bold mb-3">
                        Get <span className="gradient-text">{category.name}</span> Quotes
                    </h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        {category.description} - Compare quotes from India's top insurers instantly
                    </p>
                </motion.div>

                {/* Benefits Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-effect rounded-xl p-6 mb-8"
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                            <div className="text-2xl mb-1">⚡</div>
                            <div className="text-sm font-semibold">Instant Quotes</div>
                        </div>
                        <div>
                            <div className="text-2xl mb-1">🏆</div>
                            <div className="text-sm font-semibold">40+ Insurers</div>
                        </div>
                        <div>
                            <div className="text-2xl mb-1">💰</div>
                            <div className="text-sm font-semibold">Best Prices</div>
                        </div>
                        <div>
                            <div className="text-2xl mb-1">✓</div>
                            <div className="text-sm font-semibold">100% Free</div>
                        </div>
                    </div>
                </motion.div>

                {/* Form Wizard */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <QuoteFormWizard
                        steps={steps}
                        onComplete={handleFormComplete}
                        insuranceType={type}
                    />
                </motion.div>

                {/* Why Apply Through Us */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm"
                >
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                        <div className="text-3xl mb-2">🔒</div>
                        <div className="font-semibold text-green-900 mb-1">100% Secure</div>
                        <div className="text-green-700">Your data is encrypted and safe</div>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                        <div className="text-3xl mb-2">🎯</div>
                        <div className="font-semibold text-blue-900 mb-1">No Spam</div>
                        <div className="text-blue-700">We respect your privacy</div>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                        <div className="text-3xl mb-2">📞</div>
                        <div className="font-semibold text-purple-900 mb-1">Expert Support</div>
                        <div className="text-purple-700">Free consultation available</div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

// Placeholder form for other insurance types (to be implemented)
const PlaceholderForm = ({ onNext, category }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onNext(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2">Get Your {category.name} Quote</h2>
                <p className="text-gray-600">Fill in your details to compare the best plans</p>
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                    placeholder="Enter your full name"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                </label>
                <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                    placeholder="your.email@example.com"
                    required
                />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                    <strong>💡 Note:</strong> Our insurance experts will contact you with personalized {category.name.toLowerCase()} quotes from top insurers.
                </p>
            </div>

            <button type="submit" className="w-full btn-primary text-lg py-4">
                Get Free Quotes →
            </button>
        </form>
    );
};

export default GetQuote;
