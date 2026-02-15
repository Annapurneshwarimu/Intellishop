// Insurance categories and policy data
export const insuranceCategories = [
    {
        id: 'health',
        name: 'Health Insurance',
        icon: '🏥',
        description: 'Comprehensive health coverage for you and your family',
        color: 'from-green-500 to-emerald-600',
        popular: true
    },
    {
        id: 'life',
        name: 'Life Insurance',
        icon: '🛡️',
        description: 'Secure your family\'s financial future',
        color: 'from-blue-500 to-cyan-600',
        popular: true
    },
    {
        id: 'car',
        name: 'Car Insurance',
        icon: '🚗',
        description: 'Complete protection for your vehicle',
        color: 'from-orange-500 to-red-600',
        popular: true
    },
    {
        id: 'bike',
        name: 'Bike Insurance',
        icon: '🏍️',
        description: 'Affordable coverage for two-wheelers',
        color: 'from-purple-500 to-pink-600',
        popular: true
    },
    {
        id: 'travel',
        name: 'Travel Insurance',
        icon: '✈️',
        description: 'Travel worry-free with comprehensive coverage',
        color: 'from-teal-500 to-green-600',
        popular: false
    }
];

// Health Insurance Policies
export const healthInsurancePlans = [
    {
        id: 'health-1',
        type: 'health',
        provider: 'Star Health Insurance',
        planName: 'Family Health Optima',
        logo: '⭐',
        trustScore: 4.6,
        reviews: 12450,
        claimSettlementRatio: 94.5,

        premium: {
            monthly: 1299,
            annual: 14999,
            quarterly: 3999
        },

        coverage: {
            amount: 500000,
            label: '₹5 Lakh'
        },

        keyFeatures: [
            'Cashless hospitalization at 14,000+ hospitals',
            'Pre and post hospitalization covered',
            'Day care procedures included',
            'No room rent capping',
            'Free annual health check-up'
        ],

        inclusions: [
            'Hospitalization expenses',
            'Pre-hospitalization (60 days)',
            'Post-hospitalization (90 days)',
            'Day care treatments',
            'Ambulance charges up to ₹2,000',
            'AYUSH treatment',
            'Maternity coverage (after 12 months)',
            'New born baby coverage'
        ],

        exclusions: [
            'Pre-existing diseases (first 2 years)',
            'Cosmetic surgery',
            'Dental treatment (unless accidental)',
            'Self-inflicted injuries',
            'War or nuclear contamination'
        ],

        networkHospitals: 14000,
        waitingPeriod: '30 days (2 years for pre-existing)',
        coPayment: 'No co-payment',

        addOns: [
            { name: 'Critical Illness Cover', price: 2500 },
            { name: 'Personal Accident Cover', price: 1500 },
            { name: 'Maternity Cover', price: 3500 }
        ],

        taxBenefits: 'Up to ₹25,000 under Section 80D',
        renewalBonus: '10% increase in sum insured per claim-free year'
    },
    {
        id: 'health-2',
        type: 'health',
        provider: 'HDFC ERGO',
        planName: 'My Health Suraksha',
        logo: '🏦',
        trustScore: 4.5,
        reviews: 18920,
        claimSettlementRatio: 96.2,

        premium: {
            monthly: 1399,
            annual: 15999,
            quarterly: 4299
        },

        coverage: {
            amount: 500000,
            label: '₹5 Lakh'
        },

        keyFeatures: [
            'Unlimited automatic recharge of sum insured',
            '16,500+ network hospitals',
            'Worldwide emergency coverage',
            'Tele-consultation benefits',
            'Wellness programs included'
        ],

        inclusions: [
            'In-patient hospitalization',
            'Pre-hospitalization (60 days)',
            'Post-hospitalization (180 days)',
            'Organ donor expenses',
            'Ambulance charges up to ₹3,000',
            'Day care procedures',
            'AYUSH treatment up to ₹25,000',
            'Home care treatment'
        ],

        exclusions: [
            'Pre-existing diseases (first 3 years)',
            'Cosmetic procedures',
            'Infertility treatment',
            'Obesity treatment',
            'Experimental treatments'
        ],

        networkHospitals: 16500,
        waitingPeriod: '30 days (3 years for pre-existing)',
        coPayment: 'No co-payment for room rent',

        addOns: [
            { name: 'Consumables Cover', price: 2000 },
            { name: 'OPD Cover', price: 3000 },
            { name: 'Zero Depreciation', price: 1800 }
        ],

        taxBenefits: 'Up to ₹25,000 under Section 80D',
        renewalBonus: 'Up to 50% increase in sum insured'
    },
    {
        id: 'health-3',
        type: 'health',
        provider: 'Care Health Insurance',
        planName: 'Care Advantage',
        logo: '💚',
        trustScore: 4.7,
        reviews: 9840,
        claimSettlementRatio: 95.8,

        premium: {
            monthly: 1199,
            annual: 13499,
            quarterly: 3699
        },

        coverage: {
            amount: 500000,
            label: '₹5 Lakh'
        },

        keyFeatures: [
            'Automatic sum insured restoration',
            'No room rent limits',
            'International second opinion',
            'Mental health coverage',
            'COVID-19 coverage included'
        ],

        inclusions: [
            'Hospitalization expenses',
            'Pre-hospitalization (60 days)',
            'Post-hospitalization (90 days)',
            'Domiciliary hospitalization',
            'Road ambulance (no limit)',
            'Day care procedures',
            'AYUSH treatment',
            'Air ambulance up to ₹50,000'
        ],

        exclusions: [
            'Pre-existing diseases (first 2 years)',
            'Infertility and IVF',
            'Cosmetic surgery',
            'Hazardous activities',
            'Sterilization procedures'
        ],

        networkHospitals: 13000,
        waitingPeriod: '30 days (2 years for pre-existing)',
        coPayment: 'No co-payment',

        addOns: [
            { name: 'Cancer Care', price: 4000 },
            { name: 'Diabetes Care', price: 2500 },
            { name: 'Cardiac Care', price: 3500 }
        ],

        taxBenefits: 'Up to ₹25,000 under Section 80D',
        renewalBonus: '20% cumulative bonus per claim-free year'
    },
    {
        id: 'health-4',
        type: 'health',
        provider: 'Niva Bupa',
        planName: 'ReAssure 2.0',
        logo: '🏥',
        trustScore: 4.4,
        reviews: 7650,
        claimSettlementRatio: 93.7,

        premium: {
            monthly: 1499,
            annual: 16999,
            quarterly: 4599
        },

        coverage: {
            amount: 1000000,
            label: '₹10 Lakh'
        },

        keyFeatures: [
            'High coverage at affordable premium',
            'Advanced treatment coverage',
            'No pre-policy medical check-up',
            'Instant policy issuance',
            'Wellness rewards program'
        ],

        inclusions: [
            'In-patient treatment',
            'Pre-hospitalization (90 days)',
            'Post-hospitalization (180 days)',
            'Day care treatments',
            'Ambulance charges',
            'Organ transplant coverage',
            'AYUSH treatment',
            'Bariatric surgery (after 2 years)'
        ],

        exclusions: [
            'Pre-existing diseases (first 4 years)',
            'Cosmetic surgery',
            'Dental treatment',
            'Congenital conditions (first 2 years)',
            'Sleep disorders'
        ],

        networkHospitals: 12500,
        waitingPeriod: '30 days (4 years for pre-existing)',
        coPayment: '10% for room rent above single AC',

        addOns: [
            { name: 'Unlimited Restoration', price: 3000 },
            { name: 'Maternity Benefit', price: 4500 },
            { name: 'OPD Benefit', price: 3500 }
        ],

        taxBenefits: 'Up to ₹25,000 under Section 80D',
        renewalBonus: '10% PA per claim-free year, up to 100%'
    }
];

// Life Insurance Policies
export const lifeInsurancePlans = [
    {
        id: 'life-1',
        type: 'life',
        provider: 'HDFC Life',
        planName: 'Click 2 Protect Plus',
        logo: '🏦',
        trustScore: 4.8,
        reviews: 24350,
        claimSettlementRatio: 99.1,

        premium: {
            monthly: 850,
            annual: 9999,
            quarterly: 2699
        },

        coverage: {
            amount: 10000000,
            label: '₹1 Crore'
        },

        keyFeatures: [
            'Pure term insurance with high coverage',
            'Online policy issuance',
            'Flexible premium payment options',
            'Free medical check-up',
            'Quick claim settlement'
        ],

        inclusions: [
            'Death benefit payout',
            'Terminal illness benefit',
            'Accidental death benefit',
            'Income tax benefits',
            'Policy revival option'
        ],

        exclusions: [
            'Suicide within first year',
            'Death due to war',
            'Death during illegal activities',
            'Pre-existing critical illness not disclosed'
        ],

        policyTerm: '30 years',
        paymentTerm: '30 years (Pay till 60 option available)',
        maturityBenefit: 'No maturity benefit (Pure term plan)',

        addOns: [
            { name: 'Critical Illness Rider', price: 1500 },
            { name: 'Accidental Death Rider', price: 800 },
            { name: 'Waiver of Premium', price: 1200 }
        ],

        taxBenefits: 'Up to ₹1.5 lakh under Section 80C, Death benefit tax-free under Section 10(10D)'
    },
    {
        id: 'life-2',
        type: 'life',
        provider: 'LIC',
        planName: 'Jeevan Amar',
        logo: '🛡️',
        trustScore: 4.6,
        reviews: 56780,
        claimSettlementRatio: 97.8,

        premium: {
            monthly: 920,
            annual: 10800,
            quarterly: 2900
        },

        coverage: {
            amount: 10000000,
            label: '₹1 Crore'
        },

        keyFeatures: [
            'Government-backed insurance',
            'Guaranteed claim settlement',
            'Multiple premium payment options',
            'Loyalty additions',
            'Trusted brand with 66+ years experience'
        ],

        inclusions: [
            'Death benefit',
            'Terminal illness coverage',
            'Accident benefit option',
            'Guaranteed additions',
            'Loan facility available'
        ],

        exclusions: [
            'Suicide in first year',
            'False information in proposal',
            'Death due to terrorism (first year)',
            'Death during criminal activity'
        ],

        policyTerm: '30 years',
        paymentTerm: 'Regular/Limited pay options',
        maturityBenefit: 'No maturity benefit (Term plan)',

        addOns: [
            { name: 'Accidental Death & Disability', price: 1000 },
            { name: 'Critical Illness', price: 1800 },
            { name: 'Premium Waiver', price: 1100 }
        ],

        taxBenefits: 'Section 80C and 10(10D) benefits applicable'
    },
    {
        id: 'life-3',
        type: 'life',
        provider: 'ICICI Prudential',
        planName: 'iProtect Smart',
        logo: '🏛️',
        trustScore: 4.7,
        reviews: 18920,
        claimSettlementRatio: 98.5,

        premium: {
            monthly: 799,
            annual: 9399,
            quarterly: 2499
        },

        coverage: {
            amount: 10000000,
            label: '₹1 Crore'
        },

        keyFeatures: [
            'Affordable online term plan',
            'Increasing coverage option',
            'Income benefit option',
            'Return of premium variant',
            'Digital claim process'
        ],

        inclusions: [
            'Death benefit lump sum',
            'Income benefit (monthly payout option)',
            'Terminal illness benefit',
            'Return of premium option',
            'Life stage protection'
        ],

        exclusions: [
            'Suicide within first year',
            'Death in war or military operations',
            'Death during adventure sports (if not declared)',
            'Material non-disclosure'
        ],

        policyTerm: '30 years',
        paymentTerm: 'Regular/Limited/Single pay',
        maturityBenefit: 'Optional return of premium',

        addOns: [
            { name: 'Critical Illness Plus', price: 1600 },
            { name: 'Surgical Care', price: 900 },
            { name: 'Accidental TPD', price: 700 }
        ],

        taxBenefits: 'Premium deduction under 80C, Benefits under 10(10D)'
    },
    {
        id: 'life-4',
        type: 'life',
        provider: 'Max Life',
        planName: 'Smart Secure Plus',
        logo: '💼',
        trustScore: 4.5,
        reviews: 14560,
        claimSettlementRatio: 99.3,

        premium: {
            monthly: 889,
            annual: 10499,
            quarterly: 2799
        },

        coverage: {
            amount: 10000000,
            label: '₹1 Crore'
        },

        keyFeatures: [
            'High claim settlement ratio',
            'Life-stage based coverage',
            'Flexible premium options',
            'Return of premium available',
            'Quick online approval'
        ],

        inclusions: [
            'Death benefit',
            'Increasing life cover option',
            'Whole life cover option',
            'Level/Increasing/Decreasing cover options',
            'Guaranteed insurability benefit'
        ],

        exclusions: [
            'Suicide within 12 months',
            'Death due to undisclosed pre-existing conditions',
            'Death during illegal activities',
            'War-related deaths'
        ],

        policyTerm: '30 years (or whole life)',
        paymentTerm: 'Regular/Limited/Single premium',
        maturityBenefit: 'Available in return of premium variant',

        addOns: [
            { name: 'Comprehensive Critical Illness', price: 1700 },
            { name: 'Accidental Death Benefit', price: 850 },
            { name: 'Premium Waiver on Disability', price: 1300 }
        ],

        taxBenefits: 'Tax benefits under Section 80C and 10(10D)'
    }
];

// Car Insurance Policies
export const carInsurancePlans = [
    {
        id: 'car-1',
        type: 'car',
        provider: 'ICICI Lombard',
        planName: 'Comprehensive Car Insurance',
        logo: '🏛️',
        trustScore: 4.6,
        reviews: 32450,
        claimSettlementRatio: 94.2,

        premium: {
            monthly: 1099,
            annual: 12499,
            quarterly: 3299
        },

        coverage: {
            type: 'Comprehensive',
            idv: 850000,
            label: 'IDV ₹8.5 Lakh'
        },

        keyFeatures: [
            'Own damage + Third-party coverage',
            'Cashless claim at 7,500+ garages',
            'Instant policy issuance',
            'Roadside assistance included',
            '24/7 claim support'
        ],

        inclusions: [
            'Own damage coverage',
            'Third-party liability (Unlimited)',
            'Personal accident cover (₹15 lakh)',
            'Natural calamities coverage',
            'Man-made calamities coverage',
            'Theft coverage',
            'Fire damage',
            'Riots and strikes damage'
        ],

        exclusions: [
            'Normal wear and tear',
            'Mechanical/electrical breakdown',
            'Drunk driving accidents',
            'Driving without valid license',
            'Consequential losses',
            'Depreciation on parts'
        ],

        networkGarages: 7500,
        ncbDiscount: '50% (5 claim-free years)',

        addOns: [
            { name: 'Zero Depreciation', price: 2500 },
            { name: 'Engine Protection', price: 1800 },
            { name: 'Return to Invoice', price: 2200 },
            { name: 'Consumables Cover', price: 1500 },
            { name: 'Roadside Assistance', price: 800 }
        ],

        claimProcess: 'Cashless/Reimbursement within 7 days',
        policyValidity: '1 year'
    },
    {
        id: 'car-2',
        type: 'car',
        provider: 'Bajaj Allianz',
        planName: 'Motor Insurance Package',
        logo: '🚘',
        trustScore: 4.5,
        reviews: 28930,
        claimSettlementRatio: 92.8,

        premium: {
            monthly: 1149,
            annual: 12999,
            quarterly: 3449
        },

        coverage: {
            type: 'Comprehensive',
            idv: 850000,
            label: 'IDV ₹8.5 Lakh'
        },

        keyFeatures: [
            'Complete car protection',
            '6,800+ cashless garages',
            'Instant claim settlement',
            'Free pick-up and drop',
            'Mobile app for easy claims'
        ],

        inclusions: [
            'Own damage',
            'Third-party liability',
            'Personal accident (₹15 lakh)',
            'Theft and fire',
            'Natural disasters',
            'Riots and terrorism',
            'Legal liability cover'
        ],

        exclusions: [
            'Wear and tear',
            'Consequential loss',
            'Driving under influence',
            'Using vehicle for hire',
            'Outside geographical area',
            'Contractual liability'
        ],

        networkGarages: 6800,
        ncbDiscount: '50% maximum',

        addOns: [
            { name: 'Zero Dep Cover', price: 2800 },
            { name: 'NCB Protection', price: 1200 },
            { name: 'Key Replacement', price: 500 },
            { name: 'Tyre Protection', price: 1000 },
            { name: 'Passenger Cover', price: 800 }
        ],

        claimProcess: 'Quick cashless settlement',
        policyValidity: '1 year'
    },
    {
        id: 'car-3',
        type: 'car',
        provider: 'HDFC ERGO',
        planName: 'Car Secure',
        logo: '🏦',
        trustScore: 4.7,
        reviews: 24670,
        claimSettlementRatio: 95.5,

        premium: {
            monthly: 999,
            annual: 11499,
            quarterly: 2999
        },

        coverage: {
            type: 'Comprehensive',
            idv: 850000,
            label: 'IDV ₹8.5 Lakh'
        },

        keyFeatures: [
            'Best-in-class coverage',
            '8,200+ network garages',
            'Digital claim tracking',
            'Express claim settlement',
            'Towing assistance'
        ],

        inclusions: [
            'Collision damage',
            'Third-party cover (unlimited)',
            'Personal accident',
            'Theft protection',
            'Fire and explosion',
            'Natural calamities',
            'Electrical/non-electrical damage'
        ],

        exclusions: [
            'Depreciation',
            'General wear and tear',
            'Mechanical failure',
            'Racing or competitions',
            'War and nuclear risks'
        ],

        networkGarages: 8200,
        ncbDiscount: 'Up to 50%',

        addOns: [
            { name: 'Nil Depreciation', price: 2400 },
            { name: 'Engine Protect', price: 1700 },
            { name: 'Invoice Cover', price: 2000 },
            { name: 'Daily Allowance', price: 600 },
            { name: 'Emergency Transport', price: 900 }
        ],

        claimProcess: 'Paperless cashless claims',
        policyValidity: '1 year'
    },
    {
        id: 'car-4',
        type: 'car',
        provider: 'Digit Insurance',
        planName: 'Car Insurance Package',
        logo: '🔢',
        trustScore: 4.8,
        reviews: 19850,
        claimSettlementRatio: 96.8,

        premium: {
            monthly: 949,
            annual: 10999,
            quarterly: 2899
        },

        coverage: {
            type: 'Comprehensive',
            idv: 850000,
            label: 'IDV ₹8.5 Lakh'
        },

        keyFeatures: [
            'Instant policy issuance',
            'Pay-as-you-drive option',
            '100% digital experience',
            'AI-powered claims',
            'No inspection required'
        ],

        inclusions: [
            'Own damage cover',
            'Third-party liability',
            'Personal accident',
            'Theft and burglary',
            'Fire damage',
            'Natural disasters',
            'Vandalism coverage'
        ],

        exclusions: [
            'Normal depreciation',
            'Mechanical breakdown',
            'Drunk driving',
            'Invalid license',
            'Commercial use',
            'Pre-existing damage'
        ],

        networkGarages: 5500,
        ncbDiscount: 'Up to 50%',

        addOns: [
            { name: 'Zero Depreciation', price: 2300 },
            { name: 'Consumables Cover', price: 1400 },
            { name: 'Engine Protection', price: 1650 },
            { name: 'NCB Protect', price: 1100 },
            { name: 'Personal Belongings', price: 700 }
        ],

        claimProcess: '60-second claim filing',
        policyValidity: '1 year'
    }
];

// Bike Insurance Policies
export const bikeInsurancePlans = [
    {
        id: 'bike-1',
        type: 'bike',
        provider: 'ICICI Lombard',
        planName: 'Two Wheeler Package',
        logo: '🏛️',
        trustScore: 4.5,
        reviews: 18450,
        claimSettlementRatio: 93.5,

        premium: {
            monthly: 99,
            annual: 999,
            quarterly: 279
        },

        coverage: {
            type: 'Comprehensive',
            idv: 85000,
            label: 'IDV ₹85,000'
        },

        keyFeatures: [
            'Affordable comprehensive coverage',
            'Cashless claims at 7,000+ workshops',
            'Personal accident cover included',
            'Instant policy on WhatsApp',
            'Zero paperwork'
        ],

        inclusions: [
            'Own damage coverage',
            'Third-party liability (Unlimited)',
            'Personal accident (₹15 lakh)',
            'Theft coverage',
            'Fire and explosion',
            'Natural calamities',
            'Man-made disasters'
        ],

        exclusions: [
            'Normal wear and tear',
            'Mechanical failure',
            'Drunk driving',
            'Racing or competitions',
            'Using without valid license',
            'Consequential loss'
        ],

        networkGarages: 7000,
        ncbDiscount: '50% (5 claim-free years)',

        addOns: [
            { name: 'Zero Depreciation', price: 300 },
            { name: 'Engine Protection', price: 250 },
            { name: 'Consumables Cover', price: 200 },
            { name: 'Roadside Assistance', price: 150 },
            { name: 'Accessories Cover', price: 180 }
        ],

        claimProcess: 'Quick cashless claims',
        policyValidity: '1 year'
    },
    {
        id: 'bike-2',
        type: 'bike',
        provider: 'Bajaj Allianz',
        planName: 'Bike Insurance',
        logo: '🚘',
        trustScore: 4.4,
        reviews: 22130,
        claimSettlementRatio: 91.8,

        premium: {
            monthly: 109,
            annual: 1099,
            quarterly: 299
        },

        coverage: {
            type: 'Comprehensive',
            idv: 85000,
            label: 'IDV ₹85,000'
        },

        keyFeatures: [
            'Complete bike protection',
            '6,500+ authorized workshops',
            'Mobile app for claims',
            'Instant claim tracking',
            'Free towing service'
        ],

        inclusions: [
            'Own damage',
            'Third-party cover',
            'Personal accident',
            'Theft protection',
            'Fire coverage',
            'Natural disasters',
            'Riots and strikes'
        ],

        exclusions: [
            'Depreciation',
            'Wear and tear',
            'Electrical breakdown',
            'Using vehicle commercially',
            'Outside India coverage'
        ],

        networkGarages: 6500,
        ncbDiscount: '50% maximum',

        addOns: [
            { name: 'Zero Dep', price: 320 },
            { name: 'Pillion Cover', price: 100 },
            { name: 'NCB Protection', price: 150 },
            { name: 'Key Replacement', price: 80 },
            { name: 'Legal Cover', price: 120 }
        ],

        claimProcess: 'Easy claim settlement',
        policyValidity: '1 year'
    },
    {
        id: 'bike-3',
        type: 'bike',
        provider: 'Digit Insurance',
        planName: 'Bike Package Policy',
        logo: '🔢',
        trustScore: 4.7,
        reviews: 15920,
        claimSettlementRatio: 95.2,

        premium: {
            monthly: 89,
            annual: 899,
            quarterly: 249
        },

        coverage: {
            type: 'Comprehensive',
            idv: 85000,
            label: 'IDV ₹85,000'
        },

        keyFeatures: [
            'Lowest premium in market',
            '100% digital process',
            'AI-powered claims',
            'Pay-per-kilometer option',
            'Instant policy issuance'
        ],

        inclusions: [
            'Collision damage',
            'Third-party liability',
            'Personal accident',
            'Theft cover',
            'Fire and natural disasters',
            'Vandalism'
        ],

        exclusions: [
            'Normal depreciation',
            'Mechanical issues',
            'Drunk driving',
            'Commercial usage',
            'Pre-existing damage'
        ],

        networkGarages: 5000,
        ncbDiscount: 'Up to 50%',

        addOns: [
            { name: 'Zero Depreciation', price: 280 },
            { name: 'Engine & Gearbox', price: 230 },
            { name: 'Consumables', price: 180 },
            { name: 'Accessories', price: 160 },
            { name: 'Towing', price: 100 }
        ],

        claimProcess: '2-minute claim filing',
        policyValidity: '1 year'
    },
    {
        id: 'bike-4',
        type: 'bike',
        provider: 'HDFC ERGO',
        planName: 'Two Wheeler Secure',
        logo: '🏦',
        trustScore: 4.6,
        reviews: 19340,
        claimSettlementRatio: 94.7,

        premium: {
            monthly: 99,
            annual: 999,
            quarterly: 269
        },

        coverage: {
            type: 'Comprehensive',
            idv: 85000,
            label: 'IDV ₹85,000'
        },

        keyFeatures: [
            'Comprehensive protection',
            '7,800+ network garages',
            'Express claim approval',
            'Doorstep service',
            'Return to invoice cover'
        ],

        inclusions: [
            'Own damage cover',
            'Third-party liability (unlimited)',
            'Personal accident',
            'Theft and burglary',
            'Fire damages',
            'Natural calamities',
            'Acts of terrorism'
        ],

        exclusions: [
            'Wear and tear',
            'Gradual deterioration',
            'Mechanical failure',
            'Racing activities',
            'Geographic restrictions'
        ],

        networkGarages: 7800,
        ncbDiscount: 'Up to 50%',

        addOns: [
            { name: 'Nil Depreciation', price: 310 },
            { name: 'Engine Protector', price: 240 },
            { name: 'Invoice Cover', price: 200 },
            { name: 'Daily Conveyance', price: 90 },
            { name: 'Helmet Cover', price: 120 }
        ],

        claimProcess: 'Paperless cashless claims',
        policyValidity: '1 year'
    }
];

// Combine all policies
export const allPolicies = [
    ...healthInsurancePlans,
    ...lifeInsurancePlans,
    ...carInsurancePlans,
    ...bikeInsurancePlans
];

// Helper function to get policies by type
export const getPoliciesByType = (type) => {
    return allPolicies.filter(policy => policy.type === type);
};

// Helper function to calculate premium based on user inputs
export const calculateHealthPremium = (age, coverageAmount, members, city) => {
    // Base premium calculation logic
    let basePremium = 10000;

    // Age factor
    if (age < 25) basePremium *= 0.7;
    else if (age < 35) basePremium *= 0.9;
    else if (age < 45) basePremium *= 1.1;
    else if (age < 55) basePremium *= 1.4;
    else basePremium *= 1.8;

    // Coverage factor
    const coverageFactor = coverageAmount / 500000;
    basePremium *= coverageFactor;

    // Members factor
    if (members === 'individual') basePremium *= 0.5;
    else if (members === 'couple') basePremium *= 0.9;
    else if (members === 'family') basePremium *= 1.2;

    // City factor (metro vs non-metro)
    const metroCities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata'];
    if (metroCities.includes(city)) basePremium *= 1.1;

    return Math.round(basePremium);
};

export const calculateLifePremium = (age, coverageAmount, term, smoker) => {
    let basePremium = 8000;

    // Age factor
    if (age < 30) basePremium *= 0.6;
    else if (age < 40) basePremium *= 0.8;
    else if (age < 50) basePremium *= 1.2;
    else basePremium *= 1.6;

    // Coverage factor
    const coverageFactor = coverageAmount / 10000000;
    basePremium *= coverageFactor;

    // Term factor
    basePremium *= (term / 30);

    // Smoker surcharge
    if (smoker) basePremium *= 1.3;

    return Math.round(basePremium);
};

export const calculateVehiclePremium = (vehicleType, vehicleAge, idv, location, ncb) => {
    let basePremium = vehicleType === 'car' ? 12000 : 1000;

    // Vehicle age depreciation
    basePremium *= (1 - (vehicleAge * 0.05));

    // IDV factor
    const idvFactor = vehicleType === 'car' ? idv / 850000 : idv / 85000;
    basePremium *= idvFactor;

    // NCB discount
    const ncbDiscount = {
        0: 0,
        1: 0.20,
        2: 0.25,
        3: 0.35,
        4: 0.45,
        5: 0.50
    };
    basePremium *= (1 - (ncbDiscount[ncb] || 0));

    // Location factor
    const metroLocations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune', 'Chennai'];
    if (metroLocations.includes(location)) basePremium *= 1.15;

    return Math.round(basePremium);
};

// AI Recommendation Engine for Policies
export const getPolicyRecommendations = (policies, userProfile = {}) => {
    if (!policies || policies.length === 0) return null;

    // Best Overall (highest trust score + claim settlement ratio)
    const bestOverall = policies.reduce((best, current) => {
        const bestScore = best.trustScore * 0.5 + (best.claimSettlementRatio / 100) * 0.5;
        const currentScore = current.trustScore * 0.5 + (current.claimSettlementRatio / 100) * 0.5;
        return currentScore > bestScore ? current : best;
    });

    // Best Price (lowest annual premium)
    const bestPrice = policies.reduce((cheapest, current) => {
        return current.premium.annual < cheapest.premium.annual ? current : cheapest;
    });

    // Best Value (best coverage-to-premium ratio)
    const bestValue = policies.reduce((best, current) => {
        const bestRatio = best.coverage.amount / best.premium.annual;
        const currentRatio = current.coverage.amount / current.premium.annual;
        return currentRatio > bestRatio ? current : best;
    });

    // Calculate average premium
    const totalPremium = policies.reduce((sum, p) => sum + p.premium.annual, 0);
    const avgPremium = Math.round(totalPremium / policies.length);

    // Find price range
    const premiums = policies.map(p => p.premium.annual);
    const minPremium = Math.min(...premiums);
    const maxPremium = Math.max(...premiums);

    // Calculate potential savings
    const savings = maxPremium - minPremium;

    return {
        bestPick: bestOverall,
        bestPrice: bestPrice,
        bestValue: bestValue,
        insights: {
            averagePremium: avgPremium,
            priceRange: { min: minPremium, max: maxPremium },
            potentialSavings: savings,
            totalOptions: policies.length
        }
    };
};
