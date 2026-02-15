import { useState } from 'react';

const VehicleInsuranceForm = ({ onNext, onBack, formData, errors, isFirstStep, isLastStep, vehicleType = 'car' }) => {
    const [stepData, setStepData] = useState({
        vehicleType: formData.vehicleType || vehicleType,
        registrationNumber: formData.registrationNumber || '',
        make: formData.make || '',
        model: formData.model || '',
        variant: formData.variant || '',
        registrationYear: formData.registrationYear || '',
        rtoLocation: formData.rtoLocation || '',
        fuelType: formData.fuelType || 'petrol',
        policyType: formData.policyType || 'comprehensive',
        previousInsurer: formData.previousInsurer || '',
        claimsMade: formData.claimsMade || 'no',
        ncbPercentage: formData.ncbPercentage || '0',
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

    const isCar = stepData.vehicleType === 'car';
    const vehicleLabel = isCar ? 'Car' : 'Bike';

    const carMakes = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Honda', 'Toyota', 'Kia', 'Volkswagen', 'Other'];
    const bikeMakes = ['Hero', 'Honda', 'Bajaj', 'TVS', 'Royal Enfield', 'Yamaha', 'Suzuki', 'KTM', 'Other'];
    const makes = isCar ? carMakes : bikeMakes;

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 20 }, (_, i) => currentYear - i);

    const rtoLocations = [
        'MH-01 (Mumbai)', 'MH-02 (Mumbai)', 'DL-01 (Delhi)', 'DL-02 (Delhi)',
        'KA-01 (Bangalore)', 'KA-05 (Bangalore)', 'TN-01 (Chennai)', 'HR-26 (Gurgaon)',
        'UP-14 (Noida)', 'GJ-01 (Ahmedabad)', 'RJ-14 (Jaipur)', 'Other'
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Insure your {vehicleLabel.toLowerCase()} in minutes
                </h2>
                <p className="text-gray-600">Get comprehensive coverage at the best prices</p>
            </div>

            {/* Policy Type */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Type of Insurance <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={() => handleChange('policyType', 'comprehensive')}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${stepData.policyType === 'comprehensive'
                                ? 'border-green-600 bg-green-50'
                                : 'border-gray-200 hover:border-green-300'
                            }`}
                    >
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">🛡️</span>
                            <div>
                                <div className="font-semibold text-gray-900">Comprehensive</div>
                                <div className="text-sm text-gray-600">Own damage + Third party coverage</div>
                                <div className="text-xs text-green-600 mt-1">Recommended ⭐</div>
                            </div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => handleChange('policyType', 'thirdparty')}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${stepData.policyType === 'thirdparty'
                                ? 'border-primary-600 bg-primary-50'
                                : 'border-gray-200 hover:border-primary-300'
                            }`}
                    >
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">👥</span>
                            <div>
                                <div className="font-semibold text-gray-900">Third Party Only</div>
                                <div className="text-sm text-gray-600">Legally required coverage</div>
                                <div className="text-xs text-gray-500 mt-1">Basic protection</div>
                            </div>
                        </div>
                    </button>
                </div>
            </div>

            {/* Registration Number (Optional) */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Registration Number (Optional)
                </label>
                <input
                    type="text"
                    value={stepData.registrationNumber}
                    onChange={(e) => handleChange('registrationNumber', e.target.value.toUpperCase())}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none uppercase"
                    placeholder="e.g., MH-01-AB-1234"
                    maxLength="13"
                />
                <p className="text-xs text-gray-500 mt-1">Enter to auto-fill vehicle details (if available)</p>
            </div>

            {/* Vehicle Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Make/Brand <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={stepData.make}
                        onChange={(e) => handleChange('make', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        required
                    >
                        <option value="">Select {vehicleLabel} brand</option>
                        {makes.map(make => (
                            <option key={make} value={make}>{make}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Model <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={stepData.model}
                        onChange={(e) => handleChange('model', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        placeholder={isCar ? "e.g., Swift, City, i20" : "e.g., Splendor, Activa, Pulsar"}
                        required
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Variant
                    </label>
                    <input
                        type="text"
                        value={stepData.variant}
                        onChange={(e) => handleChange('variant', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        placeholder={isCar ? "e.g., VXI, ZXI, Diesel" : "e.g., Disc, Drum"}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Fuel Type <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={stepData.fuelType}
                        onChange={(e) => handleChange('fuelType', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        required
                    >
                        <option value="petrol">Petrol</option>
                        <option value="diesel">Diesel</option>
                        {isCar && <option value="cng">CNG</option>}
                        {isCar && <option value="electric">Electric</option>}
                    </select>
                </div>
            </div>

            {/* Registration Year & RTO */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Registration Year <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={stepData.registrationYear}
                        onChange={(e) => handleChange('registrationYear', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        required
                    >
                        <option value="">Select year</option>
                        {years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        RTO Location <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={stepData.rtoLocation}
                        onChange={(e) => handleChange('rtoLocation', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        required
                    >
                        <option value="">Select RTO</option>
                        {rtoLocations.map(rto => (
                            <option key={rto} value={rto}>{rto}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Previous Insurance Details */}
            <div className="border-t pt-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Previous Insurance Details</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Previous Insurer
                        </label>
                        <input
                            type="text"
                            value={stepData.previousInsurer}
                            onChange={(e) => handleChange('previousInsurer', e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                            placeholder="e.g., HDFC ERGO, ICICI Lombard"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            NCB Percentage
                        </label>
                        <select
                            value={stepData.ncbPercentage}
                            onChange={(e) => handleChange('ncbPercentage', e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                        >
                            <option value="0">0% (First time or claimed)</option>
                            <option value="20">20% (1 year claim-free)</option>
                            <option value="25">25% (2 years claim-free)</option>
                            <option value="35">35% (3 years claim-free)</option>
                            <option value="45">45% (4 years claim-free)</option>
                            <option value="50">50% (5+ years claim-free)</option>
                        </select>
                    </div>
                </div>

                <div className="mt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Made any claims in the last year?
                    </label>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={() => handleChange('claimsMade', 'no')}
                            className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.claimsMade === 'no'
                                    ? 'border-green-600 bg-green-50 text-green-700'
                                    : 'border-gray-200 hover:border-green-300'
                                }`}
                        >
                            No Claims
                        </button>
                        <button
                            type="button"
                            onClick={() => handleChange('claimsMade', 'yes')}
                            className={`flex-1 p-3 rounded-lg border-2 font-semibold transition-all ${stepData.claimsMade === 'yes'
                                    ? 'border-orange-600 bg-orange-50 text-orange-700'
                                    : 'border-gray-200 hover:border-orange-300'
                                }`}
                        >
                            Yes, Made Claims
                        </button>
                    </div>
                </div>
            </div>

            {/* Contact Information */}
            {stepData.make && stepData.registrationYear && (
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
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex gap-3">
                    <span className="text-orange-600 text-xl">💡</span>
                    <div className="text-sm text-orange-800">
                        <p className="font-semibold mb-1">Save with NCB!</p>
                        <p>No Claim Bonus (NCB) can save you up to 50% on your premium. Drive safely to earn maximum discount!</p>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default VehicleInsuranceForm;
