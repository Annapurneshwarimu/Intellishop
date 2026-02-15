import { useState } from 'react';

const LifeInsuranceForm = ({ onNext, onBack, formData, errors, isFirstStep, isLastStep }) => {
    const [stepData, setStepData] = useState({
        age: formData.age || '',
        gender: formData.gender || 'male',
        smoker: formData.smoker || 'no',
        annualIncome: formData.annualIncome || '',
        coverageAmount: formData.coverageAmount || '10000000',
        policyTerm: formData.policyTerm || '30',
        occupation: formData.occupation || '',
        dependents: formData.dependents || '2',
        existingPolicies: formData.existingPolicies || 'no',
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

    const occupations = [
        'Salaried - IT/Software',
        'Salaried - Banking/Finance',
        'Salaried - Government',
        'Salaried - Other',
        'Self Employed - Professional',
        'Self Employed - Business',
        'Homemaker',
        'Student',
        'Retired'
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Secure your family's future
                </h2>
                <p className="text-gray-600">Get the best life insurance coverage for your loved ones</p>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Your Age <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="number"
                        min="18"
                        max="65"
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
                        Gender <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={() => handleChange('gender', 'male')}
                            className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.gender === 'male'
                                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                                    : 'border-gray-200 hover:border-primary-300'
                                }`}
                        >
                            👨 Male
                        </button>
                        <button
                            type="button"
                            onClick={() => handleChange('gender', 'female')}
                            className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.gender === 'female'
                                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                                    : 'border-gray-200 hover:border-primary-300'
                                }`}
                        >
                            👩 Female
                        </button>
                    </div>
                </div>
            </div>

            {/* Smoking & Annual Income */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Do you smoke or use tobacco? <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={() => handleChange('smoker', 'no')}
                            className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.smoker === 'no'
                                    ? 'border-green-600 bg-green-50 text-green-700'
                                    : 'border-gray-200 hover:border-green-300'
                                }`}
                        >
                            No
                        </button>
                        <button
                            type="button"
                            onClick={() => handleChange('smoker', 'yes')}
                            className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.smoker === 'yes'
                                    ? 'border-orange-600 bg-orange-50 text-orange-700'
                                    : 'border-gray-200 hover:border-orange-300'
                                }`}
                        >
                            Yes
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Smoking may increase your premium</p>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Annual Income <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={stepData.annualIncome}
                        onChange={(e) => handleChange('annualIncome', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        required
                    >
                        <option value="">Select your income</option>
                        <option value="300000">Up to ₹3 Lakh</option>
                        <option value="500000">₹3 - ₹5 Lakh</option>
                        <option value="1000000">₹5 - ₹10 Lakh</option>
                        <option value="1500000">₹10 - ₹15 Lakh</option>
                        <option value="2000000">₹15 - ₹20 Lakh</option>
                        <option value="2500000">Above ₹20 Lakh</option>
                    </select>
                </div>
            </div>

            {/* Coverage Amount */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Desired Coverage Amount <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        { value: '5000000', label: '₹50 Lakh' },
                        { value: '10000000', label: '₹1 Crore', popular: true },
                        { value: '15000000', label: '₹1.5 Crore' },
                        { value: '20000000', label: '₹2 Crore' }
                    ].map(option => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => handleChange('coverageAmount', option.value)}
                            className={`relative p-3 rounded-lg border-2 font-semibold transition-all ${stepData.coverageAmount === option.value
                                    ? 'border-green-600 bg-green-50 text-green-700'
                                    : 'border-gray-200 hover:border-green-300'
                                }`}
                        >
                            {option.label}
                            {option.popular && (
                                <span className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs px-2 py-0.5 rounded-full">
                                    Popular
                                </span>
                            )}
                        </button>
                    ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">💡 Recommended: 10-15x of annual income</p>
            </div>

            {/* Policy Term */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Policy Term (Years) <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {['10', '15', '20', '25', '30'].map(term => (
                        <button
                            key={term}
                            type="button"
                            onClick={() => handleChange('policyTerm', term)}
                            className={`p-3 rounded-lg border-2 font-semibold transition-all ${stepData.policyTerm === term
                                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                                    : 'border-gray-200 hover:border-primary-300'
                                }`}
                        >
                            {term} Years
                        </button>
                    ))}
                </div>
            </div>

            {/* Occupation & Dependents */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Occupation <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={stepData.occupation}
                        onChange={(e) => handleChange('occupation', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        required
                    >
                        <option value="">Select occupation</option>
                        {occupations.map(occ => (
                            <option key={occ} value={occ}>{occ}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Number of Dependents <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={stepData.dependents}
                        onChange={(e) => handleChange('dependents', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        required
                    >
                        <option value="0">None</option>
                        <option value="1">1 person</option>
                        <option value="2">2 people</option>
                        <option value="3">3 people</option>
                        <option value="4">4 people</option>
                        <option value="5">5+ people</option>
                    </select>
                </div>
            </div>

            {/* Existing Policies */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Do you have any existing life insurance policies?
                </label>
                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => handleChange('existingPolicies', 'no')}
                        className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.existingPolicies === 'no'
                                ? 'border-primary-600 bg-primary-50 text-primary-700'
                                : 'border-gray-200 hover:border-primary-300'
                            }`}
                    >
                        No
                    </button>
                    <button
                        type="button"
                        onClick={() => handleChange('existingPolicies', 'yes')}
                        className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.existingPolicies === 'yes'
                                ? 'border-primary-600 bg-primary-50 text-primary-700'
                                : 'border-gray-200 hover:border-primary-300'
                            }`}
                    >
                        Yes
                    </button>
                </div>
            </div>

            {/* Contact Information */}
            {stepData.age && stepData.occupation && (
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
                        <p className="font-semibold mb-1">Why life insurance?</p>
                        <p>Life insurance provides financial security to your family in your absence. Choose coverage that can replace your income and cover future expenses.</p>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default LifeInsuranceForm;
