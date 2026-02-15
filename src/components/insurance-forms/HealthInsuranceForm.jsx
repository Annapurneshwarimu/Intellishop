import { useState } from 'react';

const HealthInsuranceForm = ({ onNext, onBack, formData, errors, isFirstStep, isLastStep }) => {
    const [stepData, setStepData] = useState({
        memberType: formData.memberType || 'individual',
        age: formData.age || '',
        city: formData.city || '',
        coverageAmount: formData.coverageAmount || '500000',
        preExisting: formData.preExisting || 'no',
        conditions: formData.conditions || [],
        fullName: formData.fullName || '',
        email: formData.email || '',
        phone: formData.phone || ''
    });

    const handleChange = (field, value) => {
        setStepData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onNext(stepData);
    };

    const indianCities = [
        'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata',
        'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Nagpur', 'Other'
    ];

    const medicalConditions = [
        'Diabetes', 'Hypertension', 'Heart Disease', 'Asthma',
        'Thyroid', 'Arthritis', 'Kidney Disease', 'Cancer'
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Let's get you the perfect health insurance
                </h2>
                <p className="text-gray-600">Tell us about yourself to get personalized quotes</p>
            </div>

            {/* Member Type Selection */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Who do you want to insure? <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { value: 'individual', label: 'Self', icon: '👤' },
                        { value: 'couple', label: 'Self + Spouse', icon: '👫' },
                        { value: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' }
                    ].map(option => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => handleChange('memberType', option.value)}
                            className={`p-4 rounded-lg border-2 transition-all duration-300 ${stepData.memberType === option.value
                                    ? 'border-primary-600 bg-primary-50 shadow-md'
                                    : 'border-gray-200 hover:border-primary-300'
                                }`}
                        >
                            <div className="text-3xl mb-2">{option.icon}</div>
                            <div className="font-semibold text-gray-900">{option.label}</div>
                        </button>
                    ))}
                </div>
                {errors.memberType && <p className="text-red-500 text-sm mt-1">{errors.memberType}</p>}
            </div>

            {/* Age Input */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Your Age <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="number"
                        min="18"
                        max="100"
                        value={stepData.age}
                        onChange={(e) => handleChange('age', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        placeholder="Enter your age"
                        required
                    />
                    {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        City <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={stepData.city}
                        onChange={(e) => handleChange('city', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        required
                    >
                        <option value="">Select your city</option>
                        {indianCities.map(city => (
                            <option key={city} value={city}>{city}</option>
                        ))}
                    </select>
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>
            </div>

            {/* Coverage Amount */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Coverage Amount <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        { value: '300000', label: '₹3 Lakh' },
                        { value: '500000', label: '₹5 Lakh' },
                        { value: '1000000', label: '₹10 Lakh' },
                        { value: '1500000', label: '₹15 Lakh' }
                    ].map(option => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => handleChange('coverageAmount', option.value)}
                            className={`p-3 rounded-lg border-2 font-semibold transition-all duration-300 ${stepData.coverageAmount === option.value
                                    ? 'border-green-600 bg-green-50 text-green-700'
                                    : 'border-gray-200 hover:border-green-300'
                                }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Pre-existing Conditions */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Any pre-existing medical conditions? <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-4 mb-3">
                    <button
                        type="button"
                        onClick={() => handleChange('preExisting', 'no')}
                        className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.preExisting === 'no'
                                ? 'border-green-600 bg-green-50 text-green-700'
                                : 'border-gray-200 hover:border-green-300'
                            }`}
                    >
                        No
                    </button>
                    <button
                        type="button"
                        onClick={() => handleChange('preExisting', 'yes')}
                        className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.preExisting === 'yes'
                                ? 'border-primary-600 bg-primary-50 text-primary-700'
                                : 'border-gray-200 hover:border-primary-300'
                            }`}
                    >
                        Yes
                    </button>
                </div>

                {stepData.preExisting === 'yes' && (
                    <div className="mt-3">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Select conditions (if any)
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {medicalConditions.map(condition => (
                                <label key={condition} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={stepData.conditions.includes(condition)}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                handleChange('conditions', [...stepData.conditions, condition]);
                                            } else {
                                                handleChange('conditions', stepData.conditions.filter(c => c !== condition));
                                            }
                                        }}
                                        className="w-4 h-4 text-primary-600 rounded"
                                    />
                                    <span className="text-sm">{condition}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Contact Information (Last Step) */}
            {stepData.age && stepData.city && (
                <div className="border-t pt-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={stepData.fullName}
                                onChange={(e) => handleChange('fullName', e.target.value)}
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
                                value={stepData.phone}
                                onChange={(e) => handleChange('phone', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                                placeholder="10-digit mobile number"
                                pattern="[0-9]{10}"
                                required
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                value={stepData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                                placeholder="your.email@example.com"
                                required
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
                {!isFirstStep && (
                    <button
                        type="button"
                        onClick={onBack}
                        className="btn-secondary flex-1"
                    >
                        ← Back
                    </button>
                )}
                <button
                    type="submit"
                    className="btn-primary flex-1"
                >
                    {isLastStep ? 'Get Quotes 🎉' : 'Continue →'}
                </button>
            </div>

            {/* Info Note */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                    <span className="text-blue-600 text-xl">💡</span>
                    <div className="text-sm text-blue-800">
                        <p className="font-semibold mb-1">Why we need this information?</p>
                        <p>Your details help us find the most suitable health insurance plans with accurate premium quotes. All information is kept confidential.</p>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default HealthInsuranceForm;
