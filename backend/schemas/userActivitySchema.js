/**
 * MongoDB Schema for User Activity Tracking
 * 
 * This module defines the structure for storing user behavior data
 * to power personalized product recommendations.
 */

export const UserActivitySchema = {
    collection: 'user_activity',

    /**
     * Document Structure:
     * {
     *   _id: ObjectId,
     *   user_id: String,              // Unique user identifier (session-based or user ID)
     *   viewed_products: [
     *     {
     *       product_id: String,       // master_product_id
     *       product_name: String,
     *       category: String,
     *       brand: String,
     *       price_viewed: Number,     // Price at time of viewing
     *       platform_clicked: String, // Which platform listing was clicked
     *       timestamp: Date,
     *       sentiment_score: Number   // Sentiment score of the product
     *     }
     *   ],
     *   searched_keywords: [
     *     {
     *       keyword: String,
     *       category: String,          // Inferred or matched category
     *       timestamp: Date,
     *       results_count: Number
     *     }
     *   ],
     *   compared_products: [
     *     {
     *       product_ids: [String],     // Array of product IDs compared together
     *       category: String,
     *       avg_price: Number,         // Average price of compared products
     *       timestamp: Date
     *     }
     *   ],
     *   platform_clicks: {
     *     Amazon: Number,
     *     Flipkart: Number,
     *     Croma: Number,
     *     'Vijay Sales': Number,
     *     'Reliance Digital': Number
     *   },
     *   inferred_budget: {
     *     min: Number,
     *     max: Number,
     *     avg: Number,
     *     last_updated: Date
     *   },
     *   created_at: Date,
     *   last_active: Date
     * }
     */

    // Indexes for performance
    indexes: [
        { key: { user_id: 1 }, unique: true },
        { key: { last_active: -1 } },
        { key: { 'viewed_products.timestamp': -1 } },
        { key: { 'searched_keywords.timestamp': -1 } }
    ],

    // Validation rules
    validation: {
        $jsonSchema: {
            bsonType: 'object',
            required: ['user_id', 'created_at'],
            properties: {
                user_id: {
                    bsonType: 'string',
                    description: 'User identifier - required'
                },
                viewed_products: {
                    bsonType: 'array',
                    items: {
                        bsonType: 'object',
                        required: ['product_id', 'timestamp'],
                        properties: {
                            product_id: { bsonType: 'string' },
                            product_name: { bsonType: 'string' },
                            category: { bsonType: 'string' },
                            brand: { bsonType: 'string' },
                            price_viewed: { bsonType: 'number' },
                            platform_clicked: { bsonType: 'string' },
                            timestamp: { bsonType: 'date' },
                            sentiment_score: { bsonType: 'number' }
                        }
                    }
                },
                searched_keywords: {
                    bsonType: 'array',
                    items: {
                        bsonType: 'object',
                        required: ['keyword', 'timestamp'],
                        properties: {
                            keyword: { bsonType: 'string' },
                            category: { bsonType: 'string' },
                            timestamp: { bsonType: 'date' },
                            results_count: { bsonType: 'number' }
                        }
                    }
                },
                compared_products: {
                    bsonType: 'array',
                    items: {
                        bsonType: 'object',
                        required: ['product_ids', 'timestamp'],
                        properties: {
                            product_ids: {
                                bsonType: 'array',
                                items: { bsonType: 'string' }
                            },
                            category: { bsonType: 'string' },
                            avg_price: { bsonType: 'number' },
                            timestamp: { bsonType: 'date' }
                        }
                    }
                },
                platform_clicks: {
                    bsonType: 'object'
                },
                inferred_budget: {
                    bsonType: 'object',
                    properties: {
                        min: { bsonType: 'number' },
                        max: { bsonType: 'number' },
                        avg: { bsonType: 'number' },
                        last_updated: { bsonType: 'date' }
                    }
                },
                created_at: {
                    bsonType: 'date',
                    description: 'Account creation timestamp - required'
                },
                last_active: {
                    bsonType: 'date'
                }
            }
        }
    }
};

/**
 * Helper function to create initial user activity document
 */
export function createUserActivityDocument(userId) {
    return {
        user_id: userId,
        viewed_products: [],
        searched_keywords: [],
        compared_products: [],
        platform_clicks: {
            Amazon: 0,
            Flipkart: 0,
            Croma: 0,
            'Vijay Sales': 0,
            'Reliance Digital': 0
        },
        inferred_budget: {
            min: 0,
            max: 0,
            avg: 0,
            last_updated: new Date()
        },
        created_at: new Date(),
        last_active: new Date()
    };
}

/**
 * Initialize collection with validation and indexes
 */
export async function initializeUserActivityCollection(db) {
    try {
        // Check if collection exists
        const collections = await db.listCollections({ name: 'user_activity' }).toArray();

        if (collections.length === 0) {
            // Create collection with validation
            await db.createCollection('user_activity', {
                validator: UserActivitySchema.validation
            });
            console.log('✅ Created user_activity collection');
        }

        // Create indexes
        const collection = db.collection('user_activity');
        for (const index of UserActivitySchema.indexes) {
            await collection.createIndex(index.key, { unique: index.unique || false });
        }

        console.log('✅ User activity collection initialized with indexes');
        return true;
    } catch (error) {
        console.error('❌ Error initializing user_activity collection:', error);
        return false;
    }
}
