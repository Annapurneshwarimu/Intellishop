import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QuoteFormWizard = ({ steps, onComplete, insuranceType }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});

    const updateFormData = (stepData) => {
        setFormData(prev => ({ ...prev, ...stepData }));
    };

    const validateStep = (currentStepData) => {
        const currentStepConfig = steps[currentStep];
        if (!currentStepConfig.validate) return true;

        const stepErrors = currentStepConfig.validate(currentStepData);
        setErrors(stepErrors);
        return Object.keys(stepErrors).length === 0;
    };

    const handleNext = (stepData) => {
        if (validateStep(stepData)) {
            updateFormData(stepData);

            if (currentStep < steps.length - 1) {
                setCurrentStep(prev => prev + 1);
                setErrors({});
            } else {
                // Last step completed
                const completeData = { ...formData, ...stepData, insuranceType };
                onComplete(completeData);
            }
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
            setErrors({});
        }
    };

    const progressPercentage = ((currentStep + 1) / steps.length) * 100;

    return (
        <div className="max-w-3xl mx-auto">
            {/* Progress Indicator */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">
                            Step {currentStep + 1} of {steps.length}
                        </h3>
                        <p className="text-sm text-gray-600">{steps[currentStep].title}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-semibold text-primary-600">
                            {Math.round(progressPercentage)}% Complete
                        </p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-500 to-primary-700 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercentage}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                </div>

                {/* Step Indicators */}
                <div className="flex justify-between mt-3">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${index < currentStep
                                        ? 'bg-green-500 text-white'
                                        : index === currentStep
                                            ? 'bg-primary-600 text-white shadow-lg'
                                            : 'bg-gray-300 text-gray-600'
                                    }`}
                            >
                                {index < currentStep ? '✓' : index + 1}
                            </div>
                            <p className="text-xs mt-1 text-gray-600 hidden sm:block">
                                {step.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Form Steps */}
            <div className="card min-h-[400px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Render current step component */}
                        {steps[currentStep].component({
                            onNext: handleNext,
                            onBack: handleBack,
                            formData,
                            errors,
                            isFirstStep: currentStep === 0,
                            isLastStep: currentStep === steps.length - 1
                        })}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Trust Indicators */}
            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                    <span className="text-green-500">🔒</span>
                    <span>Secure & Encrypted</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>IRDAI Approved</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-purple-500">⚡</span>
                    <span>Instant Quotes</span>
                </div>
            </div>
        </div>
    );
};

export default QuoteFormWizard;
