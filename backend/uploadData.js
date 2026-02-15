/**
 * MongoDB Data Upload Script
 * Uploads product data from JSON files to MongoDB
 * 
 * Usage: node uploadData.js
 */

import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// MongoDB connection string - update in .env file
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'product_comparison';

// Paths to JSON files (relative to project root)
const DATA_FILES = {
    masterProducts: path.join(__dirname, '..', 'master_products.json'),
    platformListings: path.join(__dirname, '..', 'platform_listings.json'),
    reviews: path.join(__dirname, '..', 'reviews.json')
};

async function uploadData() {
    console.log('🚀 Starting MongoDB Data Upload...\n');
    
    let client;
    
    try {
        // Connect to MongoDB
        console.log(`📡 Connecting to MongoDB: ${MONGODB_URI}`);
        client = new MongoClient(MONGODB_URI);
        await client.connect();
        console.log('✅ Connected to MongoDB successfully!\n');
        
        const db = client.db(DB_NAME);
        
        // Upload Master Products
        console.log('📦 Uploading Master Products...');
        const masterProductsData = JSON.parse(fs.readFileSync(DATA_FILES.masterProducts, 'utf-8'));
        const masterProductsCollection = db.collection('master_products');
        
        // Drop existing collection and insert fresh data
        await masterProductsCollection.drop().catch(() => {}); // Ignore if collection doesn't exist
        await masterProductsCollection.insertMany(masterProductsData);
        console.log(`   ✅ Uploaded ${masterProductsData.length} master products`);
        
        // Create indexes for master_products
        await masterProductsCollection.createIndex({ product_name: 'text', brand: 'text' });
        await masterProductsCollection.createIndex({ category: 1 });
        await masterProductsCollection.createIndex({ brand: 1 });
        console.log('   ✅ Created indexes for master_products\n');
        
        // Upload Platform Listings
        console.log('📦 Uploading Platform Listings...');
        const platformListingsData = JSON.parse(fs.readFileSync(DATA_FILES.platformListings, 'utf-8'));
        const platformListingsCollection = db.collection('platform_listings');
        
        await platformListingsCollection.drop().catch(() => {});
        await platformListingsCollection.insertMany(platformListingsData);
        console.log(`   ✅ Uploaded ${platformListingsData.length} platform listings`);
        
        // Create indexes for platform_listings
        await platformListingsCollection.createIndex({ master_product_id: 1 });
        await platformListingsCollection.createIndex({ platform: 1 });
        await platformListingsCollection.createIndex({ price: 1 });
        await platformListingsCollection.createIndex({ rating: -1 });
        console.log('   ✅ Created indexes for platform_listings\n');
        
        // Upload Reviews
        console.log('📦 Uploading Reviews...');
        const reviewsData = JSON.parse(fs.readFileSync(DATA_FILES.reviews, 'utf-8'));
        const reviewsCollection = db.collection('reviews');
        
        await reviewsCollection.drop().catch(() => {});
        
        // Insert reviews in batches for large datasets
        const BATCH_SIZE = 5000;
        for (let i = 0; i < reviewsData.length; i += BATCH_SIZE) {
            const batch = reviewsData.slice(i, i + BATCH_SIZE);
            await reviewsCollection.insertMany(batch);
            console.log(`   📊 Progress: ${Math.min(i + BATCH_SIZE, reviewsData.length)}/${reviewsData.length} reviews`);
        }
        console.log(`   ✅ Uploaded ${reviewsData.length} reviews`);
        
        // Create indexes for reviews
        await reviewsCollection.createIndex({ platform_listing_id: 1 });
        await reviewsCollection.createIndex({ sentiment: 1 });
        await reviewsCollection.createIndex({ rating: -1 });
        await reviewsCollection.createIndex({ review_date: -1 });
        console.log('   ✅ Created indexes for reviews\n');
        
        // Print summary
        console.log('═══════════════════════════════════════════════════');
        console.log('📊 UPLOAD SUMMARY');
        console.log('═══════════════════════════════════════════════════');
        console.log(`   Database: ${DB_NAME}`);
        console.log(`   Master Products: ${masterProductsData.length}`);
        console.log(`   Platform Listings: ${platformListingsData.length}`);
        console.log(`   Reviews: ${reviewsData.length}`);
        console.log('═══════════════════════════════════════════════════');
        console.log('\n✅ Data upload completed successfully!');
        
    } catch (error) {
        console.error('\n❌ Error uploading data:', error.message);
        
        if (error.message.includes('ECONNREFUSED')) {
            console.error('\n💡 Tip: Make sure MongoDB is running.');
            console.error('   For local MongoDB: mongod');
            console.error('   For MongoDB Atlas: Check your connection string in .env file');
        }
        
        process.exit(1);
    } finally {
        if (client) {
            await client.close();
            console.log('\n📡 MongoDB connection closed.');
        }
    }
}

// Run the upload
uploadData();
